let currentGame="";
let score=0;
let tries=0;
let secretNumber=0;
let musicStarted=false;

function showPage(id){
document.querySelectorAll(".page").forEach(p=>{
p.classList.remove("active");
});
let page=document.getElementById(id);
if(page) page.classList.add("active");
  if(id==="tools") loadTools();
window.scrollTo({top:0,behavior:"smooth"});
}

function startMusic(){
let music=document.getElementById("backgroundMusic");
if(!music)return;

if(music.paused){
music.volume=0.25;
music.play().then(()=>{
musicStarted=true;
}).catch(()=>{});
}
}

document.addEventListener("click",startMusic);

function stopNexusMusic(){
let music=document.getElementById("backgroundMusic");
if(music){
music.pause();
music.currentTime=0;
musicStarted=false;
}
}

window.addEventListener("pagehide",stopNexusMusic);
window.addEventListener("beforeunload",stopNexusMusic);

document.addEventListener("visibilitychange",()=>{
    if(document.hidden){
        stopNexusMusic();
    }
});

function startGame(game){
    currentGame = game;
    let area = document.getElementById("gameArea");

    if(game === "guess"){
        secretNumber = Math.floor(Math.random() * 100) + 1;
        tries = 0;

        area.innerHTML = `
            <h3>🎯 NUMBER GUESS</h3>
            <p>Tebak angka dari 1 sampai 100.</p>
            <input id="guessInput" type="number" placeholder="Masukkan angka">
            <button onclick="guessCheck()">TEBAK</button>
            <p id="guessStatus">Mulai permainan!</p>
        `;
    }

    if(game === "rps") startRPS();
    if(game === "memory") startMemory();
    if(game === "reaction") startReaction();

    if(game === "math") startMathRush();
    if(game === "color") startColorMatch();
    if(game === "typing") startTypeMaster();
    if(game === "tictactoe") startTicTacToe();
    if(game === "whack") startWhack();
    if(game === "coin") startCoinFlip();
}
function guessCheck(){
let input=document.getElementById("guessInput");
let status=document.getElementById("guessStatus");
let n=Number(input.value);

if(!input.value || n<1 || n>100){
status.textContent="Masukkan angka 1-100!";
return;
}

tries++;
if(n===secretNumber){
status.textContent="BENAR! Percobaan: "+tries;
}else if(n<secretNumber){
status.textContent="Terlalu kecil! Coba lagi.";
}else{
status.textContent="Terlalu besar! Coba lagi.";
}
}

function startRPS(){
document.getElementById("gameArea").innerHTML=`
<h3>✊ ROCK PAPER SCISSORS</h3>
<button onclick="playRPS('Batu')">✊ Batu</button>
<button onclick="playRPS('Kertas')">✋ Kertas</button>
<button onclick="playRPS('Gunting')">✌️ Gunting</button>
<p id="rpsResult">Pilih gerakanmu!</p>`;
}
function playRPS(player){
let choices=["Batu","Kertas","Gunting"];
let bot=choices[Math.floor(Math.random()*3)];
let result="";

if(player===bot){
result="SERI!";
}else if(
(player==="Batu" && bot==="Gunting") ||
(player==="Kertas" && bot==="Batu") ||
(player==="Gunting" && bot==="Kertas")
){
result="KAMU MENANG!";
}else{
result="KAMU KALAH!";
}

document.getElementById("rpsResult").innerHTML=
"Kamu: "+player+"<br>Bot: "+bot+"<br>"+result;
}
function startMemory(){
let symbols=["🎮","🔥","⭐","🚀","💎","🎯"];
let cards=[...symbols,...symbols].sort(()=>Math.random()-.5);
let opened=[];
let matched=0;

let area=document.getElementById("gameArea");
area.innerHTML="<h3>🧠 MEMORY GAME</h3><div id='memoryBoard'></div>";

let board=document.getElementById("memoryBoard");
board.style.display="grid";
board.style.gridTemplateColumns="repeat(4,1fr)";
board.style.gap="10px";

cards.forEach((symbol,i)=>{
let card=document.createElement("button");
card.textContent="?";
card.style.padding="20px 5px";
card.style.fontSize="24px";

card.onclick=()=>{
if(opened.length===2 || card.dataset.done) return;
card.textContent=symbol;
opened.push({card,symbol});

if(opened.length===2){
if(opened[0].symbol===opened[1].symbol){
opened.forEach(x=>x.card.dataset.done="1");
matched++;
opened=[];
if(matched===6) alert("KAMU MENANG!");
}else{
setTimeout(()=>{
opened.forEach(x=>x.card.textContent="?");
opened=[];
},700);
}
}
};
board.appendChild(card);
});
}
let reactionTimer;
let reactionStart;

function startReaction(){
let area=document.getElementById("gameArea");
area.innerHTML=`
<h3>⚡ REACTION TEST</h3>
<p id="reactionStatus">Tekan tombol untuk mulai.</p>
<button id="reactionBtn" onclick="reactionBegin()">START</button>`;
}

function reactionBegin(){
let btn=document.getElementById("reactionBtn");
let status=document.getElementById("reactionStatus");

btn.disabled=true;
btn.textContent="TUNGGU...";
status.textContent="Bersiaplah!";

reactionTimer=setTimeout(()=>{
reactionStart=Date.now();
btn.disabled=false;
btn.textContent="KLIK SEKARANG!";
btn.onclick=reactionClick;
status.textContent="SEKARANG!";
},1500+Math.random()*3000);
}
function reactionClick(){
let time=Date.now()-reactionStart;
document.getElementById("reactionStatus").textContent=
"Waktu reaksimu: "+time+" ms";

let btn=document.getElementById("reactionBtn");
btn.textContent="COBA LAGI";
btn.onclick=reactionBegin;
}
const academyData = {
9:{
Matematika:[
{
bab:"Bilangan Berpangkat dan Bentuk Akar",
sub:[
["Pengertian Bilangan Berpangkat",
"Bilangan berpangkat adalah perkalian berulang dari bilangan yang sama.\n\nContoh:\n2³ = 2 × 2 × 2 = 8.\n\nAngka 2 disebut bilangan pokok, sedangkan 3 disebut pangkat."],
["Sifat Perpangkatan",
"aᵐ × aⁿ = aᵐ⁺ⁿ\n\naᵐ ÷ aⁿ = aᵐ⁻ⁿ\n\n(aᵐ)ⁿ = aᵐˣⁿ\n\na⁰ = 1, untuk a ≠ 0.\n\nContoh:\n2³ × 2² = 2⁵ = 32."],
["Pangkat Negatif",
"a⁻ⁿ = 1/aⁿ.\n\nContoh:\n2⁻³ = 1/2³ = 1/8."],
["Bentuk Akar",
"Bentuk akar adalah bentuk bilangan yang memuat tanda akar.\n\nContoh:\n√25 = 5 karena 5 × 5 = 25.\n\n√36 = 6."],
["Operasi Bentuk Akar",
"Penjumlahan:\n2√3 + 4√3 = 6√3.\n\nPerkalian:\n√2 × √8 = √16 = 4."]
],
quiz:[
["Hasil dari 2³ × 2² adalah...",["16","32","64","128"],1],
["Nilai √81 adalah...",["7","8","9","10"],2],
["Hasil 3⁻² adalah...",["9","1/9","-9","1/6"],1]
]
},
{
bab:"Persamaan dan Fungsi Kuadrat",
sub:[
["Pengertian Persamaan Kuadrat",
"Persamaan kuadrat adalah persamaan dengan pangkat tertinggi variabel dua.\n\nBentuk umum:\nax² + bx + c = 0\n\na tidak boleh sama dengan nol."],
["Faktorisasi",
"Faktorisasi adalah mengubah bentuk persamaan menjadi perkalian faktor.\n\nContoh:\nx² + 5x + 6 = 0\n(x + 2)(x + 3) = 0\n\nMaka x = -2 atau x = -3."],
["Rumus ABC",
"Rumus untuk mencari akar persamaan kuadrat:\n\nx = (-b ± √(b² - 4ac)) / 2a\n\nRumus ini digunakan ketika pemfaktoran sulit dilakukan."],
["Fungsi Kuadrat",
"Bentuk umum fungsi kuadrat:\nf(x) = ax² + bx + c.\n\nGrafiknya berbentuk parabola."]
],
quiz:[
["Bentuk umum persamaan kuadrat adalah...",["ax+b=0","ax²+bx+c=0","ax³+b=0","a+b+c"],1],
["Akar dari x²-9=0 adalah...",["3 dan -3","9 dan 1","3 dan 3","0 dan 9"],0]
]
},
{
bab:"Transformasi Geometri",
sub:[
["Pengertian Transformasi",
"Transformasi geometri adalah perubahan posisi atau bentuk suatu objek pada bidang koordinat."],
["Translasi",
"Translasi adalah pergeseran titik.\n\n(x,y) → (x+a,y+b)\n\nContoh:\n(2,3) digeser (4,1) menjadi (6,4)."],
["Refleksi",
"Refleksi adalah pencerminan.\n\nTerhadap sumbu X: (x,y) → (x,-y).\n\nTerhadap sumbu Y: (x,y) → (-x,y)."],
["Rotasi dan Dilatasi",
"Rotasi adalah perputaran suatu objek.\n\nDilatasi adalah perubahan ukuran objek berdasarkan faktor skala."]
],
quiz:[
["Transformasi yang berarti pergeseran adalah...",["Refleksi","Rotasi","Translasi","Dilatasi"],2]
]
}
],
"Bahasa Indonesia":[
{
bab:"Teks Laporan Percobaan",
sub:[
["Pengertian",
"Teks laporan percobaan adalah teks yang menyampaikan hasil kegiatan percobaan secara sistematis dan berdasarkan fakta."],
["Struktur Teks",
"1. Tujuan percobaan.\n2. Alat dan bahan.\n3. Langkah-langkah.\n4. Hasil percobaan.\n5. Kesimpulan."],
["Ciri Kebahasaan",
"Menggunakan bahasa baku, istilah teknis, kalimat objektif, dan kata kerja yang menjelaskan kegiatan."]
],
quiz:[
["Bagian yang berisi hasil akhir percobaan adalah...",["Tujuan","Alat","Kesimpulan","Bahan"],2]
]
},
{
bab:"Pidato Persuasif",
sub:[
["Pengertian Pidato",
"Pidato persuasif adalah penyampaian gagasan yang bertujuan mengajak atau memengaruhi pendengar."],
["Struktur Pidato",
"1. Pembukaan.\n2. Isi.\n3. Penutup."],
["Ciri Kebahasaan",
"Menggunakan kalimat ajakan, kata-kata persuasif, dan alasan yang mendukung pendapat."]
],
quiz:[
["Tujuan utama pidato persuasif adalah...",["Menghibur","Mengajak","Menggambarkan","Menceritakan"],1]
]
}
]
}
};
function openClass(level){
let area=document.getElementById("subjectArea");

let subjects=level===9?
["Matematika","Bahasa Indonesia","Bahasa Inggris","IPA","IPS","Informatika","PPKn"]:
["Matematika","Bahasa Indonesia","Bahasa Inggris","Biologi","Fisika","Kimia","Sejarah","Geografi","Ekonomi","Informatika"];

area.innerHTML=`
<button onclick="showPage('academy')">← KEMBALI</button>
<h2>📚 KELAS ${level}</h2>
<div class="feature-grid" id="subjectGrid"></div>`;

let grid=document.getElementById("subjectGrid");

subjects.forEach(subject=>{
let card=document.createElement("div");
card.className="feature-card";
card.innerHTML=`<h3>📘 ${subject}</h3><p>Buka daftar BAB dan materi.</p>`;
card.onclick=()=>openSubject(level,subject);
grid.appendChild(card);
});
}

function openSubject(level,subject){
let data=academyData[level]?.[subject];
let area=document.getElementById("subjectArea");

if(!data){
area.innerHTML=`
<button onclick="openClass(${level})">← KEMBALI</button>
<h2>${subject}</h2>
<p>Materi mata pelajaran ini akan ditambahkan pada tahap berikutnya.</p>`;
return;
}

area.innerHTML=`
<button onclick="openClass(${level})">← KEMBALI</button>
<h2>📚 ${subject}</h2>
<div class="feature-grid" id="chapterGrid"></div>`;

let grid=document.getElementById("chapterGrid");

data.forEach((chapter,index)=>{
let card=document.createElement("div");
card.className="feature-card";
card.innerHTML=`
<h3>BAB ${index+1}</h3>
<p>${chapter.bab}</p>
<button>BUKA BAB ↗</button>`;
card.onclick=()=>openChapter(level,subject,index);
grid.appendChild(card);
});
}
function openChapter(level,subject,index){
let chapter=academyData[level][subject][index];
let area=document.getElementById("subjectArea");

area.innerHTML=`
<button onclick="openSubject(${level},'${subject}')">← KEMBALI</button>
<h2>BAB ${index+1}</h2>
<h3>${chapter.bab}</h3>
<div class="feature-grid" id="subGrid"></div>
<div id="lessonContent"></div>`;

let grid=document.getElementById("subGrid");

chapter.sub.forEach((item,i)=>{
let card=document.createElement("div");
card.className="feature-card";
card.innerHTML=`
<h3>${i+1}. ${item[0]}</h3>
<p>Buka materi pembelajaran</p>`;
card.onclick=()=>showAcademyLesson(level,subject,index,i);
grid.appendChild(card);
});
}

function showAcademyLesson(level,subject,bab,sub){
let item=academyData[level][subject][bab].sub[sub];

document.getElementById("lessonContent").innerHTML=`
<div class="feature-card">
<h2>${item[0]}</h2>
<div class="lesson-text">${item[1].replace(/\n/g,"<br>")}</div>
<br>
<button onclick="openChapter(${level},'${subject}',${bab})">← DAFTAR SUBBAB</button>
</div>`;
}
function showAcademyQuiz(level,subject,bab){
let questions=academyData[level][subject][bab].quiz;
let area=document.getElementById("lessonContent");

if(!questions || !questions.length){
area.innerHTML="<p>Latihan belum tersedia.</p>";
return;
}

let score=0;

area.innerHTML=`
<h2>✏️ LATIHAN BAB</h2>
<div id="quizQuestions"></div>
<button onclick="checkAcademyQuiz(${level},'${subject}',${bab})">PERIKSA JAWABAN</button>
<h3 id="quizScore"></h3>`;

let box=document.getElementById("quizQuestions");

questions.forEach((q,i)=>{
box.innerHTML+=`
<div class="feature-card">
<h3>${i+1}. ${q[0]}</h3>
${q[1].map((option,j)=>`
<label style="display:block;padding:8px">
<input type="radio" name="academyQ${i}" value="${j}">
${option}
</label>`).join("")}
</div>`;
});
}

function checkAcademyQuiz(level,subject,bab){
let questions=academyData[level][subject][bab].quiz;
let score=0;

questions.forEach((q,i)=>{
let answer=document.querySelector('input[name="academyQ'+i+'"]:checked');
if(answer && Number(answer.value)===q[2])score++;
});

document.getElementById("quizScore").textContent=
"Nilai kamu: "+Math.round(score/questions.length*100)+
" ("+score+"/"+questions.length+")";
}
function addChapterActions(level,subject,index){
let area=document.getElementById("lessonContent");

area.innerHTML=`
<div class="feature-grid">
<div class="feature-card">
<h3>📝 RINGKASAN BAB</h3>
<p>Pelajari inti pembahasan.</p>
<button onclick="showAcademySummary(${level},'${subject}',${index})">BUKA</button>
</div>
<div class="feature-card">
<h3>✏️ LATIHAN SOAL</h3>
<p>Uji pemahamanmu.</p>
<button onclick="showAcademyQuiz(${level},'${subject}',${index})">MULAI</button>
</div>
</div>`;
}

function showAcademySummary(level,subject,index){
let chapter=academyData[level][subject][index];

document.getElementById("lessonContent").innerHTML=`
<div class="feature-card">
<h2>📝 RINGKASAN</h2>
<h3>${chapter.bab}</h3>
${chapter.sub.map(item=>`
<p><b>${item[0]}</b></p>
<p>${item[1].replace(/\n/g,"<br>")}</p>
<hr>`).join("")}
<button onclick="openChapter(${level},'${subject}',${index})">KEMBALI</button>
</div>`;
}
function openTKA(subject){
let area=document.getElementById("tkaArea");
  
area.innerHTML=`
<h3>🏆 TKA ${subject}</h3>
<p>Persiapan Tes Kemampuan Akademik Kelas 9.</p>
<div class="feature-card">
<h3>SIMULASI TKA</h3>
<p>Latihan soal dan pembahasan.</p>
<button onclick="startTKA('${subject}')">MULAI SIMULASI</button>
</div>
<div id="tkaQuiz"></div>`;
}

function startTKA(subject){
let area=document.getElementById("tkaQuiz");
area.innerHTML=`
<h3>${subject}</h3>
<p>Bank soal resmi dan latihan TKA akan disiapkan di bagian ini.</p>
<p>Simulasi belum dimulai.</p>`;
}
function loadTools(){
let area=document.getElementById("toolsArea");

area.innerHTML=`
<div class="feature-grid">

<div class="feature-card" onclick="openCalculator()">
<h3>🧮 CALCULATOR</h3>
<p>Kalkulator digital.</p>
</div>

<div class="feature-card" onclick="openSavings()">
<h3>💰 NEXUS SAVINGS</h3>
<p>Catat uang masuk, pengeluaran, riwayat transaksi, dan target.</p>
</div>

<div class="feature-card" onclick="openConverter()">
<h3>🔄 CONVERTER</h3>
<p>Konversi bilangan.</p>
</div>

<div class="feature-card" onclick="openStopwatch()">
<h3>⏱️ STOPWATCH</h3>
<p>Pengukur waktu.</p>
</div>

</div>

<div id="toolContent"></div>
`;
}
function openCalculator(){
document.getElementById("toolContent").innerHTML=`
<h3>🧮 CALCULATOR</h3>
<input id="calcInput" placeholder="Contoh: 25*4+10">
<button onclick="calculate()">HITUNG</button>
<p id="calcResult">Hasil: -</p>`;
}

function calculate(){
let input=document.getElementById("calcInput").value;
if(!/^[0-9+\-*/().\s]+$/.test(input)){
document.getElementById("calcResult").textContent="Input tidak valid";
return;
}
try{
let result=Function('"use strict";return ('+input+')')();
document.getElementById("calcResult").textContent="Hasil: "+result;
}catch(e){
document.getElementById("calcResult").textContent="Perhitungan salah";
}
}
function openConverter(){
document.getElementById("toolContent").innerHTML=`
<h3>🔄 NUMBER CONVERTER</h3>
<input id="convertInput" type="number" placeholder="Masukkan angka">
<select id="convertBase">
<option value="2">Biner</option>
<option value="8">Oktal</option>
<option value="10">Desimal</option>
<option value="16">Hexadecimal</option>
</select>
<button onclick="convertNumber()">CONVERT</button>
<p id="convertResult">Hasil: -</p>`;
}

function convertNumber(){
let n=Number(document.getElementById("convertInput").value);
let base=Number(document.getElementById("convertBase").value);
if(!Number.isSafeInteger(n)){
document.getElementById("convertResult").textContent="Masukkan bilangan bulat yang valid.";
return;
}
document.getElementById("convertResult").textContent=
"Hasil: "+n.toString(base).toUpperCase();
}
let stopwatchInterval;
let stopwatchSeconds=0;

function openStopwatch(){
document.getElementById("toolContent").innerHTML=`
<h3>⏱️ STOPWATCH</h3>
<h2 id="stopwatchDisplay">00:00</h2>
<button onclick="startStopwatch()">START</button>
<button onclick="stopStopwatch()">STOP</button>
<button onclick="resetStopwatch()">RESET</button>`;
}

function updateStopwatch(){
stopwatchSeconds++;
let min=Math.floor(stopwatchSeconds/60);
let sec=stopwatchSeconds%60;
document.getElementById("stopwatchDisplay").textContent=
String(min).padStart(2,"0")+":"+
String(sec).padStart(2,"0");
}

function startStopwatch(){
if(stopwatchInterval) return;
stopwatchInterval=setInterval(updateStopwatch,1000);
}

function stopStopwatch(){
clearInterval(stopwatchInterval);
stopwatchInterval=null;
}

function resetStopwatch(){
stopStopwatch();
stopwatchSeconds=0;
document.getElementById("stopwatchDisplay").textContent="00:00";
}
let savings;

try {
  savings = JSON.parse(localStorage.getItem("nexusSavings"));
} catch(e) {
  savings = null;
}

if(!savings || typeof savings !== "object"){
  savings = {
    target: 50000,
    transactions: []
  };
}

if(!Array.isArray(savings.transactions)){
  savings.transactions = [];
}

if(!Number.isFinite(Number(savings.target)) || Number(savings.target) <= 0){
  savings.target = 50000;
}

function saveSavings(){
  localStorage.setItem("nexusSavings", JSON.stringify(savings));
}

function formatRupiah(value){
  return "Rp" + Number(value).toLocaleString("id-ID");
}

function openSavings(){
  showPage("tools");

  document.getElementById("toolsArea").innerHTML = `
    <div class="savings-card">

      <button onclick="loadTools()">← KEMBALI</button>

      <h2>💰 NEXUS SAVINGS</h2>
      <p class="saving-subtitle">YOUR PERSONAL FINANCIAL SPACE</p>

      <div class="saving-main">
  <small>NEXUS MONEY TRACKER</small>
  <h1>TRACK YOUR MONEY</h1>
  <span>✦ MANAGE YOUR FINANCES</span>
</div>

      <div class="saving-stats">
      <div class="chickem-section">
  <div class="chicken-bank saving-main" id="piggyBank">
  <video id="ChickenVideo" autoplay muted loop playsinline>
    <source src="greey.mp4" type="video/mp4">
  </video>
</div>
</div>
  </div>

  <h2 id="savingBalance">Rp0</h2>
  <p>SISA UANG KAMU</p>

  <div id="moneyAnimation"></div>
</div>
        <div>
          <small>UANG MASUK</small>
          <h3 id="savingIncome">Rp0</h3>
        </div>
        <div>
          <small>PENGELUARAN</small>
          <h3 id="savingExpense">Rp0</h3>
        </div>
      </div>

      <div class="saving-target">
        <h3>🎯 TARGET TABUNGAN</h3>
        <h2 id="savingTargetText">Rp50.000</h2>

        <div class="saving-track">
          <div id="savingFill" class="saving-fill"></div>
        </div>

        <p id="savingPercent">0% tercapai</p>

        <input id="savingTarget" type="number"
          placeholder="Target baru">

        <button onclick="setSavingTarget()">SIMPAN TARGET</button>
      </div>

      <div class="saving-actions">
        <div>
          <h3>＋ UANG MASUK</h3>
          <input id="savingAmount" type="number"
            placeholder="Nominal uang masuk">
          <input id="savingNote"
            placeholder="Catatan transaksi">
          <button onclick="addSaving('in')">
            TAMBAH UANG
          </button>
        </div>

        <div>
          <h3>－ PENGELUARAN</h3>
          <input id="expenseAmount" type="number"
            placeholder="Nominal pengeluaran">
          <input id="expenseNote"
            placeholder="Catatan transaksi">
          <button onclick="addSaving('out')">
            CATAT PENGELUARAN
          </button>
        </div>
      </div>

      <div class="saving-history">
        <h3>📜 RIWAYAT TRANSAKSI</h3>
        <div id="savingHistory"></div>
      </div>

    </div>
  `;

  renderSavings();
}

function setSavingTarget(){
  let input = document.getElementById("savingTarget");
  let target = Number(input.value);

  if(!Number.isSafeInteger(target) || target <= 0){
    alert("Masukkan target yang benar!");
    return;
  }

  savings.target = target;

  saveSavings();
  renderSavings();

  input.value = "";

  alert("Target tabungan berhasil diperbarui!");
}

function addSaving(type){
  let amountInput = document.getElementById(
    type === "in" ? "savingAmount" : "expenseAmount"
  );

  let noteInput = document.getElementById(
    type === "in" ? "savingNote" : "expenseNote"
  );

  let amount = Number(amountInput.value);

  if(!Number.isSafeInteger(amount) || amount <= 0){
    alert("Masukkan nominal yang benar!");
    return;
  }

  savings.transactions.unshift({
    id: Date.now(),
    type: type,
    amount: amount,
    note: noteInput.value.trim() || "Transaksi",
    date: new Date().toLocaleString("id-ID")
  });

  saveSavings();

  amountInput.value = "";
  noteInput.value = "";

  renderSavings();
  playSavingAnimation(type);
}
function playSavingAnimation(type){
  let chicken = document.getElementById("piggyBank");
  let area = document.getElementById("moneyAnimation");

  if(!chicken || !area) return;

  chicken.classList.remove("active");
  void chicken.offsetWidth;
  chicken.classList.add("active");

  let money = document.createElement("div");

  money.className = "money-fly";

  if(type === "out"){
    money.classList.add("money-out");
    money.textContent = "💸";
  } else {
    money.textContent = "💵";
  }

  money.style.left = "50%";
  money.style.top = "45%";

  area.appendChild(money);

  setTimeout(() => money.remove(), 1100);
}
function renderSavings(){
  let income = savings.transactions
    .filter(t => t.type === "in")
    .reduce((sum,t) => sum + Number(t.amount), 0);

  let expense = savings.transactions
    .filter(t => t.type === "out")
    .reduce((sum,t) => sum + Number(t.amount), 0);

  let balance = income - expense;

  document.getElementById("savingBalance").textContent =
    formatRupiah(balance);

  document.getElementById("savingIncome").textContent =
    formatRupiah(income);

  document.getElementById("savingExpense").textContent =
    formatRupiah(expense);

  document.getElementById("savingTargetText").textContent =
    formatRupiah(savings.target);

  let percent = savings.target > 0
    ? Math.min(100, Math.max(0, balance / savings.target * 100))
    : 0;

  document.getElementById("savingFill").style.width =
    percent + "%";

  document.getElementById("savingPercent").textContent =
    percent.toFixed(1) + "% target tercapai";

  renderSavingHistory();

    renderSavings();
}
  function syncChickenSize(){
    const banner = document.querySelector(".saving-main");
    const chicken = document.querySelector(".chicken-bank");

    if(!banner || !chicken) return;

    chicken.style.height = banner.offsetHeight + "px";
  }
    function startMathRush(){
let a=Math.floor(Math.random()*20)+1;
let b=Math.floor(Math.random()*20)+1;
let answer=a+b;
window.mathScore=0;

document.getElementById("gameArea").innerHTML=`
<h3>🔢 MATH RUSH</h3>
<h2>${a} + ${b} = ?</h2>
<input id="mathAnswer" type="number" placeholder="Jawaban">
<button onclick="checkMath(${answer})">SUBMIT</button>
<p id="mathScore">Score: 0</p>
<p id="mathStatus">Ayo jawab!</p>`;
}

function checkMath(answer){
let input=document.getElementById("mathAnswer");
let status=document.getElementById("mathStatus");

if(Number(input.value)===answer){
window.mathScore++;
status.textContent="BENAR!";
}else{
status.textContent="SALAH!";
}

let a=Math.floor(Math.random()*20)+1;
let b=Math.floor(Math.random()*20)+1;

document.querySelector("#gameArea h2").textContent=`${a} + ${b} = ?`;
document.querySelector("#gameArea button").setAttribute("onclick",`checkMath(${a+b})`);
input.value="";
document.getElementById("mathScore").textContent="Score: "+window.mathScore;
}
    function startColorMatch(){
let colors=["RED","BLUE","GREEN","YELLOW","PURPLE"];
let color=colors[Math.floor(Math.random()*colors.length)];
let shown=colors[Math.floor(Math.random()*colors.length)];

window.colorScore=0;
window.correctColor=shown;

document.getElementById("gameArea").innerHTML=`
<h3>🎨 COLOR MATCH</h3>
<h2 id="colorText" style="color:${shown.toLowerCase()}">${color}</h2>
<p>Pilih warna tulisan di atas!</p>
<div id="colorButtons"></div>
<p id="colorStatus">Mulai!</p>
<p id="colorScore">Score: 0</p>`;

colors.forEach(c=>{
let btn=document.createElement("button");
btn.textContent=c;
btn.onclick=()=>checkColor(c);
document.getElementById("colorButtons").appendChild(btn);
});
}

function checkColor(c){
if(c===window.correctColor){
window.colorScore++;
document.getElementById("colorStatus").textContent="BENAR!";
}else{
document.getElementById("colorStatus").textContent="SALAH!";
}

document.getElementById("colorScore").textContent="Score: "+window.colorScore;

let colors=["RED","BLUE","GREEN","YELLOW","PURPLE"];
let color=colors[Math.floor(Math.random()*colors.length)];
let shown=colors[Math.floor(Math.random()*colors.length)];

window.correctColor=shown;
document.getElementById("colorText").textContent=color;
document.getElementById("colorText").style.color=shown.toLowerCase();
}
    function startTypeMaster(){
let words=["GREY NEXUS","DIGITAL WORLD","LEVEL UP","GAME ON","FUTURE IS NOW"];
let word=words[Math.floor(Math.random()*words.length)];

document.getElementById("gameArea").innerHTML=`
<h3>⌨️ TYPE MASTER</h3>
<h2>${word}</h2>
<input id="typeInput" placeholder="Ketik kalimat di atas">
<button onclick="checkTyping()">CHECK</button>
<p id="typeStatus">Ketik dengan benar!</p>`;
window.typeWord=word;
}

function checkTyping(){
let input=document.getElementById("typeInput").value;

if(input===window.typeWord){
document.getElementById("typeStatus").textContent="PERFECT! BERHASIL!";
}else{
document.getElementById("typeStatus").textContent="Belum tepat, coba lagi!";
}
}
    function startTicTacToe(){
window.tttBoard=["","","","","","","","",""];
window.tttOver=false;

document.getElementById("gameArea").innerHTML=`
<h3>❎ TIC TAC TOE</h3>
<div id="tttBoard" style="display:grid;grid-template-columns:repeat(3,70px);gap:7px"></div>
<p id="tttStatus">Giliran kamu: X</p>
<button onclick="startTicTacToe()">RESTART</button>`;

let board=document.getElementById("tttBoard");

for(let i=0;i<9;i++){
let btn=document.createElement("button");
btn.style.height="65px";
btn.style.fontSize="25px";
btn.onclick=()=>playTTT(i);
board.appendChild(btn);
}
}

function playTTT(i){
if(window.tttBoard[i]||window.tttOver)return;

window.tttBoard[i]="X";
renderTTT();

if(checkTTT("X"))return;

let empty=window.tttBoard.map((v,i)=>v===""?i:-1).filter(i=>i>=0);

if(!empty.length){
window.tttOver=true;
document.getElementById("tttStatus").textContent="SERI!";
return;
}

let move=empty[Math.floor(Math.random()*empty.length)];
window.tttBoard[move]="O";

renderTTT();
checkTTT("O");
}

function renderTTT(){
document.querySelectorAll("#tttBoard button").forEach((b,i)=>{
b.textContent=window.tttBoard[i];
});
}

function checkTTT(player){
let wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

if(wins.some(w=>w.every(i=>window.tttBoard[i]===player))){
document.getElementById("tttStatus").textContent=
player==="X"?"KAMU MENANG!":"KOMPUTER MENANG!";
window.tttOver=true;
return true;
}

if(window.tttBoard.every(v=>v)){
    document.getElementById("tttStatus").textContent="SERI!";
    window.tttOver=true;
    return true;
}

return false;
}

// ===== WHACK A MOLE =====
function startWhack(){
    clearInterval(window.whackTimer);
    window.whackScore = 0;
    window.whackTime = 15;

    document.getElementById("gameArea").innerHTML = `
        <h3>🔨 WHACK A MOLE</h3>
        <h2 id="whackTime">15</h2>
        <p id="whackScore">Score: 0</p>
        <div id="whackBoard" style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px"></div>
    `;

    let board = document.getElementById("whackBoard");

    for(let i = 0; i < 9; i++){
        let btn = document.createElement("button");
        btn.textContent = "⬛";
        btn.style.padding = "20px 5px";

        btn.onclick = function(){
            if(btn.textContent === "🐹"){
                window.whackScore++;
                document.getElementById("whackScore").textContent = "Score: " + window.whackScore;
                btn.textContent = "⬛";
            }
        };

        board.appendChild(btn);
    }

    window.whackTimer = setInterval(function(){
        window.whackTime--;

        let time = document.getElementById("whackTime");
        if(!time){
            clearInterval(window.whackTimer);
            return;
        }

        time.textContent = window.whackTime;

        let buttons = document.querySelectorAll("#whackBoard button");
        buttons.forEach(function(b){
            b.textContent = "⬛";
        });

        if(window.whackTime <= 0){
            clearInterval(window.whackTimer);
            buttons.forEach(function(b){
                b.disabled = true;
            });
            time.textContent = "SELESAI!";
            return;
        }

        buttons[Math.floor(Math.random() * 9)].textContent = "🐹";
    }, 1000);
}