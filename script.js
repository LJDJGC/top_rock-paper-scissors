const resultDiv = document.querySelector("#result");
const finalResultDiv = document.querySelector("#finalResult");
const computerResultDiv = document.querySelector("#computerResult");
const humanResultDiv = document.querySelector("#humanResult");

const rockBn = document.querySelector("#rock");
const paperBn = document.querySelector("#paper");
const scissorsBn = document.querySelector("#scissors");
const startBtn = document.querySelector("#startgame");


let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const index = Math.floor(Math.random() * choices.length);
    return choices[index];
}

function getHumanChoice() {
    const computerChoice = getComputerChoice();

    rockBn.addEventListener("click", () => {
        playRound("rock", getComputerChoice());
    });

    paperBn.addEventListener("click", () => {
        playRound("paper", getComputerChoice());
    });

    scissorsBn.addEventListener("click", () => {
        playRound("scissors", getComputerChoice());
    });
}



function playRound(humanChoice, computerChoice) {
    humanResultDiv.textContent = humanChoice;
    computerResultDiv.textContent = computerChoice;

    humanChoice = humanChoice.toLowerCase();

    if (humanChoice === "rock" && computerChoice === "paper") {
        resultDiv.textContent = "You lose! Paper beats Rock";
        computerScore++;
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
        resultDiv.textContent = "You lose! Scissors beats Paper";
        computerScore++;
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
        resultDiv.textContent = "You lose! Rock beats Scissors";
        computerScore++;
    } else if (humanChoice === "rock" && computerChoice === "scissors") {
        resultDiv.textContent = "You win! Rock beats Scissors";
        humanScore++;
    } else if (humanChoice === "paper" && computerChoice === "rock") {
        resultDiv.textContent = "You win! Paper beats Rock";
        humanScore++;
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
        resultDiv.textContent = "You win! Scissors beats Paper";
        humanScore++;
    } else if (humanChoice === computerChoice) {
        resultDiv.textContent = "Draw!";
    }

    updateScore();
}

function updateScore() {
    finalResultDiv.textContent = "Final score: Human " + humanScore + " - Computer " + computerScore;

    if (humanScore === 5) {
        finalResultDiv.textContent = "You win the game! Next game started!";
        setTimeout(resetGame, 5000);
    } else if (computerScore === 5) {
        finalResultDiv.textContent = "Computer wins the game!";
        setTimeout(resetGame, 5000);
    }
}


function resetGame() {
    humanScore = 0;
    computerScore = 0;
    resultDiv.textContent = "";
    humanResultDiv.textContent = "";
    computerResultDiv.textContent = "";
    finalResultDiv.textContent = "game started!";
    disableChoiceButtons(false);
}

function disableChoiceButtons(disable){
    rockBn.disabled = disable;
    paperBn.disabled = disable;
    scissorsBn.disabled = disable;
}

disableChoiceButtons(true);

startBtn.addEventListener("click", () => {
    resetGame();
    disableChoiceButtons(false);
    getHumanChoice();
});

