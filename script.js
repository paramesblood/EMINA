
const noBtn = document.getElementById("noBtn");
const application = document.getElementById("application");
const result = document.getElementById("result");
const floatingHearts = document.getElementById("floating-hearts");

// ปุ่ม NO หนีเมาส์
noBtn.addEventListener("mouseenter", () => {
  const maxX = Math.max(0, window.innerWidth - noBtn.offsetWidth - 30);
  const maxY = Math.max(0, window.innerHeight - noBtn.offsetHeight - 30);

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.position = "fixed";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
  noBtn.style.zIndex = "10";

  showToast("คิดจะหนีเอมิลี่เหรอ? ไม่มีทาง! 😈");
});

// กดปุ่ม YES
function startApplication() {
  application.classList.remove("hidden");
  application.scrollIntoView({ behavior: "smooth" });
  showToast("อุ๊ย! มีคนอยากเป็นเพื่อนฉันด้วย 💗");
}

// ระบบหัวใจลอย
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = ["♡", "♥", "💗", "✨", "💕"][
    Math.floor(Math.random() * 5)
  ];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (15 + Math.random() * 20) + "px";
  heart.style.animationDuration = (5 + Math.random() * 5) + "s";

  floatingHearts.appendChild(heart);

  setTimeout(() => heart.remove(), 10000);
}

setInterval(createHeart, 500);

// Toast notification
let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// ระบบสมัครเพื่อน
document.getElementById("friendForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const age = Number(document.getElementById("age").value);
  const reason = document.getElementById("reason").value.trim();
  const money = document.getElementById("money").value;
  const personality = document.getElementById("personality").value;

  if (!name || !reason || !money || !personality ||
      !Number.isInteger(age) || age < 1 || age > 120) {
    showToast("กรอกข้อมูลให้ครบก่อนนะมนุษย์!");
    return;
  }

  const resultMessages = [
    `คุณ ${name} ผ่านการคัดเลือกแล้ว! เอมิลี่ขอแต่งตั้งให้คุณเป็นเพื่อนอย่างเป็นทางการ 💗`,
    `ยินดีด้วย ${name}! คุณได้เข้าสู่แก๊งคนประหลาดของเอมิลี่แล้ว 😂`,
    `${name} คุณผ่านแล้ว! แต่ขอแจ้งไว้ก่อนว่าฉันเป็นเพื่อนที่น่าปวดหัวมาก`
  ];

  document.getElementById("resultText").textContent =
    resultMessages[Math.floor(Math.random() * resultMessages.length)];

  document.getElementById("certName").textContent = name.toUpperCase();

  application.classList.add("hidden");
  result.classList.remove("hidden");

  result.scrollIntoView({ behavior: "smooth" });

  showToast("อนุมัติเรียบร้อย! ยินดีต้อนรับเพื่อนใหม่ 🎉");
});

// ระบบแชตจำลอง

// =====================================
// EMILY CHAT SYSTEM - CHAOTIC MODE 🤡
// =====================================

const replies = [
  "แล้วไงต่ออะ ต้องให้ฉันปรบมือไหม? 👏",
  "อ๋อเหรอ ใครถามนะ?",
  "ขอโทษนะ ฉันสวยเกินกว่าจะเข้าใจ",
  "5555555 ตลกมาก ไปเล่นตรงนู้นไป",
  "นี่คุยกับฉันหรือคุยกับกำแพงอะ?",
  "พูดอีกทีสิ เมื่อกี้ฉันกำลังสวยอยู่",
  "เธอนี่ก็มีความพยายามดีนะ... น่าชื่นชม",
  "โอเคค่ะ คุณคนเก่งที่สุดในจักรวาล 🙄",
  "ฉันอ่านแล้วนะ แต่ฉันเลือกที่จะไม่เข้าใจ",
  "มีอะไรอีกไหม ฉันจะไปนอนแล้ว",
  "เธอว่างมากใช่ไหม ถึงมาคุยกับฉันเนี่ย",
  "อย่ามาทำให้ฉันหวั่นไหว... ฉันหิวอยู่",
  "ขออนุญาตไม่ตอบ เพราะฉันไม่อยากตอบ",
  "เธอนี่มันตัวตึงเรื่องไร้สาระจริง ๆ",
  "เอาที่สบายใจเลยจ้ะ แม่คนเก่ง",
  "ระบบกำลังประมวลผลความไร้สาระของคุณ...",
  "ฉันจะบล็อกเธอแล้วนะ... ล้อเล่น ฉันเหงา",
  "มีเงินไหม? ถ้าไม่มีเราคุยกันต่อไม่ได้",
  "อืม... แล้วฉันต้องรู้สึกยังไง?",
  "อย่าพูดมาก เดี๋ยวฉันรักขึ้นมาจะยุ่ง",
  "เธอน่ารักนะ... ถ้าไม่พูด",
  "โอ๊ยยย ใครก็ได้เอาคนนี้ไปเก็บที",
  "ฉันว่าเธอควรพักผ่อน สมองทำงานหนักเกินไปแล้ว",
  "อ่านแล้ว 1 ครั้ง ไม่ตอบ 100 ปี",
  "เธอเป็นคนตลกนะ ตลกแบบไม่รู้ตัวด้วย",
  "ขอบคุณที่ทักมา ตอนนี้ฉันรำคาญน้อยลงแล้ว 1%",
  "ถ้าเป็นฉันนะ ฉันจะเงียบ...",
  "อุ๊ย! มีคนอยากคุยกับฉันด้วย เขินจัง (ประชด)",
  "อยากเป็นเพื่อนฉันต้องอดทนนะ ฉันประสาทกินง่าย",
  "โอเคเพื่อนรัก แต่เลี้ยงชานมด้วย 🧋"
];

// คำตอบพิเศษตามคำที่ผู้ใช้พิมพ์
const specialReplies = [
  {
    keywords: ["รัก", "ชอบ"],
    responses: [
      "ใจเย็นก่อนค่ะ ใครอนุญาตให้มารักฉัน 😳",
      "ฉันรู้ว่าฉันน่ารัก ไม่ต้องย้ำ",
      "พูดอีกทีสิ ฉันจะอัดเสียงไว้เปิดฟังตอนเหงา"
    ]
  },
  {
    keywords: ["สวย", "น่ารัก"],
    responses: [
      "แน่นอนค่ะ ในที่สุดก็มีคนตาดี",
      "ชมอีกสิ ฉันยังไม่ได้ยินชัดเลย",
      "รู้อยู่แล้ว ไม่ต้องเขินแทนฉัน"
    ]
  },
  {
    keywords: ["โง่", "บ้า", "ประสาท"],
    responses: [
      "พูดถึงตัวเองอยู่เหรอเพื่อน?",
      "ปากดีแบบนี้ รับผิดชอบด้วยนะ",
      "อย่างน้อยฉันก็สวย เธอล่ะ?"
    ]
  },
  {
    keywords: ["เงิน", "ยืม", "รวย"],
    responses: [
      "ไหนเงิน 500 ที่ฉันขอไว้?",
      "พูดเรื่องเงินแล้วตาฉันเป็นประกาย 💸",
      "บัญชีฉันพร้อมรับโอนตลอด 24 ชั่วโมง"
    ]
  },
  {
    keywords: ["หิว", "กิน", "ข้าว"],
    responses: [
      "เลี้ยงฉันไหม ถ้าไม่เลี้ยงก็อย่าพูด",
      "หิวเหมือนกัน โอนเงินมาเดี๋ยวจัดการเอง",
      "ชวนกินด้วยสิ ไม่ใช่มาบอกให้หิว"
    ]
  },
  {
    keywords: ["เหงา", "เศร้า", "เสียใจ"],
    responses: [
      "มานี่มา เดี๋ยวฉันอยู่เป็นเพื่อนเอง 💗",
      "ใครทำอะไรเธอ บอกมา ฉันจะไปด่าให้ (ผ่านจอ)",
      "ไม่เป็นไรนะ อย่างน้อยก็ยังมีฉันที่กวนเธอ"
    ]
  },
  {
    keywords: ["สวัสดี", "ดีครับ", "ดีค่ะ", "หวัดดี"],
    responses: [
      "สวัสดีค่ะ คนแปลกหน้า วันนี้มีเงินไหม?",
      "อ้าว มาแล้วเหรอ นึกว่าหลงทาง",
      "หวัดดีจ้า ฉันกำลังรอคนมารำคาญอยู่พอดี"
    ]
  },
  {
    keywords: ["ขอบคุณ", "แต๊ง", "thank"],
    responses: [
      "ไม่เป็นไรจ้ะ แต่จำบุญคุณไว้ด้วย",
      "ด้วยความยินดีค่ะ โอนค่าบริการมาด้วยนะ",
      "ยินดีเสมอ ฉันเป็นคนดีที่หน้าตาดี"
    ]
  }
];

const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");

chatForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const message = chatInput.value.trim();

  if (!message) return;

  addMessage(message, "user-message");
  chatInput.value = "";

  // แสดงสถานะกำลังพิมพ์
  const typing = document.createElement("div");
  typing.className = "chat-message emily-message";
  typing.textContent = "เอมิลี่กำลังคิดว่าจะด่าอะไรดี... 🤔";
  typing.id = "emilyTyping";

  document.getElementById("chatBox").appendChild(typing);

  setTimeout(() => {
    typing.remove();

    const reply = getEmilyReply(message);
    addMessage(reply, "emily-message");

  }, 1000 + Math.random() * 1000);
});

// เลือกคำตอบของเอมิลี่
function getEmilyReply(message) {

  const text = message.toLowerCase();

  // ตรวจสอบคำพิเศษ
  for (const group of specialReplies) {

    if (group.keywords.some(word => text.includes(word))) {

      return group.responses[
        Math.floor(Math.random() * group.responses.length)
      ];

    }
  }

  // ถ้าไม่มีคำพิเศษ สุ่มคำตอบปกติ
  return replies[Math.floor(Math.random() * replies.length)];
}

// แสดงข้อความในแชต
function addMessage(message, className) {

  const chatBox = document.getElementById("chatBox");
  const bubble = document.createElement("div");

  bubble.className = "chat-message " + className;
  bubble.textContent = message;

  chatBox.appendChild(bubble);
  chatBox.scrollTop = chatBox.scrollHeight;

}


document.getElementById("chatForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const input = document.getElementById("chatInput");
  const message = input.value.trim();

  if (!message) return;

  addMessage(message, "user-message");
  input.value = "";

  setTimeout(() => {
    const reply = replies[Math.floor(Math.random() * replies.length)];
    addMessage(reply, "emily-message");
  }, 700);
});

function addMessage(message, className) {
  const chatBox = document.getElementById("chatBox");
  const bubble = document.createElement("div");

  bubble.className = "chat-message " + className;
  bubble.textContent = message;

  chatBox.appendChild(bubble);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// เอฟเฟกต์คลิกหัวใจ
document.addEventListener("click", function(e) {
  const heart = document.createElement("div");

  heart.textContent = "💗";
  heart.style.position = "fixed";
  heart.style.left = e.clientX + "px";
  heart.style.top = e.clientY + "px";
  heart.style.pointerEvents = "none";
  heart.style.zIndex = "100";
  heart.style.fontSize = "22px";

  document.body.appendChild(heart);

  heart.animate([
    { transform: "translateY(0) scale(1)", opacity: 1 },
    { transform: "translateY(-60px) scale(1.5)", opacity: 0 }
  ], {
    duration: 700,
    easing: "ease-out"
  });

  setTimeout(() => heart.remove(), 700);
});
