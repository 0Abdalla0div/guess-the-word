const checkBtn = document.querySelector(".check");
const hintbtn = document.querySelector(".hint");
let messageArea = document.querySelector(".massage");
let wordtoguess = "";
const words = [
  "Create",
  "Update",
  "Delete",
  "Master",
  "Branch",
  "Mainly",
  "Elzero",
  "School",
];
wordtoguess = words[Math.floor(Math.random() * words.length)];
let numberOfTries = 6;
let numberOfLetters = 6;
let currently = 1;
let numberOfHints = 2;

let gameName = "Guess The Word";
document.title = gameName;
document.querySelector("h1").innerHTML = gameName;
document.querySelector("footer").innerHTML = `${gameName} game created by abdalla`;

document.querySelector(".hint span").innerHTML = numberOfHints;
hintbtn.addEventListener("click", getHint);

function generateInput() {
  const inputsContainer = document.querySelector(".inputs");

  for (let i = 1; i <= numberOfTries; i++) {
    const tryDiv = document.createElement("div");
    tryDiv.classList.add(`Try-${i}`);
    tryDiv.innerHTML = `<span>Try ${i}</span>`;
    if (i !== 1) tryDiv.classList.add("disabled-inputs");
    for (let j = 1; j <= numberOfLetters; j++) {
      const input = document.createElement("input");
      input.type = "text";
      input.id = `try-${i}-letter-${j}`;
      input.setAttribute("maxlength", "1");
      tryDiv.appendChild(input);
    }
    inputsContainer.appendChild(tryDiv);
  }
  inputsContainer.firstChild.children[1].focus();
  const inputsthatdisabled = document.querySelectorAll(".disabled-inputs input");
  inputsthatdisabled.forEach((input) => {
    input.disabled = true;
  });

  const inputs = document.querySelectorAll("input");

  inputs.forEach((input, index) => {
    input.addEventListener("input", function () {
      this.value = this.value.toUpperCase();
      const nextinput = inputs[index + 1];
      if (nextinput && !nextinput.disabled) nextinput.focus();
    });

    input.addEventListener("keydown", function (e) {
      const currentindex = Array.from(inputs).indexOf(e.target);
      if (e.key === "ArrowRight") {
        const nextinput = inputs[currentindex + 1];
        if (nextinput && !nextinput.disabled) nextinput.focus();
      } else if (e.key === "ArrowLeft") {
        const pastinput = inputs[currentindex - 1];
        if (pastinput && !pastinput.disabled) pastinput.focus();
      }
    });
  });
}

function checkLetter(l1, l2, f) {
  const inputfield = document.querySelector(`#try-${currently}-letter-${f}`);
  if (l1 === l2) {
    inputfield.classList.add("yes-in-place");
    return true;
  } else if (wordtoguess.toLowerCase().includes(l1) && l1 !== "") {
    inputfield.classList.add("not-in-place");
    return false;
  } else {
    inputfield.classList.add("no");
    return false;
  }
}

checkBtn.addEventListener("click", handleguesses);

function handleguesses() {
  const currentInputs = document.querySelectorAll(`.Try-${currently} input`);
  const allFilled = Array.from(currentInputs).every(input => input.value.trim() !== "");
  
  if (!allFilled) {
    return;
  }

  let success = true;
  for (let i = 1; i <= numberOfLetters; i++) {
    const inputfield = document.querySelector(`#try-${currently}-letter-${i}`);
    const letter = inputfield.value.toLowerCase();
    const actualletter = wordtoguess[i - 1].toLowerCase();

    const letterMatch = checkLetter(letter, actualletter, i);
    if (!letterMatch) {
      success = false;
    }
  }

  if (success) {
    messageArea.innerHTML = `You win the word is <span>${wordtoguess}</span>`;
    let alltrys = document.querySelectorAll(".inputs > div");
    alltrys.forEach((trd) => {
      trd.classList.add("disabled-inputs");
    });
    hintbtn.disabled = true;
    checkBtn.disabled = true;
  } else {
    if (currently === numberOfTries) {
      messageArea.innerHTML = `You are STUPED! The word was <span>${wordtoguess}</span>`;
      let alltrys = document.querySelectorAll(".inputs > div");
      alltrys.forEach((trd) => {
        trd.classList.add("disabled-inputs");
      });
      hintbtn.disabled = true;
      checkBtn.disabled = true;
      return;
    }

    document.querySelector(`.Try-${currently}`).classList.add("disabled-inputs");
    currentInputs.forEach((input) => {
      input.disabled = true;
    });

    currently += 1;
    
    const newcurrenttryinputs = document.querySelectorAll(`.Try-${currently} input`);
    newcurrenttryinputs.forEach((input) => {
      input.disabled = false;
    });

    let el = document.querySelector(`.Try-${currently}`);
    if (el) {
      el.classList.remove("disabled-inputs");
      el.children[1].focus();
    } else {
      hintbtn.disabled = true;
      checkBtn.disabled = true;
    }
  }
}

function getHint() {
  if (numberOfHints > 0) {
    numberOfHints--;
    document.querySelector(".hint span").innerHTML = numberOfHints;
  }
  if (numberOfHints === 0) {
    hintbtn.disabled = true;
  }
  const enabledinputs = document.querySelectorAll("input:not([disabled])");
  const emptyEnabledInputs = Array.from(enabledinputs).filter(
    (input) => input.value === "",
  );

  if (emptyEnabledInputs.length > 0) {
    const randomindex = Math.floor(Math.random() * emptyEnabledInputs.length);
    const randomInput = emptyEnabledInputs[randomindex];
    const inputIdParts = randomInput.id.split("-");
    const letterIndex = parseInt(inputIdParts[3]) - 1;
    randomInput.value = wordtoguess[letterIndex].toUpperCase();
  }
}

function handleBackspaceAndEnter(event) {
  if (event.key === "Backspace") {
    const inputs = document.querySelectorAll("input:not([disabled])");
    const currentindex = Array.from(inputs).indexOf(document.activeElement);

    if (currentindex >= 0) {
      const currentel = inputs[currentindex];
      if (currentel.value !== "") {
        currentel.value = "";
      } else if (currentindex > 0) {
        const previosel = inputs[currentindex - 1];
        previosel.value = "";
        previosel.focus();
      }
    }
  } else if (event.key === "Enter") {
    handleguesses();
  }
}

document.addEventListener("keydown", handleBackspaceAndEnter);

window.onload = generateInput();

const retryBtn = document.createElement("button");
retryBtn.textContent = "Retry";
retryBtn.style.cssText = "background-color: #2196F3; border: none; font-size: 25px; padding: 15px 20px; border-radius: 6px; color: white; cursor: pointer; font-weight: bold; width: fit-content;";
document.querySelector(".controls").appendChild(retryBtn);
retryBtn.addEventListener("click", () => window.location.reload());