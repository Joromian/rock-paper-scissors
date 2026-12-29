let playerScore = 0;
let computerScore = 0;
let rounds = 0;

const buttons = document.querySelectorAll("button");
const results = document.querySelector("#results");
const playerTotal = document.querySelector("#playerTotal");
const computerTotal = document.querySelector("#computerTotal");
const scoreboard = document.querySelector("#scoreboard");
const gameOver = document.createElement("h4");
const newGame = document.createElement("button");
playerTotal.textContent = `Player: ${playerScore}`;
computerTotal.textContent = `Computer: ${computerScore}`;


buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const playerChoice = button.id;
        playRound(playerChoice, getComputerChoice());
        if ((computerScore == 5) || (playerScore == 5)) {
            endGame();
        }
});
});
//playGame(parseInt(prompt("How many rounds would you like to play?", 5)));
function endGame(){
    newGame.textContent = "Start New Game!";

    if (playerScore == 5) {
        gameOver.textContent = `You win! After ${rounds} games, you've won ${playerScore} rounds while the computer has won ${computerScore} rounds.`;
    } else if (computerScore == 5) {
        gameOver.textContent = `You lose! After ${rounds} games, you've won ${playerScore} rounds while the computer has won ${computerScore} rounds.`;
    }
    scoreboard.appendChild(gameOver);
    scoreboard.appendChild(newGame);
    newGame.addEventListener("click", () => {
        location.reload();
});
}
function getComputerChoice() {
    let comp = Math.floor(Math.random()*3);
    if (comp == 0) {
        return "rock";
    } else if (comp == 1) {
        return "paper";
    } else {
        return "scissors";
    }
}

function playRound(human, computer) {
    const outcome = document.createElement("p");
    if (human === "rock" && computer === "rock" 
        || human === "paper" && computer === "paper"
        || human === "scissors" && computer === "scissors") {
            outcome.textContent =`That's a tie! You both picked ${human}.`;
        } else if (human == "rock" && computer == "paper"
            ||human == "paper" && computer == "scissors"
            ||human == "scissors" && computer == "rock") {
                outcome.textContent = `You lose! ${computer} beats ${human}.`;
                computerScore ++;
            } else {
            outcome.textContent =`You win! ${human} beats ${computer}`;
            playerScore ++;  
            }
    results.appendChild(outcome);
    playerTotal.textContent = `Player: ${playerScore}`;
    computerTotal.textContent = `Computer: ${computerScore}`;
    rounds ++;
}