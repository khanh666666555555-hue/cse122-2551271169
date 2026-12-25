const nut = document.querySelector('.cong-gat');
const trangThai = document.querySelector('#trangThai');
nut.addEventListener('click', () => {
 const toi = document.body.classList.toggle('toi');
 nut.setAttribute('aria-checked', String(toi));
 trangThai.textContent = 'Đây là giao diện ở chế độ ' + (toi ? 'TỐI' : 'SÁNG') + ' (đang bật).';
});
