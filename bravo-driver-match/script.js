const quiz = document.getElementById("quiz");

const sheetURL = "https://script.google.com/macros/s/AKfycbwTs5nbNtI6BJ4iC-5GlQOZ7atx6x1lYPUEvvK7qiWGedRQWohhccRQpQSWfQw1krChTQ/exec";

let currentQuestion = 0;

let answers = {};

const questions = [

{
title:"What is your name?",
type:"input",
field:"name"
},

{
title:"What is the best phone number to reach you?",
type:"input",
field:"phone"
},

{
title:"What email can we send vehicle options to?",
type:"input",
field:"email"
},

{
title:"What are you driving today?",
options:[
"🚗 Sedan",
"🚙 SUV",
"🛻 Truck",
"🏎 Sports Car",
"🚐 Van",
"🤷 Something else"
],
field:"currentVehicle"
},

{
title:"How would you describe your relationship with your current vehicle?",
options:[
"❤️ I love my ride",
"🙂 It gets the job done",
"😅 We've been through a lot together",
"💸 It's starting to cost me money",
"🚨 I'm ready for something safer"
],
field:"vehicleFeeling"
},

{
title:"How many miles are on your current vehicle?",
options:[
"0 - 50,000 miles",
"50,000 - 100,000 miles",
"100,000 - 150,000 miles",
"150,000+ miles",
"I'm not sure"
],
field:"mileage"
},

{
title:"If your vehicle could talk, what would it say?",
options:[
"😂 Please don't check the mileage",
"😴 I'm tired boss",
"💪 I'm still going strong",
"🚗 I deserve an upgrade",
"🛠 I need some attention"
],
field:"vehicleQuote"
},

{
title:"What is your biggest driving frustration?",
options:[
"⛽ Spending too much on gas",
"🔧 Repairs and maintenance",
"😬 Doesn't feel safe",
"📱 Missing technology",
"👨‍👩‍👧 Need more room",
"💰 Payment is too high"
],
field:"frustration"
},

{
title:"What type of vehicle fits your lifestyle?",
options:[
"🔥 Fun and sporty",
"😎 Luxury and comfortable",
"👨‍👩‍👧 Family friendly",
"🛻 Tough and capable",
"💰 Smart and affordable",
"🌱 Efficient"
],
field:"vehicleStyle"
},

{
title:"How important is having the newest technology?",
options:[
"Not important",
"Nice to have",
"Pretty important",
"I want all the features"
],
field:"technology"
},

{
title:"What feature would make you excited to drive every day?",
options:[
"📱 Apple CarPlay / Android Auto",
"🔥 More horsepower",
"💺 Heated seats",
"⛽ Better fuel economy",
"📦 More space",
"🛡 Safety features"
],
field:"favoriteFeature"
},

{
title:"Who usually rides with you?",
options:[
"Just me",
"My partner",
"Kids",
"Friends and family",
"Pets"
],
field:"passengers"
},

{
title:"If you upgraded, what would matter most?",
options:[
"💰 Lowest payment",
"✨ Something newer",
"🛡 Warranty protection",
"🔧 Reliability",
"⭐ More features",
"🚗 A better overall vehicle"
],
field:"upgradeReason"
},

{
title:"How soon would you consider making a change?",
options:[
"🔥 As soon as possible",
"📅 Within 30 days",
"🗓 Within 3-6 months",
"👀 Just exploring"
],
field:"timeline"
},

{
title:"Would you like us to show you options based on your answers?",
options:[
"Yes, show me my options",
"Maybe later",
"Just curious"
],
field:"interest"
}

];



function loadQuestion(){

let q = questions[currentQuestion];

quiz.innerHTML="";


let title=document.createElement("h2");

title.innerText=q.title;

quiz.appendChild(title);



if(q.type==="input"){


let input=document.createElement("input");

input.placeholder=q.title;

input.id="answer";

quiz.appendChild(input);



let button=document.createElement("button");

button.innerText="Next";


button.onclick=function(){

next();

};


quiz.appendChild(button);


}

else{


q.options.forEach(option=>{


let button=document.createElement("button");

button.innerText=option;


button.onclick=function(){

answers[q.field]=option;

next();

};


quiz.appendChild(button);


});


}


}



function next(){

let q=questions[currentQuestion];


let input=document.getElementById("answer");


if(input){

answers[q.field]=input.value;

}


currentQuestion++;


if(currentQuestion < questions.length){

updateProgress();

loadQuestion();

}

else{

finish();

}


}



function updateProgress(){

let percent=(currentQuestion/questions.length)*100;

document.getElementById("bar").style.width=percent+"%";

}



function calculateLeadScore(){

let score=0;


if(answers.timeline==="🔥 As soon as possible"){

score+=40;

}

else if(answers.timeline==="📅 Within 30 days"){

score+=30;

}

else if(answers.timeline==="🗓 Within 3-6 months"){

score+=15;

}



if(answers.mileage==="150,000+ miles"){

score+=25;

}

else if(answers.mileage==="100,000 - 150,000 miles"){

score+=15;

}



if(
answers.vehicleFeeling==="💸 It's starting to cost me money" ||
answers.vehicleFeeling==="🚨 I'm ready for something safer"
){

score+=25;

}



if(answers.interest==="Yes, show me my options"){

score+=20;

}



if(answers.frustration==="💰 Payment is too high"){

score+=15;

}



let status;


if(score>=80){

status="🔥 HOT LEAD";

}
else if(score>=50){

status="🟡 WARM LEAD";

}
else{

status="🔵 FUTURE LEAD";

}


return {
score:score,
status:status
};

}



function generateSalesNotes(){

let notes=[];


if(answers.mileage==="150,000+ miles"){

notes.push("High mileage - possible trade opportunity");

}


if(answers.vehicleFeeling==="💸 It's starting to cost me money"){

notes.push("Repair frustration - discuss upgrade benefits");

}


if(answers.vehicleFeeling==="🚨 I'm ready for something safer"){

notes.push("Safety focused buyer");

}


if(answers.frustration==="💰 Payment is too high"){

notes.push("Payment sensitive customer");

}


if(answers.passengers==="Kids"){

notes.push("Family buyer - emphasize space and safety");

}


if(answers.timeline==="🔥 As soon as possible"){

notes.push("Immediate follow up recommended");

}


if(notes.length===0){

notes.push("General follow up opportunity");

}


return notes.join(" | ");

}

function sendLeadToSheet(lead, salesNotes){

fetch(sheetURL, {

method:"POST",

mode:"no-cors",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify({

name: answers.name,

phone: answers.phone,

email: answers.email,

currentVehicle: answers.currentVehicle,

vehicleFeeling: answers.vehicleFeeling,

mileage: answers.mileage,

vehicleQuote: answers.vehicleQuote,

frustration: answers.frustration,

vehicleStyle: answers.vehicleStyle,

technology: answers.technology,

favoriteFeature: answers.favoriteFeature,

passengers: answers.passengers,

upgradeReason: answers.upgradeReason,

timeline: answers.timeline,

interest: answers.interest,

score: lead.score,

status: lead.status,

salesNotes: salesNotes

})

});

}

function finish(){

document.getElementById("bar").style.width="100%";


let lead=calculateLeadScore();

let salesNotes=generateSalesNotes();

sendLeadToSheet(lead, salesNotes);

let recommendation="";


if(answers.vehicleStyle==="👨‍👩‍👧 Family friendly"){

recommendation="You may love vehicles like the Nissan Rogue, Pathfinder, or Murano.";

}

else if(answers.vehicleStyle==="🔥 Fun and sporty"){

recommendation="You may enjoy something exciting like a Nissan Z or sporty vehicle.";

}

else if(answers.currentVehicle==="🛻 Truck"){

recommendation="A Nissan Frontier could be a great fit for your lifestyle.";

}

else if(answers.frustration==="⛽ Spending too much on gas"){

recommendation="You may enjoy efficient options like the Nissan Sentra, Altima, or Kicks.";

}

else{

recommendation="We'll match you with vehicles that fit your lifestyle and needs.";

}



quiz.innerHTML=`

<h2>🎉 Your Driver Match Is Complete!</h2>


<p>
Thanks for completing the Bravo Nissan Driver Match Quiz!
</p>


<div style="
background:#f5f5f5;
padding:20px;
border-radius:15px;
margin-top:20px;
">


<h3>🚗 Your Vehicle Match</h3>

<p>${recommendation}</p>


<br>

<p><b>Lead Score:</b> ${lead.score}</p>

<p><b>Status:</b> ${lead.status}</p>


</div>


<br>


<h3>What Happens Next?</h3>


<p>✅ We review your answers</p>

<p>✅ We find vehicles that fit your lifestyle</p>

<p>✅ We help you explore your options</p>


<button onclick="location.reload()">

Take Quiz Again

</button>

`;


console.log({
customer:answers,
lead:lead,
salesNotes:salesNotes
});


}



loadQuestion();