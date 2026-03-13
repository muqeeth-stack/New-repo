// ==========================
// Disease Database
// ==========================

const diseases = {

headache:{
name:"Migraine",
description:"A neurological condition causing severe headaches",
medicine:"Sumatriptan, Ibuprofen",
precautions:"Avoid bright lights, get adequate rest",
therapist:"Dr Rajeev Reddy"
},

fever:{
name:"Viral Fever",
description:"Elevated body temperature due to viral infection",
medicine:"Paracetamol, fluids",
precautions:"Rest and hydration",
therapist:"Dr Sneha Sharma"
},

cough:{
name:"Bronchitis",
description:"Inflammation of bronchial tubes",
medicine:"Dextromethorphan",
precautions:"Warm liquids and rest",
therapist:"Dr Ravi Teja"
},

sore_throat:{
name:"Pharyngitis",
description:"Inflammation of throat",
medicine:"Lozenges",
precautions:"Warm salt water gargle",
therapist:"Dr Deepika Rao"
},

chest_pain:{
name:"Angina",
description:"Chest pain due to reduced blood flow to the heart",
medicine:"Nitroglycerin",
precautions:"Avoid stress and heavy work",
therapist:"Dr Anil Kumar"
},

shortness_of_breath:{
name:"Asthma",
description:"Inflammatory airway disease",
medicine:"Bronchodilators",
precautions:"Avoid dust and allergens",
therapist:"Dr Meghana Joshi"
},

nausea:{
name:"Gastroenteritis",
description:"Inflammation of stomach and intestines",
medicine:"ORS, antiemetics",
precautions:"Stay hydrated",
therapist:"Dr Ajay Rao"
},

diarrhea:{
name:"Diarrhea",
description:"Frequent loose stools",
medicine:"ORS, Loperamide",
precautions:"Drink fluids",
therapist:"Dr Nandini Prasad"
},

fatigue:{
name:"Chronic Fatigue Syndrome",
description:"Extreme tiredness",
medicine:"CBT therapy",
precautions:"Healthy sleep routine",
therapist:"Dr Suresh Babu"
},

joint_pain:{
name:"Arthritis",
description:"Joint inflammation",
medicine:"NSAIDs",
precautions:"Regular exercise",
therapist:"Dr Priya Mehta"
},

dizziness:{
name:"Vertigo",
description:"Spinning sensation",
medicine:"Antihistamines",
precautions:"Avoid sudden movement",
therapist:"Dr Ashwin Rao"
},

rash:{
name:"Dermatitis",
description:"Skin inflammation",
medicine:"Topical creams",
precautions:"Avoid irritants",
therapist:"Dr Keerthi Reddy"
},

abdominal_pain:{
name:"Gastritis",
description:"Stomach lining inflammation",
medicine:"Antacids",
precautions:"Avoid spicy food",
therapist:"Dr Vinay Chakravarthy"
},

back_pain:{
name:"Lumbar Strain",
description:"Lower back muscle injury",
medicine:"Pain relievers",
precautions:"Proper posture",
therapist:"Dr Lakshmi Narayana"
},

high_blood_pressure:{
name:"Hypertension",
description:"High blood pressure",
medicine:"ACE inhibitors",
precautions:"Low salt diet",
therapist:"Dr Sameer Khan"
},

low_blood_pressure:{
name:"Hypotension",
description:"Low blood pressure",
medicine:"Fludrocortisone",
precautions:"Drink fluids",
therapist:"Dr Kavitha Ramesh"
},

blurred_vision:{
name:"Myopia",
description:"Nearsightedness",
medicine:"Corrective lenses",
precautions:"Eye checkups",
therapist:"Dr Mahesh Rathi"
},

ear_pain:{
name:"Otitis Media",
description:"Middle ear infection",
medicine:"Antibiotics",
precautions:"Avoid water entry",
therapist:"Dr Shalini Das"
},

weight_loss:{
name:"Hyperthyroidism",
description:"Overactive thyroid",
medicine:"Antithyroid drugs",
precautions:"Regular checkups",
therapist:"Dr Harsha Menon"
},

// Mental Health

overthinking:{
name:"Overthinking",
description:"Excessive thinking about problems",
medicine:"CBT therapy",
precautions:"Practice mindfulness",
therapist:"Dr Anjali Deshmukh"
},

anxiety:{
name:"Generalized Anxiety Disorder",
description:"Excessive worry",
medicine:"SSRIs",
precautions:"Exercise and therapy",
therapist:"Dr Kiran Vemuri"
},

depression:{
name:"Major Depressive Disorder",
description:"Persistent sadness",
medicine:"Antidepressants",
precautions:"Stay socially active",
therapist:"Dr Sruthi Reddy"
},

insomnia:{
name:"Insomnia",
description:"Sleep disorder",
medicine:"Melatonin",
precautions:"Sleep schedule",
therapist:"Dr Faizan Ahmed"
},

mood_swings:{
name:"Bipolar Disorder",
description:"Extreme mood changes",
medicine:"Mood stabilizers",
precautions:"Therapy",
therapist:"Dr Shreya Laxman"
}

};


// ==========================
// DOM Elements
// ==========================

const conversation = document.getElementById("conversation");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const speakBtn = document.getElementById("speak-btn");
const tableBody = document.getElementById("table-body");


// ==========================
// Chat Button
// ==========================

sendBtn.onclick = handleInput;


// ==========================
// Handle Text Input
// ==========================

function handleInput(){

let text = userInput.value.toLowerCase();

if(text === "") return;

addMessage("You: " + text,"user");

processSymptoms(text);

userInput.value="";

}


// ==========================
// Process Symptoms
// ==========================

function processSymptoms(input){

let found=false;

for(let symptom in diseases){

if(input.includes(symptom)){

let d=diseases[symptom];

addDisease(d);

let reply=`It might be ${d.name}. Medicine: ${d.medicine}.`;

addMessage("AI: "+reply,"ai");

speak(reply);

found=true;

}

}

if(!found){

let msg="Sorry I could not understand your symptom.";

addMessage("AI: "+msg,"ai");

speak(msg);

}

}


// ==========================
// Add Disease To Table
// ==========================

function addDisease(d){

let row=document.createElement("tr");

row.innerHTML=`
<td>${d.name}</td>
<td>${d.description}</td>
<td>${d.medicine}</td>
<td>${d.precautions}</td>
<td>${d.therapist}</td>
`;

tableBody.appendChild(row);

}


// ==========================
// Chat Messages
// ==========================

function addMessage(text,cls){

let p=document.createElement("p");

p.className=cls;

p.textContent=text;

conversation.appendChild(p);

conversation.scrollTop=conversation.scrollHeight;

}


// ==========================
// Voice Output
// ==========================

function speak(text){

let speech=new SpeechSynthesisUtterance(text);

speechSynthesis.speak(speech);

}


// ==========================
// Voice Recognition
// ==========================

const recognition = new(window.SpeechRecognition || window.webkitSpeechRecognition)();

recognition.lang="en-US";

speakBtn.onclick=()=>{

recognition.start();

};

recognition.onresult=(event)=>{

let voice=event.results[0][0].transcript;

userInput.value=voice;

handleInput();

};
function sendMessage(){

let input=document.getElementById("user-input");
let message=input.value.trim();

if(message==="") return;

let chatBox=document.getElementById("chat-box");

// User message
let userMsg=document.createElement("p");
userMsg.className="user-message";
userMsg.textContent="You: "+message;

chatBox.appendChild(userMsg);


// AI reply (simple response)
let aiMsg=document.createElement("p");
aiMsg.className="ai-message";

if(message.toLowerCase().includes("fever")){
aiMsg.textContent="AI: You might have Viral Fever. Drink fluids and take Paracetamol.";
}
else if(message.toLowerCase().includes("headache")){
aiMsg.textContent="AI: It might be Migraine. Rest and avoid bright lights.";
}
else{
aiMsg.textContent="AI: Please describe your symptoms more clearly.";
}

chatBox.appendChild(aiMsg);


// scroll chat
chatBox.scrollTop=chatBox.scrollHeight;

input.value="";
}