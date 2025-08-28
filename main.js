let micro = document.getElementById("micro-timer");
let mini = document.getElementById("mini-timer");
let normal = document.getElementById("normal-timer");
let average = document.getElementById("average-timer");
let long = document.getElementById("long-timer");
let extraLong = document.getElementById("extraLong-timer");
let currentTimer = null;

function showDefaultTimer() {
  micro.style.display = "block";
  mini.style.display = "none";
  normal.style.display = "none";
  average.style.display = "none";
  long.style.display = "none";
  extraLong.style.display = "none";
}

showDefaultTimer();

function hideAll() {
  let timers = document.querySelectorAll(".timer-display");
  timers.forEach((timer) => (timer.style.display = "none"));
}

document
  .getElementById("micro-session")
  .addEventListener("click", function () {
    hideAll();

    micro.style.display = "block";
    currentTimer = micro;
  });
document
  .getElementById("mini-session")
  .addEventListener("click", function () {
    hideAll();

    mini.style.display = "block";
    currentTimer = mini;
  });
document
  .getElementById("normal-session")
  .addEventListener("click", function () {
    hideAll();

    normal.style.display = "block";
    currentTimer = normal;
  });

document
  .getElementById("average-session")
  .addEventListener("click", function () {
    hideAll();

    average.style.display = "block";
    currentTimer = average;
  });
document
  .getElementById("long-session")
  .addEventListener("click", function () {
    hideAll();

    long.style.display = "block";
    currentTimer = long;
  });
document
  .getElementById("extraLong-session")
  .addEventListener("click", function () {
    hideAll();

    extraLong.style.display = "block";
    currentTimer = extraLong;
  });

let myInterval = null;

function startTimer(timerdisplay) {
  if (myInterval) {
    clearInterval(myInterval);
  }

  timerDuration = timerdisplay
    .getAttribute("data-duration")
    .split(":")[0];
  console.log(timerDuration);

  let durationinmiliseconds = timerDuration * 60 * 1000;
  let endTimestamp = Date.now() + durationinmiliseconds;

  myInterval = setInterval(function () {
    const timeRemaining = new Date(endTimestamp - Date.now());

    if (timeRemaining <= 0) {
      clearInterval(myInterval);
      timerdisplay.textContent = "00:00";
      const alarm = new Audio(
        ""
      );
      alarm.play();
    } else {
      const minutes = Math.floor(timeRemaining / 60000);
      const seconds = ((timeRemaining % 60000) / 1000).toFixed(0);
      const formattedTime = `${minutes}:${seconds
        .toString()
        .padStart(2, "0")}`;
      console.log(formattedTime);
      timerdisplay.textContent = formattedTime;
    }
  }, 1000);
}

document.getElementById("start").addEventListener("click", function () {
  if (currentTimer) {
    startTimer(currentTimer);
    document.getElementById("timer-message").style.display = "none";
  } else {
    document.getElementById("timer-message").style.display = "block";
  }
});

document.getElementById("stop").addEventListener("click", function () {
  if (currentTimer) {
    clearInterval(myInterval);
  }
});