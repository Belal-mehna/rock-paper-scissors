function getComputerChoice() {
  const computer = Math.floor(Math.random() * 3);
  if (computer === 1) {
    return "paper";
  } else if (computer === 2) {
    return "rock";
  } else {
    return "scissors";
  }
}

function getHumanChoice() {
  const input = prompt("paper, rock, or scissors");
  if (!input) {
    return "You must choose one of the given choices";
  }
  return input.toLowerCase().trim();
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
  if (typeof humanChoice !== "string") {
    console.log("Invalid input.");
    return;
  }

  humanChoice = humanChoice.toLowerCase().trim();

  if (!["rock", "paper", "scissors"].includes(humanChoice)) {
    console.log("You must choose one of the given choices: rock, paper, or scissors.");
    return;
  }

  if (humanChoice === computerChoice) {
    console.log(`It's a tie! Both chose ${humanChoice}.`);
    return;
  }

  if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;
    console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
  } else {
    computerScore++;
    console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
  }
}

function playGame() {
  humanScore = 0;
  computerScore = 0;

  for (let i = 1; i <= 5; i++) {
    console.log(`--- Round ${i} ---`);
    playRound(getHumanChoice(), getComputerChoice());
  }

  console.log(`Final Score -> You: ${humanScore} | Computer: ${computerScore}`);

  if (humanScore > computerScore) {
    console.log("You win the game!");
  } else if (computerScore > humanScore) {
    console.log("Computer wins the game!");
  } else {
    console.log("The game ended in a tie!");
  }
}

playGame();
