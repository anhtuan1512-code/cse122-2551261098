const registrationForm = document.querySelector(".the-dk");

if (registrationForm) {
    const fieldIds = ["full-name", "email", "password", "confirm-password"];
    const fields = Object.fromEntries(fieldIds.map((id) => [id, {
        input: registrationForm.querySelector(`#${id}`),
        status: registrationForm.querySelector(`#${id}-status`)
    }]));
    const formStatus = registrationForm.querySelector("#form-status");
    const checkedFields = new Set();
    const validationTimers = new Map();
    const validationDelay = 180;
    const emailPattern = /^[^\s@.]+(?:\.[^\s@.]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/;

    function validationMessage(id) {
        const value = fields[id].input.value;

        if (id === "full-name") {
            if (!value.trim()) {
                return "Vui lòng nhập họ và tên.";
            }
            return value.trim().length < 2 ? "Họ và tên phải có ít nhất 2 ký tự." : "";
        }

        if (id === "email") {
            if (!value.trim()) {
                return "Vui lòng nhập email.";
            }
            return emailPattern.test(value.trim()) ? "" : "Email không hợp lệ (cần có @ và tên miền).";
        }

        if (id === "password") {
            if (!value) {
                return "Vui lòng nhập mật khẩu.";
            }
            return value.length < 6 ? "Mật khẩu phải có ít nhất 6 ký tự." : "";
        }

        if (!value) {
            return "Vui lòng xác nhận mật khẩu.";
        }
        return value === fields.password.input.value ? "" : "Mật khẩu xác nhận không khớp.";
    }

    function validateField(id) {
        const { input, status } = fields[id];
        const message = validationMessage(id);
        const valid = message === "";

        input.classList.toggle("loi", !valid);
        input.classList.toggle("ok", valid);
        input.setAttribute("aria-invalid", String(!valid));
        status.classList.toggle("tb-loi", !valid);
        status.classList.toggle("tb-ok", valid);
        status.textContent = valid ? "✓ Hợp lệ" : `✗ ${message}`;
        checkedFields.add(id);
        return valid;
    }

    function clearFormStatus() {
        formStatus.textContent = "";
        formStatus.classList.remove("tb-loi", "tb-ok");
    }

    function clearPendingValidations() {
        validationTimers.forEach((timer) => clearTimeout(timer));
        validationTimers.clear();
    }

    function scheduleValidation(id) {
        if (!checkedFields.has(id)) {
            return;
        }
        clearTimeout(validationTimers.get(id));
        validationTimers.set(id, setTimeout(() => {
            validationTimers.delete(id);
            validateField(id);
        }, validationDelay));
    }

    function resetFieldStates() {
        clearPendingValidations();
        checkedFields.clear();
        fieldIds.forEach((id) => {
            const { input, status } = fields[id];
            input.classList.remove("loi", "ok");
            input.removeAttribute("aria-invalid");
            status.classList.remove("tb-loi", "tb-ok");
            status.textContent = "";
        });
    }

    fieldIds.forEach((id) => {
        fields[id].input.addEventListener("input", () => {
            clearFormStatus();
            scheduleValidation(id);
            if (id === "password" && checkedFields.has("confirm-password")) {
                scheduleValidation("confirm-password");
            }
        });
        fields[id].input.addEventListener("blur", () => {
            clearTimeout(validationTimers.get(id));
            validationTimers.delete(id);
            validateField(id);
        });
    });

    registrationForm.addEventListener("submit", (event) => {
        event.preventDefault();
        clearPendingValidations();
        let firstInvalid = null;
        fieldIds.forEach((id) => {
            if (!validateField(id) && !firstInvalid) {
                firstInvalid = id;
            }
        });

        if (firstInvalid) {
            formStatus.classList.remove("tb-ok");
            formStatus.classList.add("tb-loi");
            formStatus.textContent = "Vui lòng sửa các trường được đánh dấu.";
            fields[firstInvalid].input.focus();
            return;
        }

        registrationForm.reset();
        resetFieldStates();
        formStatus.classList.remove("tb-loi");
        formStatus.classList.add("tb-ok");
        formStatus.textContent = "Biểu mẫu hợp lệ. Các ô đã được đặt lại; đây là bản minh họa nên dữ liệu chưa được gửi.";
    });
}
