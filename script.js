/* This is the version of the game written using switch statements */
let playerScore = 0;
let computerScore = 0;
let userInput = parseInt(prompt("How many rounds in your game? Enter a number:", 5));
playGame(userInput);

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

function getHumanChoice() {
    let choice = prompt("Please select rock, paper, or scissor", "")
    switch (choice.toLowerCase()) {
        case "rock":
            console.log(`You've selected ${choice}!`);
            return "rock";
            break;
        case "paper":
            console.log(`You've selected ${choice}!`);
            return "paper";
            break;
        case "scissors":
            console.log(`You've selected ${choice}!`);
            return "scissors";
            break;
        default:
            console.log("That is not one of your options");
            getHumanChoice();
    }
}

function playRound(human, computer) {
    switch (true) {
        case (human == "rock" && computer == "paper"):
        case (human == "paper" && computer == "scissors"):
        case (human == "scissors" && computer == "rock"):
            console.log(`You lose! ${computer} beats ${human}.`);
            computerScore += 1;
            break;
        case (human == "rock" && computer == "scissors"):
        case (human == "paper" && computer == "rock"):
        case (human == "scissors" && computer == "paper"):
            console.log(`You win! ${human} beats ${computer}`);
            playerScore += 1;
            break;
        case (human == "rock" && computer == "rock"):
        case (human == "paper" && computer == "paper"):
        case (human == "scissors" && computer == "scissors"):
            console.log(`That's a tie! You both picked ${human}.`);
            break;
        default:
            console.log("invalid situation");
    }
}

function playGame(time) {
    for (let i = 0; i<time; i++) {
        playRound(getHumanChoice(), getComputerChoice())
    }
    switch (true) {
        case (playerScore > computerScore):
            console.log(`You win! After ${time} games, you've won ${playerScore} times compared to their ${computerScore} times.`);
            break;
        case (playerScore < computerScore):
            console.log(`You lose! After ${time} games, you've won ${playerScore} times compared to their ${computerScore} times.`);
            break;
        case (playerScore == computerScore):
            console.log(`You crazy kids tied! After ${time} games, you've won ${playerScore} times which is the same as their ${computerScore} times.`);
            break;
        default:
            console.log(`I don't know what you did to get this, mad lad or lass.`)
            break;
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
    /*let rockPercent = rocks/times*100;
    let paperPercent = papers/times*100;
    let scissorsPercent = scissors/times*100;*/ 
    console.log(`After ${times} rounds, rocks has been picked ${rocks / times *100}%, paper ${papers / times *100}%, and scissors ${scissors / times *100}%.`)
}


