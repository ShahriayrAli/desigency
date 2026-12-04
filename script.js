(()=>{
const $=(s,r=document)=>[...r.querySelectorAll(s)];
addEventListener('load',()=>setTimeout(()=>document.getElementById('loader').classList.add('done'),700));
// split lead paragraph into words so they light up on scroll
$('.lead').forEach(p=>{p.innerHTML=p.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ')});
const prog=el=>{const r=el.getBoundingClientRect();return Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)))};
const secs=$('.scrolly');
function tick(){
  secs.forEach(s=>{
    const p=prog(s);
    const ws=$('[data-words] .w',s);
    ws.forEach((w,i)=>w.classList.toggle('on',p>(i/ws.length)*.85+.05));
    $('.float',s).forEach(f=>{f.style.transform=`translateY(${p*innerHeight*f.dataset.s*1}px)`});
  });
}
let t=false;addEventListener('scroll',()=>{if(!t){t=true;requestAnimationFrame(()=>{tick();t=false})}},{passive:true});
addEventListener('resize',tick);tick();
const targets=[...$('.big'),...$('.float'),...$('.cols article'),...$('.panel'),...$('.outro>*:not(.rings)'),...$('.hero-cta')];
targets.forEach((el,i)=>{el.classList.add('reveal');el.style.setProperty('--d',(el.matches('.cols article')?[...el.parentNode.children].indexOf(el)*.15:0)+'s')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -8% 0px'});
targets.forEach(el=>io.observe(el));
})();
