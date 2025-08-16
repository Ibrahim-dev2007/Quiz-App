const startScreen = document.getElementById("start-screen")
const quizScreen = document.getElementById("quiz-screen")
const resultScreen = document.getElementById("result-screen")
const startButton = document.getElementById("start-btn")
const questionText= document.getElementById("question-text")
const answersContainer = document.getElementById("answers-container")
const currentQuestionSpan = document.getElementById("current-question")
const totalQuestionsSpan = document.getElementById("total-questions")
const scoreSpan = document.getElementById("score")
const finalScoreSpan = document.getElementById("final-score")
const maxScoreSpan = document.getElementById("max-score")
const resultMessage = document.getElementById("result-msg")
const restartButton = document.getElementById("restart-btn")
const progressBar = document.getElementById("progress")
/*kl
khl*/
const quizQuestions = [
    {
        question: "What does HTML stand for?",
        answers:[
            { text:"Hyper Trainer Marking Language",correct:false},
            { text:"High Text Machine Language",correct:false},
            { text:"Hyper Text Markup Language",correct:true},
            { text:"Hyperlink Text Management Language",correct:false},
        ],

    },
    {
        question:"Which company developed JavaScript?",
        answers:[
            { text:"Microsoft",correct:false},
            { text:"Netscape",correct:true},
            { text:"Oracle",correct:false},
            { text:"Ecmascript",correct:false},
        ],

    },
    {
        question:" In CSS which propert is used to change text color?",
        answers:[
            { text:"background-color",correct:false},
            { text:"font-style",correct:false},
            { text:"colour",correct:false},
            { text:"color",correct:true},
        ],

    },
    {
        question:"Which of the following is a JavaScript framework?",
        answers:[
            { text:"React",correct:true},
            { text:"Django",correct:false},
            { text:"Laravel",correct:false},
            { text:"Flask",correct:false},
        ],

    },
    {
        question:"What does DOM stand for in web development?",
        answers:[
            { text:"Document Object Model",correct:true},
            { text:"Data Object Method",correct:false},
            { text:"Digital Ordinance Model",correct:false},
            { text:"Desktop Oriented Module",correct:false},
        ],

    }, 
];
let currentQuestionIndex=0;
let score=0;
let answersDisabled=false;
 totalQuestionsSpan.textContent= quizQuestions.length;
 maxScoreSpan.textContent=quizQuestions.length;

 startButton.addEventListener("click",startQuiz)
 restartButton.addEventListener("click",restartQuiz)

 function startQuiz(){
     currentQuestionIndex=0;
     score=0;
     scoreSpan.textContent=0;

     startScreen.classList.remove("active");
     quizScreen.classList.add("active");

     showQuestion();


 }
 function showQuestion(){
    answersDisabled=false;

    const currentQuestion=quizQuestions[currentQuestionIndex];
    currentQuestionSpan.textContent=currentQuestionIndex + 1;
    const progressPercent=(currentQuestionIndex/quizQuestions.length)*100;
    progressBar.style.width=progressPercent + "%";

    questionText.textContent=currentQuestion.question;
    answersContainer.innerHTML="";
    currentQuestion.answers.forEach((answer)=>
    {
        const button=document.createElement("button");
        button.textContent=answer.text;
        button.classList.add("answer-btn");
        button.dataset.correct=answer.correct;
        button.addEventListener("click",selectAnswer);
        answersContainer.appendChild(button);
    });

 }
 function selectAnswer(event){
    if(answersDisabled) return;
    answersDisabled=true;
    const selectedButton=event.target;
    const isCorrect=selectedButton.dataset.correct==="true"
    Array.from(answersContainer.children).forEach((button)=>{
        if(button.dataset.correct==="true"){
            button.classList.add("correct");
        }
        else if(button===selectedButton){
            button.classList.add("incorrect");
        }
    });
    if(isCorrect){
        score++;
        scoreSpan.textContent=score;

    }
    setTimeout(()=>
    { currentQuestionIndex++;
        if(currentQuestionIndex<quizQuestions.length){
            showQuestion();

        }else{
            showResults();
        }
    },1000);

 }
 function showResults(){
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");


    finalScoreSpan.textContent=score;
    const percentage=(score/quizQuestions.length)*100;

    if(percentage === 100){
        resultMessage.textContent="Excellent";
    }
     else if(percentage >= 80){
        resultMessage.textContent="Very Good";
    }
     else if(percentage >= 60){
        resultMessage.textContent="Good";
    }
     else if(percentage >= 40){
        resultMessage.textContent="Effort Needed";
    }
     else  {
        resultMessage.textContent="Weak Performance";
    }
 }
 function restartQuiz(){
    resultScreen.classList.remove("active");
startQuiz();
 }

 