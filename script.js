// Global variables for scores
let humanScore = 0;
let computerScore = 0;
let rounds = 1;


const p1 = document.createElement("p")
const p2 = document.createElement("p")
const p3  = document.createElement("p")
const p4 = document.createElement("p")

// Event Delegation
const buttons = document.querySelector("#buttons")

// Remove the buttons after the entire round
buttons.addEventListener('click', ( )=>{
  rounds++
  const section = document.querySelector("#section")
  const section2 = document.querySelector("#section2")
  p1.textContent = 'HUMAN SCORE: ' + humanScore
  p2.textContent = 'COMPUTER SCORE: ' + computerScore


  section.appendChild(p1)
  section.appendChild(p2)







  if (rounds === 6) {
    rock.remove()
    scissors.remove()
    paper.remove()

    if (humanScore > computerScore){
    p4.textContent = "Game over. You've won the game"
    section2.appendChild(p4)
    }
    else if (humanScore == computerScore){
      p4.textContent = "Game over. Its a tie"
       section2.appendChild(p4)
    }
    else{
      p4.textContent = "Game over, You've lost the game"
      section2.appendChild(p4)
    }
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
  })

  // Function for playing a single round
  function playRound(humanChoice, computerChoice){

    if (humanChoice === computerChoice){
        p3.textContent = "Computer chooses " + computerChoice
      section.appendChild(p3)

      }
    else if (humanChoice.toLowerCase() ==="rock" && computerChoice === "scissors"){
      p3.textContent = "Computer chooses " + computerChoice
      section.appendChild(p3)
        humanScore++
      }
    else if (humanChoice.toLowerCase()=== "scissors" && computerChoice === "paper"){
       p3.textContent = "Computer chooses " + computerChoice
       section.appendChild(p3)
        humanScore++
      }
    else if (humanChoice.toLowerCase() === "paper" && computerChoice === "rock"){
       p3.textContent = "Computer chooses " + computerChoice
       section.appendChild(p3)
        humanScore ++
      }
    else if (humanChoice.toLowerCase() == "scissors" && computerChoice == "rock"){
       p3.textContent = "Computer chooses " + computerChoice
       section.appendChild(p3)
        computerScore++
      }
    else if (humanChoice.toLowerCase()=== "paper" && computerChoice === "scissors"){
       p3.textContent = "Computer chooses " + computerChoice
       section.appendChild(p3)
        computerScore++
      }
    else if (humanChoice.toLowerCase() === "rock" && computerChoice === "paper"){
       p3.textContent = "Computer chooses " + computerChoice
       section.appendChild(p3)
        computerScore++ 
      }
  }

  