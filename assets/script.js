const randomBtn = document.querySelector(".btn-random");
const resetBtn = document.querySelector(".btn-reset");
const letterBoxes = document.querySelector(".letter-boxes");
const wordContainer = document.querySelector(".word-container");
const tryingDots = document.querySelectorAll(".dot");
const attemptSpan = document.querySelector("#tries").firstElementChild;
const mistakeSpan = document.querySelector("#mistakes").lastElementChild;

const wordList = [
    'flower', 'paper',
    'apple', 'house',
    'chair', 'water',
    'bread', 'cloud',
    'smile', 'dream',
    'plant', 'stone',
    'flower', 'rock',
];

let wordListCopy = []
let correctWordList = []

let attempt = 0;
let firstTime = 0;
let currentWord;
let currentLetter = '';


function shuffleWord(word) {
    const letters = word.split('');

    for (let i = letters.length - 1; i > 0; i--) {

        const randomIndex = Math.floor(Math.random() * (i + 1));

        [letters[i], letters[randomIndex]] = [letters[randomIndex], letters[i]];
    }

    return letters.join('');
}


function createInput(WordLength) {

    for (let i = 1; i < WordLength + 1; i++) {

        let input = document.createElement('input');

        if (i === 1) {
            input.placeholder = '_'
        } else {
            input.disabled = true;
        }

        input.id = `${i}`;
        input.type = 'text';
        input.maxLength = '1';
        input.autocomplete = 'off';
        input.classList.add('box');

        letterBoxes.appendChild(input);
    }
}

function randomming() {
    const boxes = document.querySelectorAll('.box');

    if (boxes.length != 0) {
        boxes.forEach(element => {
            // console.log(element);
            element.remove();
        });
    }
    const index = Math.floor(Math.random() * wordListCopy.length);

    const randomWord = wordListCopy[index];
    currentWord = wordListCopy[index];

    const newWord = shuffleWord(randomWord);
    wordContainer.textContent = newWord;

    createInput(randomWord.length);
}

function resetGame() {
    attempt = 0;
    correctWordList = [];
    currentWord = '';
    currentLetter = '';
    wordListCopy = wordList;

    attemptSpan.textContent = 'Tries (0/5):';
    mistakeSpan.textContent = '';

    tryingDots.forEach((item) => {
        item.classList.remove('active');
    });

    randomming();
}

function checkInputActivity() {

    letterBoxes.addEventListener('keyup', (event) => {

        const item = event.target;
        if (!item.matches('input') || item.disabled) return;

        if (event.key === 'Enter') {


            const inputs = letterBoxes.querySelectorAll('input');
            const index = Array.from(inputs).indexOf(item)

            const letter = item.value;
            currentLetter = letter;

            if (currentLetter === "") {
                return;
            }
            // Letter check
            if (letter === currentWord[index]) {

                const nextItem = inputs[index + 1];

                // Disable current input box letter
                item.disabled = true;
                item.placeholder = '';

                // Enable next input box letter
                if (nextItem) {
                    nextItem.disabled = false;
                    nextItem.placeholder = '_';
                    nextItem.focus();
                };

                if (currentWord.length === index + 1) {
                    correctWordList.push(currentWord);
                    wordListCopy = wordListCopy.filter(key => key !== currentWord)

                    randomming();
                };

            } else {
                // Reset game
                if (attempt > 4) {
                    alert("You lose! 😭😭😭")
                    return;

                } else if (attempt <= 4) {

                    if (attempt < tryingDots.length) {
                        tryingDots[attempt].classList.add('active');
                    };

                    attempt++;

                    attemptSpan.textContent = `Tries (${attempt}/5):`;

                    let tempList = mistakeSpan.textContent.split(',');
                    tempList = tempList.filter(item => item !== "");
                    tempList.push(currentLetter)

                    mistakeSpan.textContent = tempList.join(',')

                } else {
                    attempt++;
                }
            };
            // Success Alert
            if (wordList.length === correctWordList.length) {
                alert("🎉 Success")
            }


        }
    })
}


if (firstTime == 0) {
    wordListCopy = wordList;
    firstTime += 1;

    randomming();
};

checkInputActivity();

randomBtn.addEventListener("click", randomming);
resetBtn.addEventListener("click", resetGame);




