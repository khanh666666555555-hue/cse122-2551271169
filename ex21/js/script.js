const content=document.getElementById('content'),heading=document.getElementById('title');
const titles={html:'Bài tập HTML cơ bản',javascript:'Ngôn ngữ JavaScript',objects:'Các đối tượng trong JavaScript',css:'CSS và bố cục hiện đại'};
document.querySelectorAll('.menu-doc a').forEach(a=>a.addEventListener('click',event=>{
 event.preventDefault();document.querySelectorAll('.menu-doc a').forEach(x=>x.removeAttribute('aria-current'));a.setAttribute('aria-current','page');
 const topic=a.dataset.topic;heading.textContent=titles[topic];
 content.replaceChildren();
 const p=document.createElement('p');p.textContent=topic==='html'?'Thiết kế trang web có nội dung như sau:':'Chọn chức năng thực hành ở thanh công cụ bên trên.';content.append(p);
 if(topic==='html'){const welcome=document.createElement('p');welcome.className='welcome';welcome.textContent='Trung Tâm Tin học – ĐH KHTN. Chào mừng các bạn đến với ngôn ngữ HTML';content.append(welcome);}
}));
document.querySelectorAll('[data-task]').forEach(button=>button.addEventListener('click',()=>{
 const task=button.dataset.task;content.replaceChildren();const title=document.createElement('h3');title.textContent=button.textContent;content.append(title);
 const form=document.createElement('form'),fields=document.createElement('fieldset');
 const text=document.createElement('textarea');text.placeholder='Nhập chuỗi';text.setAttribute('aria-label','Chuỗi nguồn');fields.append(text);
 const find=document.createElement('input'),replace=document.createElement('input');find.placeholder='Tìm';replace.placeholder='Thay bằng';find.setAttribute('aria-label','Tìm');replace.setAttribute('aria-label','Thay bằng');
 if(task==='replace')fields.append(find,replace);
 const run=document.createElement('button');run.textContent='Thực hiện';fields.append(run);form.append(fields);
 const result=document.createElement('p');result.setAttribute('role','status');form.addEventListener('submit',e=>{e.preventDefault();const val=text.value;
 result.textContent=task==='reverse'?Array.from(val).reverse().join(''):task==='count'?'Số ký tự: '+Array.from(val).length+'; số từ: '+(val.trim()?val.trim().split(/\s+/).length:0):find.value?val.split(find.value).join(replace.value):'Nhập chuỗi cần tìm.';});content.append(form,result);
}));
