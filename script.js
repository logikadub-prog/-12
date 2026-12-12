document.addEventListener('DOMContentLoaded', () => {
const questions = [
    {
        question: "Коли в Україні святкують День Святого Миколая за новим календарем?",
        answers: ["19 грудня", "6 грудня", "24 грудня", "1 січня"],
        correct: 1
    },
    {
        question: "Що традиційно залишає Святий Миколай дітям?",
        answers: ["Квіти", "Фрукти", "Подарунки та солодощі", "Іграшки для ялинки"],
        correct: 2
    },
    {
        question: "Як звати оленя Санта-Клауса з червоним носом?",
        answers: ["Рудольф", "Комета", "Блискавка", "Сніжок"],
        correct: 0
    },
    {
        question: "Скільки страв традиційно готують на український Святвечір?",
        answers: ["7", "10", "12", "15"],
        correct: 2
    },
    {
        question: "Який фрукт найбільше асоціюється з Новим роком в Україні?",
        answers: ["Яблуко", "Мандарин", "Банан", "Полуниця"],
        correct: 1
    },
    {
        question: "Що ставлять на верхівку новорічної ялинки?",
        answers: ["Сніжинку", "Дзвіночок", "Зірку", "Бантик"],
        correct: 2
    },
    {
        question: "Як називається різдвяна пісня, яку співають на Різдво?",
        answers: ["Веснянка", "Колядка", "Щедрівка", "Жниварська"],
        correct: 1
    },
    {
        question: "У якій країні виникла традиція прикрашати різдвяну ялинку?",
        answers: ["Франція", "Італія", "Німеччина", "Іспанія"],
        correct: 2
    },
    {
        question: "Що символізує різдвяна зірка?",
        answers: ["Сонце", "Вифлеємську зірку", "Місяць", "Перший сніг"],
        correct: 1
    },
    {
        question: "Яка температура замерзання води за нормального атмосферного тиску?",
        answers: ["-10°C", "0°C", "5°C", "10°C"],
        correct: 1
    }
];

  
    const startScreen = document.querySelector('#start-screen');
    const quizScreen = document.querySelector('#quiz-screen');
    const resultScreen = document.querySelector('#result-screen');
    const startBtn = document.querySelector('#start-btn');
    const restartBtn = document.querySelector('#restart-btn');
    const resultText = document.querySelector('.result-text');
    const questionText = document.querySelector('#question-text');
    const answersContainer = document.querySelector('#answers-container');

    let questionIndex = 0;
    let score = 0;
    let timer = 15; 
    const timerDisplay = document.querySelector('#timer');
    let interval; 
    
    function showQuestion(question) {

        clearInterval(interval); 
        startTimer();

        answersContainer.innerHTML = '';
        questionText.innerText = question.question;
        for (let i = 0; i < question.answers.length; i++) {
            const button = document.createElement('button');
            button.innerText = question.answers[i];
            button.classList.add('answer-btn');
            button.addEventListener('click', () => checkAnswer(button, i));
            answersContainer.appendChild(button);

        }
    }
    showQuestion(questions[questionIndex]);
   
    function nextQuestion() {
        questionIndex++;
        if (questionIndex < questions.length) {
            showQuestion(questions[questionIndex]);
        } else {
            showResult();
        }
    }
    
    function checkAnswer(button, i) {
        if (i == questions[questionIndex].correct) {
            score++;
            button.classList.add('correct');
        } else {
            button.classList.add('wrong');
        }
       
        document.querySelectorAll('.answer-btn').forEach(btn => {
            btn.disabled = true;
        })
    
        setTimeout(nextQuestion, 1000);
    }


    
    function showResult() {
        const accuracy = Math.round((score / questions.length) * 100);
        resultText.innerText = `Твій результат: ${score}/${questions.length} (${accuracy}%)`;
        quizScreen.classList.add('hide');
        resultScreen.classList.remove('hide');
        const finalScore = document.querySelector('#final-score');
        finalScore.innerText = score;
    }
    // Завдання 3 - Керування екранами (JS)
    function startGame() {
        startScreen.classList.add('hide');
        resultScreen.classList.add('hide');
        quizScreen.classList.remove('hide');
        questionIndex = 0;
        score = 0;
        showQuestion(questions[questionIndex]);
    }

    startBtn.addEventListener('click', startGame);


  
    function startTimer() {
        timer = 15;
        timerDisplay.innerText = `Час: ${timer}`;
        interval = setInterval(() => {
            timer--;
            timerDisplay.innerText = `Час: ${timer}`;
            if (timer <= 0) {
                clearInterval(interval);
                nextQuestion();
            }
        }, 1000);
    }

    restartBtn.addEventListener('click', () => {
        startGame();
        resultScreen.classList.add('hide');
    });

});
