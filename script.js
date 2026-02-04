const quiz = [
{
category:"HTML",
question:"HTML stands for?",
options:["Hyper Text Markup Language","High Text Machine","Home Tool Markup","Hyperlinks Tool"],
answer:0
},
{
category:"HTML",
question:"Which tag is used for line break?",
options:["<br>","<lb>","<break>","<p>"],
answer:0
},
{
category:"HTML",
question:"Which tag creates hyperlink?",
options:["<link>","<a>","<href>","<url>"],
answer:1
},

{
category:"CSS",
question:"CSS used for?",
options:["Logic","Database","Styling","Server"],
answer:2
},
{
category:"CSS",
question:"Which symbol is used for class selector?",
options:["#",".","*","@"],
answer:1
},
{
category:"CSS",
question:"Which property changes text color?",
options:["font","background","color","style"],
answer:2
},

{
category:"JavaScript",
question:"JS is?",
options:["Markup","Programming","Design","Database"],
answer:1
},
{
category:"JavaScript",
question:"Which keyword declares variable?",
options:["int","var","define","let"],
answer:3
},
{
category:"JavaScript",
question:"Which method prints in console?",
options:["print()","log()","console.log()","show()"],
answer:2
},

{
category:"JavaScript",
question:"Which is NOT datatype?",
options:["Number","String","Boolean","Float"],
answer:3
},
{
category:"HTML",
question:"Which tag for image?",
options:["<pic>","<img>","<image>","<src>"],
answer:1
},
{
category:"CSS",
question:"Which property centers text?",
options:["align","text-center","text-align","center"],
answer:2
},

{
category:"JavaScript",
question:"DOM means?",
options:["Document Object Model","Data Object Method","Digital Output Model","Document Order Method"],
answer:0
},
{
category:"HTML",
question:"Which tag makes bold?",
options:["<strong>","<b>","Both A & B","<bold>"],
answer:2
},
{
category:"CSS",
question:"Which unit is responsive?",
options:["px","cm","%","pt"],
answer:2
}
];

let index=0;
let score=0;
let time=15;
let timer;

const q=document.getElementById("question");
const opt=document.getElementById("options");
const next=document.getElementById("next");
const result=document.getElementById("result");
const restart=document.getElementById("restart");
const progress=document.getElementById("progress-bar");
const timerText=document.getElementById("timer");
const cat=document.getElementById("category");

restart.style.display="none";

function load(){
clearInterval(timer);
time=15;
timerText.innerText="Time: "+time;

cat.innerText="Category: "+quiz[index].category;
q.innerText=quiz[index].question;
opt.innerHTML="";

quiz[index].options.forEach((o,i)=>{
let btn=document.createElement("button");
btn.innerText=o;
btn.onclick=()=>check(i,btn);
opt.appendChild(btn);
});

progress.style.width=((index)/quiz.length)*100+"%";

timer=setInterval(()=>{
time--;
timerText.innerText="Time: "+time;
if(time==0){
next.click();
}
},1000);
}

function check(i,btn){
clearInterval(timer);
const buttons=document.querySelectorAll("#options button");

buttons.forEach(b=>b.disabled=true);

if(i===quiz[index].answer){
btn.classList.add("correct");
score++;
}else{
btn.classList.add("wrong");
buttons[quiz[index].answer].classList.add("correct");
}
}

next.onclick=()=>{
index++;
if(index<quiz.length){
load();
}else{
finish();
}
};

function finish(){
progress.style.width="100%";
q.innerText="";
opt.innerHTML="";
timerText.innerText="";
cat.innerText="";
result.innerText=`Score: ${score}/${quiz.length}`;
localStorage.setItem("quizScore",score);
restart.style.display="block";
next.style.display="none";
}

restart.onclick=()=>{
index=0;
score=0;
result.innerText="";
restart.style.display="none";
next.style.display="block";
load();
};

load();
