const todoApp = document.querySelector(".ung-dung");

if (todoApp) {
    const form = todoApp.querySelector(".thanh-nhap");
    const taskInput = form.querySelector("#ten-viec");
    const taskList = todoApp.querySelector(".danh-sach");
    const remainingCount = todoApp.querySelector("#so-viec-con-lai");

    function updateCounter() {
        const unfinished = Array.from(taskList.querySelectorAll(".o-kiem"))
            .filter((checkbox) => !checkbox.checked).length;
        remainingCount.textContent = `Còn ${unfinished} việc chưa hoàn thành`;
    }

    function createTask(name) {
        const item = document.createElement("li");
        item.className = "viec";

        const label = document.createElement("label");
        label.className = "noi-dung-viec";

        const checkbox = document.createElement("input");
        checkbox.className = "o-kiem";
        checkbox.type = "checkbox";

        const taskName = document.createElement("span");
        taskName.className = "ten-viec";
        taskName.textContent = name;

        const deleteButton = document.createElement("button");
        deleteButton.className = "nut-xoa";
        deleteButton.type = "button";
        deleteButton.textContent = "Xóa";
        deleteButton.setAttribute("aria-label", `Xóa công việc: ${name}`);

        label.append(checkbox, taskName);
        item.append(label, deleteButton);
        return item;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = taskInput.value.trim();

        if (!name) {
            taskInput.value = "";
            taskInput.focus();
            return;
        }

        taskList.appendChild(createTask(name));
        taskInput.value = "";
        taskInput.focus();
        updateCounter();
    });

    taskList.addEventListener("change", (event) => {
        const checkbox = event.target;
        if (!checkbox.matches(".o-kiem")) {
            return;
        }

        const item = checkbox.closest(".viec");
        if (!item || !taskList.contains(item)) {
            return;
        }

        item.classList.toggle("done", checkbox.checked);
        updateCounter();
    });

    taskList.addEventListener("click", (event) => {
        const deleteButton = event.target.closest(".nut-xoa");
        if (!deleteButton || !taskList.contains(deleteButton)) {
            return;
        }

        const item = deleteButton.closest(".viec");
        item.remove();
        updateCounter();
    });

    taskList.querySelectorAll(".viec").forEach((item) => {
        item.classList.toggle("done", item.querySelector(".o-kiem").checked);
    });
    updateCounter();
}
