const board = document.getElementById('gameBoard');
const secondsDisplay = document.getElementById('seconds');

const baseImages = ['1.png', '2.png', '3.png', '4.png', '5.png', '6.png'];
let cardsArray = [...baseImages, ...baseImages];

let flippedCards = [];
let matchedCount = 0;
let canFlip = true;
let timer = null;
let seconds = 0;
let isGameStarted = false;

// 設定過關獎勵門檻 (例如 60 秒)
const REWARD_THRESHOLD = 60;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function startTimer() {
    if (!isGameStarted) {
        isGameStarted = true;
        timer = setInterval(() => {
            seconds++;
            secondsDisplay.innerText = seconds;
        }, 1000);
    }
}

function stopTimer() {
    clearInterval(timer);
    timer = null;
}

function createBoard() {
    board.innerHTML = '';
    const shuffledCards = shuffle([...cardsArray]);
    shuffledCards.forEach((imgSrc) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.name = imgSrc;
        card.innerHTML = `
            <div class="card-front">?</div>
            <div class="card-back"><img src="${imgSrc}" draggable="false"></div>
        `;
        card.addEventListener('click', flipCard);
        board.appendChild(card);
    });
}

function flipCard() {
    if (!canFlip || this.classList.contains('flipped') || flippedCards.includes(this)) return;

    startTimer();
    this.classList.add('flipped');
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        canFlip = false;
        const [card1, card2] = flippedCards;

        if (card1.dataset.name === card2.dataset.name) {
            matchedCount += 2;
            flippedCards = [];
            canFlip = true;
            if (matchedCount === 12) {
                stopTimer();
                // 根據秒數判斷是否贏得獎勵
                setTimeout(() => {
                    let message = `挑戰成功！耗時：${seconds} 秒。`;
                    if (seconds <= REWARD_THRESHOLD) {
                        message += `\n恭喜贏得獎勵！請找工作人員兌換。`;
                    }
                    alert(message);
                }, 500);
            }
        } else {
            setTimeout(() => {
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
                flippedCards = [];
                canFlip = true;
            }, 800);
        }
    }
}

function resetGame() {
    stopTimer();
    seconds = 0;
    isGameStarted = false;
    secondsDisplay.innerText = "0";
    matchedCount = 0;
    flippedCards = [];
    canFlip = true;
    createBoard();
}

createBoard();