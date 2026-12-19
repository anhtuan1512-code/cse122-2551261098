const clockDisplay = document.getElementById("clock-display");
const hourTens = document.getElementById("hour-tens");
const hourOnes = document.getElementById("hour-ones");
const minuteTens = document.getElementById("minute-tens");
const minuteOnes = document.getElementById("minute-ones");
const secondTens = document.getElementById("second-tens");
const secondOnes = document.getElementById("second-ones");
const greeting = document.getElementById("greeting");

function getDigitImagePath(digit) {
    return `images/0${digit}.gif`;
}

function displayTwoDigits(number, tensImage, onesImage) {
    const tens = Math.floor(number / 10);
    const ones = number % 10;

    tensImage.src = getDigitImagePath(tens);
    tensImage.alt = String(tens);
    onesImage.src = getDigitImagePath(ones);
    onesImage.alt = String(ones);
}

function getGreeting(hour) {
    if (hour < 12) {
        return "Chào buổi sáng!";
    }

    if (hour < 18) {
        return "Chào buổi chiều!";
    }

    return "Chào buổi tối!";
}

function preloadDigitImages() {
    for (let digit = 0; digit <= 9; digit += 1) {
        const image = new Image();
        image.src = getDigitImagePath(digit);
    }
}

function updateClock() {
    const now = new Date();
    const hour = now.getHours();
    const minute = now.getMinutes();
    const second = now.getSeconds();

    displayTwoDigits(hour, hourTens, hourOnes);
    displayTwoDigits(minute, minuteTens, minuteOnes);
    displayTwoDigits(second, secondTens, secondOnes);

    const nextGreeting = getGreeting(hour);
    if (greeting.textContent !== nextGreeting) {
        greeting.textContent = nextGreeting;
    }

    clockDisplay.setAttribute(
        "aria-label",
        `Bây giờ là ${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:${String(second).padStart(2, "0")}`
    );
}

preloadDigitImages();
updateClock();
setInterval(updateClock, 1000);
