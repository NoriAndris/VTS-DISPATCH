function updateClock() {
    const now = new Date();

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    const date = new Intl.DateTimeFormat("hu-HU", {
        year: "numeric",
        month: "short",
        day: "numeric",
    }).format(now);
    const weekday = new Intl.DateTimeFormat("hu-HU", {
        weekday: "long",
    }).format(now);

    const formattedDate = `${date} - ${weekday[0].toLocaleUpperCase("hu-HU")}${weekday.slice(1)}`;

    const clock = document.getElementById("clock-index");
    const isChristmas = now.getMonth() === 11 && now.getDate() === 25;
    const isHalloween = now.getMonth() === 9 && now.getDate() === 31;

    clock.classList.toggle("holiday-christmas", isChristmas);
    clock.classList.toggle("holiday-halloween", isHalloween);
    const formatSeasonalText = (text) => Array.from(
        text,
        (character) => `<span class="holiday-letter">${character}</span>`,
    ).join("");
    const time = `${hours}:${minutes}:${seconds}`;
    const seasonalText = isChristmas || isHalloween;

    clock.innerHTML =
        `<strong id="time-and-date-index">${seasonalText ? formatSeasonalText(time) : time}</strong><br><span id="date-index">${seasonalText ? formatSeasonalText(formattedDate) : formattedDate}</span>`;
}

updateClock();
setInterval(updateClock, 1000);

const marginSlider = document.getElementById("margin-slider");
const marginValue = document.getElementById("margin-value");
if (marginSlider && marginValue) {
    marginSlider.addEventListener("input", () => {
        const margin = `${marginSlider.value}px`;
        document.body.style.margin = margin;
        marginValue.value = margin;
    });
}

const exitButton = document.getElementById("exit-button");
if (exitButton) {
    exitButton.addEventListener("click", () => {
        close();
    });
}