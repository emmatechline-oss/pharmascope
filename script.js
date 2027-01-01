// Pharma Scope script.js 
"use strict";
console.log("The Pharma Scope is starting...");

let currentSource = "medscape";

const sections = document.querySelectorAll(".panel");
const navButtons = document.querySelectorAll(".nav-btn");
const goButtons = document.querySelectorAll("[data-go]");
const sourceButtons = document.querySelectorAll(".source-btn");

function showSection(id) {
  sections.forEach(section => {
    section.classList.toggle("hidden", section.id !== id);
  });
  navButtons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.go === id);
  });
}

goButtons.forEach(btn => {
  btn.addEventListener("click", () => showSection(btn.dataset.go));
});

document.querySelectorAll("[data-source]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-source]").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    currentSource=btn.dataset.source;
  });
});

const doseForm = document.getElementById("dose-form");
const doseResult = document.getElementById("dose-result");

doseForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const group = document.querySelector('input[name="group"]:checked').value;
  const ageYears = Number(document.getElementById("age").value);
  const weightKg = Number(document.getElementById("weight").value);
  const drugId = document.getElementById("drug").value;

  if (!drugId || !ageYears || !weightKg) {
    doseResult.textContent = "Please fill age, weight and drug.";
    return;
  }

  const drug = DRUG_DATA.find(item => item.id === drugId);
  if (!drug || drug.sourceView !== currentSource) {
    doseResult.textContent = `No checked ${currentSource.toUpperCase()} rule for this drug. Do not guess.`;
    return;
  }
  const ageMonths = ageYears * 12;

  const rule = drug.rules.find(item =>
    item.group === group &&
    ageMonths >= item.ageMonths[0] &&
    (item.ageMonths[1] === null || ageMonths <= item.ageMonths[1])
  );

  if (!rule) {
    doseResult.textContent = "No checked ${currentSource.toUpperCase()} rule for this patient. Do not guess.";
    return;
  }

  let doseText = "";
  if (rule.mode === "fixed") {
    doseText = `${rule.doseMg[0]} mg ${rule.freq}`;
  } else {
    const dose = Math.min(weightKg * rule.mgPerKgPerDose[0], rule.maxPerDoseMg);
    doseText = `${dose} mg ${rule.freq} (max ${rule.maxPerDoseMg} mg/dose)`;
  }

  doseResult.innerHTML = `
    <h3>${drug.name}</h3>
    <p><strong>${doseText}</strong></p>
    <p>Status: ${rule.status} — ${rule.source}</p>
    <p>${drug.notes.food}</p>
  <p><strong>Warnings:</strong></p>
  <ul>
    ${drug.notes.warnings.map(w => `<li>${w}</li>`).join(" ")}
  </ul>
` });
// Step 5a: Counter counselling cards
const COUNTER_CARDS = [
  {title: "Allergy check", say:"Ask: have you reacted to any medicine before?", redFlag: "Swelling, wheeze or rash: urgent care." },
  {title: "Pregnancy and breastfeeding", say:"Ask before recommending. If unsure, seek senior advice.", redFlag: "Do not guess. Refer when unsure."},
  {title: "Red flags", say:"Severe pain, breathing difficulty, confusion, bleeding or dehydration needs urgent assessment.", redFlag: "Hospital, not another tablet."},
];
const counterCards=document.getElementById("counter-cards");
COUNTER_CARDS.forEach(card=> {
  const box=document.createElement("article");
  box.className="counter-card";
  const title=document.createElement("h3");
  title.textContent=card.title;
  const say=document.createElement("p");
  say.textContent=card.say;
  const redFlag=document.createElement("p");
  redFlag.className="red-flag";
  redFlag.textContent=card.redFlag;
  box.append(title,say,redFlag);
  counterCards.appendChild(box);
});
document.getElementById("counter-search").addEventListener("input", e=>{
  const q=e.target.value.tolowerCase();
  document.querySelectorAll(".counter-card").forEach(card=>{
    card.style.display=card.textContent.toLowerCase().includes(q)?"":"none"
  });
});
// Step 6a
document.getElementById("patient-form").addEventListener("submit", e=>{
  e.preventDefault();
  const med=document.getElementById("patient-medicine").value; 
  const days=+document.getElementById("patient-days").value; 
  const due=new Date(); due.setDate(due.getDate()+days);
  const p=document.createElement("p");
  p.className="counter-card";
  p.textContent=`${med} refill due ${due.toDateString()}`;
  document.getElementById("patient-list").appendChild(p);
  e.target.reset();
});
document.getElementById("stock-form").addEventListener("submit",e=>{
  e.preventDefault();
  const med=document.getElementById("stock-qty").value;
  const exp=new Date(document.getElementById("stock-expiry").value);
  const days=Math.ceil((exp-new Date())/86400000);
  const warn=qty<=5?"LOW STOCK":days<=30? "EXPIRY SOON":"";
  const p=document.creeateElement("p");
  p.className="counter-card";
  p.textContent=`${med}:${qty} left, expires ${exp.toDateString()} (${days} days)${warn}`;
  document.getElementById("stock-list").appendChild(p);
  e.target.reset();
});
const QUIZ=[
 {q:"Before recommending, first ask about?",options:["Allergy","Price","Colour"],answer:0},
 {q:"Red flag breathing difficulty?",options:["Another tablet","Urgent assessment","Wait one week"],answer:1},
 {q:"Dose rule not checked?",options:["Guess","Show confirm status","Hide source"],answer:1}
];
let quizIndex=0,quizScore=0;
function showQuiz(){
 const item=QUIZ[quizIndex];
 document.getElementById("quiz-question").textContent=item?item.q:`Done. Score ${quizScore}/${QUIZ.length}`;
 const box=document.getElementById("quiz-options");box.innerHTML="";
 if(!item)return;
 item.options.forEach((text,i)=>{
  const b=document.createElement("button");b.textContent=text;
  b.onclick=()=>{if(i===item.answer)quizScore++;quizIndex++;showQuiz();};
  box.appendChild(b);
 });
}
showQuiz();
document.getElementById("report-error").onclick=()=>{
  document.getElementById("report-result").textContent="Thank you. Note the drug, source and what looks wrong, then tell Emmanuel.";
};