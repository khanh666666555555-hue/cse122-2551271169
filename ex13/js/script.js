function capNhat(){
  const now=new Date(),h=now.getHours(),m=now.getMinutes(),s=now.getSeconds();
  const digits=[Math.floor(h/10),h%10,Math.floor(m/10),m%10,Math.floor(s/10),s%10];
  digits.forEach((d,i)=>{const img=document.getElementById('digit-'+i);img.src='images/0'+d+'.gif';img.alt=String(d);});
  document.getElementById('dong-ho').setAttribute('aria-label', [h,m,s].map(n=>String(n).padStart(2,'0')).join(':'));
  document.getElementById('loi-chao').textContent=h<12?'Chào buổi sáng!':h<18?'Chào buổi chiều!':'Chào buổi tối!';
}
capNhat();setInterval(capNhat,1000);
