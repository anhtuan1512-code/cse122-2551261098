const themeSwitch = document.querySelector(".cong-gat");
const themeStatus = document.getElementById("status");

themeSwitch.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("toi");
    themeSwitch.setAttribute("aria-checked", String(isDark));
    themeStatus.textContent = isDark
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (đang tắt chế độ tối).";
});
