const form=document.getElementById('form-lich');
const day=document.getElementById('day'),month=document.getElementById('month'),year=document.getElementById('year');
const error=document.getElementById('error');
function greeting(){const h=new Date().getHours();return h<12?'Chào buổi sáng!':h<18?'Chào buổi chiều!':'Chào buổi tối!';}
function render(d,m,y){
  const date=new Date(y,m-1,d);
  if(y>=1&&y<100)date.setFullYear(y);
  if(date.getFullYear()!==y||date.getMonth()!==m-1||date.getDate()!==d){error.textContent='Ngày, tháng, năm không hợp lệ.';error.hidden=false;return;}
  error.hidden=true;
  document.getElementById('year-display').textContent=y;
  document.getElementById('month-display').textContent='Tháng '+m;
  document.getElementById('day-display').textContent=d;
  const weekday=new Intl.DateTimeFormat('vi-VN',{weekday:'long'}).format(date);
  document.getElementById('weekday-display').textContent=weekday.charAt(0).toUpperCase()+weekday.slice(1);
  document.getElementById('loi-chao').textContent=greeting();
}
const now=new Date();day.value=now.getDate();month.value=now.getMonth()+1;year.value=now.getFullYear();render(+day.value,+month.value,+year.value);
form.addEventListener('submit',event=>{event.preventDefault();render(+day.value,+month.value,+year.value);});
