let transactions=JSON.parse(localStorage.getItem('expenses')||'[]');
const balanceEl=document.getElementById('balance'),incomeEl=document.getElementById('incomeTotal'),expenseEl=document.getElementById('expenseTotal'),listEl=document.getElementById('transactionList'),chartCanvas=document.getElementById('chart');

function update(){const income=transactions.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0),expense=transactions.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);
balanceEl.textContent='$'+(income-expense).toFixed(2);incomeEl.textContent='$'+income.toFixed(2);expenseEl.textContent='$'+expense.toFixed(2);
listEl.innerHTML=transactions.map((t,i)=>`<div class="transaction ${t.type}"><div class="info"><span>${t.cat}</span><div><div>${t.desc}</div><div style="font-size:11px;color:#666">${t.date}</div></div></div><span class="amount ${t.type}">${t.type==='income'?'+':'-'}$${t.amount.toFixed(2)}</span><button class="delete" onclick="remove(${i})">×</button></div>`).join('');
drawChart();localStorage.setItem('expenses',JSON.stringify(transactions))}

function remove(i){transactions.splice(i,1);update()}

function drawChart(){const ctx=chartCanvas.getContext('2d'),w=chartCanvas.width,h=chartCanvas.height;ctx.clearRect(0,0,w,h);
const cats={};transactions.filter(t=>t.type==='expense').forEach(t=>{cats[t.cat]=(cats[t.cat]||0)+t.amount});
const entries=Object.entries(cats).sort((a,b)=>b[1]-a[1]);if(!entries.length){ctx.fillStyle='#666';ctx.font='14px sans-serif';ctx.textAlign='center';ctx.fillText('No expenses yet',w/2,h/2);return}
const total=entries.reduce((s,e)=>s+e[1],0),colors=['#667eea','#764ba2','#f59e0b','#ef4444','#10b981','#ec4899','#8b5cf6'];
let x=0;entries.forEach(([cat,amt],i)=>{const bw=(amt/total)*w;ctx.fillStyle=colors[i%colors.length];ctx.fillRect(x,0,bw,h);
if(bw>40){ctx.fillStyle='#fff';ctx.font='11px sans-serif';ctx.textAlign='center';ctx.fillText(cat+' '+Math.round(amt/total*100)+'%',x+bw/2,h/2+4)}x+=bw})}

document.getElementById('addForm').addEventListener('submit',e=>{e.preventDefault();const desc=document.getElementById('descInput').value,amount=parseFloat(document.getElementById('amountInput').value),type=document.getElementById('typeInput').value,cat=document.getElementById('catInput').value;
transactions.unshift({desc,amount,type,cat,date:new Date().toLocaleDateString()});e.target.reset();update()});
update();