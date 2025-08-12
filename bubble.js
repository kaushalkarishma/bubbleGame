let timer = 30;
let score = 0;
let hitNumber = 0;

function increaseScore() {
  score += 10;
  document.querySelector("#scoreval").textContent = score;
}

function getNewHit() {
  hitNumber = Math.floor(Math.random() * 10);
  document.querySelector("#hitval").textContent = hitNumber;
}

function makeBubble() {
  let clutter = "";
  for (let i = 1; i <= 103; i++) {
    let rn = Math.floor(Math.random() * 10);
    clutter += <div class="bubble">${rn}</div>;
  }

  document.querySelector("#bottom-panel").innerHTML = clutter;

  // Add click event to each bubble
  let bubbles = document.querySelectorAll(".bubble");
  bubbles.forEach(function (bubble) {
    bubble.addEventListener("click", function () {
      if (parseInt(bubble.textContent) === hitNumber) {
        increaseScore();
        makeBubble();      // regenerate bubbles
        getNewHit();       // get new hit number
      }
    });
  });
}

function runTimer() {
  document.querySelector("#timerval").textContent = timer;

  let timerint = setInterval(function () {
    if (timer > 0) {
      timer--;
      document.querySelector("#timerval").textContent = timer;
    } else {
      clearInterval(timerint);
      endGame();
    }
  }, 1000);
}

function endGame() {
  document.querySelector("#bottom-panel").innerHTML = `
    <h1 style="color: red; font-size: 40px;">Game Over</h1>
    <p style="font-size: 24px;">Your Final Score: ${score}</p>
  `;
}

function startGame() {
  runTimer();
  makeBubble();
  getNewHit();
}

startGame();
