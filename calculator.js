// ================= تغيير اللغة =================
function changeLanguage(language) {
  if (language === 'ar') {
    document.documentElement.lang = 'ar';
    document.body.style.direction = 'rtl';

    document.getElementById("title").innerHTML =
      '<i class="fa-solid fa-calculator"></i> حاسبة الضريبة والضمان الاجتماعي';
    document.getElementById("salaryLabel").textContent = "الراتب الشهري (دينار):";
    document.getElementById("maritalStatusLabel").textContent = "الحالة الاجتماعية:";
    document.getElementById("childrenLabel").textContent = "عدد الأولاد:";
    document.getElementById("yearLabel").textContent = "تاريخ التسجيل في الضمان الاجتماعي :";
    document.getElementById("annualSalaryLabel").textContent = "الراتب السنوي:";
    document.getElementById("exemptionsLabel").textContent = "الإعفاء:";
    document.getElementById("taxableIncomeLabel").textContent = "الراتب الخاضع للضريبة:";
    document.getElementById("annualTaxLabel").textContent = "مجموع الضريبة السنوية:";
    document.getElementById("monthlyTaxLabel").textContent = "الضريبة الشهرية:";
    document.getElementById("employeeSocialSecurityLabel").textContent = "مجموع الضمان الاجتماعي للموظف:";
    document.getElementById("companySocialSecurityLabel").textContent = "مجموع الضمان الاجتماعي للشركة:";
    document.getElementById("childrenWarning").textContent =
      "الحد الأقصى للإعفاء هو 3 أولاد (3000 دينار).";
  } else {
    document.documentElement.lang = 'en';
    document.body.style.direction = 'ltr';

    document.getElementById("title").innerHTML =
      '<i class="fa-solid fa-calculator"></i> Tax and Social Security Calculator';
    document.getElementById("salaryLabel").textContent = "Monthly Salary (JOD):";
    document.getElementById("maritalStatusLabel").textContent = "Marital Status:";
    document.getElementById("childrenLabel").textContent = "Number of Children:";
    document.getElementById("yearLabel").textContent = "Year of employment in social security:";
    document.getElementById("annualSalaryLabel").textContent = "Annual Salary:";
    document.getElementById("exemptionsLabel").textContent = "Exemption:";
    document.getElementById("taxableIncomeLabel").textContent = "Taxable Income:";
    document.getElementById("annualTaxLabel").textContent = "Total Annual Tax:";
    document.getElementById("monthlyTaxLabel").textContent = "Monthly Tax:";
    document.getElementById("employeeSocialSecurityLabel").textContent = "Employee Social Security Total:";
    document.getElementById("companySocialSecurityLabel").textContent = "Company Social Security Total:";
    document.getElementById("childrenWarning").textContent =
      "Maximum exemption is for 3 children (3000 JOD).";
  }
}

// ================= إظهار / إخفاء حقل الأولاد =================
function toggleChildrenField() {
  const maritalStatus = document.getElementById("maritalStatus").value;
  const childrenContainer = document.getElementById("childrenContainer");

  childrenContainer.style.display =
    maritalStatus === "single" ? "none" : "block";
}

// ================= الحساب =================
function calculate() {
  const salary = parseFloat(document.getElementById("salary").value);
  const maritalStatus = document.getElementById("maritalStatus").value;
  const numChildren = parseInt(document.getElementById("children").value) || 0;
  const yearOfEmployment = document.getElementById("year").value;

  if (isNaN(salary) || salary <= 0 || !maritalStatus || !yearOfEmployment) {
    alert(document.documentElement.lang === 'ar'
      ? "يرجى تعبئة جميع الحقول بشكل صحيح"
      : "Please fill all fields correctly.");
    return;
  }

  // الراتب السنوي
  let annualSalary = salary * 12;

  // الإعفاء الأساسي
  let exemptions = maritalStatus === "married" ? 18000 : 9000;

  // إعفاء الأولاد (حد أقصى 3)
  let childrenExemption = Math.min(numChildren, 3) * 1000;
  exemptions += childrenExemption;

  document.getElementById("childrenWarning").style.display =
    numChildren > 3 ? "block" : "none";

  // الدخل الخاضع للضريبة
  let taxableIncome = annualSalary - exemptions;
  taxableIncome = Math.max(taxableIncome, 0);

  // حساب الضريبة بالشرائح
  let remainingIncome = taxableIncome;
  let tax = 0;

  if (remainingIncome > 20000) {
    tax += (remainingIncome - 20000) * 0.25;
    remainingIncome = 20000;
  }
  if (remainingIncome > 15000) {
    tax += (remainingIncome - 15000) * 0.20;
    remainingIncome = 15000;
  }
  if (remainingIncome > 10000) {
    tax += (remainingIncome - 10000) * 0.15;
    remainingIncome = 10000;
  }
  if (remainingIncome > 5000) {
    tax += (remainingIncome - 5000) * 0.10;
    remainingIncome = 5000;
  }
  if (remainingIncome > 0) {
    tax += remainingIncome * 0.05;
  }

  let monthlyTax = tax / 12;

  // الضمان الاجتماعي
  let maxSalaryForSS =
    yearOfEmployment === 'before2009' ? 5000 :
    yearOfEmployment === 'after2009' ? 3612 : 0;

  let adjustedSalary = Math.min(salary, maxSalaryForSS);

  let employeeSocialSecurity =
    yearOfEmployment === 'retired' ? 0 : adjustedSalary * 0.075;

  let companySocialSecurity =
    yearOfEmployment === 'retired' ? 0 : adjustedSalary * 0.1425;

  // عرض النتائج
  document.getElementById("result").style.display = "block";
  document.getElementById("annualSalary").textContent = annualSalary.toFixed(2);
  document.getElementById("exemptions").textContent = exemptions.toFixed(2);
  document.getElementById("taxableIncome").textContent = taxableIncome.toFixed(2);
  document.getElementById("annualTax").textContent = tax.toFixed(2);
  document.getElementById("monthlyTax").textContent = monthlyTax.toFixed(2);
  document.getElementById("employeeSocialSecurity").textContent =
    employeeSocialSecurity.toFixed(2);
  document.getElementById("companySocialSecurity").textContent =
    companySocialSecurity.toFixed(2);
}

// ================= الوضع الداكن / الفاتح =================
let isDarkMode = false;

function toggleTheme() {
  isDarkMode = !isDarkMode;

  if (isDarkMode) {
    document.body.classList.add('dark-mode');
    document.getElementById('themeToggle').innerHTML =
      '<span class="material-icons">brightness_7</span> Light Mode';
  } else {
    document.body.classList.remove('dark-mode');
    document.getElementById('themeToggle').innerHTML =
      '<span class="material-icons">brightness_4</span> Dark Mode';
  }
}
