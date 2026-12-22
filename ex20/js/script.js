const controls = document.querySelector(".thanh-nut");
const roseImage = document.querySelector("#rose-image");
const effectStatus = document.querySelector("#effect-status");

if (controls && roseImage && effectStatus) {
    const buttons = [...controls.querySelectorAll(".effect-button")];
    const effects = new Set(buttons.map((button) => button.dataset.effect));

    controls.addEventListener("click", (event) => {
        const button = event.target.closest(".effect-button");
        if (!button || !controls.contains(button) || !effects.has(button.dataset.effect)) {
            return;
        }

        const nextEffect = button.dataset.effect;
        if (nextEffect === roseImage.dataset.effect) {
            return;
        }

        roseImage.classList.remove(`effect-${roseImage.dataset.effect}`, "is-changing");
        roseImage.classList.add(`effect-${nextEffect}`);
        roseImage.dataset.effect = nextEffect;

        buttons.forEach((candidate) => {
            const selected = candidate === button;
            candidate.classList.toggle("is-active", selected);
            candidate.setAttribute("aria-pressed", String(selected));
        });

        void roseImage.offsetWidth;
        roseImage.classList.add("is-changing");
        effectStatus.textContent = `Đang áp dụng hiệu ứng ${button.textContent.trim()}.`;
    });

    roseImage.addEventListener("animationend", () => {
        roseImage.classList.remove("is-changing");
    });
}
