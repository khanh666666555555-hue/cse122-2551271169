let expression='',finished=false;
const exp=document.getElementById('expression'),res=document.getElementById('result');
function pretty(s){return s.replaceAll('*','×').replaceAll('/','÷').replaceAll('-','−');}
function calculate(input){
 const tokens=input.match(/(?:\d*\.\d+|\d+\.?\d*)|[+\-*/%()]/g)||[];
 if(tokens.join('')!==input||!tokens.length)throw Error('Invalid');
 let i=0;
 function atom(){const token=tokens[i++];if(token==='+'||token==='-'){const val=atom();return token==='-'?-val:val;}if(token==='('){const val=sum();if(tokens[i++]!==')')throw Error('Expected )');return val;}if(token===undefined||!/^\d*\.?\d+$|^\d+\.$/.test(token))throw Error('Expected number');return Number(token);}
 function product(){let value=atom();while(['*','/','%'].includes(tokens[i])){const op=tokens[i++],right=atom();value=op==='*'?value*right:op==='/'?value/right:value%right;}return value;}
 function sum(){let value=product();while(['+','-'].includes(tokens[i])){const op=tokens[i++],right=product();value=op==='+'?value+right:value-right;}return value;}
 const value=sum();if(i!==tokens.length||!Number.isFinite(value))throw Error('Invalid expression');return Number(value.toPrecision(12));
}
function update(){exp.textContent=pretty(expression)||'0';try{res.textContent=String(calculate(expression));}catch{res.textContent=expression?'…':'0';}}
function input(key){
 if(key==='C'||key==='Escape'){expression='';finished=false;update();return;}
 if(key==='Enter'||key==='='){try{const result=calculate(expression);exp.textContent=pretty(expression)+' =';res.textContent=String(result);expression=String(result);finished=true;}catch{res.textContent='Lỗi';}return;}
 if(key==='Backspace'){expression=expression.slice(0,-1);finished=false;update();return;}
 if(!/^[0-9.()+\-*/%]$/.test(key)||expression.length>100)return;
 if(finished&&/[0-9.(]/.test(key))expression='';
 finished=false;expression+=key;update();
}
document.querySelector('.luoi-phim').addEventListener('click',event=>{const b=event.target.closest('button');if(b)input(b.dataset.key);});
document.addEventListener('keydown',event=>{if(/^[0-9.()+\-*/%=]$/.test(event.key)||['Enter','Backspace','Escape'].includes(event.key)){event.preventDefault();input(event.key);}});
