(function(){
  const galleryLinks=[...document.querySelectorAll('.service-photo-grid a')];
  if(!galleryLinks.length)return;
  const items=galleryLinks.map(a=>({src:a.href,alt:a.querySelector('img')?.alt||'Product photo'}));
  const overlay=document.createElement('div');
  overlay.className='product-lightbox';
  overlay.setAttribute('role','dialog');
  overlay.setAttribute('aria-modal','true');
  overlay.setAttribute('aria-label','Product photo gallery');
  overlay.innerHTML='<button class="product-lightbox-close" type="button" aria-label="Close gallery">×</button><button class="product-lightbox-arrow product-lightbox-prev" type="button" aria-label="Previous photo">‹</button><div class="product-lightbox-image-wrap"><img alt=""></div><button class="product-lightbox-arrow product-lightbox-next" type="button" aria-label="Next photo">›</button><div class="product-lightbox-count" aria-live="polite"></div>';
  document.body.appendChild(overlay);
  const image=overlay.querySelector('img'),count=overlay.querySelector('.product-lightbox-count');
  let current=0,touchStart=0;
  function show(index){current=(index+items.length)%items.length;image.src=items[current].src;image.alt=items[current].alt;count.textContent=(current+1)+' / '+items.length;}
  function open(index){show(index);overlay.classList.add('is-open');document.body.classList.add('product-lightbox-open');overlay.querySelector('.product-lightbox-close').focus();}
  function close(){overlay.classList.remove('is-open');document.body.classList.remove('product-lightbox-open');}
  galleryLinks.forEach((link,index)=>{link.addEventListener('click',event=>{event.preventDefault();open(index);});});
  overlay.querySelector('.product-lightbox-close').addEventListener('click',close);
  overlay.querySelector('.product-lightbox-prev').addEventListener('click',()=>show(current-1));
  overlay.querySelector('.product-lightbox-next').addEventListener('click',()=>show(current+1));
  overlay.addEventListener('click',event=>{if(event.target===overlay)close();});
  document.addEventListener('keydown',event=>{if(!overlay.classList.contains('is-open'))return;if(event.key==='Escape')close();if(event.key==='ArrowLeft')show(current-1);if(event.key==='ArrowRight')show(current+1);});
  overlay.addEventListener('touchstart',event=>{touchStart=event.changedTouches[0].clientX;},{passive:true});
  overlay.addEventListener('touchend',event=>{const delta=event.changedTouches[0].clientX-touchStart;if(Math.abs(delta)>55)show(current+(delta<0?1:-1));},{passive:true});
})();