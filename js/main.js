const amountInput = document.getElementById("amount");
const conversionType = document.getElementById("conversionType");
const resultDiv = document.getElementById("result");
const arabicTextDiv = document.getElementById("arabic-text");
const title = document.getElementById("title");
const langBtn = document.querySelector(".lang-btn");

let currentLang = "ar";

const texts = {
  ar: {
    title: "محول الليرة السورية",
    placeholder: "أدخل المبلغ",
    oldToNew: "من العملة القديمة الى العملة الجديدة",
    newToOld: "من العملة الجديدة الى العملة القديمة",
    result: "القيمة"
  },
  en: {
    title: "Syrian Lira Converter",
    placeholder: "Enter amount",
    oldToNew: "Old → New",
    newToOld: "New → Old",
    result: "Result"
  }
};

amountInput.addEventListener("input", convert);
conversionType.addEventListener("change", convert);

function toggleLanguage() {
  currentLang = currentLang === "ar" ? "en" : "ar";
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

  title.innerText = texts[currentLang].title;
  amountInput.placeholder = texts[currentLang].placeholder;
  conversionType.options[0].text = texts[currentLang].oldToNew;
  conversionType.options[1].text = texts[currentLang].newToOld;
  langBtn.innerText = currentLang === "ar" ? "EN" : "AR";

  convert();
}

function convert() {
  const amount = parseFloat(amountInput.value);
  if (isNaN(amount) || amount <= 0) {
    resultDiv.style.opacity = 0;
    arabicTextDiv.style.opacity = 0;
    return;
  }

  const value = conversionType.value === "oldToNew" ? amount / 100 : amount * 100;
  resultDiv.innerText = `${texts[currentLang].result}: ${value.toLocaleString()} ليرة سورية`;
  resultDiv.style.opacity = 1;

  if (currentLang === "ar") {
    arabicTextDiv.innerText = numberToArabicWords(value);
    arabicTextDiv.style.opacity = 1;
  } else {
    arabicTextDiv.style.opacity = 0;
  }
}

// فانكشن لتحويل الرقم للعربية الفصحى مع دعم الكسور
function numberToArabicWords(num) {
  const integerPart = Math.floor(num);
  const fractionPart = Math.round((num - integerPart) * 100);

  const intText = convertNumber(integerPart);
  const fracText = fractionPart > 0 ? " و " + convertNumber(fractionPart) + " قرشاً" : "";

  return intText + " ليرة سورية" + fracText;
}

function convertNumber(num) {
  if (num === 0) return "صفر";

  const ones = ["", "واحد", "اثنان", "ثلاثة", "أربعة","خمسة","ستة","سبعة","ثمانية","تسعة"];
  const tens = ["", "عشرة","عشرون","ثلاثون","أربعون","خمسون","ستون","سبعون","ثمانون","تسعون"];
  const teens = ["عشرة","أحد عشر","اثنا عشر","ثلاثة عشر","أربعة عشر","خمسة عشر","ستة عشر","سبعة عشر","ثمانية عشر","تسعة عشر"];
  const hundreds = ["","مئة","مئتان","ثلاثمئة","أربعمئة","خمسمئة","ستمئة","سبعمئة","ثمانمئة","تسعمئة"];

  function convertBelow1000(n) {
    let str = "";
    if (n >= 100) {
      str += hundreds[Math.floor(n/100)];
      n %= 100;
      if (n>0) str += " و ";
    }
    if (n >= 20) {
      str += ones[n%10] ? ones[n%10] + " و " : "";
      str += tens[Math.floor(n/10)];
    } else if (n >=10) {
      str += teens[n-10];
    } else if (n>0) {
      str += ones[n];
    }
    return str;
  }

  let words = "";
  const billion = Math.floor(num / 1_000_000_000);
  const million = Math.floor((num % 1_000_000_000) / 1_000_000);
  const thousand = Math.floor((num % 1_000_000) / 1000);
  const rest = num % 1000;

  if (billion >0) words += (billion===1?"مليار":convertBelow1000(billion)+" مليار");
  if (million>0) words += (words?" و ":"") + (million===1?"مليون":convertBelow1000(million)+" مليون");
  if (thousand>0) words += (words?" و ":"") + (thousand===1?"ألف":convertBelow1000(thousand)+" ألف");
  if (rest>0) words += (words?" و ":"") + convertBelow1000(rest);

  return words;
}

function setQuickValue(value) {
  amountInput.value = value;
  convert();
}





// const amountInput = document.getElementById("amount");
// const conversionType = document.getElementById("conversionType");
// const resultDiv = document.getElementById("result");
// const wordsDiv = document.getElementById("words");
// const title = document.getElementById("title");
// const langBtn = document.querySelector(".lang-btn");

// let currentLang = "ar";

// const texts = {
//   ar: {
//     title: "محول الليرة السورية",
//     placeholder: "أدخل المبلغ",
//     oldToNew: "من العملة القديمة الى العملة الجديدة ",
//     newToOld: "من العملة الجديدة الى العملة القديمة ",
//     result: "القيمة"
//   },
//   en: {
//     title: "Syrian Lira Converter",
//     placeholder: "Enter amount",
//     oldToNew: "Old → New",
//     newToOld: "New → Old",
//     result: "Result"
//   }
// };

// amountInput.addEventListener("input", convert);
// conversionType.addEventListener("change", convert);

// function toggleLanguage() {
//   currentLang = currentLang === "ar" ? "en" : "ar";

//   document.documentElement.lang = currentLang;
//   document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

//   title.innerText = texts[currentLang].title;
//   amountInput.placeholder = texts[currentLang].placeholder;
//   conversionType.options[0].text = texts[currentLang].oldToNew;
//   conversionType.options[1].text = texts[currentLang].newToOld;
//   langBtn.innerText = currentLang === "ar" ? "EN" : "AR";

//   wordsDiv.style.opacity = 0;
//   convert();
// }

// function convert() {
//   const amount = parseFloat(amountInput.value);
//   if (isNaN(amount) || amount <= 0) {
//     resultDiv.style.opacity = 0;
//     wordsDiv.style.opacity = 0;
//     return;
//   }

//   const value =
//     conversionType.value === "oldToNew"
//       ? amount / 100
//       : amount * 100;

//   resultDiv.innerText = `${texts[currentLang].result}: ${value} ل.س`;
//   resultDiv.style.opacity = 1;
//   resultDiv.style.transform = "translateY(0)";

//   if (currentLang === "ar") {
//     wordsDiv.innerText = numberToArabicWords(value) + " ليرة سورية";
//     wordsDiv.style.opacity = 1;
//   } else {
//     wordsDiv.style.opacity = 0;
//   }
// }

// function setQuickValue(value) {
//   amountInput.value = value;
//   convert();
// }
