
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





function playGame(noRounds = 5){
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice,computerChoice){
    // If it's a draw
    if (humanChoice.toLowerCase() === computerChoice){
      alert(`Both chose ${humanChoice} It's a draw!`)
    }
    // If the Human Wins
    else if ((humanChoice.toLowerCase()== "rock" && computerChoice == "scissors") || 
    (humanChoice.toLowerCase()== "paper" && computerChoice == "rock") ||
    (humanChoice.toLowerCase()== "scissors" && computerChoice == "paper")){
      alert(`You Won!! ${humanChoice.toLowerCase()} beats ${computerChoice}!!`);
      humanScore++ ;
    }
    //If the Human loses
    else{
      alert(`You Lost!! ${computerChoice} beats ${humanChoice.toLowerCase()}!!`);
      computerScore++;
    }
  }

  for (let i = 1; i<=noRounds; i++){
    console.log("here");
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection,computerSelection);
  }
  if(humanScore > computerScore) {
    alert(`Congratulations! You won the Game by winning ${humanScore} Rounds`);
  }else if(computerScore > humanScore){
    alert(`Good try! Unfortunately you've lost the Game by losing ${computerScore} Rounds`);
  }else{
    alert("The game ended in a Tie!!");
  }
}
const noRounds = Number(prompt("Welcome to Rock Paper Scissors!! How many rounds would you like to play?"));
playGame(noRounds);