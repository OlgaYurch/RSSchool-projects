

let body = document.querySelector("body");

function addElements() {
  let title = document.createElement("h1");
  title.innerHTML = "HANGMAN GAME";
  title.className = "title";

  let gallows = document.createElement("img");
  gallows.src = "assets/gallows.png";
  gallows.className = "img";

  let keyboard = document.createElement("div");
  keyboard.className = "keyboard";

  body.appendChild(title);
  body.appendChild(gallows);
  body.appendChild(keyboard);
  
  return body;
}
addElements();

function displayAlphabet() {
  let alphabet = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","w","v","x","y","z"];
  let display = "";
  for (let i = 0; i < alphabet.length; i++) {
    display += '<div class="letters">' +alphabet[i]+ '</div>';
  }
  document.querySelector(".keyboard").innerHTML = display;
}
displayAlphabet();
