// ================= WEATHER API =================

async function getWeather() {

    const city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const weatherResult =
        document.getElementById("weatherResult");

    weatherResult.innerHTML =
        "<h3>Loading weather data...</h3>";

    try {

        const response = await fetch(
            `https://wttr.in/${city}?format=j1`
        );

        const data = await response.json();

        const current =
            data.current_condition[0];

        weatherResult.innerHTML = `
            <h2>${city}</h2>

            <p> Temperature:
            <strong>${current.temp_C}°C</strong></p>

            <p> Feels Like:
            <strong>${current.FeelsLikeC}°C</strong></p>

            <p> Humidity:
            <strong>${current.humidity}%</strong></p>

            <p> Wind Speed:
            <strong>${current.windspeedKmph} km/h</strong></p>

            <p> Condition:
            <strong>${current.weatherDesc[0].value}</strong></p>

            <p> Visibility:
            <strong>${current.visibility} km</strong></p>
        `;

    } catch (error) {

        weatherResult.innerHTML =
            "<h3> Unable to fetch weather data</h3>";

        console.error(error);
    }
}

// Press Enter to Search
document.getElementById("city")
.addEventListener("keypress", function(e) {

    if (e.key === "Enter") {
        getWeather();
    }

});
// Quiz Questions

const questions = [
{
question:"Which language is used for web styling?",
answers:["Python","CSS","Java","C++"],
correct:1
},
{
question:"Which tag creates a hyperlink?",
answers:["<link>","<a>","<p>","<h1>"],
correct:1
},
{
question:"JavaScript is mainly used for?",
answers:["Database","Styling","Interactivity","Server"],
correct:2
},
{
question:"Which HTML tag is used for the largest heading?",
answers:["<h6>","<heading>","<h1>","<head>"],
correct:2
},
{
question:"Which CSS property changes text color?",
answers:["font-color","text-color","color","background"],
correct:2
},
{
question:"Which symbol is used for comments in JavaScript?",
answers:["//","<!-- -->","#","**"],
correct:0
},
{
question:"Which company developed JavaScript?",
answers:["Microsoft","Google","Netscape","Apple"],
correct:2
},
{
question:"Which method is used to select an element by ID?",
answers:[
"querySelectorAll()",
"getElementById()",
"getElementsByClassName()",
"selectElement()"
],
correct:1
},
{
question:"Which HTML tag is used to display images?",
answers:["<img>","<image>","<picture>","<src>"],
correct:0
},
{
question:"Which CSS property makes a website responsive?",
answers:[
"border",
"margin",
"media queries",
"padding"
],
correct:2
}
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion(){

answered = false;
nextBtn.style.display = "none";

let q = questions[currentQuestion];

questionEl.textContent =
`${currentQuestion + 1}. ${q.question}`;

answersEl.innerHTML = "";

q.answers.forEach((answer,index)=>{

let btn = document.createElement("button");

btn.innerText = answer;

btn.classList.add("answer-btn");

btn.addEventListener("click",()=>checkAnswer(btn,index));

answersEl.appendChild(btn);

});

}

function checkAnswer(selectedBtn,index){

if(answered) return;

answered = true;

const buttons =
document.querySelectorAll(".answer-btn");

buttons.forEach(btn=>{
btn.disabled = true;
});

if(index === questions[currentQuestion].correct){

selectedBtn.style.backgroundColor = "green";
selectedBtn.style.color = "white";

score++;

}else{

selectedBtn.style.backgroundColor = "red";
selectedBtn.style.color = "white";

buttons[questions[currentQuestion].correct]
.style.backgroundColor = "green";

buttons[questions[currentQuestion].correct]
.style.color = "white";
}

nextBtn.style.display = "block";
}

nextBtn.addEventListener("click",()=>{

currentQuestion++;

if(currentQuestion < questions.length){

loadQuestion();

}else{

document.getElementById("quiz").innerHTML = "";

document.getElementById("score").innerHTML =
` Quiz Completed!<br><br>
Your Score: <b>${score}/${questions.length}</b>`;
}

});

loadQuestion();