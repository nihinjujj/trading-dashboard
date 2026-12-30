const canvas=document.getElementById('chart');
const ctx=canvas.getContext('2d');
let side='buy';

function drawChart(){
  const dpr=devicePixelRatio||1;
  const rect=canvas.getBoundingClientRect();
  canvas.width=rect.width*dpr;canvas.height=rect.height*dpr;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const w=rect.width,h=rect.height;
  ctx.clearRect(0,0,w,h);
  ctx.font='10px Inter, sans-serif';ctx.fillStyle='#59616b';ctx.textAlign='left';
  const rows=6,cols=8;
  for(let i=0;i<rows;i++){let y=i*h/rows+.5;ctx.strokeStyle='#1a1f25';ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();ctx.fillText((68.9-i*0.45).toFixed(1)+'K',w-48,y-5)}
  for(let i=0;i<cols;i++){let x=i*w/cols+.5;ctx.strokeStyle='#171b20';ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke()}
  const labels=['10:00','12:00','14:00','16:00','18:00','20:00','22:00','00:00'];
  ctx.textAlign='center';labels.forEach((t,i)=>ctx.fillText(t,i*w/cols+w/cols/2,h-8));

  const data=[61,57,59,52,55,48,50,45,41,44,39,43,36,38,31,34,29,33,27,30,24,28,21,25,22,19,24,18,16,20,15,17,12,15,10,13,11,8,13,9,7,12,6,9,5,8,10,4,7,3,6,2,5,7,3,6,4];
  const step=(w-56)/data.length;const base=h*.82;
  ctx.beginPath();ctx.moveTo(0,base);
  data.forEach((v,i)=>{let x=i*step+8;let y=h*.80-(v/62)*(h*.62);ctx.lineTo(x,y)});
  ctx.lineTo(w-56,base);ctx.closePath();
  const grad=ctx.createLinearGradient(0,h*.1,0,base);grad.addColorStop(0,'rgba(34,197,94,.16)');grad.addColorStop(1,'rgba(34,197,94,0)');ctx.fillStyle=grad;ctx.fill();
  ctx.beginPath();data.forEach((v,i)=>{let x=i*step+8,y=h*.80-(v/62)*(h*.62);i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.strokeStyle='#37ca72';ctx.lineWidth=1.7;ctx.stroke();

  data.forEach((v,i)=>{if(i%2) return;let x=i*step+8,y=h*.80-(v/62)*(h*.62);let up=i%4!==1;let bh=7+(i*7%16);ctx.fillStyle=up?'#22c55e':'#ef4444';ctx.fillRect(x-2,y-bh/2,4,bh);ctx.strokeStyle=ctx.fillStyle;ctx.beginPath();ctx.moveTo(x,y-bh/2-5);ctx.lineTo(x,y+bh/2+5);ctx.stroke();});
  ctx.strokeStyle='#d9ff43';ctx.setLineDash([3,3]);ctx.beginPath();ctx.moveTo(0,h*.50);ctx.lineTo(w-54,h*.50);ctx.stroke();ctx.setLineDash([]);
}
window.addEventListener('resize',drawChart);drawChart();

const amount=document.getElementById('amount'),total=document.getElementById('total'),fee=document.getElementById('fee');
const price=67892.4;
amount.addEventListener('input',()=>{const v=parseFloat(amount.value)||0;total.value=(v*price).toFixed(2);fee.textContent=(v*price*.001).toFixed(2)+' USD'});
total.addEventListener('input',()=>{const v=parseFloat(total.value)||0;amount.value=(v/price).toFixed(5);fee.textContent=(v*.001).toFixed(2)+' USD'});
document.querySelectorAll('.percentage button').forEach(b=>b.addEventListener('click',()=>{const pct=+b.dataset.pct;const usd=12580*pct/100;total.value=usd.toFixed(2);amount.value=(usd/price).toFixed(5);fee.textContent=(usd*.001).toFixed(2)+' USD'}));
document.querySelectorAll('.trade-tabs button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.trade-tabs button').forEach(x=>x.classList.remove('active'));b.classList.add('active');side=b.dataset.side;const btn=document.getElementById('placeOrder');btn.textContent=(side==='buy'?'Buy':'Sell')+' BTC';btn.classList.toggle('sell',side==='sell')}));
document.querySelectorAll('.order-types button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.order-types button').forEach(x=>x.classList.remove('active'));b.classList.add('active')}));
document.querySelectorAll('.range-tabs button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.range-tabs button').forEach(x=>x.classList.remove('active'));b.classList.add('active')}));
document.querySelectorAll('.tool').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.tool').forEach(x=>x.classList.remove('active'));b.classList.add('active')}));
document.querySelector('.star').addEventListener('click',e=>e.currentTarget.classList.toggle('favorite'));
document.getElementById('placeOrder').addEventListener('click',()=>{const toast=document.getElementById('toast');document.getElementById('toastText').textContent=`${side.toUpperCase()} BTC is simulated; no real order was sent`;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),3000)});
document.getElementById('depositBtn').addEventListener('click',()=>{document.getElementById('toastText').textContent='This demo does not accept deposits';document.getElementById('toast').classList.add('show');setTimeout(()=>document.getElementById('toast').classList.remove('show'),2500)});
