// Global variables for scores
let humanScore = 0;
let computerScore = 0;

//Choices stored as strings for the game's algorithm
const rock = "rock";
const scissors = "scissors";
const paper = "paper";

// Function for getting computer choice
function getComputerChoice(){
  const random = Math.floor(Math.random()* 3);
  if (random === 0){
    return rock;
  }
  else if (random === 1){
    return paper;
  }
  else{
    return scissors;
  }

}

// Function for getting the Human's choice
function getHumanChoice(){
    const choice = prompt("Enter your weapon")
    return choice;
}

// Function for playing a single round
function playRound(humanChoice, computerChoice){
  if (humanChoice == computerChoice){
      console.log("Its a tie!")
      humanScore++;
      computerScore++;
    }
  else if (humanChoice.toLowerCase() ==rock && computerChoice == scissors){
      console.log("You win! Rock beats scissors.")
      humanScore++
    }
  else if (humanChoice.toLowerCase()== scissors && computerChoice == paper){
      console.log("You win! Scissors beats paper." )
      humanScore++
    }
  else if (humanChoice.toLowerCase() == paper && computerChoice == rock){
      console.log("You win! Paper beats rock.")
      humanScore ++
    }
  else if (humanChoice.toLowerCase() ==scissors && computerChoice == rock){
      console.log("You lose! Rock beats scissors.")
      computerScore++
    }
  else if (humanChoice.toLowerCase()== paper && computerChoice == scissors){
      console.log("You lose! Scissors beats paper." )
      computerScore++
    }
  else if (humanChoice.toLowerCase() == rock && computerChoice == paper){
      console.log("You lose! Paper beats rock.")
      computerScore++ 
    }
}
/* assign the choices of the players to variables which will be used
  as arguments for the playRound function */

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection,computerSelection)