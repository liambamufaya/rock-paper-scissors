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
// Function needed to play a game in five rounds
function playgame(){
for (let i=0; i < 5; i++){

  // Function for playing a single round
  function playRound(humanChoice, computerChoice){
    if (humanChoice == computerChoice){
        console.log("Its a tie!")
        /* if its a tie no scores will be added and another attempt will be given
        this is to mimic the real life rock, paper and scissors game */
        --i;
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
}
if (humanScore > computerScore){
  console.log("Game over.You've won the game!")
}
else if (humanScore == computerScore){
  console.log("Game over. It's a tie!")
}
else{
  console.log("Game over.You've lost the game!")
}
// Display the final scores
console.log("COMPUTER: "  + computerScore)
console.log("HUMAN: " + humanScore)
}
// Function call for the game
playgame();
