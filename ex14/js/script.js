const wondersGrid = document.querySelector(".wonders-grid");
const wonderCards = Array.from(wondersGrid.querySelectorAll(".wonder-card"));
const imageLinks = wonderCards.map((card) => card.querySelector(".wonder-card__image-link"));
const wonders = wonderCards.map((card, index) => ({
    title: card.querySelector(".wonder-card__title").textContent.trim(),
    description: card.querySelector(".wonder-card__description").textContent.trim(),
    imageSrc: imageLinks[index].getAttribute("href"),
    imageAlt: card.querySelector(".wonder-card__image").alt
}));

// Liên kết ảnh vẫn mở ảnh gốc nếu trình duyệt không hỗ trợ hộp thoại.
const imageDialog = document.createElement("dialog");

if (typeof imageDialog.showModal === "function") {
    imageDialog.className = "image-dialog";
    imageDialog.setAttribute("aria-labelledby", "image-dialog-title");
    imageDialog.setAttribute("aria-describedby", "image-dialog-description");

    const closeButton = document.createElement("button");
    closeButton.className = "image-dialog__close";
    closeButton.type = "button";
    closeButton.textContent = "Đóng";

    const dialogImage = document.createElement("img");
    dialogImage.className = "image-dialog__image";

    const dialogTitle = document.createElement("h2");
    dialogTitle.className = "image-dialog__title";
    dialogTitle.id = "image-dialog-title";

    const dialogDescription = document.createElement("p");
    dialogDescription.className = "image-dialog__description";
    dialogDescription.id = "image-dialog-description";

    imageDialog.append(closeButton, dialogImage, dialogTitle, dialogDescription);
    document.body.append(imageDialog);

    let lastImageLink = null;

    wondersGrid.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) {
            return;
        }

        const imageLink = event.target.closest(".wonder-card__image-link");
        const wonderIndex = imageLinks.indexOf(imageLink);

        if (wonderIndex === -1) {
            return;
        }

        event.preventDefault();
        lastImageLink = imageLink;

        const wonder = wonders[wonderIndex];
        dialogImage.src = wonder.imageSrc;
        dialogImage.alt = wonder.imageAlt;
        dialogTitle.textContent = wonder.title;
        dialogDescription.textContent = wonder.description;
        imageDialog.showModal();
    });

    closeButton.addEventListener("click", () => imageDialog.close());

    imageDialog.addEventListener("click", (event) => {
        if (event.target !== imageDialog) {
            return;
        }

        const bounds = imageDialog.getBoundingClientRect();
        if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
        ) {
            imageDialog.close();
        }
    });

    imageDialog.addEventListener("close", () => {
        lastImageLink?.focus();
        lastImageLink = null;
    });
}
