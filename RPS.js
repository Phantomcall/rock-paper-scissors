const choices = [`rock`, `paper`, `scissors`];

const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");

function playGame(playerchoice) {
  const computerchoice = choices[Math.floor(Math.random() * 3)];
  let result = "";

  if (playerchoice === computerchoice) {
    result = "IT'S A TIE";
  } else {
    switch (playerchoice) {
      case "rock":
    }
  }
}
