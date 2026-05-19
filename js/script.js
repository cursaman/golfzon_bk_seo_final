
document.addEventListener('DOMContentLoaded', function(){
  const btn=document.getElementById('menuBtn'); const nav=document.getElementById('nav');
  if(btn&&nav){btn.addEventListener('click',()=>nav.classList.toggle('active'));}
  document.querySelectorAll('.gallery figure, .lightbox-target').forEach(el=>{
    el.addEventListener('click',()=>{
      const img=el.querySelector('img'); if(!img) return;
      let box=document.querySelector('.lightbox');
      if(!box){box=document.createElement('div');box.className='lightbox';box.innerHTML='<button type="button" aria-label="닫기">×</button><img src="" alt="확대 이미지">';document.body.appendChild(box);
      }
      box.querySelector('img').src=img.src; box.classList.add('active');
    });
  });
  document.addEventListener('click',e=>{ if(e.target.classList.contains('lightbox') || e.target.closest('.lightbox button')){document.querySelector('.lightbox')?.classList.remove('active');} });
});
