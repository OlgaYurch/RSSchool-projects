let questionArr = [
  "Two pieces of bread and some filling between them",
  "Part of a word",
  "Ecological system in which trees are the main life form",
  "Girl or woman in relation to other children of her parents",
  "Legal specialist, legal practitioner",
  "A puzzle consisting of interlacing rows of cells filled with words according to given values"
];
let answerArr = [
  "sandwich",
  "letter",
  "forest",
  "sister",
  "lawyer",
  "crossword"
];

let body = document.querySelector("body");

function addElements() {
  let title = document.createElement("h1");
  title.innerHTML = "HANGMAN GAME";
  title.className = "title";

  let gallows = document.createElement("img");
  gallows.src = "assets/gallows.png";
  gallows.className = "img";

  let question = document.createElement("p");
  question.className = "text";
  question.innerHTML = questionArr[Math.floor(Math.random() * questionArr.length)];

  let errorCount = document.createElement("p");
  errorCount.className = "text-error";
  errorCount.innerHTML = `Incorrect gueses: 0/6`;

  let word = document.createElement("div");
  word.className = "word";
  word.innerHTML = String(answerArr[Math.floor(Math.random() * questionArr.length)]).replace(/[a-z]/g, "_");
  
  let keyboard = document.createElement("div");
  keyboard.className = "keyboard";

  body.appendChild(title);
  body.appendChild(gallows);
  body.appendChild(question);
  body.appendChild(errorCount);
  body.appendChild(word);
  body.appendChild(keyboard);
  
  return body;
}
addElements();


function displayAlphabet() {
  let alphabet = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","w","v","x","y","z"];
  let display = "";
  for (let i = 0; i < alphabet.length; i++) {
    display += '<div class="letters" data="'+alphabet[i]+'">' +alphabet[i]+ '</div>';
  }
  document.querySelector(".keyboard").innerHTML = display;
}
displayAlphabet();


document.addEventListener("keydown", function (event) {
  let pressedLetter = document.querySelector(".letters[data='"+event.key+"']");
  document.querySelectorAll(".letters").forEach(function (elem) {
    elem.classList.remove("active");
  });
  pressedLetter.classList.add("active");
});

document.querySelectorAll(".letters").forEach(function (elem) {
  elem.addEventListener("click", function (event) {
    document.querySelectorAll(".letters").forEach(function (elem) {
      elem.classList.remove("active");
    });
    this.classList.add("active");
  });
})
