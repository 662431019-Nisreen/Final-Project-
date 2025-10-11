/* ===================== Data: 20 recipes ===================== */
const RECIPES = [
  {
    id: 1,
    name_en: "Shrimp Fried Rice",
    name_th: "ข้าวผัดกุ้ง",
    category: "Savory",
    image: "https://fit-d.com/image_webp/f?src=./uploads/food/596bdcf545fee3c44bfdc393b9b01fc6.jpg",
    description: "Classic stir-fried rice with juicy shrimp and scallions.",
    ingredients: [
      "ข้าวสวย (หอมมะลิ) 400 กรัม",
      "กุ้ง 300 กรัม",
      "ไข่ 3 ฟอง",
      "กระเทียม 15 กรัม",
      "ต้นหอม 20 กรัม",
      "ซอสปรุงรสฝาเขียว 1 2/3 ช้อนโต๊ะ",
      "พริกไทย 1/2 ช้อนชา"
    ],
    steps: [
      "นำกุ้งมาล้างทำความสะอาด และผ่าเส้นหลังให้เรียบร้อย พักไว้",
      "ตั้งกระทะ เทน้ำมันลงไป พอกระทะเริ่มร้อน ใส่กระเทียมสับลงไป ผัดจนกระเทียมออกกลิ่นหอม",
      "จากนั้นใช้ไฟแรง ใส่กุ้งลงไป ผัดให้พอออกสีส้ม แต่ยังไม่ต้องสุกมาก ตามด้วยไข่ไก่ รอให้ไข่เซตตัว คนให้เข้ากัน",
      "ตามด้วยข้าวหอมมะลิ เปิดไฟแรง พอผัดจนเข้ากันดี ปรุงรสด้วย ซอสปรุงรสฝาเขียว พริกไทย",
      "ผัดจนเข้ากันดี ตามด้วยต้นหอมซอย ผัดต่ออีกเล็กน้อย ปิดเตาพร้อมเสิร์ฟ"
    ],
    time: 25,
    difficulty: "Easy"
  },
  {
    id: 2,
    name_en: "Green Curry Chicken",
    name_th: "แกงเขียวหวานไก่",
    category: "Savory",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToy0qTTchQ8eOKSSYHkgAcRSYnhU69i_MIIA&s",
    description: "Spicy Thai green curry with tender chicken and basil.",
    ingredients: [
      "เนื้อไก่ (หั่นชิ้นพอดีคำ) 400 กรัม",
      "หัวกะทิ 200 มิลลิลิตร",
      "หางกะทิ 400 มิลลิลิตร",
      "พริกแกงเขียวหวาน 3 ช้อนโต๊ะ",
      "มะเขือเปราะ (ผ่าสี่) 5 ลูก",
      "มะเขือพวง 2 ช้อนโต๊ะ",
      "ใบโหระพา 1 กำมือ",
      "พริกชี้ฟ้าแดง (หั่นเฉียง) 2 เม็ด",
      "น้ำปลา 2 ช้อนโต๊ะ",
      "น้ำตาลปี๊บ 1 ช้อนโต๊ะ",
      "น้ำมันพืช 1 ช้อนโต๊ะ"
    ],
    steps: [
      "ตั้งหม้อ ใช้ไฟกลาง ใส่น้ำมันพืชลงไปเล็กน้อย แล้วใส่พริกแกงเขียวหวานลงไปผัดจนหอม",
      "เติมหัวกะทิครึ่งหนึ่งลงไป ผัดให้แตกมันและหอมมากขึ้น",
      "ใส่เนื้อไก่ลงไป ผัดให้เข้ากับพริกแกงจนเนื้อไก่เริ่มสุก",
      "เติมหางกะทิที่เหลือลงไป เคี่ยวจนเดือด",
      "ใส่มะเขือเปราะและมะเขือพวง เคี่ยวต่อจนผักเริ่มนิ่ม",
      "ปรุงรสด้วยน้ำปลาและน้ำตาลปี๊บ คนให้เข้ากัน",
      "เมื่อไก่และมะเขือสุกดี ใส่ใบโหระพาและพริกชี้ฟ้าแดงลงไป ปิดไฟทันที",
      "ตักใส่ชาม พร้อมเสิร์ฟคู่ข้าวสวยร้อน ๆ"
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
      "เส้นจันท์ (หรือเส้นเล็กแห้ง) 200 กรัม",
      "กุ้งสด (ปอกเปลือกผ่าหลัง) 200 กรัม",
      "เต้าหู้เหลือง (หั่นเต๋าเล็ก) 50 กรัม",
      "ไข่ไก่ 2 ฟอง",
      "ถั่วงอก 100 กรัม",
      "กุยช่าย (หั่นท่อน) 30 กรัม",
      "หัวไชโป๊วหวาน 1 ช้อนโต๊ะ",
      "ถั่วลิสงคั่วบด 2 ช้อนโต๊ะ"
    ],
    steps: [
      "แช่เส้นจันท์ในน้ำให้นิ่มประมาณ 20 นาที แล้วสะเด็ดน้ำ พักไว้",
      "ตั้งกระทะ ใช้ไฟกลาง ใส่น้ำมันพืชลงไป ใส่เต้าหู้เหลืองและหัวไชโป๊วลงผัดจนหอม",
      "ใส่กุ้งสดลงผัดจนเริ่มสุก จากนั้นดันวัตถุดิบไปข้างกระทะ ตอกไข่ลงไป คนให้ไข่สุก",
      "ใส่เส้นจันท์ลงไป ผัดให้เส้นนุ่มและซึมซอส",
      "เมื่อเส้นสุกและปรุงรสเข้ากันดี ใส่ถั่วงอกและกุยช่าย ผัดเร็ว ๆ พอเข้ากัน แล้วปิดไฟ",
      "ตักใส่จาน โรยถั่วลิสงคั่วบด เสิร์ฟพร้อมมะนาวและเครื่องเคียงตามชอบ"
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
      "กุ้งสด (ขนาดกลาง) 300 กรัม",
      "ตะไคร้ (หั่นท่อนบุบพอแตก) 2 ต้น",
      "ใบมะกรูด 5 ใบ",
      "ข่า (หั่นแว่น) 5 แว่น",
      "เห็ดฟาง (ผ่าครึ่ง) 100 กรัม",
      "น้ำเปล่า 500 มิลลิลิตร"
    ],
    steps: [
      "ต้มน้ำให้เดือด ใส่ตะไคร้ ข่า และใบมะกรูดลงไปต้มให้มีกลิ่นหอม",
      "ใส่เห็ดฟางลงไป ต้มจนเริ่มสุก",
      "ตามด้วยกุ้งสด ต้มจนกุ้งเปลี่ยนเป็นสีส้ม",
      "ปรุงรสด้วยน้ำปลา และน้ำพริกเผา คนให้เข้ากัน",
      "ปิดไฟก่อน แล้วค่อยใส่น้ำมะนาว คนเบา ๆ",
      "โรยผักชีฝรั่ง ตักใส่ชาม พร้อมเสิร์ฟร้อน ๆ"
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
      "เนื้อไก่สับ 300 กรัม",
      "กระเทียม 10 กลีบ",
      "พริกแดงจินดา 10 เม็ด",
      "น้ำปลา 1 ช้อนโต๊ะ",
      "ซีอิ๊วขาว 1 ช้อนโต๊ะ",
      "ใบกะเพรา 1 ถ้วยมือ"
    ],
    steps: [
      "โขลกพริกแดงและกระเทียมให้หยาบ พักไว้",
      "ตั้งกระทะ ใช้ไฟกลาง ใส่น้ำมันพืชลงไป",
      "ใส่พริกกระเทียมที่โขลกไว้ลงผัดจนหอม",
      "ใส่เนื้อไก่สับลงไป ผัดให้สุกทั่ว",
      "ปรุงรสด้วยน้ำปลา ซีอิ๊วขาว ผัดให้เข้ากัน",
      "ใส่ใบกะเพราลงไป ผัดเร็ว ๆ จนใบกะเพราสลด",
      "ปิดไฟ ตักใส่จาน เสิร์ฟคู่ไข่ดาวและข้าวสวยร้อน ๆ"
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
      "ข้าวเหนียวเขี้ยวงู 300 กรัม",
      "หัวกะทิ 250 มิลลิลิตร",
      "เกลือ 1/2 ช้อนชา",
      "น้ำตาลทราย 100 กรัม",
      "มะม่วงสุก (หั่นชิ้น) 2 ลูก"
    ],
    steps: [
      "ล้างข้าวเหนียวให้สะอาด แช่น้ำอย่างน้อย 3 ชั่วโมง",
      "นึ่งข้าวเหนียวประมาณ 25–30 นาที จนสุกดี",
      "ตั้งหม้อ ใส่หัวกะทิ น้ำตาลทราย และเกลือ คนให้ละลายเข้ากัน",
      "เมื่อข้าวเหนียวสุก นำมาคลุกกับน้ำกะทิที่เตรียมไว้",
      "จัดเสิร์ฟโดยตักข้าวเหนียวใส่จาน วางมะม่วงสุกหั่นข้าง ๆ"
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
      "แป้งสาลีอเนกประสงค์ 200 กรัม",
      "น้ำตาลทราย 50 กรัม",
      "ผงฟู 2 ช้อนชา",
      "กะทิ 200 มิลลิลิตร",
      "ไข่ไก่ 2 ฟอง"
    ],
    steps: [
      "ร่อนแป้งสาลี ผงฟู และเกลือเข้าด้วยกัน",
      "ผสมไข่ไก่กับกะทิเข้าด้วยกัน",
      "เทส่วนผสมของของเหลวลงในส่วนผสมแป้ง คนจนเนียน",
      "ตั้งกระทะ ใช้ไฟอ่อน ตักแป้งลงทอดเป็นแผ่นกลม",
      "จัดแพนเค้กใส่จาน ราดน้ำผึ้งหรือไซรัป"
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
      "ช็อกโกแลตดำ 150 กรัม",
      "วิปปิ้งครีม 250 มิลลิลิตร",
      "ไข่ไก่ 3 ฟอง",
      "น้ำตาลทราย 50 กรัม"
    ],
    steps: [
      "ละลายช็อกโกแลตกับเนยจืด พักไว้ให้เย็น",
      "ตีวิปปิ้งครีมจนตั้งยอดอ่อน พักไว้",
      "ตีไข่แดงกับน้ำตาลจนขึ้นฟูและขาวครีม",
      "นำช็อกโกแลตละลายมาผสมกับไข่แดงทีละน้อย",
      "ค่อย ๆ ใส่วิปปิ้งครีมลงไปผสมเบา ๆ",
      "ตักใส่ถ้วย แช่เย็นอย่างน้อย 2–3 ชั่วโมง"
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
      "ใบชาไทย 2 ช้อนโต๊ะ",
      "น้ำร้อน 200 มิลลิลิตร",
      "น้ำตาลทราย 2–3 ช้อนโต๊ะ",
      "นมข้นหวาน 3 ช้อนโต๊ะ",
      "น้ำแข็ง"
    ],
    steps: [
      "ชงใบชาไทยกับน้ำร้อนประมาณ 3–5 นาที",
      "กรองเอาแต่น้ำชา ใส่น้ำตาลทราย",
      "รอให้น้ำชาเย็น",
      "ใส่น้ำแข็งลงในแก้ว ตามด้วยนมข้นหวาน",
      "เทน้ำชาเย็นลงไปคนให้เข้ากัน"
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
      "ตะไคร้สด 5 ต้น",
      "น้ำเปล่า 1 ลิตร",
      "น้ำตาลทราย 3–4 ช้อนโต๊ะ",
      "น้ำแข็ง"
    ],
    steps: [
      "ล้างตะไคร้ให้สะอาดแล้วหั่นท่อนบุบเล็กน้อย",
      "ต้มน้ำเปล่าให้เดือด ใส่ตะไคร้ลงไป ต้มประมาณ 10–15 นาที",
      "กรองเอาแต่น้ำตะไคร้ ใส่น้ำตาลทราย",
      "รอให้เย็น ใส่น้ำแข็งก่อนเสิร์ฟ"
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
      "เนื้อวัวหั่นชิ้น 400 กรัม",
      "หัวกะทิ 200 มิลลิลิตร",
      "หางกะทิ 400 มิลลิลิตร",
      "พริกแกงมัสมั่น 3–4 ช้อนโต๊ะ",
      "มันฝรั่ง 2 ลูก"
    ],
    steps: [
      "ตั้งหม้อ ผัดพริกแกงมัสมั่นจนหอม",
      "ใส่หัวกะทิลงไป ผัดจนแตกมัน",
      "ใส่เนื้อวัวลงไป ผัดจนเนื้อเริ่มสุก",
      "เติมหางกะทิ มันฝรั่ง เคี่ยวจนเนื้อนุ่ม",
      "ปรุงรสด้วยน้ำตาลปี๊บและน้ำปลา"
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
      "มะละกอดิบ 1 ผล",
      "ถั่วฝักยาว 5–6 ฝัก",
      "มะเขือเทศ 2 ลูก",
      "พริกขี้หนู 5–10 เม็ด",
      "น้ำปลา น้ำมะนาว น้ำตาล"
    ],
    steps: [
      "โขลกพริกขี้หนูและกระเทียมให้พอหยาบ",
      "ใส่มะเขือเทศและถั่วฝักยาว โขลกเบา ๆ",
      "ใส่มะละกอขูดลงไป คลุกให้เข้ากัน",
      "ปรุงรสด้วยน้ำปลา น้ำมะนาว น้ำตาล",
      "ตักใส่จาน พร้อมเสิร์ฟ"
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
      "เนื้อไก่ 300 กรัม",
      "หัวกะทิ 200 มิลลิลิตร",
      "ข่า 5–6 แว่น",
      "ตะไคร้ 2 ต้น",
      "ใบมะกรูด 5 ใบ"
    ],
    steps: [
      "ตั้งหม้อ ใส่กะทิให้อุ่น",
      "ใส่ข่า ตะไคร้ ใบมะกรูด ต้มให้หอม",
      "ใส่เนื้อไก่ลงไป ต้มจนสุก",
      "ปรุงรสด้วยน้ำปลา",
      "ปิดไฟก่อนใส่น้ำมะนาว"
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
      "กล้วยน้ำว้าสุก 4–5 ผล",
      "แป้งสาลี 100 กรัม",
      "แป้งข้าวเจ้า 50 กรัม",
      "น้ำตาล น้ำกะทิ"
    ],
    steps: [
      "ผสมแป้งสาลี แป้งข้าวเจ้า น้ำตาล และเกลือเข้าด้วยกัน",
      "เติมน้ำกะทิลงไป คนจนแป้งเนียน",
      "อุ่นน้ำมันในกระทะ",
      "นำกล้วยชุบแป้งให้ทั่ว แล้วใส่ลงทอดจนสีทอง",
      "ตักขึ้นพักให้สะเด็ดน้ำมัน พร้อมเสิร์ฟ"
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
      "กาแฟสำเร็จรูป 2 ช้อนชา",
      "น้ำร้อน 100 มิลลิลิตร",
      "น้ำตาลทราย 2–3 ช้อนโต๊ะ",
      "นมสด 50–100 มิลลิลิตร",
      "น้ำแข็ง"
    ],
    steps: [
      "ชงกาแฟกับน้ำร้อนให้เข้มข้น",
      "เติมน้ำตาลลงไป คนให้ละลาย",
      "เตรียมแก้วใส่น้ำแข็งบด",
      "เทกาแฟชงลงไป ตามด้วยนมสด คนเบา ๆ",
      "พร้อมเสิร์ฟทันที"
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
      "ปลาทับทิม 1 ตัว (500 กรัม)",
      "ตะไคร้ 2 ต้น",
      "ใบมะกรูด 5 ใบ",
      "ข่า 5 แว่น",
      "กระเทียม 5 กลีบ"
    ],
    steps: [
      "สับสมุนไพรคลุกกับเกลือและพริกไทย",
      "ยัดสมุนไพรลงในตัวปลา",
      "ทาน้ำมันพืชที่ตัวปลา",
      "ย่างปลาบนเตาถ่านประมาณ 15–20 นาทีต่อด้าน",
      "จัดปลาย่างใส่จาน ราดน้ำมะนาว"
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
      "กะทิ 400 มิลลิลิตร",
      "น้ำตาลทราย 100 กรัม",
      "ไข่แดง 4 ฟอง",
      "เนื้อมะพร้าวขูด 100 กรัม"
    ],
    steps: [
      "อุ่นกะทิในหม้อจนร้อนเล็กน้อย",
      "ตีไข่แดงกับน้ำตาลจนเนียน",
      "ค่อย ๆ เทกะทิร้อนลงในไข่แดง",
      "เทกลับลงหม้อ คนจนข้นเป็นคัสตาร์ด",
      "ใส่เนื้อมะพร้าวขูด คนให้เข้ากัน",
      "แช่ช่องฟรีซ 4–6 ชั่วโมงจนแข็ง"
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
      "ผงไมโล 4 ช้อนโต๊ะ",
      "น้ำร้อน 50 มิลลิลิตร",
      "นมสด 200 มิลลิลิตร",
      "น้ำแข็งบด"
    ],
    steps: [
      "ชงผงไมโล 2 ช้อนโต๊ะกับน้ำร้อน",
      "เตรียมแก้วใส่น้ำแข็งบด",
      "เทนมสดลงไป ตามด้วยไมโลที่ชงไว้",
      "โรยผงไมโลหนา ๆ ด้านบนเป็นรูปภูเขาไฟ",
      "พร้อมเสิร์ฟทันที"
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
      "แผ่นปอเปี๊ยะ 10 แผ่น",
      "เนื้อไก่สับ 200 กรัม",
      "แครอทขูด 50 กรัม",
      "เห็ดหอม 5–6 ดอก",
      "วุ้นเส้น 50 กรัม"
    ],
    steps: [
      "ผสมเนื้อไก่สับ แครอท เห็ดหอม วุ้นเส้นเข้าด้วยกัน",
      "วางไส้ลงบนแผ่นปอเปี๊ยะ ม้วนให้เรียบร้อย",
      "ตั้งกระทะ ใส่น้ำมันพืช",
      "นำปอเปี๊ยะลงทอดจนสีทองและกรอบ",
      "ตักขึ้นพักให้สะเด็ดน้ำมัน เสิร์ฟร้อน ๆ"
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
      "ถั่วเขียวผิวดำ 200 กรัม",
      "น้ำตาลปี๊บ 150 กรัม",
      "กะทิ 400 มิลลิลิตร",
      "ไข่ไก่ 3 ฟอง",
      "ใบเตย 2–3 ใบ"
    ],
    steps: [
      "บดถั่วเขียวให้ละเอียด พักไว้",
      "ผสมกะทิกับน้ำตาลปี๊บและเกลือ ต้มพออุ่น",
      "ตีไข่ไก่ แล้วเทน้ำกะทิลงไป คนเบา ๆ",
      "ผสมถั่วเขียวบดเข้ากับส่วนผสมกะทิและไข่",
      "เทใส่พิมพ์สำหรับนึ่ง",
      "นึ่งในน้ำเดือดประมาณ 25–30 นาทีจนสุก",
      "พักให้เย็นก่อนเสิร์ฟ"
    ],
    time: 90,
    difficulty: "Medium"
  }
];

/* ===================== App Logic ===================== */
let currentRecipeId = null;

document.addEventListener("DOMContentLoaded", () => {
  renderFeatured();
  renderHomePreview();
  renderRecipes(RECIPES);
});

function navigateTo(page) {
  document.querySelectorAll(".page-content").forEach(p => p.classList.remove("active"));
  document.getElementById(page).classList.add("active");

  document.querySelectorAll(".nav-link").forEach(link => link.classList.remove("active"));
  const targetLink = document.querySelector(`.nav-link[onclick*="${page}"]`);
  if (targetLink) targetLink.classList.add("active");

  document.getElementById("navMenu").classList.remove("active");

  if (page === "recipes") {
    filterRecipes();
  }
}

function toggleMobileMenu() {
  document.getElementById("navMenu").classList.toggle("active");
}

/* Render featured (first 4) */
function renderFeatured() {
  const featured = RECIPES.slice(0, 4);
  const container = document.getElementById("featuredRecipes");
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
}

/* Render small preview on home (first 8) */
function renderHomePreview() {
  const sample = RECIPES.slice(0, 8);
  const container = document.getElementById("homeRecipesGrid");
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
}

/* Render the recipes grid */
function renderRecipes(list) {
  const container = document.getElementById("recipesGrid");
  const noResults = document.getElementById("noResults");
  
  if (list.length === 0) {
    container.innerHTML = "";
    noResults.style.display = "block";
    return;
  }
  
  noResults.style.display = "none";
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
}

/* Filter recipes based on search and category */
function filterRecipes() {
  const searchValue = document.getElementById("searchInput").value.toLowerCase();
  const categoryValue = document.getElementById("categoryFilter").value;
  
  const filtered = RECIPES.filter(recipe => {
    const matchSearch = searchValue === "" || 
      recipe.name_en.toLowerCase().includes(searchValue) ||
      recipe.name_th.includes(searchValue) ||
      recipe.ingredients.some(ing => ing.toLowerCase().includes(searchValue));
    
    const matchCategory = categoryValue === "" || recipe.category === categoryValue;
    
    return matchSearch && matchCategory;
  });
  
  renderRecipes(filtered);
}

/* Open detail page */
function openDetail(id) {
  const recipe = RECIPES.find(r => r.id === id);
  if (!recipe) return;
  
  currentRecipeId = id;
  
  const detailCard = document.getElementById("detailCard");
  detailCard.innerHTML = `
    <div class="detail-header">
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
      <h3 style="color:var(--primary); margin-bottom:1rem; font-size:1.5rem;">🥘 Ingredients</h3>
      <div class="ingredients-list">
        ${recipe.ingredients.map(ing => `<div class="ingredient-item">${ing}</div>`).join("")}
      </div>
    </div>
    
    <div style="margin-top:2rem;">
      <h3 style="color:var(--primary); margin-bottom:1rem; font-size:1.5rem;">👨‍🍳 Instructions</h3>
      <div class="steps-list">
        ${recipe.steps.map((step, idx) => `
          <div class="step-item">
            <strong style="color:var(--green);">Step ${idx + 1}:</strong> ${step}
          </div>
        `).join("")}
      </div>
    </div>
  `;
  
  navigateTo("detail");
}

/* Navigate back from detail page */
function navigateBack() {
  navigateTo("recipes");
}

/* Submit new recipe */
function submitAddRecipe(event) {
  event.preventDefault();
  
  const form = event.target;
  const formData = new FormData(form);
  
  const newRecipe = {
    id: RECIPES.length + 1,
    name_en: formData.get("name_en"),
    name_th: formData.get("name_th") || formData.get("name_en"),
    category: formData.get("category"),
    image: formData.get("image"),
    description: formData.get("description"),
    ingredients: formData.get("ingredients").split("\n").filter(i => i.trim()),
    steps: formData.get("steps").split("\n").filter(s => s.trim()),
    time: parseInt(formData.get("time")),
    difficulty: formData.get("difficulty")
  };
  
  RECIPES.push(newRecipe);
  
  // Show success message
  showSuccessMessage("Recipe added successfully! 🎉");
  
  // Reset form
  form.reset();
  
  // Update displays
  renderFeatured();
  renderHomePreview();
  renderRecipes(RECIPES);
  
  // Navigate to recipes page after a short delay
  setTimeout(() => {
    navigateTo("recipes");
  }, 1500);
}

/* Show success message */
function showSuccessMessage(message) {
  const successDiv = document.createElement("div");
  successDiv.className = "success-message";
  successDiv.textContent = message;
  document.body.appendChild(successDiv);
  
  setTimeout(() => {
    successDiv.remove();
  }, 3000);
}

// ===== Visitor Counter =====
window.addEventListener("DOMContentLoaded", function() {
  let count = localStorage.getItem("visitorCount") || 0;
  count++;
  localStorage.setItem("visitorCount", count);
  document.getElementById("visitor-count").textContent = count;
});
// ===== Contact Form Sanitization & Send =====
document.getElementById("contactForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const sanitize = (str) => str.replace(/[<>]/g, "");

  const cleanName = sanitize(name);
  const cleanEmail = sanitize(email);
  const cleanMessage = sanitize(message);

  if (!cleanName || !cleanEmail || !cleanMessage) {
    alert("Please fill in all fields!");
    return;
  }

  window.location.href = `mailto:${cleanEmail}?subject=Message from ${encodeURIComponent(cleanName)}&body=${encodeURIComponent(cleanMessage)}`;
  this.reset();
});
// ===== FADE-IN / OUT IMAGE CAROUSEL =====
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