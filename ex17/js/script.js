const registrationForm = document.querySelector(".the-dk");

if (registrationForm) {
    const fieldIds = ["full-name", "email", "password", "confirm-password"];
    const fields = Object.fromEntries(fieldIds.map((id) => [id, {
        input: registrationForm.querySelector(`#${id}`),
        status: registrationForm.querySelector(`#${id}-status`)
    }]));
    const formStatus = registrationForm.querySelector("#form-status");
    const checkedFields = new Set();
    const emailPattern = /^[^\s@.]+(?:\.[^\s@.]+)*@[^\s@.]+(?:\.[^\s@.]+)*\.[^\s@.]{2,}$/;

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

    fieldIds.forEach((id) => {
        fields[id].input.addEventListener("input", () => {
            clearFormStatus();
            validateField(id);
            if (id === "password" && checkedFields.has("confirm-password")) {
                validateField("confirm-password");
            }
        });
    });

    registrationForm.addEventListener("submit", (event) => {
        event.preventDefault();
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

        formStatus.classList.remove("tb-loi");
        formStatus.classList.add("tb-ok");
        formStatus.textContent = "Biểu mẫu hợp lệ. Đây là bản minh họa; dữ liệu chưa được gửi.";
    });
}
