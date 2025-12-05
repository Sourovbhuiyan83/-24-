const questions = [
  { 
    q: "জুলাই গণঅভ্যুত্থানের পর বাংলাদেশে কোন ধরনের সরকার গঠিত হয়?", 
    options: ["গণতান্ত্রিক সরকার", "সামরিক সরকার", "অন্তর্বর্তীকালীন সরকার", "টেকনোক্র্যাট সরকার"], 
    ans: 2 
  },
  { 
    q: "৫ আগস্ট, ২০২৪-এ শেখ হাসিনার পদত্যাগের পর কে অন্তর্বর্তীকালীন সরকারের প্রধান হিসেবে দায়িত্ব গ্রহণ করেন?", 
    options: ["ড. কামাল হোসেন", "ড. মুহাম্মদ ইউনূস", "বিচারপতি মুহাম্মদ হাবিবুর রহমান", "ব্যারিস্টার মইনুল হোসেন"], 
    ans: 1 
  },
  { 
    q: "অন্তর্বর্তীকালীন সরকার গঠনের পর সাংবিধানিক সংস্কারের রূপরেখা কোন দলিলের মাধ্যমে প্রকাশ করা হয়?", 
    options: ["মুক্তিযুদ্ধের ঘোষণাপত্র", "জুলাই ঘোষণা", "রাষ্ট্রীয় সনদ", "পরিবর্তন দলিল"], 
    ans: 1 
  },
  { 
    q: "জুলাই ঘোষণায় মোট কয়টি দফা বা অঙ্গীকার অন্তর্ভুক্ত ছিল?", 
    options: ["১৬টি", "২০টি", "২৮টি", "৩৩টি"], 
    ans: 2 
  },
  { 
    q: "জুলাই গণঅভ্যুত্থানে নিহতদের সরকারিভাবে কী মর্যাদা দেওয়া হয়েছে?", 
    options: ["সাধারণ নাগরিক", "গণতন্ত্রের সৈনিক", "জাতীয় বীর", "শহীদ ছাত্রনেতা"], 
    ans: 2 
  },
  { 
    q: "জুলাই গণহত্যা-র দ্রুত বিচার নিশ্চিত করতে অন্তর্বর্তীকালীন সরকার কী ধরনের ট্রাইব্যুনাল গঠনের অঙ্গীকার করে?", 
    options: ["আন্তর্জাতিক ট্রাইব্যুনাল", "ফৌজদারি আদালত", "বিশেষ ট্রাইব্যুনাল", "দ্রুত বিচার আদালত"], 
    ans: 2 
  },
  { 
    q: "জুলাই আন্দোলনের পরিপ্রেক্ষিতে সরকারি চাকরিতে কোটা পদ্ধতি বিষয়ে অন্তর্বর্তীকালীন সরকারের অবস্থান কী ছিল?", 
    options: ["কোটা বহাল রাখা", "কোটা পুরোপুরি বাতিল করা", "কোটা সংস্কার করে ৫%", "কোটা সুবিধা বৃদ্ধি করা"], 
    ans: 1 
  },
  { 
    q: "অন্তর্বর্তীকালীন সরকারের মূল লক্ষ্যগুলির মধ্যে কোনটি সর্বাগ্রে ছিল?", 
    options: ["অর্থনৈতিক উন্নয়ন", "দ্রব্যমূল্য নিয়ন্ত্রণ", "অবাধ ও সুষ্ঠু নির্বাচন আয়োজন", "শিক্ষা ব্যবস্থার আধুনিকীকরণ"], 
    ans: 2 
  },
  { 
    q: "জুলাই অভ্যুত্থান-পরবর্তী সময়ে দেশের আইন-শৃঙ্খলা পরিস্থিতির চরম অবনতির জন্য কোন সমস্যাটিকে দায়ী করা হয়?", 
    options: ["রাজনৈতিক অস্থিরতা", "বেকার সমস্যা বৃদ্ধি", "পুলিশের মনোবল হ্রাস ও দিকনির্দেশনাহীনতা", "সীমান্ত সমস্যা"], 
    ans: 2 
  },
  { 
    q: "জুলাইয়ের পরের সরকারে মন্ত্রিসভায় আন্দোলনকারী শিক্ষার্থীদের মধ্য থেকে কতজন সদস্যকে যুক্ত করা হয়?", 
    options: ["৫ জন", "৩ জন", "৭ জন", "২ জন"], 
    ans: 1 
  },
  { 
    q: "জুলাই গণঅভ্যুত্থানের পর যে অন্তর্বর্তীকালীন সরকার গঠিত হয়, তার মন্ত্রীদের কী নামে ডাকা হয়?", 
    options: ["মন্ত্রী", "উপদেষ্টা", "প্রশাসক", "বিশেষ দূত"], 
    ans: 1 
  },
  { 
    q: "জুলাই বিপ্লবের পর কোন রাজনৈতিক দলের উপর 'কার্যত নিষিদ্ধের' মতো পদক্ষেপ নেওয়া হয়?", 
    options: ["জাতীয় পার্টি", "বিএনপি", "আওয়ামী লীগ", "জামায়াতে ইসলামী"], 
    ans: 2 
  },
  { 
    q: "জুলাই গণঅভ্যুত্থানের পর কোন ক্ষেত্রে বৈষম্যের শিকার কর্মকর্তাদের সমান অধিকার নিশ্চিত করার দাবি তোলা হয়?", 
    options: ["সামরিক ক্ষেত্রে", "বেসরকারি ক্ষেত্রে", "সরকারি ক্ষেত্রে", "শিক্ষা ক্ষেত্রে"], 
    ans: 2 
  },
  { 
    q: "জুলাই মাসে দেশব্যাপী কারফিউ জারি এবং সেনাবাহিনী মোতায়েন করা হয়েছিল কত তারিখে?", 
    options: ["১ জুলাই", "১৫ জুলাই", "১৯ জুলাই", "৫ আগস্ট"], 
    ans: 2 
  },
  { 
    q: "সাবেক প্রধানমন্ত্রী শেখ হাসিনাসহ অন্যদের বিরুদ্ধে জুলাই-আগস্ট গণহ*ত্যায় মানবতাবিরোধী অপরাধের মামলায় আনুষ্ঠানিক অভিযোগ গঠন করা হয় কখন?", 
    options: ["জানুয়ারি, ২০২৫", "এপ্রিল, ২০২৫", "জুলাই, ২০২৫", "ডিসেম্বর, ২০২৫"], 
    ans: 2 
  },
  { 
    q: "জুলাই আন্দোলনের সফল পরিসমাপ্তি ঘটে মূলত কোন তারিখে?", 
    options: ["১ জুলাই, ২০২৪", "১৫ জুলাই, ২০২৪", "৩১ জুলাই, ২০২৪", "৫ আগস্ট, ২০২৪"], 
    ans: 3 
  },
  { 
    q: "অন্তর্বর্তীকালীন সরকার 'জুলাই ঘোষণা' বাস্তবায়নের জন্য কিসের আয়োজন করার প্রতিশ্রুতি দেয়?", 
    options: ["উপ-নির্বাচন", "গণভোট", "রাজনৈতিক সংলাপ", "আন্তর্জাতিক সম্মেলন"], 
    ans: 1 
  },
  { 
    q: "জুলাই গণঅভ্যুত্থানের পর সংখ্যালঘু সম্প্রদায়ের উপর হামলার বিচার নিশ্চিত করার দাবিটি কোন দলিলের অন্তর্ভুক্ত?", 
    options: ["জুলাই ঘোষণা", "নতুন সংবিধান", "দাবি সনদ", "রাষ্ট্রীয় নির্দেশনা"], 
    ans: 0 
  },
  { 
    q: "জুলাই গণঅভ্যুত্থানের পর দেশের অর্থনীতিতে কোন প্রভাবটি সবচেয়ে বেশি দৃশ্যমান ছিল?", 
    options: ["বিদেশি বিনিয়োগ বৃদ্ধি", "উন্নয়ন কর্মকাণ্ডে স্থবিরতা", "বেকার সমস্যা হ্রাস", "শেয়ার বাজারে উল্লম্ফন"], 
    ans: 1 
  },
  { 
    q: "জুলাই আন্দোলনের অন্যতম মূল দাবি 'বৈষম্যবিরোধী সংগ্রাম' কিসের বিরুদ্ধে শুরু হয়েছিল?", 
    options: ["রাজনৈতিক দমন-পীড়ন", "আইন-শৃঙ্খলা অবনতি", "সরকারি চাকরির কোটা পদ্ধতি", "অর্থনৈতিক বৈষম্য"], 
    ans: 2 
  },
  { 
    q: "এই কুইজ কে তৈরি করেছে?", 
    options: ["সৌরভ", "ড. ইউনুস", "ডোনাল্ড ট্রাম্প", "মোদি"], 
    ans: 0 
  }
];

let index = 0;
let correct = 0;
let wrong = 0;
let timer;
let timeLeft = 10;

document.getElementById("q-total").innerText = questions.length;

function startQuiz(){
  document.getElementById("start-page").classList.add("hidden");
  document.getElementById("quiz-page").classList.remove("hidden");
  loadQuestion();
}

function loadQuestion(){
  timeLeft = 10;
  startTimer();

  document.getElementById("q-num").innerText = index + 1;
  document.getElementById("question-text").innerText = questions[index].q;

  document.getElementById("progress-bar").style.width =
    ((index) / questions.length) * 100 + "%";

  let optBox = document.getElementById("options");
  optBox.innerHTML = "";

  questions[index].options.forEach((opt, i) => {
    let div = document.createElement("div");
    div.className = "option";
    div.innerHTML = `<b>${String.fromCharCode(65+i)}</b>  ${opt}`;
    div.onclick = () => selectOption(div, i);
    optBox.appendChild(div);
  });

  // 👉 শুধু সৌরভ অপশন clickable
  if(questions[index].q === "এই কুইজ কে তৈরি করেছে?"){
    document.querySelectorAll(".option").forEach(opt => {
      if(!opt.innerText.includes("সৌরভ")){
        opt.style.pointerEvents = "none";
        opt.style.opacity = "0.5";
      }
    });
  }

  document.getElementById("next-btn").disabled = true;
}

function startTimer(){
  clearInterval(timer);
  timer = setInterval(() => {
    document.getElementById("timer").innerText = timeLeft;
    timeLeft--;

    if(timeLeft < 0){
      clearInterval(timer);
      wrong++;

      document.getElementById("options").classList.add("hidden");

      document.querySelectorAll(".option").forEach(opt => {
        opt.style.pointerEvents = "none";
      });

      autoNext();
    }

  }, 1000);
}

function selectOption(div, i){
  clearInterval(timer);

  document.querySelectorAll(".option").forEach(opt => opt.classList.remove("selected"));
  div.classList.add("selected");

  if(i == questions[index].ans) correct++;
  else wrong++;

  document.getElementById("next-btn").disabled = false;
}

function nextQuestion(){
  index++;

  if(index === questions.length){
    document.getElementById("result-btn").disabled = false;
    document.getElementById("next-btn").disabled = true;
    return;
  }

  document.getElementById("options").classList.remove("hidden");
  document.querySelectorAll(".option").forEach(opt => {
    opt.style.pointerEvents = "auto";
  });

  loadQuestion();
}

function autoNext(){
  document.getElementById("next-btn").disabled = false;
}

function showResult(){
  document.getElementById("quiz-page").classList.add("hidden");
  document.getElementById("result-page").classList.remove("hidden");

  let percent = Math.floor((correct / questions.length) * 100);

  document.getElementById("percent-text").innerText = `Score: ${percent}%`;
  document.getElementById("correct-text").innerText = `Correct: ${correct}`;
  document.getElementById("wrong-text").innerText = `Wrong: ${wrong}`;
}
