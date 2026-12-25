const flower=document.getElementById('flower');
const buttons=document.querySelectorAll('.thanh-nut button');
buttons.forEach(btn=>btn.addEventListener('click',()=>{
 buttons.forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn));});
 flower.className=btn.dataset.fx;
}));
