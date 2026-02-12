// ========== المتغيرات العالمية ==========
const toggleBtn = document.getElementById("toggleBtn");
const chatbot = document.getElementById("chatbot");
const content = document.getElementById("content");
const backBtn = document.getElementById("backBtn");
const fullscreenToggle = document.getElementById("fullscreenToggle");

let historyStack = [];
let optionSelected = false;

// ========== دوال الشات ==========
function botMessage(text, callback = null, link = null) {
  const bubble = document.createElement('div');
  bubble.className = 'msg bot-msg relative';
  bubble.innerHTML = '<span class="typing-text"></span><span class="cursor">|</span>';
  content.appendChild(bubble);
  scrollToBottom();

  const typingSpan = bubble.querySelector('.typing-text');
  const cursor = bubble.querySelector('.cursor');
  let i = 0, speed = 15;

  function type() {
    if (i < text.length) {
      typingSpan.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else {
      cursor.remove();
      if (link) {
        const btn = document.createElement("button");
        btn.innerText = "More Details";
        btn.className = "mt-2 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded-lg shadow transition";
        btn.onclick = () => window.open(link, "_blank");
        bubble.appendChild(document.createElement("br"));
        bubble.appendChild(btn);
        scrollToBottom();
      }
      if (callback) setTimeout(callback, 400);
    }
  }
  type();
}

function userMessage(text) {
  const bubble = document.createElement('div');
  bubble.className = 'msg user-msg';
  bubble.textContent = text;
  content.appendChild(bubble);
  scrollToBottom();
}

function scrollToBottom() {
  content.scrollTop = content.scrollHeight;
}

// ========== دوال القوائم ==========
function showMainOptions() {
  const box = document.createElement('div');
  box.className = 'flex flex-col gap-2 mt-3';
  box.id = 'options';
  content.appendChild(box);

  const mainOptions = [
    {value:"services", label:'Services', classes:"bg-indigo-100 hover:bg-indigo-200 text-indigo-800"},
    {value:"about", label:'About Us', classes:"bg-green-100 hover:bg-green-200 text-green-800"},
    {value:"contact", label:'Contact Us', classes:"bg-gray-100 hover:bg-gray-200 text-gray-700"},
    {value:"calculator", label:'Calculator', classes:"bg-purple-100 hover:bg-purple-200 text-purple-800"},
    {value:"schedule", label:'Schedule a Meeting', classes:"bg-blue-100 hover:bg-blue-200 text-blue-800"}
  ];

  mainOptions.forEach(opt => {
    const btn = document.createElement('button');
    btn.dataset.opt = opt.value;
    btn.className = `px-4 py-2 rounded-lg text-left transition-all duration-500 ${opt.classes}`;
    btn.innerHTML = opt.label;
    box.appendChild(btn);
  });

  addListeners();
}

function addListeners() {
  document.querySelectorAll('#options button').forEach(btn => {
    btn.onclick = () => {
      if (optionSelected) return;
      optionSelected = true;
      playPopSound();
      const val = btn.dataset.opt;
      userMessage(btn.innerText.trim());
      document.getElementById('options')?.remove();
      openSection(val);
    };
  });
}

// ========== دوال الأقسام ==========
function openSection(val) {
  backBtn.classList.remove('hidden');
  switch(val) {
    case 'services':
      botMessage("Please choose a service:", () => {
        const box = document.createElement('div');
        box.id = 'options';
        box.className = 'flex flex-col gap-2 mt-2';
        content.appendChild(box);
        scrollToBottom();

        const services = [
          {value:"peo", label:"PEO"},
          {value:"payroll", label:"Payroll"},
          {value:"hr", label:"Human Resources"},
          {value:"general", label:"General"},
          {value:"accounting", label:"Accounting"},
          {value:"audit", label:"Audit"},
          {value:"tax", label:"Tax & Business Support"}
        ];

        services.forEach(s => {
          const btn = document.createElement('button');
          btn.dataset.opt = s.value;
          btn.className = "bg-blue-100 hover:bg-blue-200 px-3 py-2 rounded text-blue-800 text-left";
          btn.textContent = s.label;
          box.appendChild(btn);
        });

        addListeners();
      });
      break;

    case 'about':
      botMessage("We are Msindaha, a professional firm specializing in Payroll, HR, Accounting, Audit, and Business Support services.", showMainOptions);
      break;

    case 'contact':
      botMessage("Our contact info:", showMainOptions);
      break;

    case 'calculator':
      showCalculator();
      break;

    case 'schedule':
      botMessage("Redirecting you to our meeting schedule...", () => {
        window.location.href = "https://msindaha.com/schedule-meeting.html";
      });
      break;

    case 'peo':
    case 'payroll':
    case 'hr':
    case 'general':
    case 'accounting':
    case 'audit':
    case 'tax':
      botMessage("Redirecting...", () => {}, "#");
      break;
  }

  historyStack.push(content.innerHTML);
  optionSelected = false;
}

// ========== دوال الحاسبة ==========
function showCalculator() {
  const html = `
    <div id="calculator" class="mt-4 p-4 rounded-2xl shadow bg-gradient-to-br from-white to-gray-50 space-y-4 text-sm">
      <div class="space-y-1">
        <label for="country">Country:</label>
        <select id="country" onchange="checkCountryInsideBot()">
          <option value="Jordan">Jordan</option>
          <option value="Lebanon">Lebanon</option>
          <option value="Iraq">Iraq</option>
          <option value="Bahrain">Bahrain</option>
          <option value="Djibouti">Djibouti</option>
        </select>
      </div>
      <div id="comingSoonMessage" style="display:none; color:red;">Tax calculator is available only for Jordan.</div>
      <div id="calculatorFields" class="space-y-2 mt-2">
        <div><label for="salary">Monthly Salary:</label><input id="salary" type="number"></div>
        <div><label for="status">Marital Status:</label>
          <select id="status" onchange="toggleChildrenField()">
            <option value="single">Single</option>
            <option value="married">Married</option>
          </select>
        </div>
        <div id="childrenField"><label for="children">Children:</label><input id="children" type="number" min="0"></div>
        <div><label for="registration">Social Security:</label>
          <select id="registration">
            <option value="before2009">Before 2009</option>
            <option value="after2009">2009 & After</option>
            <option value="retired">Retired</option>
          </select>
        </div>
        <div class="flex gap-2">
          <button onclick="calculate()">Calculate</button>
          <button onclick="changeLanguage()">Change Language</button>
        </div>
      </div>
    </div>
  `;
  content.insertAdjacentHTML('beforeend', html);
  checkCountryInsideBot();
  toggleChildrenField();
}

function checkCountryInsideBot() {
  const country = document.getElementById("country")?.value;
  const comingSoon = document.getElementById("comingSoonMessage");
  const calcFields = document.getElementById("calculatorFields");
  if (!country) return;
  if (country !== "Jordan") {
    comingSoon.style.display = "block";
    calcFields.style.display = "none";
  } else {
    comingSoon.style.display = "none";
    calcFields.style.display = "block";
  }
}

function toggleChildrenField() {
  const status = document.getElementById("status")?.value;
  const childrenField = document.getElementById("childrenField");
  if (status === "single") childrenField.style.display = "none";
  else childrenField.style.display = "block";
}

function calculate() {
  alert("Calculation logic goes here!");
}

// ========== دوال مساعدة ==========
function playPopSound() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = ctx.createOscillator();
  osc.type = "square";
  osc.frequency.setValueAtTime(300, ctx.currentTime);
  osc.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.05);
}

// ========== فتح/إغلاق الشات ==========
toggleBtn.addEventListener('click', () => {
  if (chatbot.style.display === "none" || chatbot.style.display === "") {
    chatbot.style.display = "flex";
    content.innerHTML = "";
    historyStack = [];
    optionSelected = false;
    botMessage("How can I help you?", showMainOptions);
    localStorage.setItem("chatbotState", "open");
  } else {
    chatbot.style.display = "none";
    content.innerHTML = "";
    localStorage.setItem("chatbotState", "closed");
  }
});

// ========== زر العودة ==========
backBtn.addEventListener('click', () => {
  content.innerHTML = "";
  historyStack = [];
  optionSelected = false;
  backBtn.classList.add('hidden');
  botMessage("How can I help you?", showMainOptions);
});

// ========== استعادة الحالة عند تحميل الصفحة ==========
window.addEventListener("load", () => {
  const savedState = localStorage.getItem("chatbotState");
  if (savedState === "open") {
    chatbot.style.display = "flex";
    botMessage("How can I help you?", showMainOptions);
  } else {
    chatbot.style.display = "none";
  }
});
