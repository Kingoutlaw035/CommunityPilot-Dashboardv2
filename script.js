const buttons=document.querySelectorAll('.nav-item');
const pages=document.querySelectorAll('.page');
const title=document.getElementById('pageTitle');

buttons.forEach(btn=>{
  btn.addEventListener('click',()=>{
    buttons.forEach(b=>b.classList.remove('active'));
    pages.forEach(p=>p.classList.remove('active'));
    btn.classList.add('active');
    const id=btn.dataset.page;
    document.getElementById(id).classList.add('active');
    title.textContent=btn.textContent.replace(/[^\w\s]/g,'').trim();
  });
});