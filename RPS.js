'use strict';

const choices = [`rock`, `paper`, `scissors`];

const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");
const playerScoreDisplay = document.getElementById("playerScoreDisplay");
const computerScoreDisplay = document.getElementById("computerScoreDisplay");
const playerChoice = document.getElementById("playerChoice");
const computerChoice = document.getElementById("computerChoice");
let playerScore = 0;
let computerScore = 0;

function playGame(playerchoice) {
  const computerchoice = choices[Math.floor(Math.random() * 3)];
  let result = "";
  if (playerchoice === computerchoice) {
    result = "IT'S A TIE";
  } else {
    switch (playerchoice) {
      case "rock":
        result = computerchoice === "scissors" ? "You win!" : "You lose!";
        break;
      case "paper":
        result = computerchoice === "rock" ? "You win!" : "You lose!";
        break;
      case "scissors":
        result = computerchoice === "paper" ? "You win!" : "You lose!";
    }
  }

  playerChoice.textContent = playerchoice;
  computerChoice.textContent = computerchoice;
  playerChoice.style.color = "#7efb7e";
  computerChoice.style.color = "#ff6f6f";

  resultDisplay.textContent = result;
  resultDisplay.classList.remove("greentext", "redtext");

  switch (result) {
    case "You win!":
      resultDisplay.classList.add("greentext");
      playerScore++;
      playerScoreDisplay.textContent = playerScore;
      break;
    case "You lose!":
      resultDisplay.classList.add("redtext");
      computerScore++;
      computerScoreDisplay.textContent = computerScore;
      break;
  }
}

if (playerScore >= ) {

}
