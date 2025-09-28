let value = 0; 

const actionDollar = document.getElementById("dollar-combat");
const buttonCombat = document.getElementById("combat-plus");

function stepDollars() {
  if (value < 10) {
    value += 1;
  } else if (value >= 10 && value <= 100) {
    value += 2;
  } else if (value > 100) {
    value += 5;
  }

  actionDollar.innerText = value;
}

buttonCombat.addEventListener("click", stepDollars);

