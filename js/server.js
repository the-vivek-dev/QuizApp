import { AllQuestion } from "./database.js";

let startBtn = document.getElementById("start-btn");
let firstPage = document.getElementById("first-page");
let main = document.querySelectorAll(".main");

let newPage = null;
let questionBoxLength = 50;
let ansBoxLength = 18;
let questionNumber = 0;
let totalScore = [];
let index = 0;
let score = 0;

let numberForQuestion = null;
let mainAnsBox = null;
let numberBoxFirst = null;
let numberBoxSecond = null;
let numberBoxThird = null;
let numberBoxFourth = null;
let backBtn = null;
let nextBtn = null;
let goToHome = null;
let retryBtn = null;
let greetingMsg = null;
let scoreLine = null;
let message = null;
let title = null;
let resultPanel = null
let resultPage = null;
let startQuiz = null;
let quizTitle = null;
let homePage = null;

let questionBox = null;
let ansBoxFirst = null;
let ansBoxSecond = null;
let ansBoxThird = null;
let ansBoxFourth = null;




const resetDefault = () => {

    //  DOM remove
    newPage?.remove();
    resultPage?.remove();
    homePage?.remove();

    // Remove listeners
    startBtn && (startBtn.onclick = null);
    backBtn && (backBtn.onclick = null);
    nextBtn && (nextBtn.onclick = null);
    retryBtn && (retryBtn.onclick = null);
    goToHome && (goToHome.onclick = null);

    // Reset data
    questionNumber = 0;
    index = 0;
    score = 0;
    totalScore.fill(false);

    // Null references (NOW useful)
    startBtn = newPage = resultPage = homePage = null;

    numberForQuestion = mainAnsBox = null;
    numberBoxFirst = numberBoxSecond = numberBoxThird = numberBoxFourth = null;
    backBtn = nextBtn = goToHome = retryBtn = null;
    greetingMsg = scoreLine = message = title = resultPanel = null;
    questionBox = ansBoxFirst = ansBoxSecond = ansBoxThird = ansBoxFourth = null;
};


const fieldLengthCheck = () => {

    if (questionBox.textContent.length > questionBoxLength) {
        questionBox.textContent = questionBox.textContent.slice(0, questionBoxLength);
    }
    if ((ansBoxFirst.textContent.length > ansBoxLength)) {
        ansBoxFirst.textContent = ansBoxFirst.textContent.slice(0, ansBoxLength);
    }
    if (ansBoxSecond.textContent.length > ansBoxLength) {
        ansBoxSecond.textContent = ansBoxSecond.textContent.slice(0, ansBoxLength);
    }
    if (ansBoxThird.textContent.length > ansBoxLength) {
        ansBoxThird.textContent = ansBoxThird.textContent.slice(0, ansBoxLength);
    }
    if (ansBoxFourth.textContent.length > ansBoxLength) {
        ansBoxFourth.textContent = ansBoxFourth.textContent.slice(0, ansBoxLength);
    }
}

const checkCorrectBtnPressForAns = () => {

    ansBoxFirst.addEventListener("click", (event) => {

        if (ansBoxFirst.style.backgroundColor !== "green") {
            if (ansBoxSecond.style.backgroundColor !== "green") {
                if (ansBoxThird.style.backgroundColor !== "green") {
                    if (ansBoxFourth.style.backgroundColor !== "green") {

                        if (AllQuestion[questionNumber].correct === "optionA") {
                            ansBoxFirst.style.backgroundColor = "green";
                            totalScore[questionNumber] = true;
                        }
                        else {
                            ansBoxFirst.style.backgroundColor = "red";
                            totalScore[questionNumber] = false;
                            if (AllQuestion[questionNumber].correct === "optionB") {
                                ansBoxSecond.style.backgroundColor = "green";
                            }
                            else if (AllQuestion[questionNumber].correct === "optionC") {
                                ansBoxThird.style.backgroundColor = "green";
                            }
                            else if (AllQuestion[questionNumber].correct === "optionB") {
                                ansBoxFourth.style.backgroundColor = "green";
                            }
                        }
                    }
                }
            }
        }
    })

    ansBoxSecond.addEventListener("click", () => {

        if (ansBoxFirst.style.backgroundColor !== "green") {
            if (ansBoxSecond.style.backgroundColor !== "green") {
                if (ansBoxThird.style.backgroundColor !== "green") {
                    if (ansBoxFourth.style.backgroundColor !== "green") {

                        if (AllQuestion[questionNumber].correct === "optionB") {
                            ansBoxSecond.style.backgroundColor = "green";
                            totalScore[questionNumber] = true;
                        }
                        else {
                            ansBoxSecond.style.backgroundColor = "red";
                            totalScore[questionNumber] = false;
                            if (AllQuestion[questionNumber].correct === "optionA") {
                                ansBoxFirst.style.backgroundColor = "green";
                            }
                            else if (AllQuestion[questionNumber].correct === "optionC") {
                                ansBoxThird.style.backgroundColor = "green";
                            }
                            else if (AllQuestion[questionNumber].correct === "optionD") {
                                ansBoxFourth.style.backgroundColor = "green";
                            }
                        }
                    }
                }
            }
        }
    })

    ansBoxThird.addEventListener("click", () => {


        if (ansBoxFirst.style.backgroundColor !== "green") {
            if (ansBoxSecond.style.backgroundColor !== "green") {
                if (ansBoxThird.style.backgroundColor !== "green") {
                    if (ansBoxFourth.style.backgroundColor !== "green") {

                        if (AllQuestion[questionNumber].correct === "optionC") {
                            ansBoxThird.style.backgroundColor = "green";
                            totalScore[questionNumber] = true;
                        }
                        else {
                            ansBoxThird.style.backgroundColor = "red";
                            totalScore[questionNumber] = false;
                            if (AllQuestion[questionNumber].correct === "optionA") {
                                ansBoxFirst.style.backgroundColor = "green";
                            }
                            else if (AllQuestion[questionNumber].correct === "optionB") {
                                ansBoxSecond.style.backgroundColor = "green";
                            }
                            else if (AllQuestion[questionNumber].correct === "optionD") {
                                ansBoxFourth.style.backgroundColor = "green";
                            }
                        }
                    }
                }
            }
        }
    })

    ansBoxFourth.addEventListener("click", () => {

        if (ansBoxFirst.style.backgroundColor !== "green") {
            if (ansBoxSecond.style.backgroundColor !== "green") {
                if (ansBoxThird.style.backgroundColor !== "green") {
                    if (ansBoxFourth.style.backgroundColor !== "green") {


                        if (AllQuestion[questionNumber].correct === "optionD") {
                            ansBoxFourth.style.backgroundColor = "green";
                            totalScore[questionNumber] = true;
                        }
                        else {
                            ansBoxFourth.style.backgroundColor = "red";
                            totalScore[questionNumber] = false;
                            if (AllQuestion[questionNumber].correct === "optionA") {
                                ansBoxFirst.style.backgroundColor = "green";
                            }
                            else if (AllQuestion[questionNumber].correct === "optionB") {
                                ansBoxSecond.style.backgroundColor = "green";
                            }
                            else if (AllQuestion[questionNumber].correct === "optionC") {
                                ansBoxThird.style.backgroundColor = "green";
                            }
                        }
                    }
                }
            }
        }
    })
}

// go to home
const goToHomeScreen = () => {

    homePage = document.createElement("div");
    homePage.classList.add("newPage");

    //create the quiz title 
    quizTitle = document.createElement("div");
    quizTitle.textContent = "Quiz Game";
    quizTitle.classList.add("quiz-title");
    homePage.appendChild(quizTitle);
    // create the start button
    startQuiz = document.createElement("div");
    startQuiz.textContent = "Start";
    startQuiz.classList.add("start-btn");
    homePage.appendChild(startQuiz);

    startQuiz.addEventListener("click", () => {
        homePage.style.display = "none";

        resetDefault();
        creatingNewPage();
    })
    main[0].appendChild(homePage);
}


const calculateScore = () => {
    let trueCount = totalScore.filter(value => value === true).length;
    return trueCount;
}

const createResultPage = () => {
    resultPage = document.createElement("div");
    resultPage.classList.add("newPage");

    //create result panel 
    resultPanel = document.createElement("div");
    resultPanel.classList.add("result-panel");
    //create title box
    title = document.createElement("div");
    title.textContent = "Title : Congratulations!";
    title.classList.add("result-title");
    resultPage.appendChild(title);
    // create Message box 
    message = document.createElement("div");
    message.textContent = "Message: You have successfully completed the quiz...";
    message.classList.add("result-message");
    resultPanel.appendChild(message);
    resultPage.appendChild(resultPanel);
    // create Score Line box 
    scoreLine = document.createElement("div");
    // calculating the total score 
    score = calculateScore();
    scoreLine.textContent = `Score Line: Your Score ${score} / ${totalScore.length}`;
    scoreLine.classList.add("result-score-line");
    resultPanel.appendChild(scoreLine);
    // greeting message box 
    greetingMsg = document.createElement("div");
    greetingMsg.textContent = "Great job! Keep practicing to improve your knowledge.";
    greetingMsg.classList.add("result-greeting-msg");
    resultPanel.appendChild(greetingMsg);
    // creating Retry quiz button box 
    retryBtn = document.createElement("div");
    retryBtn.textContent = "Retry Quiz";
    retryBtn.classList.add("result-retry-btn");
    resultPage.appendChild(retryBtn);
    // creating the go to home button 
    goToHome = document.createElement("div");
    goToHome.textContent = "Go to Home";
    goToHome.classList.add("go-to-home");
    resultPage.appendChild(goToHome);

    main[0].appendChild(resultPage);

    goToHome.addEventListener("click", () => {
        // hide the result page 
        resultPage.style.display = "none";
        goToHomeScreen();
    })

    retryBtn.addEventListener("click", () => {
        resultPage.style.display = "none";
        resetDefault();
        creatingNewPage();
    })
}


const dataFillUp = (numForQ, backBtn, nextBtn) => {

    // default when quiz start first time start
    index = 0;
    numForQ.textContent = index + 1 + ".";
    questionBox.textContent = AllQuestion[0].question;
    ansBoxFirst.textContent = AllQuestion[0].optionA;
    ansBoxSecond.textContent = AllQuestion[0].optionB;
    ansBoxThird.textContent = AllQuestion[0].optionC;
    ansBoxFourth.textContent = AllQuestion[0].optionD;
    // cursor add-------
    ansBoxFirst.style.cursor = "pointer";
    ansBoxSecond.style.cursor = "pointer";
    ansBoxThird.style.cursor = "pointer";
    ansBoxFourth.style.cursor = "pointer";
    //-------------------------------------------
    fieldLengthCheck();
    //--------------------------------------
    // when next button is pressed.
    nextBtn.addEventListener("click", () => {

        if ((ansBoxFirst.style.backgroundColor === "green") || (ansBoxSecond.style.backgroundColor === "green") || (ansBoxThird.style.backgroundColor === "green") || (ansBoxFourth.style.backgroundColor === "green")) {
            index++;
            if (index >= AllQuestion.length) {
                index = AllQuestion.length - 1;
                nextBtn.style.display = "none";
                newPage.style.display = "none";
                createResultPage();
            }
            if (index < AllQuestion.length) {
                numForQ.textContent = index + 1 + ".";
                questionBox.textContent = AllQuestion[index].question;
                ansBoxFirst.textContent = AllQuestion[index].optionA;
                ansBoxSecond.textContent = AllQuestion[index].optionB;
                ansBoxThird.textContent = AllQuestion[index].optionC;
                ansBoxFourth.textContent = AllQuestion[index].optionD;
            }
            backBtn.style.display = "";
            fieldLengthCheck();
            questionNumber = index;
            // reset background color
            ansBoxFirst.style.backgroundColor = "";
            ansBoxSecond.style.backgroundColor = "";
            ansBoxThird.style.backgroundColor = "";
            ansBoxFourth.style.backgroundColor = "";
        }
        else {
            console.warn("Please Select any option !");
            alert("Please Select any option !");
        }
    })
    // when back button is pressed.
    backBtn.addEventListener("click", () => {
        index--;
        if (index < 0) {
            index = 0;
            backBtn.style.display = "none";
        }
        if (index >= 0) {
            numForQ.textContent = index + 1 + ".";
            questionBox.textContent = AllQuestion[index].question;
            ansBoxFirst.textContent = AllQuestion[index].optionA;
            ansBoxSecond.textContent = AllQuestion[index].optionB;
            ansBoxThird.textContent = AllQuestion[index].optionC;
            ansBoxFourth.textContent = AllQuestion[index].optionD;
        }
        nextBtn.style.display = "";
        fieldLengthCheck();
        questionNumber = index;
        // reset background color
        ansBoxFirst.style.backgroundColor = "";
        ansBoxSecond.style.backgroundColor = "";
        ansBoxThird.style.backgroundColor = "";
        ansBoxFourth.style.backgroundColor = "";
    })

    checkCorrectBtnPressForAns();
}


const creatingNewPage = () => {
    // previous page hide
    firstPage.style.display = "none";
    // new page create                                     
    newPage = document.createElement("div");
    newPage.classList.add("newPage");
    // question box page create
    questionBox = document.createElement("div");
    questionBox.classList.add("question-Box");
    newPage.appendChild(questionBox);
    // create number box for question
    numberForQuestion = document.createElement("div");
    numberForQuestion.textContent = "1.";
    numberForQuestion.classList.add("number-for-question");
    // create answer 4 answer box 
    mainAnsBox = document.createElement("div");
    mainAnsBox.classList.add("main-ans-box");
    // create first answer box 
    ansBoxFirst = document.createElement("div");
    ansBoxFirst.textContent = "first";
    ansBoxFirst.classList.add("ans-box");
    // create number box first 
    numberBoxFirst = document.createElement("span");
    numberBoxFirst.textContent = "1.";
    numberBoxFirst.classList.add("number-box-first");
    // create second answer box 
    ansBoxSecond = document.createElement("div");
    ansBoxSecond.textContent = "second";
    ansBoxSecond.classList.add("ans-box");
    // create number box second
    numberBoxSecond = document.createElement("span");
    numberBoxSecond.textContent = "2.";
    numberBoxSecond.classList.add("number-box-second");
    // create third answer box
    ansBoxThird = document.createElement("div");
    ansBoxThird.textContent = "third";
    ansBoxThird.classList.add("ans-box");
    // create number box third 
    numberBoxThird = document.createElement("span");
    numberBoxThird.textContent = "3.";
    numberBoxThird.classList.add("number-box-third");
    // create fourth answer box 
    ansBoxFourth = document.createElement("div");
    ansBoxFourth.textContent = "fourth";
    ansBoxFourth.classList.add("ans-box");
    // create number box fourth
    numberBoxFourth = document.createElement("span");
    numberBoxFourth.textContent = "4.";
    numberBoxFourth.classList.add("number-box-fourth");

    mainAnsBox.appendChild(ansBoxFirst);
    mainAnsBox.appendChild(numberBoxFirst);

    mainAnsBox.appendChild(ansBoxSecond);
    mainAnsBox.appendChild(numberBoxSecond);

    mainAnsBox.appendChild(ansBoxThird);
    mainAnsBox.appendChild(numberBoxThird);

    mainAnsBox.appendChild(ansBoxFourth);
    mainAnsBox.appendChild(numberBoxFourth);

    newPage.appendChild(numberForQuestion);
    newPage.appendChild(mainAnsBox);
    //create the back button 
    let backBtn = document.createElement("div");
    backBtn.textContent = "Back";
    backBtn.classList.add("back-btn");
    // controlBtn.appendChild(backBtn);
    newPage.appendChild(backBtn);
    // create the next button
    let nextBtn = document.createElement("div");
    nextBtn.textContent = "Next";
    nextBtn.classList.add("next-btn");
    // controlBtn.appendChild(nextBtn);
    newPage.appendChild(nextBtn);

    main[0].appendChild(newPage);

    dataFillUp(numberForQuestion, backBtn, nextBtn);
}




startBtn.addEventListener("click", () => {
    startBtn.classList.add("start-btn-clicked");
    creatingNewPage();
})