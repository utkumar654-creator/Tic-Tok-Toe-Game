let boxes = document.querySelectorAll(".box");
let newGameBtn = document.querySelector("#newGameBtn");
let restartBtn = document.querySelector("#restartBtn");
let resetBtn = document.querySelector("#resetBtn");
let winnerMsg = document.querySelector("#winner-msg");
let drawMsg = document.querySelector("#draw-msg");
let winner = document.querySelector(".winner");
let draw = document.querySelector(".draw");
let container = document.querySelector(".container");

let playerX = true;
let count = 0;

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (playerX) {
            box.style.color = "#1ad91a"
            box.innerText = "X";
            playerX = false;
        }
        else {
            box.style.color = "#da1515";
            box.innerText = "O";
            playerX = true;
        }
        box.disabled = true;
        count++;
        checkWinner();
    });
});

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 != "" && pos2 != "" && pos3 != "") {
            if (pos1 === pos2 && pos2 === pos3) {
                showWinner(pos1);
                return;
            }

        }
    }
    if (count === 9) {
        drawGame();
    }
};

const showWinner = (win) => {
    winnerMsg.innerText = `Congraturlations , Winner is ${win}`;
    container.classList.add("hide");
    resetBtn.classList.add("hide");
    winner.classList.remove("hide");
};

const drawGame = () => {
    drawMsg.innerText = `It's a Draw!`;
    container.classList.add("hide");
    resetBtn.classList.add("hide");
    draw.classList.remove("hide");
};

const resetGame = () => {
    playerX = true;
    count = 0;
    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
    });
    winner.classList.add("hide");
    draw.classList.add("hide");
    container.classList.remove("hide");
    resetBtn.classList.remove("hide");
};

newGameBtn.addEventListener("click", resetGame);
restartBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);