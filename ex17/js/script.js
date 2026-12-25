// Lấy các phần tử cần kiểm tra.
const form = document.getElementById("formDangKy");
const hoTen = document.getElementById("hoTen");
const email = document.getElementById("email");
const matKhau = document.getElementById("matKhau");
const xacNhan = document.getElementById("xacNhan");
const ketQua = document.getElementById("ketQua");

// Cập nhật viền, nền và thông báo của trường dữ liệu.
function hienTrangThai(input, idThongBao, loi) {
    const tb = document.getElementById(idThongBao);
    input.classList.remove("ok", "loi");
    const trangThai = loi ? "loi" : "ok";
    input.classList.add(trangThai);
    input.setAttribute("aria-invalid", String(Boolean(loi)));
    tb.className = "tb " + trangThai;
    tb.textContent = loi ? "✗ " + loi : "✓ Hợp lệ";
    return !loi;
}

function kiemTraHoTen() {
    const loi = hoTen.value.trim().length < 2
        ? "Họ và tên phải có ít nhất 2 ký tự." : "";
    return hienTrangThai(hoTen, "tbHoTen", loi);
}
function kiemTraEmail() {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const loi = !regex.test(email.value.trim())
        ? "Email không đúng định dạng." : "";
    return hienTrangThai(email, "tbEmail", loi);
}
function kiemTraMatKhau() {
    const loi = matKhau.value.length < 6
        ? "Mật khẩu phải có ít nhất 6 ký tự." : "";
    return hienTrangThai(matKhau, "tbMatKhau", loi);
}
function kiemTraXacNhan() {
    let loi = "";
    if (xacNhan.value === "") {
        loi = "Vui lòng nhập lại mật khẩu.";
    } else if (xacNhan.value !== matKhau.value) {
        loi = "Mật khẩu xác nhận không khớp.";
    }
    return hienTrangThai(xacNhan, "tbXacNhan", loi);
}

// Kiểm tra dữ liệu trực tiếp trong lúc nhập.
hoTen.addEventListener("input", kiemTraHoTen);
email.addEventListener("input", kiemTraEmail);
xacNhan.addEventListener("input", kiemTraXacNhan);
matKhau.addEventListener("input", function () {
    kiemTraMatKhau();
    if (xacNhan.value !== "" || xacNhan.classList.contains("loi")) {
        kiemTraXacNhan();
    }
});
form.addEventListener("input", function () {
    ketQua.textContent = "";
});

// Kiểm tra tất cả các trường khi gửi biểu mẫu.
form.addEventListener("submit", function (event) {
    event.preventDefault();
    const tenHopLe = kiemTraHoTen();
    const emailHopLe = kiemTraEmail();
    const matKhauHopLe = kiemTraMatKhau();
    const xacNhanHopLe = kiemTraXacNhan();
    const hopLe = tenHopLe && emailHopLe && matKhauHopLe && xacNhanHopLe;
    ketQua.style.color = hopLe ? "#16a34a" : "#dc2626";
    ketQua.textContent = hopLe ? "✓ Đăng ký thành công!" : "Vui lòng kiểm tra lại thông tin!";
});
