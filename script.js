// Function for getting computer choice
function getComputerChoice(){
  const random = Math.floor(Math.random()* 3);
    const rock = "rock";
    const scissors = "scissors";
    const paper = "paper";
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