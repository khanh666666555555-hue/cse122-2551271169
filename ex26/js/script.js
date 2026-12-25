const frm=document.getElementById('frmClb'), ketQua=document.getElementById('ketQua');
frm.addEventListener('submit',e=>{
 e.preventDefault();
 if(!frm.checkValidity()){frm.reportValidity();return}
 const hoTen=document.getElementById('hoTen').value.trim(),maSv=document.getElementById('maSv').value.trim(),lop=document.getElementById('lop').value,kn=frm.querySelector('[name="kn"]:checked').value;
 ketQua.textContent='Đăng ký thành công: '+hoTen+' ('+maSv+' - '+lop+') | Kỹ năng: '+kn;
 ketQua.classList.remove('d-none');
});
frm.addEventListener('reset',()=>{ketQua.classList.add('d-none');ketQua.textContent=''});
