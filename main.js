let form = document.querySelector(".form");
let input = document.querySelector(".son");
let box = document.querySelector(".div");

let secret = Math.floor(Math.random() * 100) + 1;

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let guess = Number(input.value);
  input.value = "";

  if (!guess) {
    box.textContent = "Son kiriting!";
    box.className = "div purple";
  } else if (guess > secret) {
    box.textContent = `${guess} dan kichikroq son kiriting`;
    box.className = "div purple";
  } else if (guess < secret) {
    box.textContent = `${guess} dan kattaroq son kiriting`;
    box.className = "div blue";
  } else {
    box.textContent = `🎉 To‘g‘ri! Sirli son ${secret}`;
    box.className = "div green";
  }
});
