let tasks=[{name:'Hoàn thành bài tập Lập trình Web',done:false},{name:'Ôn tập JavaScript',done:false},{name:'Đọc tài liệu HTML5',done:true}];
const list=document.getElementById('tasks'),input=document.getElementById('task-input');
function render(){
 list.replaceChildren();
 tasks.forEach((task,i)=>{
  const li=document.createElement('li');li.classList.toggle('done',task.done);
  const label=document.createElement('label');label.className='task-label';
  const checkbox=document.createElement('input');checkbox.type='checkbox';checkbox.className='o-kiem';checkbox.checked=task.done;
  const name=document.createElement('span');name.textContent=task.name;
  checkbox.addEventListener('change',()=>{task.done=checkbox.checked;render();});
  label.append(checkbox,name);
  const del=document.createElement('button');del.type='button';del.className='delete';del.textContent='Xoá';del.setAttribute('aria-label','Xoá '+task.name);
  del.addEventListener('click',()=>{tasks.splice(i,1);render();});
  li.append(label,del);list.append(li);
 });
 document.getElementById('remaining').textContent='Còn '+tasks.filter(task=>!task.done).length+' việc chưa hoàn thành';
}
document.getElementById('task-form').addEventListener('submit',event=>{event.preventDefault();const name=input.value.trim();if(!name)return;tasks.push({name,done:false});input.value='';render();input.focus();});
render();
