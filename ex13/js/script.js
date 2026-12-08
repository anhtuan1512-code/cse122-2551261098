const dongHo = document.getElementById("dong-ho");
const gioChuc = document.getElementById("gio-chuc");
const gioDonVi = document.getElementById("gio-don-vi");
const phutChuc = document.getElementById("phut-chuc");
const phutDonVi = document.getElementById("phut-don-vi");
const giayChuc = document.getElementById("giay-chuc");
const giayDonVi = document.getElementById("giay-don-vi");
const loiChao = document.getElementById("loi-chao");

function duongDanAnhSo(chuSo) {
    return `images/0${chuSo}.gif`;
}

function hienThiHaiChuSo(n, anhChuc, anhDonVi) {
    const hangChuc = Math.floor(n / 10);
    const hangDonVi = n % 10;

    anhChuc.src = duongDanAnhSo(hangChuc);
    anhChuc.alt = String(hangChuc);
    anhDonVi.src = duongDanAnhSo(hangDonVi);
    anhDonVi.alt = String(hangDonVi);
}

function layLoiChao(gio) {
    if (gio < 12) {
        return "Chào buổi sáng";
    }

    if (gio < 18) {
        return "Chào buổi chiều";
    }

    return "Chào buổi tối";
}

function taiTruocAnhSo() {
    for (let chuSo = 0; chuSo <= 9; chuSo += 1) {
        const anh = new Image();
        anh.src = duongDanAnhSo(chuSo);
    }
}

function capNhat() {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    hienThiHaiChuSo(gio, gioChuc, gioDonVi);
    hienThiHaiChuSo(phut, phutChuc, phutDonVi);
    hienThiHaiChuSo(giay, giayChuc, giayDonVi);

    loiChao.textContent = layLoiChao(gio);
    dongHo.setAttribute(
        "aria-label",
        `Bây giờ là ${String(gio).padStart(2, "0")}:${String(phut).padStart(2, "0")}:${String(giay).padStart(2, "0")}`
    );
}

taiTruocAnhSo();
capNhat();
setInterval(capNhat, 1000);
