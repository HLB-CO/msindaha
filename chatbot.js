// ========= المتغيرات الأساسية =========
let historyStack = [];
let optionSelected = false;

// ======= الدوال =======
function scrollToBottom() {
  content.scrollTop = content.scrollHeight;
}

function playPopSound() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = ctx.createOscillator();
  osc.type = "square";
  osc.frequency.setValueAtTime(400, ctx.currentTime);
  osc.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.25);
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
  if (status === "single") {
    childrenField.style.display = "none";
  } else {
    childrenField.style.display = "block";
  }
}

function botMessage(text, callback, link = null) {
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

      // زر رابط إذا موجود
      if (link) {
        const btn = document.createElement("button");
        btn.innerText = "More Details";
        btn.className = "mt-2 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded-lg shadow transition";
        btn.onclick = () => { window.open(link, "_blank"); };
        bubble.appendChild(document.createElement("br"));
        bubble.appendChild(btn);
        scrollToBottom();
      }

      // Footer
      const footer = document.createElement('div');
      footer.className = "ms-bot-footer flex items-center gap-1 mt-1 text-gray-400";
      footer.innerHTML = `
        <div class="flex items-center gap-1">
          <img src="https://res.cloudinary.com/dvrjapxpd/image/upload/v1755618388/M__2_-removebg-preview_wuisdm.png"
               alt="Msindaha Logo"
               style="width: 18px; height: 18px; object-fit: contain;">
          <span style="font-size: 11px;">Reply from Msindaha</span>
        </div>`;
      footer.style.opacity = 0;
      bubble.appendChild(footer);
      setTimeout(() => { footer.style.transition = "opacity 0.5s"; footer.style.opacity = 1; }, 50);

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

function showMainOptions() {
  const box = document.createElement('div');
  box.className = 'flex flex-col gap-2 mt-3';
  box.id = 'options';
  content.appendChild(box);

  const mainOptions = [
    {value:"services", label:'<i class="fas fa-briefcase mr-2"></i> Services', classes:"bg-indigo-100 hover:bg-indigo-200 text-indigo-800"},
    {value:"about", label:'<i class="fas fa-info-circle mr-2"></i> About Us', classes:"bg-green-100 hover:bg-green-200 text-green-800"},
    {value:"contact", label:'<i class="fas fa-envelope mr-2"></i> Contact Us', classes:"bg-gray-100 hover:bg-gray-200 text-gray-700"},
    {value:"calculator", label:'<i class="fas fa-calculator mr-2"></i> Calculator', classes:"bg-purple-100 hover:bg-purple-200 text-purple-800"},
    {value:"schedule", label:'<i class="fas fa-calendar-alt mr-2"></i> Schedule a Meeting', classes:"bg-blue-100 hover:bg-blue-200 text-blue-800"},
  ];

  let i = 0;
  function addNext() {
    if (i < mainOptions.length) {
      const opt = mainOptions[i];
      const btn = document.createElement('button');
      btn.dataset.opt = opt.value;
      btn.className = `px-4 py-2 rounded-lg text-left transition-all duration-500 opacity-0 translate-y-2 ${opt.classes}`;
      btn.innerHTML = opt.label;
      box.appendChild(btn);
      scrollToBottom();
      setTimeout(() => { btn.classList.remove('opacity-0','translate-y-2'); }, 50);
      i++;
      setTimeout(addNext, 250);
    } else {
      addListeners();
    }
  }
  addNext();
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
        let i = 0;
        function addNext() {
          if (i < services.length) {
            const s = services[i];
            const btn = document.createElement('button');
            btn.dataset.opt = s.value;
            btn.className = "bg-blue-100 hover:bg-blue-200 px-3 py-2 rounded text-blue-800 text-left transition-all duration-500 opacity-0 translate-y-2";
            btn.textContent = s.label;
            box.appendChild(btn);
            scrollToBottom();
            setTimeout(()=>{ btn.classList.remove('opacity-0','translate-y-2'); }, 50);
            i++;
            setTimeout(addNext, 250);
          } else addListeners();
        }
        addNext();
      });
      break;
    case 'about':
      botMessage("We are Msindaha, a professional firm specializing in Payroll, HR, Accounting, Audit, and Business Support services.", () => {
        const html = `<div class="mt-2 text-sm space-y-1">
          <p><b>Our Vision:</b> To be the trusted partner for businesses seeking excellence in HR and financial services.</p>
          <p><b>Our Mission:</b> Delivering innovative, accurate, and client-focused solutions that empower business growth.</p>
          <p><b>Values:</b> Integrity, Commitment, Innovation, and Excellence.</p>
        </div>`;
        content.insertAdjacentHTML('beforeend', html);
        scrollToBottom();
      });
      break;
    case 'contact':
      botMessage("Here are our contact details:", () => {
        const html = `<div class="mt-2 text-sm space-y-1">
          <p><b>Address:</b> 9, Ahmad Taymour St, Shmeisani, Amman, Jordan</p>
          <p><b>Phone 1:</b> +(962) 775061919</p>
          <p><b>Phone 2:</b> +(962) 797174704</p>
          <p><b>Amman Office:</b> 065539346</p>
          <p><b>Email:</b> info@msindaha.com</p>
          <p><b>Working Times:</b> Sunday to Thursday 09:00 AM to 05:00 PM</p>
        </div>`;
        content.insertAdjacentHTML('beforeend', html);
        scrollToBottom();
      });
      break;
    case 'calculator':
      botMessage("Welcome to the Tax & Social Security Calculator", () => {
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
                <option value="Qatar">Qatar</option>
                <option value="Oman">Oman</option>
                <option value="Syria">Syria</option>
                <option value="Tunisia">Tunisia</option>
                <option value="Palestine">Palestine</option>
                <option value="Algeria">Algeria</option>
                <option value="Sudan">Sudan</option>
                <option value="Somalia">Somalia</option>
                <option value="Kuwait">Kuwait</option>
                <option value="UAE">UAE</option>
                <option value="United Kingdom">United Kingdom</option>
              </select>
            </div>
            <div id="comingSoonMessage" style="display:none;">Tax calculator is available only for Jordan. Coming soon for other countries.</div>
            <div id="calculatorFields" class="space-y-2 mt-2">
              <!-- باقي الحقول (salary, status, children, registration, buttons) هنا مثل ما عندك -->
            </div>
          </div>`;
        content.insertAdjacentHTML('beforeend', html);
        checkCountryInsideBot();
        toggleChildrenField();
        scrollToBottom();
      });
      break;
    case 'schedule':
      botMessage("Redirecting you to our meeting schedule...", () => {
        setTimeout(() => { window.location.href = "https://msindaha.com/schedule-meeting.html"; }, 500);
      });
      break;
  }
  historyStack.push(content.innerHTML);
  optionSelected = false;
}

// ======== فتح/إغلاق الشات بوت ========
toggleBtn.addEventListener('click', () => {
  if (chatbot.style.display === "none" || chatbot.style.display === "") {
    chatbot.style.display = "flex";
    content.innerHTML = "";
    historyStack = [];
    optionSelected = false;
    botMessage("How can I help you?", showMainOptions);
    setTimeout(() => { chatbot.classList.add("show"); }, 10);
    localStorage.setItem("chatbotState", "open");
    checkCountryInsideBot();
  } else {
    chatbot.style.display = "none";
    chatbot.classList.remove("show");
    content.innerHTML = "";
    historyStack = [];
    optionSelected = false;
    localStorage.setItem("chatbotState", "closed");
  }
});

backBtn.addEventListener('click', () => goBack());

// ======== استرجاع الحالة من LocalStorage ========
window.addEventListener("load", () => {
  const savedState = localStorage.getItem("chatbotState");
  if (savedState === "open") {
    chatbot.style.display = "flex";
    chatbot.classList.add("show");
    if (content.innerHTML.trim() === "") botMessage("How can I help you?", showMainOptions);
  } else {
    chatbot.style.display = "none";
    chatbot.classList.remove("show");
    localStorage.setItem("chatbotState", "closed");
  }
});
