// Personalize these values before sharing your birthday site.
const HER_NAME = "Sneha";
document.getElementById("heroName").textContent = HER_NAME;
document.getElementById("letterName").textContent = HER_NAME;

// Cinematic loading screen
let load = 0;
const bar = document.getElementById("loadBar");
const loadText = document.getElementById("loadText");
const loaderTimer = setInterval(() => {
  load += 5 + Math.random() * 12;
  if (load >= 100) {
    load = 100;
    clearInterval(loaderTimer);
    loadText.textContent = "Ready for your surprise 💖";
    setTimeout(() => document.getElementById("loader").classList.add("done"), 450);
  }
  bar.style.width = load + "%";
}, 100);

// Page navigation
let currentPage = 0;
function showPage(index) {
  document.querySelectorAll(".page").forEach((page, i) => page.classList.toggle("active", i === index));
  currentPage = index;
  window.scrollTo({top: 0, behavior: "smooth"});
}

// Optional music: put a file named song.mp3 beside index.html
const music = new Audio("su.mp3");
music.loop = true;
music.volume = 0.45;
let musicOn = false;
async function toggleMusic() {
  const button = document.getElementById("musicBtn");
  if (!musicOn) {
    try {
      await music.play();
      musicOn = true;
      button.textContent = "♫ Music: On";
    } catch {
      button.textContent = "♫ Add song.mp3";
      alert("Add your chosen music file named song.mp3 to the website folder, then press Music again.");
    }
  } else {
    music.pause();
    musicOn = false;
    button.textContent = "♫ Music: Off";
  }
}

// Love quiz
const quiz = [
  {q:"sbse jada sundar kon hai? 😍",a:["Me 😎","You 🥰","Both of us ❤️"],f:["Nice try 😂 you loss!","Correct answer! Obviously you 💖","Aww, double cuteness! 💞"]},
  {q:"Sbse jada chid-chidata kon hai? 😂",a:["Me 🙈","You 😇","We both are"],f:["bHAUT KHUB SHI JAWAB? 😂","Noopee..😁!","No its only you 😎"]},
  {q:"Aap bauni kaise ho gay?",a:["Chalte Chalte ghis gai😭","Expire Complan pii li thi","YE SB HUA THA "],f:["NOPEE...😊 ✨","Again wrong 😄","Han ji bikul shi hain app! 💕"]},
  {q:"WHAT IS BEST THING ABOUT YOU😋?",a:["Your smile 😊","Your kind heart 💖","Everything🙈🤭! 🌸"],f:["That smile is magical!","Your kind heart makes me shine🌚.","All of the above, no debate 🌚🙈💗"]},
  {q:"What should your birthday be full of?",a:["FUN 😂","Sweet surprises 🎁","YA MAI AA JAU👀"],f:["More laughter coming right up!","Surprise mode: activated 🎁","Mai Aunga Intzae kijiye👀😜💖"]},
  {q:"Ready for your final birthday surprise?",a:["YES! 💖","Open it now! 🎉","Absolutely!"],f:["Let's make this birthday magical!","Here comes the big surprise!","Birthday adventure complete soon!"]}
];
let qi = 0;
let answered = false;
function renderQuiz() {
  document.getElementById("quizCount").textContent = `Question ${qi+1} of ${quiz.length}`;
  document.getElementById("quizQuestion").textContent = quiz[qi].q;
  document.getElementById("quizFeedback").textContent = "Pick the answer that feels right 💕";
  document.getElementById("quizNext").textContent = qi === quiz.length-1 ? "Finish Quiz →" : "Next Question →";
  const wrap = document.getElementById("answers");
  wrap.innerHTML = "";
  quiz[qi].a.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.textContent = choice;
    btn.onclick = () => {
      document.getElementById("quizFeedback").textContent = quiz[qi].f[i];
      answered = true;
      wrap.querySelectorAll("button").forEach(b => b.disabled = true);
      btn.classList.add("picked");
    };
    wrap.appendChild(btn);
  });
}
function nextQuiz() {
  if (qi < quiz.length-1) qi++;
  else { qi = 0; showPage(2); }
  answered = false;
  renderQuiz();
}
renderQuiz();

// Photo slideshow: replace photos/photo1.jpg ... photo5.jpg with your own.
const slides = [
  ["s4.jpeg","Aapki chor jaisi smile🤭","The kind of smile that brightens a day 🌸"],
  ["s1.jpeg","POKKIE GIRL👀😉","The kind of smile that brightens a day 🌸"],
  ["s3.jpeg","Hayeee....🙈","Every memory has its own magic ✨"],
  ["s6.jpeg","A moment to remember","Some pictures say so much 💕"],
  ["s2.jpeg","Always a favorite","Here's to more happy memories 💖"]
];
let slide = 0;
function renderSlide() {
  const img = document.getElementById("slideImg");
  img.style.opacity = 0;
  setTimeout(() => {
    img.src = slides[slide][0];
    img.onerror = () => { img.style.background = "linear-gradient(135deg,#61234e,#251033)"; };
    document.getElementById("slideTitle").textContent = slides[slide][1];
    document.getElementById("slideCaption").textContent = slides[slide][2];
    img.style.opacity = 1;
  }, 150);
  document.getElementById("dots").innerHTML = slides.map((_,i) =>
    `<button class="${i===slide?'active':''}" onclick="goSlide(${i})" aria-label="Go to photo ${i+1}"></button>`
  ).join("");
}
function changeSlide(direction) { slide = (slide + direction + slides.length) % slides.length; renderSlide(); }
function goSlide(index) { slide = index; renderSlide(); }
renderSlide();
setInterval(() => { if (document.getElementById("p2").classList.contains("active")) changeSlide(1); }, 5500);

// Gift opening
function openGift() {
  const gift = document.getElementById("bigGift");
  gift.animate([{transform:"scale(1) rotateY(-8deg)"},{transform:"scale(1.15) rotateY(12deg) translateY(-20px)"},{transform:"scale(.9) rotateY(0deg)"}],{duration:650,easing:"ease-in-out"});
  document.getElementById("giftMessage").classList.add("show");
  document.getElementById("giftHint").textContent = "Surprise unlocked! 💖";
  confetti(45);
}

// Interactive candles
let candlesBlown = 0;
function blowOne(index) {
  const candle = document.querySelectorAll(".candle")[index];
  if (!candle.classList.contains("out")) {
    candle.classList.add("out");
    candlesBlown++;
  }
  if (candlesBlown >= 4) finishWish();
}
function blowAll() {
  document.querySelectorAll(".candle").forEach(c => c.classList.add("out"));
  candlesBlown = 4;
  finishWish();
}
function finishWish() {
  document.getElementById("micStatus").textContent = "All candles are out! Your wish is sent to the birthday stars ✨";
  document.getElementById("wishMessage").classList.add("show");
  confetti(70);
}
async function startMic() {
  const status = document.getElementById("micStatus");
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    status.textContent = "Microphone needs HTTPS or localhost. Try the Tap to Blow button!";
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({audio:true});
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const analyser = context.createAnalyser();
    const source = context.createMediaStreamSource(stream);
    analyser.fftSize = 512;
    source.connect(analyser);
    const data = new Uint8Array(analyser.fftSize);
    status.textContent = "Microphone ready! Blow gently towards it 💨";
    let start = performance.now();
    function listen() {
      analyser.getByteTimeDomainData(data);
      let sum = 0;
      for (let i=0;i<data.length;i++) { const v=(data[i]-128)/128; sum+=v*v; }
      const volume = Math.sqrt(sum/data.length);
      if (volume > 0.19) {
        blowAll();
        stream.getTracks().forEach(t=>t.stop());
        context.close();
        return;
      }
      if (performance.now()-start > 15000) {
        stream.getTracks().forEach(t=>t.stop());
        context.close();
        status.textContent = "Mic timed out. You can tap to blow the candles instead 💗";
        return;
      }
      requestAnimationFrame(listen);
    }
    listen();
  } catch {
    status.textContent = "Microphone permission was denied or unavailable. Use Tap to Blow instead.";
  }
}

// Fireworks/confetti finale
function confetti(amount=50) {
  const layer = document.getElementById("confettiLayer");
  const symbols = ["💖","✨","🌸","♥","🎉","✦"];
  for (let i=0;i<amount;i++) {
    const item = document.createElement("span");
    item.textContent = symbols[Math.floor(Math.random()*symbols.length)];
    item.style.position = "absolute";
    item.style.left = Math.random()*100+"vw";
    item.style.top = "-30px";
    item.style.fontSize = (15+Math.random()*20)+"px";
    item.animate([{transform:"translateY(0) rotate(0)",opacity:1},{transform:`translateY(${innerHeight+80}px) rotate(${Math.random()*900}deg)`,opacity:0}],{duration:2500+Math.random()*2500,easing:"ease-in"});
    layer.appendChild(item);
    setTimeout(()=>item.remove(),5200);
  }
}
function celebrate() {
  showPage(5);
  confetti(120);
}
