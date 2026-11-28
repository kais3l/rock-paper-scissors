
// Math.random() helper function
function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

// THE ROCK PAPER SCISSORS GAME!!!
// get the choice of the computer first
// 0 is rock
// 1 is paper
// 2 is scissors
function getComputerChoice(){
  const choice = getRandomInt(3);
  let choiceName = "";
  if (choice === 0) choiceName = "rock"; 
  else if (choice === 1) choiceName = "paper";
  else choiceName = "scissors";

  return choiceName;
};

// Getting choice from humans
// directly accepting strings instead of integer values between 0-3

function getHumanChoice(){
  const choice = prompt("Enter your choice(Rock/Paper/Scissors)");
  return choice;
}

// get the buttons
const buttons = document.querySelectorAll(".humanChoice");


let humanScore = 0;
let computerScore = 0;
let round = 0;

function playRound(humanChoice){
  // If it's a draw
  document.getElementById("FinalResult").innerText = '';

  let computerChoice = getComputerChoice();
  let result = '';
  if (humanChoice.toLowerCase() === computerChoice){
    result = `Both chose ${humanChoice} It's a draw!`;
    round++;
  }
  // If the Human Wins
  else if ((humanChoice.toLowerCase()== "rock" && computerChoice == "scissors") || 
  (humanChoice.toLowerCase()== "paper" && computerChoice == "rock") ||
  (humanChoice.toLowerCase()== "scissors" && computerChoice == "paper")){
    result = `You Won!! ${humanChoice.toLowerCase()} beats ${computerChoice}!!`;
    humanScore++;
    round++;
  }
  //If the Human loses
  else{
    result = `You Lost!! ${computerChoice} beats ${humanChoice.toLowerCase()}!!\n\n`;
    computerScore++;
    round++;
  }
  document.getElementById("Result").innerText = `Round: ${round} \n\n`+ result ;

  if (round === 5 || humanScore >= 3 || computerScore >= 3){
    let message = ``;
    if(humanScore > computerScore) {
      message = `Congratulations! You won the Game!!! \n\n Your Score: ${humanScore} \n\n Computer Score ${computerScore}`;
    }

    else if(computerScore > humanScore){
      message = `Good try! Unfortunately you've lost the Game... \n\n Your Score: ${humanScore} \n\n Computer Score ${computerScore}`;

    } 

    else{
      message = `The game ended in a Tie!! \n\n Your Score: ${humanScore} \n\n Computer Score ${computerScore}`;
    }
    document.getElementById("FinalResult").innerText = message;
    humanScore = 0;
    computerScore = 0;
    round = 0;
  }
}

// listen in for a button being "clicked" and play round based on the choices

buttons.forEach(button => {button.addEventListener("click",function(){
  playRound(button.value);
  })
})



