const products = [
  {
    id: 0,
    name: "草莓雲朵蛋糕",
    category: "cake",
    price: 680,
    img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80",
    short: "新鮮草莓、香草鮮奶油與鬆軟海綿蛋糕。",
    desc: "使用新鮮草莓、低甜度香草鮮奶油與細緻海綿蛋糕製作，口感輕盈柔軟。",
    info: ["甜度：★★★☆☆", "適合：生日、派對、紀念日", "保存：冷藏 2 天"]
  },
  {
    id: 1,
    name: "莓果皇冠蛋糕",
    category: "cake",
    price: 780,
    img: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=80",
    short: "莓果與奶油交織出的華麗派對蛋糕。",
    desc: "以多種莓果裝飾，搭配綿密蛋糕體與清爽奶油，是視覺與味覺都華麗的招牌商品。",
    info: ["甜度：★★★★☆", "適合：派對主蛋糕", "特色：莓果香氣濃郁"]
  },
  {
    id: 2,
    name: "彩虹馬卡龍禮盒",
    category: "macaron",
    price: 520,
    img: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=900&q=80",
    short: "繽紛色彩與多種口味，送禮最受歡迎。",
    desc: "包含玫瑰、莓果、香草、檸檬、巧克力等口味，外酥內柔，包裝精緻。",
    info: ["甜度：★★★★☆", "適合：送禮、下午茶", "保存：冷藏約 5 天"]
  },
  {
    id: 3,
    name: "玫瑰荔枝馬卡龍",
    category: "macaron",
    price: 560,
    img: "https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=900&q=80",
    short: "玫瑰香氣與荔枝果香，優雅又夢幻。",
    desc: "花香調與果香調搭配，入口時香氣明顯，適合喜歡高級感甜點的人。",
    info: ["甜度：★★★☆☆", "適合：情人節、禮盒", "特色：香氣細緻"]
  },
  {
    id: 4,
    name: "香草雲朵水果塔",
    category: "tart",
    price: 260,
    img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
    short: "酥脆塔皮、香草卡士達與新鮮水果。",
    desc: "水果塔使用酥脆塔皮與香草卡士達，搭配當季水果，清爽不膩。",
    info: ["甜度：★★★☆☆", "適合：下午茶", "特色：水果清爽"]
  },
  {
    id: 5,
    name: "檸檬星光塔",
    category: "tart",
    price: 240,
    img: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=900&q=80",
    short: "清爽檸檬餡搭配輕盈蛋白霜。",
    desc: "酸甜平衡，搭配細緻蛋白霜，適合不喜歡過甜甜點的人。",
    info: ["甜度：★★☆☆☆", "適合：飯後甜點", "特色：清爽酸甜"]
  },
  {
    id: 6,
    name: "粉紅莓果氣泡飲",
    category: "drink",
    price: 160,
    img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=80",
    short: "莓果、氣泡與薄荷香氣，清爽繽紛。",
    desc: "莓果醬、氣泡水與薄荷點綴製作，顏色夢幻，適合搭配蛋糕與塔類。",
    info: ["甜度：★★☆☆☆", "適合：夏日、下午茶", "特色：清爽氣泡感"]
  },
  {
    id: 7,
    name: "夢幻香草奶昔",
    category: "drink",
    price: 180,
    img: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=900&q=80",
    short: "濃郁香草、鮮奶與淡淡糖霜香氣。",
    desc: "香草奶昔口感滑順濃郁，搭配甜點能讓整體幸福感更加完整。",
    info: ["甜度：★★★★☆", "適合：甜點搭配", "特色：奶香濃郁"]
  },
  {
    id: 8,
    name: "粉彩杯子蛋糕",
    category: "cake",
    price: 220,
    img: "https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=900&q=80",
    short: "可愛小巧，適合派對與分享。",
    desc: "多種奶油花裝飾，份量剛好，非常適合派對桌與拍照。",
    info: ["甜度：★★★☆☆", "適合：派對、兒童生日", "特色：造型可愛"]
  },
  {
    id: 9,
    name: "手工餅乾禮盒",
    category: "cookie",
    price: 450,
    img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80",
    short: "奶油香氣濃郁，適合送禮。",
    desc: "包含奶油餅乾、巧克力餅乾與莓果餅乾，包裝清新精緻。",
    info: ["甜度：★★★☆☆", "適合：節慶送禮", "特色：保存方便"]
  },
  {
    id: 10,
    name: "巧克力星球蛋糕",
    category: "cake",
    price: 720,
    img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
    short: "濃郁巧克力與柔軟蛋糕體。",
    desc: "使用濃郁可可與滑順巧克力醬，適合巧克力愛好者。",
    info: ["甜度：★★★★☆", "適合：生日、慶祝", "特色：巧克力香氣濃厚"]
  },
  {
    id: 11,
    name: "莓果千層酥",
    category: "cake",
    price: 320,
    img: "https://images.unsplash.com/photo-1464195244916-405fa0a82545?auto=format&fit=crop&w=900&q=80",
    short: "層層酥皮與莓果奶油。",
    desc: "千層酥皮搭配莓果奶油與糖霜，口感酥脆又細膩。",
    info: ["甜度：★★★☆☆", "適合：下午茶", "特色：層次感明顯"]
  },
  {
    id: 12,
    name: "焦糖布丁杯",
    category: "cake",
    price: 150,
    img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=80",
    short: "柔滑布丁與微苦焦糖。",
    desc: "布丁口感綿密，焦糖帶有微苦香氣，適合飯後享用。",
    info: ["甜度：★★★☆☆", "適合：飯後甜點", "特色：口感滑順"]
  },
  {
    id: 13,
    name: "夢幻甜點典藏禮盒",
    category: "gift",
    price: 1080,
    img: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=900&q=80",
    short: "集合馬卡龍、餅乾與迷你塔。",
    desc: "適合節慶、企業贈禮與重要紀念日，包裝高級有質感。",
    info: ["甜度：★★★☆☆", "適合：高級送禮", "特色：品項豐富"]
  }
];

const dineSets = {
  lunch: [
    {
      id: "lunchA",
      level: "中午套餐 A｜清爽入門",
      title: "陽光水果塔午間套餐",
      price: "NT$ 880",
      cover: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80",
      intro: "適合第一次來店內用的顧客，清爽、明亮、不厚重。",
      courses: [
        {
          name: "香草雲朵水果塔",
          img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
          desc: "酥脆塔皮搭配香草卡士達與當季水果，甜度輕盈，適合午間享用。"
        },
        {
          name: "莓果氣泡飲",
          img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=80",
          desc: "使用莓果醬、氣泡水與薄荷製作，酸甜清爽，讓甜點口感更明亮。"
        },
        {
          name: "迷你奶油餅乾盤",
          img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80",
          desc: "以奶油餅乾作為收尾，香氣溫和，適合搭配茶飲慢慢享用。"
        }
      ]
    },
    {
      id: "lunchB",
      level: "中午套餐 B｜人氣精選",
      title: "粉彩杯子蛋糕午茶套餐",
      price: "NT$ 1,080",
      cover: "https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=1200&q=80",
      intro: "視覺最繽紛的人氣午間套餐，適合朋友聚會與拍照。",
      courses: [
        {
          name: "粉彩杯子蛋糕三重奏",
          img: "https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=900&q=80",
          desc: "香草、莓果、巧克力三種口味，一次享受不同層次。"
        },
        {
          name: "玫瑰荔枝馬卡龍",
          img: "https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=900&q=80",
          desc: "帶有花香與果香的馬卡龍，入口細緻優雅。"
        },
        {
          name: "香草奶昔",
          img: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=900&q=80",
          desc: "濃郁香草與鮮奶融合，讓整份午茶更有幸福感。"
        }
      ]
    },
    {
      id: "lunchC",
      level: "中午套餐 C｜精緻典藏",
      title: "午間甜點珠寶盒套餐",
      price: "NT$ 1,380",
      cover: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=1200&q=80",
      intro: "中午時段最高級套餐，甜點種類豐富，像打開一盒珠寶。",
      courses: [
        {
          name: "彩虹馬卡龍精選盤",
          img: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=900&q=80",
          desc: "精選多種顏色與口味，視覺華麗，適合慢慢品嚐。"
        },
        {
          name: "莓果千層酥",
          img: "https://images.unsplash.com/photo-1464195244916-405fa0a82545?auto=format&fit=crop&w=900&q=80",
          desc: "酥皮層次分明，搭配莓果奶油，口感華麗卻不膩。"
        },
        {
          name: "花園茶飲組",
          img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=80",
          desc: "以花草茶搭配甜點，讓整體香氣更柔和。"
        }
      ]
    }
  ],
  dinner: [
    {
      id: "dinnerA",
      level: "晚上套餐 A｜浪漫入門",
      title: "夜色莓果蛋糕套餐",
      price: "NT$ 1,280",
      cover: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=1200&q=80",
      intro: "適合約會與小型慶祝，口味華麗但負擔不重。",
      courses: [
        {
          name: "莓果皇冠蛋糕",
          img: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=80",
          desc: "多種莓果搭配柔滑奶油，酸甜平衡。"
        },
        {
          name: "夜間香檳風氣泡飲",
          img: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80",
          desc: "無酒精氣泡飲，帶有果香與細緻氣泡感。"
        },
        {
          name: "焦糖布丁杯",
          img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=80",
          desc: "柔滑布丁搭配微苦焦糖，作為晚間套餐的溫柔收尾。"
        }
      ]
    },
    {
      id: "dinnerB",
      level: "晚上套餐 B｜高級約會",
      title: "巧克力星球燭光套餐",
      price: "NT$ 1,580",
      cover: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80",
      intro: "濃郁、沉穩、適合紀念日與晚間甜點約會。",
      courses: [
        {
          name: "巧克力星球蛋糕",
          img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
          desc: "濃郁可可、滑順巧克力醬與柔軟蛋糕體。"
        },
        {
          name: "榛果可可熱飲",
          img: "https://images.unsplash.com/photo-1517578239113-b03992dcdd25?auto=format&fit=crop&w=900&q=80",
          desc: "熱可可加入榛果香氣，與巧克力蛋糕形成濃厚搭配。"
        },
        {
          name: "玫瑰馬卡龍",
          img: "https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=900&q=80",
          desc: "以淡雅玫瑰香氣平衡巧克力的厚重感。"
        }
      ]
    },
    {
      id: "dinnerC",
      level: "晚上套餐 C｜夢幻頂級",
      title: "婚禮玫瑰塔頂級套餐",
      price: "NT$ 1,980",
      cover: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=1200&q=80",
      intro: "晚間最高級套餐，適合求婚、紀念日、生日驚喜。",
      courses: [
        {
          name: "婚禮玫瑰塔蛋糕",
          img: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=900&q=80",
          desc: "以婚禮蛋糕為靈感，搭配玫瑰奶油與細緻糖花裝飾。"
        },
        {
          name: "金色莓果甜點盤",
          img: "https://images.unsplash.com/photo-1488477304112-4944851de03d?auto=format&fit=crop&w=900&q=80",
          desc: "莓果、奶油、酥皮與金色裝飾組成高級甜點盤。"
        },
        {
          name: "雙人花園飲品組",
          img: "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=80",
          desc: "兩杯特調飲品，帶有花香與果香，適合雙人共享。"
        }
      ]
    }
  ]
};

let cart = [];
let currentSlide = 0;
let currentUser = null;
let currentMenu = null;
let currentMenuPage = 0;

const productGrid = document.getElementById("productGrid");

function renderProducts(filter = "all") {
  productGrid.innerHTML = "";

  products
    .filter(product => filter === "all" || product.category === filter)
    .forEach(product => {
      const card = document.createElement("div");
      card.className = "product-card reveal";

      card.innerHTML = `
        <img src="${product.img}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.short}</p>
        <strong>NT$ ${product.price}</strong>
        <button onclick="event.stopPropagation(); addToCart('${product.name}', ${product.price})">
          加入購物車
        </button>
      `;

      card.addEventListener("click", () => openProductModal(product.id));
      productGrid.appendChild(card);
    });

  observeReveal();
}

function renderSlider() {
  const slideContainer = document.getElementById("slideContainer");
  const dots = document.getElementById("dots");
  const sliderProducts = products.slice(0, 8);

  slideContainer.innerHTML = "";
  dots.innerHTML = "";

  sliderProducts.forEach((product, index) => {
    const slide = document.createElement("div");
    slide.className = `slide ${index === 0 ? "active" : ""}`;

    slide.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <div>
        <span>推薦商品 ${String(index + 1).padStart(2, "0")}</span>
        <h3>${product.name}</h3>
        <p>${product.desc}</p>
        <button onclick="openProductModal(${product.id})">查看詳情</button>
        <button class="ghost" onclick="addToCart('${product.name}', ${product.price})">加入購物車</button>
      </div>
    `;

    slideContainer.appendChild(slide);

    const dot = document.createElement("span");
    dot.className = index === 0 ? "active" : "";
    dot.onclick = () => goSlide(index);
    dots.appendChild(dot);
  });
}

function showSlide(index) {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dots span");

  slides.forEach(slide => slide.classList.remove("active"));
  dots.forEach(dot => dot.classList.remove("active"));

  slides[index].classList.add("active");
  dots[index].classList.add("active");
}

function nextSlide() {
  const slides = document.querySelectorAll(".slide");
  if (!slides.length) return;

  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  const slides = document.querySelectorAll(".slide");
  if (!slides.length) return;

  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

function goSlide(index) {
  currentSlide = index;
  showSlide(currentSlide);
}

function openProductModal(id) {
  const product = products.find(item => item.id === id);

  document.getElementById("modalImg").src = product.img;
  document.getElementById("modalTitle").textContent = product.name;
  document.getElementById("modalDesc").textContent = product.desc;
  document.getElementById("modalPrice").textContent = `NT$ ${product.price}`;

  const modalInfo = document.getElementById("modalInfo");
  modalInfo.innerHTML = "";

  product.info.forEach(text => {
    const li = document.createElement("li");
    li.textContent = text;
    modalInfo.appendChild(li);
  });

  document.getElementById("modalAddBtn").textContent = "加入購物車";
  document.getElementById("modalAddBtn").onclick = function () {
    addToCart(product.name, product.price);
    closeProductModal();
  };

  document.getElementById("productModal").classList.add("active");
}

function closeProductModal() {
  document.getElementById("productModal").classList.remove("active");
}

function openHeroModal(name) {
  const heroMap = {
    "婚禮玫瑰塔蛋糕": {
      img: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=1000&q=80",
      desc: "以婚禮蛋糕為靈感打造的夢幻主視覺商品，玫瑰奶油、糖花與多層蛋糕體營造高級感。",
      price: "客製報價 NT$ 3,800 起"
    },
    "彩虹馬卡龍禮盒": {
      img: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=900&q=80",
      desc: "繽紛馬卡龍禮盒，適合送禮、派對與紀念日。",
      price: "NT$ 520"
    },
    "香草水果塔": {
      img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
      desc: "酥脆塔皮、香草卡士達與當季水果組成的清爽甜點。",
      price: "NT$ 260"
    }
  };

  const item = heroMap[name];

  document.getElementById("modalImg").src = item.img;
  document.getElementById("modalTitle").textContent = name;
  document.getElementById("modalDesc").textContent = item.desc;
  document.getElementById("modalPrice").textContent = item.price;

  document.getElementById("modalInfo").innerHTML = `
    <li>適合：婚禮、生日、紀念日、派對主視覺</li>
    <li>特色：夢幻外觀、高級包裝、可客製文字卡片</li>
    <li>提醒：客製商品需提前預約</li>
  `;

  document.getElementById("modalAddBtn").textContent = "我要預約";
  document.getElementById("modalAddBtn").onclick = function () {
    showToast("請填寫訂購表單，我們會與你確認客製內容");
    closeProductModal();
    scrollToSection("order");
  };

  document.getElementById("productModal").classList.add("active");
}

function addToCart(name, price) {
  const exist = cart.find(item => item.name === name);

  if (exist) {
    exist.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  updateCart();
  showToast(`${name} 已加入購物車`);
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");

  cartItems.innerHTML = "";

  let count = 0;
  let total = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>購物車目前是空的。</p>";
  }

  cart.forEach((item, index) => {
    count += item.qty;
    total += item.price * item.qty;

    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <p><strong>${item.name}</strong></p>
      <p>NT$ ${item.price} × ${item.qty}</p>
      <div class="cart-controls">
        <button onclick="changeQty(${index}, -1)">－</button>
        <span>${item.qty}</span>
        <button onclick="changeQty(${index}, 1)">＋</button>
        <button onclick="removeCart(${index})">刪除</button>
      </div>
    `;

    cartItems.appendChild(div);
  });

  cartCount.textContent = count;
  cartTotal.textContent = total;
}

function changeQty(index, amount) {
  cart[index].qty += amount;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  updateCart();
}

function removeCart(index) {
  cart.splice(index, 1);
  updateCart();
}

function toggleCart() {
  document.getElementById("cartPanel").classList.toggle("active");
}

function checkout() {
  if (cart.length === 0) {
    showToast("購物車是空的喔");
    return;
  }

  if (!currentUser) {
    showToast("請先登入會員再結帳");
    return;
  }

  showToast("訂單已建立，請填寫訂購表單");
  scrollToSection("order");
}

function login() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!email || !password) {
    showToast("請輸入 Email 和密碼");
    return;
  }

  currentUser = email;
  document.getElementById("memberTitle").textContent = "會員中心";
  document.getElementById("memberStatus").textContent = `已登入：${email}`;
  showToast("登入成功");
}

function register() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!email || !password) {
    showToast("請輸入 Email 和密碼即可快速註冊");
    return;
  }

  currentUser = email;
  document.getElementById("memberTitle").textContent = "會員中心";
  document.getElementById("memberStatus").textContent = `註冊成功：${email}`;
  showToast("註冊成功，已自動登入");
}

function switchDineTime(time) {
  document.querySelectorAll(".dine-tabs button").forEach(btn => btn.classList.remove("active"));

  if (time === "lunch") {
    document.querySelector(".dine-tabs button:nth-child(1)").classList.add("active");
  } else {
    document.querySelector(".dine-tabs button:nth-child(2)").classList.add("active");
  }

  renderDineCards(time);
}

function renderDineCards(time = "lunch") {
  const grid = document.getElementById("dineMenuGrid");
  grid.innerHTML = "";

  dineSets[time].forEach(set => {
    const card = document.createElement("div");
    card.className = "dine-set-card reveal";
    card.onclick = () => openDineSetBook(set);

    card.innerHTML = `
      <img src="${set.cover}" alt="${set.title}">
      <div class="content">
        <span class="level">${set.level}</span>
        <h3>${set.title}</h3>
        <p>${set.intro}</p>
        <strong>${set.price}</strong>
        <p class="hint">店內限定｜點擊展開全螢幕菜單</p>
      </div>
    `;

    grid.appendChild(card);
  });

  observeReveal();
}

function openDineSetBook(set) {
  currentMenu = set;
  currentMenuPage = 0;
  renderDineSetBook();
  document.getElementById("menuOverlay").classList.add("active");
}

function renderDineSetBook() {
  const menuBook = document.getElementById("menuBook");
  menuBook.innerHTML = "";

  const pages = [
    { type: "cover" },
    ...currentMenu.courses
  ];

  pages.forEach((page, index) => {
    const div = document.createElement("div");

    if (index === 0) {
      div.className = `menu-page menu-cover ${currentMenuPage === index ? "active" : ""}`;
      div.style.setProperty("--cover", `url('${currentMenu.cover}')`);

      div.innerHTML = `
        <div>
          <h2>${currentMenu.title}</h2>
          <p>${currentMenu.level}</p>
          <p>${currentMenu.intro}</p>
          <strong>${currentMenu.price}</strong>
          <p>店內限定，不提供外帶。使用左右鍵、滑鼠滾輪或按鈕翻頁。</p>
          <button class="reserve-btn" onclick="showToast('已記錄你的預約意向，請到訂購區留下資料')">
            我要預約內用
          </button>
        </div>
      `;
    } else {
      div.className = `menu-page menu-detail ${currentMenuPage === index ? "active" : ""}`;

      div.innerHTML = `
        <img src="${page.img}" alt="${page.name}">
        <div>
          <p class="tag">Course ${index}</p>
          <h3>${page.name}</h3>
          <p>${page.desc}</p>
          <strong>店內限定餐點</strong>
          <button class="reserve-btn" onclick="showToast('此餐點為店內限定，已記錄你的收藏')">
            收藏這道餐點
          </button>
        </div>
      `;
    }

    menuBook.appendChild(div);
  });

  const progress = document.createElement("div");
  progress.className = "menu-progress";
  progress.textContent = `${currentMenuPage + 1} / ${pages.length}`;
  menuBook.appendChild(progress);
}

function nextMenuPage() {
  if (!currentMenu) return;
  currentMenuPage = (currentMenuPage + 1) % (currentMenu.courses.length + 1);
  renderDineSetBook();
}

function prevMenuPage() {
  if (!currentMenu) return;
  currentMenuPage = (currentMenuPage - 1 + currentMenu.courses.length + 1) % (currentMenu.courses.length + 1);
  renderDineSetBook();
}

function closeMenuBook() {
  document.getElementById("menuOverlay").classList.remove("active");
}

document.getElementById("menuOverlay").addEventListener("wheel", function (e) {
  e.preventDefault();

  if (e.deltaY > 0) {
    nextMenuPage();
  } else {
    prevMenuPage();
  }
}, { passive: false });

document.addEventListener("keydown", function (e) {
  const overlay = document.getElementById("menuOverlay");

  if (overlay.classList.contains("active")) {
    if (e.key === "ArrowRight") nextMenuPage();
    if (e.key === "ArrowLeft") prevMenuPage();
    if (e.key === "Escape") closeMenuBook();
  }

  if (e.key === "Escape") {
    closeProductModal();
  }
});

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}

function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

document.querySelectorAll(".filter-buttons button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-buttons button").forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.filter);
  });
});

document.getElementById("orderForm").addEventListener("submit", function (e) {
  e.preventDefault();

  if (cart.length === 0) {
    showToast("請先把商品加入購物車，或留下內用預約需求");
    return;
  }

  showToast("訂單已送出，我們會盡快與你確認");
  cart = [];
  updateCart();
  this.reset();
});

function observeReveal() {
  const revealElements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(el => observer.observe(el));
}

renderSlider();
renderProducts();
renderDineCards("lunch");
updateCart();
observeReveal();

setInterval(nextSlide, 4500);