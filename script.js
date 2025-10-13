/* ===================== Data: 20 recipes ===================== */
const RECIPES = [
  {
    id: 1, // รหัสสูตร (ใช้สำหรับค้นหา)
    name_en: "Shrimp Fried Rice", // ชื่อภาษาอังกฤษ
    name_th: "ข้าวผัดกุ้ง", // ชื่อภาษาไทย
    category: "Savory", // หมวดหมู่ (Savory/Dessert/Beverage)
    image: "https://fit-d.com/image_webp/f?src=./uploads/food/596bdcf545fee3c44bfdc393b9b01fc6.jpg", // URL รูปภาพ
    description: "Classic stir-fried rice with juicy shrimp and scallions.", // คำอธิบายสั้น
    ingredients: [ // รายการส่วนผสม (Array)
      "Jasmine rice 400 g",
      "Shrimp 300 g",
      "Eggs 3 pieces",
      "Garlic 15 g",
      "Scallions 20 g",
      "Green cap seasoning sauce 1 2/3 tbsp",
      "White pepper 1/2 tsp"
    ],
    steps: [ // ขั้นตอนการทำ (Array)
      "Wash and clean the shrimp, devein them properly, and set aside",
      "Heat a pan, add oil, when the pan starts to heat up, add minced garlic and stir-fry until fragrant",
      "Then use high heat, add the shrimp and stir-fry until they turn orange but not fully cooked yet, followed by the eggs, wait for the eggs to set and mix together",
      "Add jasmine rice, use high heat, stir-fry until well mixed, season with green cap seasoning sauce and white pepper",
      "Stir-fry until well combined, add sliced scallions, stir-fry a little more, turn off the heat and serve"
    ],
    time: 25, // เวลาในการทำ (นาที)
    difficulty: "Easy" // ระดับความยาก (Easy/Medium/Hard)
  },
  {
    id: 2,
    name_en: "Green Curry Chicken",
    name_th: "แกงเขียวหวานไก่",
    category: "Savory",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToy0qTTchQ8eOKSSYHkgAcRSYnhU69i_MIIA&s",
    description: "Spicy Thai green curry with tender chicken and basil.",
    ingredients: [
      "Chicken meat (cut into bite-sized pieces) 400 g",
      "Coconut cream 200 ml",
      "Coconut milk 400 ml",
      "Green curry paste 3 tbsp",
      "Thai eggplant (quartered) 5 pieces",
      "Pea eggplant 2 tbsp",
      "Holy basil leaves 1 handful",
      "Red chili (sliced diagonally) 2 pieces",
      "Fish sauce 2 tbsp",
      "Palm sugar 1 tbsp",
      "Vegetable oil 1 tbsp"
    ],
    steps: [
      "Set up a pot, use medium heat, add a little vegetable oil, then add green curry paste and stir-fry until fragrant",
      "Add half of the coconut cream, stir-fry until oil separates and becomes more aromatic",
      "Add chicken meat, stir-fry with the curry paste until the chicken starts to cook",
      "Add the remaining coconut milk and simmer until boiling",
      "Add Thai eggplant and pea eggplant, continue simmering until vegetables start to soften",
      "Season with fish sauce and palm sugar, stir to combine",
      "When chicken and eggplant are fully cooked, add holy basil leaves and red chili, turn off heat immediately",
      "Scoop into a bowl, serve with hot steamed rice"
    ],
    time: 35,
    difficulty: "Medium"
  },
  {
    id: 3,
    name_en: "Pad Thai",
    name_th: "ผัดไทย",
    category: "Savory",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR36bDRBHCQBu497RrRkC1hQif6guIOmlr9HA&s",
    description: "Stir-fried rice noodles with tamarind sauce and peanuts.",
    ingredients: [
      "Rice noodles (or dried thin noodles) 200 g",
      "Fresh shrimp (peeled and deveined) 200 g",
      "Yellow tofu (diced small) 50 g",
      "Chicken eggs 2 pieces",
      "Bean sprouts 100 g",
      "Chinese chives (cut into sections) 30 g",
      "Sweet preserved radish 1 tbsp",
      "Roasted ground peanuts 2 tbsp"
    ],
    steps: [
      "Soak rice noodles in water until soft for about 20 minutes, drain and set aside",
      "Set up a pan, use medium heat, add vegetable oil, add yellow tofu and preserved radish, stir-fry until fragrant",
      "Add fresh shrimp and stir-fry until they start to cook, then push ingredients to the side of the pan, crack eggs in, stir until eggs are cooked",
      "Add rice noodles, stir-fry until noodles are soft and absorb the sauce",
      "When noodles are cooked and well seasoned, add bean sprouts and Chinese chives, stir-fry quickly until combined, then turn off heat",
      "Place on a plate, sprinkle with roasted ground peanuts, serve with lime and desired condiments"
    ],
    time: 30,
    difficulty: "Medium"
  },
  {
    id: 4,
    name_en: "Tom Yum Soup",
    name_th: "ต้มยำกุ้ง",
    category: "Savory",
    image: "https://assets.unileversolutions.com/recipes-v2/242154.png",
    description: "Hot and sour soup with shrimp, lemongrass and mushrooms.",
    ingredients: [
      "Fresh shrimp (medium size) 300 g",
      "Lemongrass (cut into sections and bruised) 2 stalks",
      "Kaffir lime leaves 5 leaves",
      "Galangal (sliced) 5 slices",
      "Straw mushrooms (halved) 100 g",
      "Water 500 ml"
    ],
    steps: [
      "Boil water until boiling, add lemongrass, galangal, and kaffir lime leaves, boil until fragrant",
      "Add straw mushrooms, boil until they start to cook",
      "Follow with fresh shrimp, boil until shrimp turn orange",
      "Season with fish sauce and chili paste, stir to combine",
      "Turn off heat first, then add lime juice, stir gently",
      "Sprinkle with cilantro, scoop into a bowl, serve hot"
    ],
    time: 35,
    difficulty: "Medium"
  },
  {
    id: 5,
    name_en: "Chicken Basil",
    name_th: "ผัดกะเพราไก่",
    category: "Savory",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-btDToOBHJ-viYHp_XJzsMpat8fJ9UXX-qQ&s",
    description: "Spicy stir-fry with minced chicken and holy basil.",
    ingredients: [
      "Minced chicken 300 g",
      "Garlic 10 cloves",
      "Red bird's eye chili 10 pieces",
      "Fish sauce 1 tbsp",
      "Light soy sauce 1 tbsp",
      "Holy basil leaves 1 cup"
    ],
    steps: [
      "Pound red chili and garlic coarsely, set aside",
      "Set up a pan, use medium heat, add vegetable oil",
      "Add pounded chili garlic and stir-fry until fragrant",
      "Add minced chicken, stir-fry until fully cooked",
      "Season with fish sauce and light soy sauce, stir-fry to combine",
      "Add holy basil leaves, stir-fry quickly until basil wilts",
      "Turn off heat, place on a plate, serve with fried egg and hot steamed rice"
    ],
    time: 15,
    difficulty: "Easy"
  },
  {
    id: 6,
    name_en: "Mango Sticky Rice",
    name_th: "ข้าวเหนียวมะม่วง",
    category: "Dessert",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYy5qwYZiE9e5QkBcfMSBCN1Y5navS8SKlfA&s",
    description: "Sweet sticky rice served with ripe mango and coconut sauce.",
    ingredients: [
      "Glutinous rice 300 g",
      "Coconut cream 250 ml",
      "Salt 1/2 tsp",
      "Sugar 100 g",
      "Ripe mango (sliced) 2 pieces"
    ],
    steps: [
      "Wash glutinous rice thoroughly, soak in water for at least 3 hours",
      "Steam glutinous rice for about 25-30 minutes until fully cooked",
      "Set up a pot, add coconut cream, sugar, and salt, stir until dissolved",
      "When glutinous rice is cooked, mix with the prepared coconut mixture",
      "Serve by scooping sticky rice onto a plate, place sliced ripe mango on the side"
    ],
    time: 40,
    difficulty: "Easy"
  },
  {
    id: 7,
    name_en: "Coconut Pancakes",
    name_th: "แพนเค้กมะพร้าว",
    category: "Dessert",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvmFkenX_ZXlOLy4EVjdRiynXcR8OScJNv9Q&s",
    description: "Fluffy pancakes with coconut flavor and syrup.",
    ingredients: [
      "All-purpose flour 200 g",
      "Sugar 50 g",
      "Baking powder 2 tsp",
      "Coconut milk 200 ml",
      "Chicken eggs 2 pieces"
    ],
    steps: [
      "Sift all-purpose flour, baking powder, and salt together",
      "Mix chicken eggs with coconut milk together",
      "Pour liquid mixture into flour mixture, stir until smooth",
      "Set up a pan, use low heat, scoop batter and fry into round pancakes",
      "Arrange pancakes on a plate, drizzle with honey or syrup"
    ],
    time: 20,
    difficulty: "Easy"
  },
  {
    id: 8,
    name_en: "Chocolate Mousse",
    name_th: "มูสช็อกโกแลต",
    category: "Dessert",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGH1wRmVzbhj9aJB_WZFdMlb7TPkAN6L5Q_Q&s",
    description: "Light and airy chocolate mousse for chocolate lovers.",
    ingredients: [
      "Dark chocolate 150 g",
      "Whipping cream 250 ml",
      "Chicken eggs 3 pieces",
      "Sugar 50 g"
    ],
    steps: [
      "Melt chocolate with unsalted butter, let cool",
      "Whip whipping cream until soft peaks form, set aside",
      "Beat egg yolks with sugar until fluffy and creamy white",
      "Add melted chocolate to egg yolks gradually",
      "Gently fold in whipping cream little by little",
      "Scoop into cups, refrigerate for at least 2-3 hours"
    ],
    time: 120,
    difficulty: "Medium"
  },
  {
    id: 9,
    name_en: "Thai Iced Tea",
    name_th: "ชาไทยเย็น",
    category: "Beverage",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTPBES35IQw8mZ05qg9x0-PY1hi8tGnEQQsQ&s",
    description: "Sweet aromatic Thai tea served over ice with condensed milk.",
    ingredients: [
      "Thai tea leaves 2 tbsp",
      "Hot water 200 ml",
      "Sugar 2-3 tbsp",
      "Sweetened condensed milk 3 tbsp",
      "Ice"
    ],
    steps: [
      "Brew Thai tea leaves with hot water for about 3-5 minutes",
      "Strain to get only tea water, add sugar",
      "Wait for tea water to cool",
      "Put ice in a glass, followed by sweetened condensed milk",
      "Pour cold tea water in and stir to combine"
    ],
    time: 10,
    difficulty: "Easy"
  },
  {
    id: 10,
    name_en: "Lemongrass Cooler",
    name_th: "น้ำตะไคร้",
    category: "Beverage",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWKlNdCBvMqNaWvha4U-0v1QqGHxhn2H1CbA&s",
    description: "Refreshing lemongrass drink with citrus notes.",
    ingredients: [
      "Fresh lemongrass 5 stalks",
      "Water 1 liter",
      "Sugar 3-4 tbsp",
      "Ice"
    ],
    steps: [
      "Wash lemongrass thoroughly, cut into sections and bruise slightly",
      "Boil water until boiling, add lemongrass, boil for about 10-15 minutes",
      "Strain to get only lemongrass water, add sugar",
      "Wait until cool, add ice before serving"
    ],
    time: 20,
    difficulty: "Easy"
  },
  {
    id: 11,
    name_en: "Beef Massaman",
    name_th: "มัสมั่นเนื้อ",
    category: "Savory",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqcc0Ml0B3SkDScoFCexBZOkwmvWHejLVsMw&s",
    description: "Rich and mild curry with tender beef and potatoes.",
    ingredients: [
      "Sliced beef 400 g",
      "Coconut cream 200 ml",
      "Coconut milk 400 ml",
      "Massaman curry paste 3-4 tbsp",
      "Potatoes 2 pieces"
    ],
    steps: [
      "Set up a pot, stir-fry massaman curry paste until fragrant",
      "Add coconut cream, stir-fry until oil separates",
      "Add beef, stir-fry until meat starts to cook",
      "Add coconut milk and potatoes, simmer until meat is tender",
      "Season with palm sugar and fish sauce"
    ],
    time: 120,
    difficulty: "Medium"
  },
  {
    id: 12,
    name_en: "Papaya Salad",
    name_th: "ส้มตำ",
    category: "Savory",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQabiGJJOE2mF5BHjb9f-7Jv6igMrzRY1hvQg&s",
    description: "Spicy and tangy green papaya salad with peanuts.",
    ingredients: [
      "Green papaya 1 piece",
      "Long beans 5-6 pods",
      "Tomatoes 2 pieces",
      "Bird's eye chili 5-10 pieces",
      "Fish sauce, lime juice, sugar"
    ],
    steps: [
      "Pound bird's eye chili and garlic coarsely",
      "Add tomatoes and long beans, pound lightly",
      "Add shredded papaya, mix to combine",
      "Season with fish sauce, lime juice, sugar",
      "Scoop onto a plate, ready to serve"
    ],
    time: 15,
    difficulty: "Easy"
  },
  {
    id: 13,
    name_en: "Tom Kha Gai",
    name_th: "ต้มข่าไก่",
    category: "Savory",
    image: "https://malibrand.com/wp-content/uploads/2021/09/recipe_0008_d1.jpeg",
    description: "Creamy coconut chicken soup with galangal and lime.",
    ingredients: [
      "Chicken meat 300 g",
      "Coconut cream 200 ml",
      "Galangal 5-6 slices",
      "Lemongrass 2 stalks",
      "Kaffir lime leaves 5 leaves"
    ],
    steps: [
      "Set up a pot, warm coconut cream",
      "Add galangal, lemongrass, kaffir lime leaves, boil until fragrant",
      "Add chicken meat, boil until cooked",
      "Season with fish sauce",
      "Turn off heat before adding lime juice"
    ],
    time: 30,
    difficulty: "Medium"
  },
  {
    id: 14,
    name_en: "Fried Banana",
    name_th: "กล้วยทอด",
    category: "Dessert",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFIXcB5pYMNNMiLb0kDp0x8H0BqSHMCWJS9A&s",
    description: "Crispy fried bananas coated in sweet batter.",
    ingredients: [
      "Ripe nam wa bananas 4-5 pieces",
      "All-purpose flour 100 g",
      "Rice flour 50 g",
      "Sugar, coconut milk"
    ],
    steps: [
      "Mix all-purpose flour, rice flour, sugar, and salt together",
      "Add coconut milk, stir until batter is smooth",
      "Heat oil in a pan",
      "Dip bananas in batter to coat thoroughly, then fry until golden",
      "Remove and drain oil, ready to serve"
    ],
    time: 20,
    difficulty: "Easy"
  },
  {
    id: 15,
    name_en: "Iced Coffee",
    name_th: "กาแฟเย็น",
    category: "Beverage",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVLgr0jTwOVJflw4skZAQaODHwjsVnc3ptew&s",
    description: "Chilled coffee with milk and ice, sweetened to taste.",
    ingredients: [
      "Instant coffee 2 tsp",
      "Hot water 100 ml",
      "Sugar 2-3 tbsp",
      "Fresh milk 50-100 ml",
      "Ice"
    ],
    steps: [
      "Brew coffee with hot water to make it strong",
      "Add sugar, stir until dissolved",
      "Prepare a glass with crushed ice",
      "Pour brewed coffee in, followed by fresh milk, stir gently",
      "Ready to serve immediately"
    ],
    time: 10,
    difficulty: "Easy"
  },
  {
    id: 16,
    name_en: "Grilled Fish with Herbs",
    name_th: "ปลาย่างสมุนไพร",
    category: "Savory",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvUZGNqrc15-8YsFL7tKH_JMxbhRmf6w7RGg&s",
    description: "Whole fish grilled with aromatic herbs and spicy dipping.",
    ingredients: [
      "Red tilapia 1 piece (500 g)",
      "Lemongrass 2 stalks",
      "Kaffir lime leaves 5 leaves",
      "Galangal 5 slices",
      "Garlic 5 cloves"
    ],
    steps: [
      "Chop herbs and mix with salt and white pepper",
      "Stuff herbs into the fish",
      "Brush vegetable oil on the fish",
      "Grill fish on charcoal grill for about 15-20 minutes per side",
      "Arrange grilled fish on a plate, drizzle with lime juice"
    ],
    time: 40,
    difficulty: "Medium"
  },
  {
    id: 17,
    name_en: "Coconut Ice Cream",
    name_th: "ไอศกรีมมะพร้าว",
    category: "Dessert",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwP8Z73cJzfNwN2o5uddHZhlFQYoQGzggMRw&s",
    description: "Creamy coconut ice cream, great for summer.",
    ingredients: [
      "Coconut milk 400 ml",
      "Sugar 100 g",
      "Egg yolks 4 pieces",
      "Shredded coconut meat 100 g"
    ],
    steps: [
      "Warm coconut milk in a pot until slightly hot",
      "Beat egg yolks with sugar until smooth",
      "Gradually pour hot coconut milk into egg yolks",
      "Pour back into pot, stir until thick like custard",
      "Add shredded coconut meat, stir to combine",
      "Freeze for 4-6 hours until solid"
    ],
    time: 240,
    difficulty: "Medium"
  },
  {
    id: 18,
    name_en: "Milo Volcano",
    name_th: "ไมโลภูเขาไฟ",
    category: "Beverage",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqo7syir14UIjghwINvVCQj5VuKcMZ2MWJvw&s",
    description: "Icy chocolate malt drink topped with extra Milo powder.",
    ingredients: [
      "Milo powder 4 tbsp",
      "Hot water 50 ml",
      "Fresh milk 200 ml",
      "Crushed ice"
    ],
    steps: [
      "Brew 2 tbsp Milo powder with hot water",
      "Prepare a glass with crushed ice",
      "Pour fresh milk in, followed by brewed Milo",
      "Sprinkle thick layer of Milo powder on top like a volcano",
      "Ready to serve immediately"
    ],
    time: 10,
    difficulty: "Easy"
  },
  {
    id: 19,
    name_en: "Spring Rolls",
    name_th: "ปอเปี๊ยะทอด",
    category: "Savory",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQo5EAiVi9pUwg2a0SkK9ARluIsc4yZkL_Lg&s",
    description: "Crispy deep-fried rolls filled with vegetables and meat.",
    ingredients: [
      "Spring roll wrappers 10 sheets",
      "Minced chicken 200 g",
      "Shredded carrots 50 g",
      "Shiitake mushrooms 5-6 pieces",
      "Glass noodles 50 g"
    ],
    steps: [
      "Mix minced chicken, carrots, shiitake mushrooms, glass noodles together",
      "Place filling on spring roll wrapper, roll neatly",
      "Set up a pan, add vegetable oil",
      "Fry spring rolls until golden and crispy",
      "Remove and drain oil, serve hot"
    ],
    time: 35,
    difficulty: "Medium"
  },
  {
    id: 20,
    name_en: "Thai Custard (Khanom Mor Kaeng)",
    name_th: "ขนมหม้อแกง",
    category: "Dessert",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLzMeACnfFQCT2YpGUxYCY0bVY-yfsNusmQg&s",
    description: "Traditional Thai custard made with coconut milk and sugar.",
    ingredients: [
      "Mung beans (black skin) 200 g",
      "Palm sugar 150 g",
      "Coconut milk 400 ml",
      "Chicken eggs 3 pieces",
      "Pandan leaves 2-3 leaves"
    ],
    steps: [
      "Grind mung beans finely, set aside",
      "Mix coconut milk with palm sugar and salt, boil until warm",
      "Beat chicken eggs, then pour coconut mixture in, stir gently",
      "Mix ground mung beans with coconut milk and egg mixture",
      "Pour into steaming molds",
      "Steam in boiling water for about 25-30 minutes until cooked",
      "Let cool before serving"
    ],
    time: 90,
    difficulty: "Medium"
  }
];

/* ===================== APP LOGIC ===================== */
/* ส่วนควบคุมการทำงานหลักของแอปพลิเคชัน */

let currentRecipeId = null; // ตัวแปรเก็บ ID ของสูตรที่กำลังเปิดดู (null = ยังไม่ได้เปิด)

// รอให้เอกสาร HTML โหลดเสร็จสมบูรณ์ก่อนรันโค้ด
document.addEventListener("DOMContentLoaded", () => {
  renderFeatured(); // เรียกฟังก์ชันแสดงสูตรเด่น 4 รายการ
  renderHomePreview(); // เรียกฟังก์ชันแสดงสูตรตัวอย่าง 8 รายการบนหน้าแรก
  renderRecipes(RECIPES); // เรียกฟังก์ชันแสดงสูตรทั้งหมดในหน้า Recipes
});

/* ===================== NAVIGATION FUNCTION ===================== */
/* ฟังก์ชันสำหรับเปลี่ยนหน้า (Single Page Application - SPA) */
function navigateTo(page) {
  // ขั้นตอนที่ 1: ซ่อนทุกหน้า
  document.querySelectorAll(".page-content").forEach(p => p.classList.remove("active")); 
  // querySelectorAll = เลือกทุก element ที่มี class "page-content"
  // forEach = วนลูปทุกตัว
  // classList.remove("active") = ลบ class "active" ออก (ทำให้ display: none)
  
  // ขั้นตอนที่ 2: แสดงเฉพาะหน้าที่เลือก
  document.getElementById(page).classList.add("active"); 
  // getElementById(page) = หา element ที่มี id ตรงกับ parameter page
  // classList.add("active") = เพิ่ม class "active" (ทำให้ display: block)

  // ขั้นตอนที่ 3: อัพเดทสถานะเมนู
  document.querySelectorAll(".nav-link").forEach(link => link.classList.remove("active")); 
  // ลบ class "active" จากเมนูทั้งหมด (ไม่ไฮไลท์)
  
  const targetLink = document.querySelector(`.nav-link[onclick*="${page}"]`); 
  // querySelector = เลือก element ตัวแรกที่ตรงเงื่อนไข
  // [onclick*="${page}"] = หา element ที่มี attribute onclick ที่มีคำว่า page อยู่ในนั้น
  // เช่น หา onclick="navigateTo('home')" เมื่อ page = "home"
  
  if (targetLink) targetLink.classList.add("active"); 
  // ถ้าเจอเมนูที่ตรง ให้เพิ่ม class "active" (ไฮไลท์เมนู)

  // ขั้นตอนที่ 4: ปิดเมนูมือถือ (ถ้าเปิดอยู่)
  document.getElementById("navMenu").classList.remove("active"); 
  // ลบ class "active" จากเมนูมือถือ (ซ่อนเมนู)

  // ขั้นตอนที่ 5: ถ้าเปิดหน้า recipes ให้เรียกฟังก์ชันกรองสูตร
  if (page === "recipes") {
    filterRecipes(); // แสดงสูตรทั้งหมด (รีเซ็ตการกรอง)
  }
}

/* ฟังก์ชันเปิด/ปิดเมนูมือถือ */
function toggleMobileMenu() {
  document.getElementById("navMenu").classList.toggle("active"); 
  // toggle = สลับ class "active" (ถ้ามีก็ลบ ถ้าไม่มีก็เพิ่ม)
  // เมื่อมี class "active" → เมนูจะแสดง (display: flex)
  // เมื่อไม่มี class "active" → เมนูจะซ่อน (display: none)
}

/* ===================== RENDER FEATURED (แสดงสูตรเด่น) ===================== */
/* แสดงสูตรเด่น 4 รายการแรกบนหน้าแรก */
function renderFeatured() {
  const featured = RECIPES.slice(0, 4); 
  // slice(0, 4) = ตัด array ตั้งแต่ตำแหน่ง 0 ถึง 3 (รวม 4 ตัว)
  // ไม่ทำให้ array เดิมเปลี่ยนแปลง (สร้าง array ใหม่)
  
  const container = document.getElementById("featuredRecipes"); 
  // หากล่อง div ที่จะใส่การ์ดสูตร
  
  container.innerHTML = featured.map(r => `
    <div class="recipe-card" onclick="openDetail(${r.id})" title="${r.name_en} / ${r.name_th}">
      <img class="recipe-image" src="${r.image}" alt="${r.name_en}" />
      <div class="recipe-content">
        <div class="recipe-title">${r.name_en} <span style="font-weight:600; font-size:0.9rem; color:var(--text-medium)"> / ${r.name_th}</span></div>
        <div class="recipe-description">${r.description}</div>
        <div style="margin-top:8px;"><button class="view-btn">View Recipe</button></div>
      </div>
    </div>
  `).join(""); 
  // map(r => ...) = แปลงแต่ละ object ในอาหรายเป็น HTML string
  // r = recipe object (แต่ละสูตร)
  // ${r.id} = Template literal - แทนค่าตัวแปรใน string
  // join("") = รวม array ของ string เป็น string เดียว (ไม่มีตัวคั่น)
  // innerHTML = ใส่ HTML เข้าไปในกล่อง
}

/* ===================== RENDER HOME PREVIEW (แสดงสูตรบนหน้าแรก) ===================== */
/* แสดงสูตร 8 รายการแรกบนหน้าแรก */
function renderHomePreview() {
  const sample = RECIPES.slice(0, 8); 
  // ตัดเอา 8 รายการแรก
  
  const container = document.getElementById("homeRecipesGrid"); 
  // หากล่อง div ที่จะใส่การ์ด
  
  container.innerHTML = sample.map(r => `
    <div class="recipe-card" onclick="openDetail(${r.id})" title="${r.name_en} / ${r.name_th}">
      <img class="recipe-image" src="${r.image}" alt="${r.name_en}" />
      <div class="recipe-content">
        <div class="recipe-title">${r.name_en} <span style="font-weight:600; font-size:0.9rem; color:var(--text-medium)"> / ${r.name_th}</span></div>
        <div class="recipe-subtitle">${r.category}</div>
        <div class="recipe-description">${r.description}</div>
      </div>
    </div>
  `).join(""); 
  // สร้าง HTML การ์ดเหมือนกับ renderFeatured แต่แสดงหมวดหมู่เพิ่ม
}

/* ===================== RENDER RECIPES (แสดงสูตรทั้งหมด) ===================== */
/* แสดงสูตรในหน้า Recipes (หรือผลลัพธ์การค้นหา) */
function renderRecipes(list) {
  // list = array ของสูตรที่จะแสดง (อาจเป็นสูตรทั้งหมดหรือผลการกรอง)
  
  const container = document.getElementById("recipesGrid"); 
  // หากล่อง div ที่จะใส่การ์ด
  
  const noResults = document.getElementById("noResults"); 
  // หา div แสดงข้อความ "No recipes found"
  
  // ตรวจสอบว่ามีสูตรหรือไม่
  if (list.length === 0) {
    // ถ้าไม่มีสูตรเลย
    container.innerHTML = ""; 
    // ลบการ์ดทั้งหมด
    
    noResults.style.display = "block"; 
    // แสดงข้อความ "No recipes found"
    
    return; 
    // หยุดทำงานฟังก์ชัน (ไม่ต้องทำขั้นตอนต่อไป)
  }
  
  // ถ้ามีสูตร
  noResults.style.display = "none"; 
  // ซ่อนข้อความ "No recipes found"
  
  container.innerHTML = list.map(r => `
    <div class="recipe-card" onclick="openDetail(${r.id})" title="${r.name_en} / ${r.name_th}">
      <img class="recipe-image" src="${r.image}" alt="${r.name_en}" />
      <div class="recipe-content">
        <div class="recipe-title">${r.name_en} <span style="font-weight:600; font-size:0.9rem; color:var(--text-medium)"> / ${r.name_th}</span></div>
        <div class="recipe-subtitle">${r.category} • ${r.time} min • ${r.difficulty}</div>
        <div class="recipe-description">${r.description}</div>
        <div style="margin-top:8px;"><button class="view-btn">View Recipe</button></div>
      </div>
    </div>
  `).join(""); 
  // สร้างการ์ดพร้อมแสดงหมวดหมู่ เวลา และความยาก
}

/* ===================== FILTER RECIPES (กรองสูตร) ===================== */
/* กรองสูตรตามคำค้นหาและหมวดหมู่ */
function filterRecipes() {
  // ดึงค่าจากช่องค้นหา
  const searchValue = document.getElementById("searchInput").value.toLowerCase(); 
  // value = ค่าในช่อง input
  // toLowerCase() = แปลงเป็นตัวพิมพ์เล็กทั้งหมด (เพื่อให้ค้นหาไม่สนใจตัวพิมพ์ใหญ่-เล็ก)
  
  // ดึงค่าจาก dropdown หมวดหมู่
  const categoryValue = document.getElementById("categoryFilter").value; 
  // value ของ <option> ที่เลือก
  
  // กรองสูตรที่ตรงตามเงื่อนไข
  const filtered = RECIPES.filter(recipe => {
    // filter() = สร้าง array ใหม่ที่มีแต่ตัวที่ตรงเงื่อนไข
    // recipe = แต่ละสูตรที่กำลังตรวจสอบ
    
    // เงื่อนไขที่ 1: ตรวจสอบคำค้นหา
    const matchSearch = searchValue === "" || 
      // ถ้าไม่ได้พิมพ์อะไร (string ว่าง) = ตรงเงื่อนไข (แสดงทั้งหมด)
      // || = หรือ (ถ้าเงื่อนไขใดเงื่อนไขหนึ่งเป็นจริง = ผลลัพธ์เป็นจริง)
      
      recipe.name_en.toLowerCase().includes(searchValue) ||
      // includes() = ตรวจสอบว่ามีคำนี้อยู่ใน string หรือไม่
      // ค้นหาจากชื่อภาษาอังกฤษ
      
      recipe.name_th.includes(searchValue) ||
      // ค้นหาจากชื่อภาษาไทย (ไม่ต้อง toLowerCase เพราะภาษาไทยไม่มีตัวพิมพ์ใหญ่-เล็ก)
      
      recipe.ingredients.some(ing => ing.toLowerCase().includes(searchValue));
      // some() = ตรวจสอบว่ามีอย่างน้อย 1 ตัวที่ตรงเงื่อนไขหรือไม่
      // ing = แต่ละส่วนผสม
      // ค้นหาจากส่วนผสม
    
    // เงื่อนไขที่ 2: ตรวจสอบหมวดหมู่
    const matchCategory = categoryValue === "" || recipe.category === categoryValue;
    // ถ้าไม่ได้เลือกหมวดหมู่ ("" = All Categories) หรือ หมวดหมู่ตรงกับที่เลือก
    
    // ต้องตรงทั้งสองเงื่อนไข
    return matchSearch && matchCategory;
    // && = และ (ทั้งสองเงื่อนไขต้องเป็นจริง)
    // return true = เก็บสูตรนี้ไว้
    // return false = ไม่เอาสูตรนี้
  });
  
  // แสดงผลลัพธ์
  renderRecipes(filtered); 
  // ส่งสูตรที่กรองแล้วไปแสดง
}

/* ===================== OPEN DETAIL (เปิดหน้ารายละเอียด) ===================== */
/* เปิดหน้ารายละเอียดสูตรอาหาร */
function openDetail(id) {
  // id = รหัสของสูตรที่ต้องการเปิด
  
  const recipe = RECIPES.find(r => r.id === id);
  // find() = หาตัวแรกที่ตรงเงื่อนไข
  // r => r.id === id = เงื่อนไข: หาสูตรที่มี id ตรงกับ parameter
  // คืนค่า: object ของสูตร หรือ undefined (ถ้าไม่เจอ)
  
  if (!recipe) return; 
  // ถ้าไม่เจอสูตร (recipe = undefined)
  // ! = NOT (กลับค่า: false กลายเป็น true)
  // หยุดทำงานฟังก์ชัน
  
  currentRecipeId = id; 
  // เก็บ ID ไว้ในตัวแปร global (อาจใช้ในอนาคต)
  
  const detailCard = document.getElementById("detailCard"); 
  // หากล่อง div ที่จะใส่รายละเอียด
  
  // สร้าง HTML รายละเอียดสูตร
  detailCard.innerHTML = `
    <div class="detail-header">
      <!-- ส่วนบน: รูป + ข้อมูลพื้นฐาน -->
      <div>
        <img class="detail-image" src="${recipe.image}" alt="${recipe.name_en}" />
      </div>
      <div>
        <h2 class="detail-title">${recipe.name_en}</h2>
        <p class="detail-sub">${recipe.name_th}</p>
        <div class="recipe-tags">
          <span class="tag">${recipe.category}</span>
          <span class="tag">⏱️ ${recipe.time} min</span>
          <span class="tag">📊 ${recipe.difficulty}</span>
        </div>
        <p style="margin-top:1rem; color:var(--text-medium); line-height:1.6;">${recipe.description}</p>
      </div>
    </div>
    
    <div style="margin-top:2rem;">
      <!-- ส่วนผสม -->
      <h3 style="color:var(--primary); margin-bottom:1rem; font-size:1.5rem;">🥘 Ingredients</h3>
      <div class="ingredients-list">
        ${recipe.ingredients.map(ing => `<div class="ingredient-item">${ing}</div>`).join("")}
        <!-- map แต่ละส่วนผสมเป็น div แล้ว join รวมกัน -->
      </div>
    </div>
    
    <div style="margin-top:2rem;">
      <!-- วิธีทำ -->
      <h3 style="color:var(--primary); margin-bottom:1rem; font-size:1.5rem;">👨‍🍳 Instructions</h3>
      <div class="steps-list">
        ${recipe.steps.map((step, idx) => `
          <div class="step-item">
            <strong style="color:var(--green);">Step ${idx + 1}:</strong> ${step}
          </div>
        `).join("")}
        <!-- map แต่ละขั้นตอนพร้อมเลขขั้นตอน (idx เริ่มจาก 0 เลย +1) -->
      </div>
    </div>
  `;
  
  navigateTo("detail"); 
  // เปลี่ยนไปหน้า detail
}

/* ===================== NAVIGATE BACK (ย้อนกลับ) ===================== */
/* ย้อนกลับจากหน้ารายละเอียดไปหน้ารายการสูตร */
function navigateBack() {
  navigateTo("recipes"); 
  // เรียกฟังก์ชัน navigateTo ไปหน้า recipes
}

/* ===================== SUBMIT ADD RECIPE (เพิ่มสูตรใหม่) ===================== */
/* ฟังก์ชันจัดการเมื่อกดส่งฟอร์มเพิ่มสูตร */
function submitAddRecipe(event) {
  event.preventDefault(); 
  // ยกเลิกพฤติกรรมเริ่มต้นของฟอร์ม (ไม่ให้รีโหลดหน้า)
  // preventDefault = Prevent Default = ป้องกันพฤติกรรมเริ่มต้น
  
  const form = event.target; 
  // event.target = element ที่เรียกฟังก์ชัน (ในกรณีนี้คือ <form>)
  
  const formData = new FormData(form); 
  // FormData = object พิเศษสำหรับดึงข้อมูลจากฟอร์ม
  // สามารถดึงข้อมูลจาก input ที่มี attribute "name"
  
  // สร้าง object สูตรใหม่
  const newRecipe = {
    id: RECIPES.length + 1, 
    // ID ใหม่ = จำนวนสูตรเดิม + 1
    
    name_en: formData.get("name_en"), 
    // get("name_en") = ดึงค่าจาก <input name="name_en">
    
    name_th: formData.get("name_th") || formData.get("name_en"), 
    // || = OR = ถ้าไม่กรอกชื่อไทย ให้ใช้ชื่ออังกฤษแทน
    
    category: formData.get("category"),
    image: formData.get("image"),
    description: formData.get("description"),
    
    ingredients: formData.get("ingredients").split("\n").filter(i => i.trim()), 
    // split("\n") = แยก string ด้วยขึ้นบรรทัดใหม่ (\n) เป็น array
    // filter(i => i.trim()) = กรองเอาเฉพาะบรรทัดที่ไม่ว่างเปล่า
    // trim() = ตัดช่องว่างหน้าหลังออก
    
    steps: formData.get("steps").split("\n").filter(s => s.trim()), 
    // เหมือนกับ ingredients
    
    time: parseInt(formData.get("time")), 
    // parseInt() = แปลง string เป็น integer (จำนวนเต็ม)
    
    difficulty: formData.get("difficulty")
  };
  
  RECIPES.push(newRecipe); 
  // push() = เพิ่ม element เข้าไปท้าย array
  
  // แสดงข้อความสำเร็จ
  showSuccessMessage("Recipe added successfully! 🎉");
  
  // รีเซ็ตฟอร์ม
  form.reset(); 
  // reset() = ลบข้อมูลในฟอร์มทั้งหมด (กลับสู่ค่าเริ่มต้น)
  
  // อัพเดทการแสดงผล
  renderFeatured(); 
  // อัพเดทสูตรเด่น (อาจมีสูตรใหม่เข้ามา)
  
  renderHomePreview(); 
  // อัพเดทหน้าแรก
  
  renderRecipes(RECIPES); 
  // อัพเดทหน้ารายการสูตรทั้งหมด
  
  // รอ 1.5 วินาที แล้วไปหน้า recipes
  setTimeout(() => {
    // setTimeout = เรียกฟังก์ชันหลังจากผ่านเวลาที่กำหนด
    navigateTo("recipes");
  }, 1500); 
  // 1500 มิลลิวินาที = 1.5 วินาที
}

/* ===================== SHOW SUCCESS MESSAGE (แสดงข้อความสำเร็จ) ===================== */
/* แสดงข้อความแจ้งเตือนชั่วคราว */
function showSuccessMessage(message) {
  const successDiv = document.createElement("div"); 
  // createElement() = สร้าง element ใหม่ (ยังไม่ได้ใส่ในหน้าเว็บ)
  
  successDiv.className = "success-message"; 
  // เพิ่ม class (เพื่อใช้ CSS)
  
  successDiv.textContent = message; 
  // textContent = ใส่ข้อความใน element
  
  document.body.appendChild(successDiv); 
  // appendChild() = เพิ่ม element เข้าไปใน <body> (ทำให้มองเห็นบนหน้าเว็บ)
  
  // ลบข้อความออกหลัง 3 วินาที
  setTimeout(() => {
    successDiv.remove(); 
    // remove() = ลบ element ออกจากหน้าเว็บ
  }, 3000); 
  // 3000 มิลลิวินาที = 3 วินาที
}

/* ===================== VISITOR COUNTER (นับผู้เข้าชม) ===================== */
/* นับจำนวนผู้เข้าชมและแสดงผล */
window.addEventListener("DOMContentLoaded", function() {
  // window = object หลักของเบราว์เซอร์
  // DOMContentLoaded = event ที่เกิดเมื่อ HTML โหลดเสร็จ
  
  let count = localStorage.getItem("visitorCount") || 0; 
  // localStorage = พื้นที่เก็บข้อมูลในเบราว์เซอร์ (ไม่หายแม้ปิดแท็บ)
  // getItem("key") = ดึงข้อมูลที่เก็บไว้
  // || 0 = ถ้าไม่มีข้อมูล (null) ให้ใช้ค่า 0 แทน
  
  count++; 
  // ++ = เพิ่มค่า 1 (count = count + 1)
  
  localStorage.setItem("visitorCount", count); 
  // setItem("key", value) = เก็บข้อมูล
  // เก็บค่าใหม่ทับค่าเดิม
  
  document.getElementById("visitor-count").textContent = count; 
  // แสดงตัวเลขบนหน้าเว็บ
});

/* ===================== CONTACT FORM (ฟอร์มติดต่อ) ===================== */
/* จัดการฟอร์มติดต่อ - ทำความสะอาดข้อมูลและส่งอีเมล */
document.getElementById("contactForm")?.addEventListener("submit", function(e) {
  // ? = Optional chaining = ถ้า element ไม่มี (null) ก็ไม่ error
  // ป้องกัน error ในหน้าที่ไม่มีฟอร์มติดต่อ
  
  e.preventDefault(); 
  // ยกเลิกการส่งฟอร์มปกติ
  
  // ดึงค่าจากฟอร์ม
  const name = document.getElementById("name").value.trim(); 
  // trim() = ตัดช่องว่างหน้าหลัง
  
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // ฟังก์ชันทำความสะอาดข้อมูล (ป้องกัน XSS Attack)
  const sanitize = (str) => str.replace(/[<>]/g, ""); 
  // replace(/[<>]/g, "") = แทนที่เครื่องหมาย < และ > ด้วย string ว่าง (ลบออก)
  // /[<>]/g = Regular Expression
  // [] = ตัวอักษรใดตัวหนึ่งใน []
  // g = global = ทั้งหมด (ไม่ใช่แค่ตัวแรก)
  // ทำไมต้องลบ < > ? เพราะใช้สร้าง HTML tag ได้ (อันตราย)

  // ทำความสะอาดข้อมูลทั้งหมด
  const cleanName = sanitize(name);
  const cleanEmail = sanitize(email);
  const cleanMessage = sanitize(message);

  // ตรวจสอบว่ากรอกครบหรือไม่
  if (!cleanName || !cleanEmail || !cleanMessage) {
    // ! = NOT = ถ้าเป็น string ว่าง ("")
    alert("Please fill in all fields!"); 
    // alert() = แสดง popup แจ้งเตือน
    return; 
    // หยุดทำงาน
  }

  // เปิดโปรแกรมอีเมลของผู้ใช้
  window.location.href = `mailto:${cleanEmail}?subject=Message from ${encodeURIComponent(cleanName)}&body=${encodeURIComponent(cleanMessage)}`;
  // mailto: = protocol สำหรับส่งอีเมล
  // ?subject= = หัวข้ออีเมล
  // &body= = เนื้อหาอีเมล
  // encodeURIComponent() = แปลง string ให้ใช้ใน URL ได้ (เช่น เว้นวรรคเป็น %20)
  
  this.reset(); 
  // this = ฟอร์ม
  // รีเซ็ตฟอร์ม
});

/* ===================== IMAGE CAROUSEL (สไลด์โชว์รูป)*/
 //===== FADE-IN / OUT IMAGE CAROUSEL =====
 
document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll(".carousel img");
  let index = 0;

  function showSlide() {
    slides.forEach((img, i) => {
      img.classList.remove("active");
      if (i === index) img.classList.add("active");
    });
    index = (index + 1) % slides.length;
  }

  showSlide(); // show first image immediately
  setInterval(showSlide, 4000); // every 4 seconds
});