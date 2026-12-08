const el=document.getElementById('countdown');
const d=el.dataset.date;
if(d){
  const t=new Date(d).getTime();
  setInterval(()=>{
    const s=Math.max(0,t-Date.now());
    const days=Math.floor(s/864e5),h=Math.floor(s%864e5/36e5),m=Math.floor(s%36e5/6e4),sec=Math.floor(s%6e4/1e3);
    el.textContent=`${days}d ${h}h ${m}m ${sec}s`;
  },1000);
}
document.getElementById('signup').addEventListener('submit',e=>{
  e.preventDefault();
  document.getElementById('msg').textContent='Thanks! (Demo only: not saved yet.)';
  e.target.reset();
});
