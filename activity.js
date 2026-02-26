window.onload = function () {
    var seconds = 0;
    var milliseconds = 0;
    var appendMilliseconds = document.getElementById("milliseconds");
    var appendSeconds = document.getElementById("seconds");
    var buttonStart = document.getElementById("button-start");
    var buttonStop = document.getElementById("button-stop");
    var buttonReset = document.getElementById("button-reset");
    var intervel;

    buttonStart.onclick = function () {
        clearInterval(intervel);
        intervel = setInterval(startTimer, 10);
    }

    buttonStop.onclick = function () {
        clearInterval(intervel);
    }

    buttonReset.onclick = function () {
         clearInterval(intervel);
         milliseconds = 0;
         seconds = 0;
         appendMilliseconds.innerHTML = milliseconds;
         appendSeconds.innerHTML = seconds;
    }

    function startTimer() {

    milliseconds++;

    if (milliseconds < 9) {
        appendMilliseconds.innerHTML = "0" + milliseconds;
    }
    if (milliseconds > 9) {
        appendMilliseconds.innerHTML = milliseconds;
    }
    if (milliseconds > 99) {
        seconds++
        appendMilliseconds.innerHTML = seconds;
        milliseconds = 0;
        appendMilliseconds.innerHTML = "00";
    }
    if (seconds > 9) {
        appendSeconds.innerHTML = seconds;
    }
 }}