export interface CuisineItem {
  name: string;
  description: string;
  image: string;
}

export interface FestivalItem {
  name: string;
  date: string;
  description: string;
  image: string;
}

export const cuisines: { category: string; items: CuisineItem[] }[] = [
  {
    category: "Must-Try Traditional Cuisines",
    items: [
      { name: "Adobo", description: "Often called the national dish, this stew features chicken or pork, simmered in soy sauce, vinegar, garlic, bay leaves, and peppercorns.", image: "/sinigang.jpg" },
      { name: "Sinigang", description: "A popular sour broth soup, typically made with tamarind, pork, fish, or shrimp, and vegetables.", image: "/sinigang.jpg" },
      { name: "Lechon", description: "A whole roasted pig with crispy skin, a staple at Filipino celebrations and fiestas.", image: "/lechon.jpg" },
      { name: "Sisig", description: "A popular sizzling appetizer made from minced pig's ears, cheeks, and liver, seasoned with calamansi and onions.", image: "/Sisig.jpg" },
      { name: "Kare-Kare", description: "A thick, rich stew made with oxtail, tripe, and vegetables in a peanut sauce.", image: "/lechon.jpg" },
      { name: "Pancit", description: "Stir-fried noodles representing long life, with popular variations like Pancit Canton and Pancit Palabok.", image: "/Pancit.jpg" },
      { name: "Pancit Canton", description: "A type of stir-fried noodles with meat, seafood, and vegetables.", image: "/Pancit-1.jpg" },
      { name: "Pancit Palabok", description: "Noodles with a savory shrimp sauce, topped with crushed pork rinds, shrimp, and boiled eggs.", image: "/Pancit.jpg" },
      { name: "Lumpia", description: "Crispy fried or fresh spring rolls filled with meat and vegetables.", image: "/Sisig.jpg" },
      { name: "Bulalo", description: "A light-colored soup made by cooking beef shanks and marrow bones for hours.", image: "/Taho.jpg" }
    ]
  },
  {
    category: "Delicacies and Snacks",
    items: [
      { name: "Taho", description: "A popular morning snack of fresh soft tofu, caramelized sugar syrup, and sago pearls.", image: "/Taho.jpg" },
      { name: "Halo-Halo", description: "A beloved dessert featuring shaved ice, evaporated milk, and various ingredients like sweetened beans, fruits, and ube ice cream.", image: "/sinigang.jpg" },
      { name: "Bibingka", description: "A type of rice cake traditionally cooked in clay pots lined with banana leaves.", image: "/lechon.jpg" },
      { name: "Puto", description: "Steamed rice cakes, often served with butter or cheese.", image: "/Sisig.jpg" },
      { name: "Kakanin", description: "Rice cakes, including puto, bibingka, and suman.", image: "/Pancit.jpg" },
      { name: "Suman", description: "Glutinous rice cooked in coconut milk, often wrapped in banana leaves or palm leaves.", image: "/Pancit-1.jpg" }
    ]
  },
  {
    category: "Regional Specialities",
    items: [
      { name: "Ilocos Empanada", description: "A crispy rice-flour pastry filled with sausage, papaya, and egg.", image: "/sinigang.jpg" },
      { name: "Laing", description: "Bicol region’s dish of shredded taro leaves cooked in coconut milk.", image: "/lechon.jpg" },
      { name: "Chicken Inasal", description: "Grilled chicken marinated in vinegar and spices, originating from the Visayas.", image: "/Sisig.jpg" }
    ]
  }
];

export const festivals: FestivalItem[] = [
  {
    name: "Kadayawan Festival",
    date: "3rd week of August",
    description: "An annual, week-long celebration in Davao City to give thanks for nature's gifts, bountiful harvests, and the rich cultural heritage of the city’s 11 indigenous tribes.",
    image: "/1280px-Mount_Apo.jpeg"
  },
  {
    name: "Sinulog Festival",
    date: "3rd Sunday of January",
    description: "A major annual cultural and religious celebration in Cebu to honor the Santo Niño (Child Jesus). It features vibrant street parades and the signature dance.",
    image: "/Dulang-dulang_peak.JPG"
  },
  {
    name: "Ati-Atihan Festival",
    date: "3rd Sunday of January",
    description: "Known for participants painting faces with soot and dancing in indigenous costumes in Kalibo, Aklan.",
    image: "/Mount_Kitanglad_and_the_Kitanglad_Mountain_Range.jpg"
  },
  {
    name: "Dinagyang Festival",
    date: "4th Sunday of January",
    description: "Features intricate, choreographed street dancing in Iloilo City.",
    image: "/Matutum.jpg"
  },
  {
    name: "Moriones Festival",
    date: "Holy Week",
    description: "Reenacts the story of Longinus with participants wearing Roman soldier costumes and masks in Marinduque.",
    image: "/Mount_Hibok_Hibok.jpg"
  },
  {
    name: "Pintados Festival",
    date: "June 29",
    description: "A cultural-religious celebration in Tacloban based on the body-painting traditions of the ancient tattooed 'pintados' warriors.",
    image: "/Mt._malindang.jpg"
  },
  {
    name: "Peñafrancia Festival",
    date: "3rd Sunday of September",
    description: "A religious festival in Naga City honoring Our Lady of Peñafrancia, the Patroness of Bicol.",
    image: "/Mt._Kalatungan_Range.jpg"
  },
  {
    name: "MassKara Festival",
    date: "October",
    description: "Festival of Smiles with elaborate, smiling masks in Bacolod City.",
    image: "/Sierra Madre.webp"
  },
  {
    name: "Panagbenga Festival",
    date: "February",
    description: "Known as the Flower Festival in Baguio City, featuring floats covered in flowers.",
    image: "/sinigang.jpg"
  },
  {
    name: "Pahiyas Festival",
    date: "May 15",
    description: "Houses in Lucban, Quezon are decorated with kiping (rice wafers) and agricultural products.",
    image: "/lechon.jpg"
  },
  {
    name: "Kaamulan Festival",
    date: "February to March",
    description: "An ethnic cultural festival held annually in Malaybalay City, Bukidnon to celebrate the culture and tradition of the seven ethnic tribal groups of the province.",
    image: "/Sisig.jpg"
  }
];
