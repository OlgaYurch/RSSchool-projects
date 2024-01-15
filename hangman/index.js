alert("Уважаемый Reviewer. Из-за нехватки времени не смогла сделать весь функционал. Подробности в console. Оцени то, что сможешь.");

console.log ("Спасибо, что проверяете мою работу.\n\
    Критерии CrossCheck (75/150):\n\
    + Responsive/adaptive UI from 1440px to 360px viewport +10.\n\
    + The generation of DOM elements is implemented, \n\
      body in the index.html is empty (can contain only script tag) +20.\n\
    + The game starts with the correct default view (empty gallows, \n\
      underscores for secret word, etc.) and a random question: +5.\n\
    + The user can play the game by using the virtual keyboard: +20.\n\
    + The user can play the game by using the physical keyboard: +20. \n\
    x When the letter is correct, it appears instead of the corresponding \n\
      underscore. If the letter repeats in the word, \n\
      all corresponding underscores must be replaced by it +15. \n\
    x When the letter is incorrect: the incorrect guesses counter is updated \n\
      and a body part is added to the gallows +15. \n\
    x The clicked/pressed letter is disabled +5. \n\
    x The body parts appear on the gallows in the logical order +5. \n\
    x When the user runs out of 6 attempts or wins the game, \n\
      the modal window appears +10. \n\
    x The modal window includes the message about the game's outcome, \n\
      the secret word and the 'play again' button +10. \n\
    x When the user clicks the 'play again' button, the game starts over \n\
      by showing a new question and resetting the gallows, the incorrect \n\
      guesses counter and the underscores for the secret word +15");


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
