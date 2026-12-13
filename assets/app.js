const root=document.documentElement, dialog=document.querySelector('dialog'), theme=document.querySelector('#theme');
theme.onclick=()=>{
 const dark=root.dataset.theme!=='dark';
 root.dataset.theme=dark?'dark':'light';
 theme.setAttribute('aria-pressed',String(dark));
 try{localStorage.setItem('appearance',root.dataset.theme)}catch{}
};
theme.setAttribute('aria-pressed',String(root.dataset.theme==='dark'));
document.querySelector('#menu').onclick=()=>dialog.showModal();
dialog.querySelector('button').onclick=()=>dialog.close();
window.addEventListener('pageshow',()=>{dialog.close();try{root.dataset.theme=localStorage.appearance||'light';theme.setAttribute('aria-pressed',String(root.dataset.theme==='dark'))}catch{}});
const narrow=matchMedia('(max-width:640px)');
function foot(){document.querySelectorAll('footer details').forEach(el=>el.open=!narrow.matches)}
foot();narrow.onchange=foot;
const copy=document.querySelector('#copy');
if(copy)copy.onclick=async()=>{
 const email=document.querySelector('#email');
 try{await navigator.clipboard.writeText(email.textContent);copy.textContent=copy.dataset.ok}
 catch{const s=getSelection();s.selectAllChildren(email);copy.textContent=copy.dataset.manual}
};
const art=document.querySelector('#art');
if(art){
 const ctx=art.getContext('2d');
 function draw(){
  const {sin,cos,PI}=Math;
  ctx.clearRect(0,0,1200,800);
  ctx.lineWidth=2.1;
  for(let i=0;i<88;i++){
   const u=i/87;
   ctx.beginPath();
   for(let j=0;j<=420;j++){
    const a=2*PI*j/420,r=1+.22*cos(3*a+.7+u*2.7)+.06*sin(2*a);
    let x=370*r*cos(a)+124*(2*u-1)*sin(a+.3),y=227*r*sin(a)+122*(2*u-1)*cos(a-.55)+66*sin(2*a+.5+u*2);
    ctx.lineTo(600+x*.95+y*.31,400+y*.95-x*.31);
   }
   ctx.closePath();ctx.stroke()
  }
 }
 draw();
}
