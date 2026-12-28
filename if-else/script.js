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
        if (playerScore === 5 || computerScore === 5) {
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
        gameOver.textContent = `You lose! After ${time} games, you've won ${playerScore} rounds while the computer has won ${computerScore} rounds.`;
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

function resetScreen() {
    playerScore = 0;
    computerScore = 0;
    playerTotal.textContent = `Player: ${playerScore}`;
    computerTotal.textContent = `Computer: ${computerScore}`;
    results.remove();
}
/*function playGame(time) {
    for (let i = 0; i<time; i++) {
        playRound(getPlayerChoice(), getComputerChoice())
    }

    if (playerScore > computerScore) {
        console.log(`You win! After ${time} games, you've won ${playerScore} rounds while the computer has won ${computerScore} rounds.`);
    } else if (playerScore < computerScore) {
        console.log(`You lose! After ${time} games, you've won ${playerScore} rounds while the computer has won ${computerScore} rounds.`);
    } else if (playerScore == computerScore){
        console.log(`You crazy kids tied! After ${time} games, you've won ${playerScore} rounds while the computer has won ${computerScore} rounds.`);
    } else {
        console.log(`I don't know what you did to get this, mad lad or lass.`)
    }
}

function checkRandomness(times) {
    let rocks = 0;
    let papers = 0;
    let scissors = 0;
    let attempt = 0;
    for (let i=0; i<times; i++) {
        attempt = getComputerChoice();
        switch (attempt) {
            case "rock":
                rocks += 1;
                break;
            
            case "paper":
                papers += 1;
                break;
            
            case "scissors":
                scissors += 1;
                break;
            
        }
    }
    let rockPercent = rocks/times*100;
    let paperPercent = papers/times*100;
    let scissorsPercent = scissors/times*100; 
    console.log(`After ${times} rounds, rocks has been picked ${rocks / times *100}%, paper ${papers / times *100}%, and scissors ${scissors / times *100}%.`)
}


function getPlayerChoice(ask = "Please select rock, paper, or scissors") {
    let choice = prompt( ask , "");
    choice = choice.toLowerCase();
   if (choice === "rock") {
    console.log(`You've selected ${choice}!`);
    return "rock";
   } else if ( choice === "paper") {
    console.log(`You've selected ${choice}!`);
    return "paper";
   } else if ( choice === "scissors") {
    console.log(`You've selected ${choice}!`);
    return "scissors";
   } else {
    getPlayerChoice("That is not one of your options! Please select only rock, paper, or scissors!")
   }
}*/
