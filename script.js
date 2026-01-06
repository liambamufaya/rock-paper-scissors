// Global variables for scores
let humanScore = 0;
let computerScore = 0;
let rounds = 1;

// Event Delegation
const buttons = document.querySelector("#buttons")

// Remove the buttons after the entire round
buttons.addEventListener('click', (event)=>{
  rounds ++
  if (rounds === 6) {
    rock.remove()
    scissors.remove()
    paper.remove()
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
})

// Function for getting computer choice
function getComputerChoice(){
  const random = Math.floor(Math.random()* 3);
  if (random === 0){
    return 'rock';
  }
  else if (random === 1){
    return 'paper';
  }
  else{
    return 'scissors';
  }

}

// Human choice through buttons
const rock = document.querySelector('#rock')
const scissors = document.querySelector("#scissors")
const paper = document.querySelector("#paper")


rock.addEventListener('click',()=>{
  playRound('rock',getComputerChoice())
})

scissors.addEventListener('click',()=>{
  playRound('scissors',getComputerChoice())
})

paper.addEventListener('click',()=>{
  playRound('paper',getComputerChoice())
} )

  // Function for playing a single round
  function playRound(humanChoice, computerChoice){

    if (humanChoice === computerChoice){
      console.log("Computer chooses " + computerChoice)  
        console.log("Its a tie!")

      }
    else if (humanChoice.toLowerCase() ==="rock" && computerChoice === "scissors"){
      console.log("Computer chooses " + computerChoice)  
      console.log("You win! Rock beats scissors.")
        humanScore++
      }
    else if (humanChoice.toLowerCase()=== "scissors" && computerChoice === "paper"){
      console.log("Computer chooses " + computerChoice)
      console.log("Computer chooses " + computerChoice)  
        console.log("You win! Scissors beats paper." )
        humanScore++
      }
    else if (humanChoice.toLowerCase() === "paper" && computerChoice === "rock"){
      console.log("Computer chooses " + computerChoice)  
        console.log("You win! Paper beats rock.")
        humanScore ++
      }
    else if (humanChoice.toLowerCase() == "scissors" && computerChoice == "rock"){
      console.log("Computer chooses " + computerChoice)  
        console.log("You lose! Rock beats scissors.")
        computerScore++
      }
    else if (humanChoice.toLowerCase()=== "paper" && computerChoice === "scissors"){
      console.log("Computer chooses " + computerChoice)  
        console.log("You lose! Scissors beats paper." )
        computerScore++
      }
    else if (humanChoice.toLowerCase() === "rock" && computerChoice === "paper"){
      console.log("Computer chooses " + computerChoice)  
        console.log("You lose! Paper beats rock.")
        computerScore++ 
      }
  }
