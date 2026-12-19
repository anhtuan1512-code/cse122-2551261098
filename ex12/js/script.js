const formLich = document.getElementById("form-lich");
const oNgay = document.getElementById("ngay");
const oThang = document.getElementById("thang");
const oNam = document.getElementById("nam");
const ketQua = document.getElementById("ket-qua");
const loiChao = document.getElementById("loi-chao");

const hienThiNam = ketQua.querySelector(".year");
const hienThiThang = ketQua.querySelector(".month");
const hienThiNgay = ketQua.querySelector(".day");
const hienThiThu = ketQua.querySelector(".weekday");

const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function taoNgayHopLe(day, month, year) {
    const monthIndex = month - 1;
    const ngayDaChon = new Date(year, monthIndex, day);

    if (
        ngayDaChon.getFullYear() !== year ||
        ngayDaChon.getMonth() !== monthIndex ||
        ngayDaChon.getDate() !== day
    ) {
        return null;
    }

    return ngayDaChon;
}

function capNhatLich(day, month, year) {
    const ngayDaChon = taoNgayHopLe(day, month, year);

    if (!ngayDaChon) {
        return false;
    }

    const thu = dinhDangThu.format(ngayDaChon);
    const thuVietHoa = thu.replace(/^./u, (kyTu) => kyTu.toUpperCase());

    hienThiNam.textContent = year;
    hienThiThang.textContent = `Tháng ${month}`;
    hienThiNgay.textContent = day;
    hienThiThu.textContent = thuVietHoa;

    return true;
}

function layLoiChao(gio) {
    if (gio < 12) {
        return "Chào buổi sáng!";
    }

    if (gio < 18) {
        return "Chào buổi chiều!";
    }

    return "Chào buổi tối!";
}

function capNhatLoiChao() {
    const gioHienTai = new Date().getHours();
    loiChao.textContent = layLoiChao(gioHienTai);
}

formLich.addEventListener("submit", (event) => {
    event.preventDefault();
    oNgay.setCustomValidity("");

    const day = oNgay.valueAsNumber;
    const month = oThang.valueAsNumber;
    const year = oNam.valueAsNumber;

    if (!capNhatLich(day, month, year)) {
        oNgay.setCustomValidity("Ngày không tồn tại trong tháng đã chọn.");
        oNgay.reportValidity();
    }
});

[oNgay, oThang, oNam].forEach((oNhap) => {
    oNhap.addEventListener("input", () => {
        oNgay.setCustomValidity("");
    });
});

capNhatLich(oNgay.valueAsNumber, oThang.valueAsNumber, oNam.valueAsNumber);
capNhatLoiChao();
