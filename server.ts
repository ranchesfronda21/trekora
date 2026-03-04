import express from "express";
import { createServer as createViteServer } from "vite";
import { Server } from "socket.io";
import http from "http";
import path from "path";
import { fileURLToPath } from "url";
import Database from "better-sqlite3";
import multer from "multer";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const JWT_SECRET = process.env.JWT_SECRET || "trekora-secret-key";
const PORT = 3000;

// Database Setup
const db = new Database("community.db");
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT,
    email TEXT,
    avatar TEXT,
    provider TEXT
  );
  CREATE TABLE IF NOT EXISTS posts (
    id TEXT PRIMARY KEY,
    userId TEXT,
    content TEXT,
    mediaUrl TEXT,
    mediaType TEXT,
    rating INTEGER,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(userId) REFERENCES users(id)
  );
  CREATE TABLE IF NOT EXISTS comments (
    id TEXT PRIMARY KEY,
    postId TEXT,
    userId TEXT,
    content TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(postId) REFERENCES posts(id),
    FOREIGN KEY(userId) REFERENCES users(id)
  );
`);

// Multer Setup for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = "./uploads";
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir);
    }
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

async function startServer() {
  const app = express();
  const server = http.createServer(app);
  const io = new Server(server);

  app.use(express.json());
  app.use(cookieParser());
  app.use("/uploads", express.static("uploads"));

  // Auth Middleware
  const authenticate = (req: any, res: any, next: any) => {
    const token = req.cookies.auth_token;
    if (!token) return res.status(401).json({ error: "Unauthorized" });
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = decoded;
      next();
    } catch (err) {
      res.status(401).json({ error: "Invalid token" });
    }
  };

  // --- Auth Routes ---
  app.get("/api/auth/me", (req: any, res) => {
    const token = req.cookies.auth_token;
    if (!token) return res.json({ user: null });
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      res.json({ user: decoded });
    } catch (err) {
      res.json({ user: null });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    res.clearCookie("auth_token").json({ success: true });
  });

  // Mock OAuth for Demo (Structure for real OAuth)
  app.get("/api/auth/google/url", (req, res) => {
    // In real app, construct Google OAuth URL
    const redirectUri = `${req.protocol}://${req.get("host")}/api/auth/callback`;
    res.json({ url: `/api/auth/mock-login?provider=google` });
  });

  app.get("/api/auth/facebook/url", (req, res) => {
    res.json({ url: `/api/auth/mock-login?provider=facebook` });
  });

  app.get("/api/auth/mock-login", (req, res) => {
    const { provider } = req.query;
    const mockUser = {
      id: "user-" + Math.random().toString(36).substr(2, 9),
      name: provider === "google" ? "Google User" : "Facebook User",
      email: `${provider}@example.com`,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${provider}`,
      provider,
    };

    // Save user to DB
    const stmt = db.prepare("INSERT OR IGNORE INTO users (id, name, email, avatar, provider) VALUES (?, ?, ?, ?, ?)");
    stmt.run(mockUser.id, mockUser.name, mockUser.email, mockUser.avatar, mockUser.provider as string);

    const token = jwt.sign(mockUser, JWT_SECRET);
    res.cookie("auth_token", token, { httpOnly: true, sameSite: "none", secure: true });
    
    res.send(`
      <html>
        <body>
          <script>
            if (window.opener) {
              window.opener.postMessage({ type: 'OAUTH_AUTH_SUCCESS' }, '*');
              window.close();
            } else {
              window.location.href = '/';
            }
          </script>
          <p>Authentication successful. Closing...</p>
        </body>
      </html>
    `);
  });

  // --- Community Routes ---
  app.get("/api/community/posts", (req, res) => {
    const posts = db.prepare(`
      SELECT posts.*, users.name as userName, users.avatar as userAvatar 
      FROM posts 
      JOIN users ON posts.userId = users.id 
      ORDER BY createdAt DESC
    `).all();
    
    const postsWithComments = posts.map((post: any) => {
      const comments = db.prepare(`
        SELECT comments.*, users.name as userName, users.avatar as userAvatar 
        FROM comments 
        JOIN users ON comments.userId = users.id 
        WHERE postId = ? 
        ORDER BY createdAt ASC
      `).all(post.id);
      return { ...post, comments };
    });
    
    res.json(postsWithComments);
  });

  app.post("/api/community/posts", authenticate, upload.single("media"), (req: any, res) => {
    const { content, rating } = req.body;
    const id = "post-" + Date.now();
    const userId = req.user.id;
    const mediaUrl = req.file ? `/uploads/${req.file.filename}` : null;
    const mediaType = req.file ? (req.file.mimetype.startsWith("video") ? "video" : "image") : null;

    const stmt = db.prepare("INSERT INTO posts (id, userId, content, mediaUrl, mediaType, rating) VALUES (?, ?, ?, ?, ?, ?)");
    stmt.run(id, userId, content, mediaUrl, mediaType, rating || 0);

    const newPost = {
      id, userId, content, mediaUrl, mediaType, rating, 
      userName: req.user.name, userAvatar: req.user.avatar,
      comments: [],
      createdAt: new Date().toISOString()
    };

    io.emit("community:new-post", newPost);
    res.json(newPost);
  });

  app.delete("/api/community/posts/:id", authenticate, (req: any, res) => {
    const { id } = req.params;
    const userId = req.user.id;
    
    // Check ownership
    const post = db.prepare("SELECT * FROM posts WHERE id = ?").get(id) as any;
    if (!post) return res.status(404).json({ error: "Post not found" });
    if (post.userId !== userId) return res.status(403).json({ error: "Forbidden" });

    // Delete media file if exists
    if (post.mediaUrl) {
      const filePath = path.join(__dirname, post.mediaUrl);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    db.prepare("DELETE FROM comments WHERE postId = ?").run(id);
    db.prepare("DELETE FROM posts WHERE id = ?").run(id);

    io.emit("community:delete-post", id);
    res.json({ success: true });
  });

  app.post("/api/community/posts/:id/comments", authenticate, (req: any, res) => {
    const { id: postId } = req.params;
    const { content } = req.body;
    const id = "comment-" + Date.now();
    const userId = req.user.id;

    const stmt = db.prepare("INSERT INTO comments (id, postId, userId, content) VALUES (?, ?, ?, ?)");
    stmt.run(id, postId, userId, content);

    const newComment = {
      id, postId, userId, content,
      userName: req.user.name, userAvatar: req.user.avatar,
      createdAt: new Date().toISOString()
    };

    io.emit("community:new-comment", newComment);
    res.json(newComment);
  });

  // Vite middleware for dev
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
    app.get("*", (req, res) => res.sendFile(path.resolve(__dirname, "dist", "index.html")));
  }

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
