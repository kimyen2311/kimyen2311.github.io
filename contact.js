(() => {
  const host = document.createElement('aside');
  host.setAttribute('aria-label','Liên hệ với Kim Yến');
  host.style.cssText='position:fixed;inset:auto auto max(18px,env(safe-area-inset-bottom)) max(18px,env(safe-area-inset-left));z-index:1000;width:50px;height:50px;margin:0;padding:0';
  document.body.append(host);
  const root = host.attachShadow({mode:'open'});
  const icon = d => '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
  const close = icon('M6 6l12 12M6 18L18 6');
  const chat = icon('M21 11.5a9 9 0 0 1-13.4 7.9L3 21l1.5-5A9 9 0 1 1 21 11.5Z M8 10h8M8 14h5');
  root.innerHTML = `<style>
  *{box-sizing:border-box}button,a{font:inherit;color:inherit;cursor:pointer;text-decoration:none}
  button{border:0;background:none;display:grid;place-items:center;padding:0}
  button:focus-visible,a:focus-visible,summary:focus-visible{outline:3px solid #bf9041;outline-offset:2px}
  #trigger{height:50px;width:50px;border-radius:50%;background:#102c45;color:#ffe1a4;box-shadow:0 4px 16px #071d3536;border:1px solid #e4c48d;transition:background .2s}
  #trigger:hover{background:#24516e}
  #panel{position:absolute;bottom:62px;left:0;width:min(340px,calc(100vw - 40px));max-height:calc(100dvh - 112px);overflow:auto;background:#fffefa;color:#102c45;font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;text-align:left;border:1px solid #ded8c9;border-radius:17px;box-shadow:0 12px 44px #112e4630;padding:8px 16px 12px}
  header{display:flex;align-items:center;justify-content:space-between;padding:6px 0 10px;font:24px Georgia,serif}
  header button{width:34px;height:34px}
  details{border-top:1px solid #e9e3d7}summary{display:flex;align-items:center;gap:10px;cursor:pointer;padding:15px 0;font-weight:550;list-style:none;font-size:15px}
  summary::-webkit-details-marker{display:none}summary svg{color:#986d2f;flex:none}
  summary:after{content:'+';margin-left:auto;font-size:19px;font-weight:400}details[open] summary:after{content:'−'}
  .body{padding:0 2px 14px;font-size:14px;color:#46576a}a{display:block;color:#143d5c;font-weight:550;padding:8px 0;text-decoration:underline;text-underline-offset:4px;overflow-wrap:anywhere}
  img{display:block;width:100%;max-height:42dvh;object-fit:contain}p{margin:0 0 6px}
  .methods{display:flex;gap:8px;margin-top:10px}.methods a{flex:1;text-decoration:none;text-align:center;background:#102c45;color:white;border-radius:7px;font-size:14px;padding:11px 4px}.methods a+a{background:#f5e7ca;color:#102c45}
  @media print{:host{display:none}}
  </style>
  <button aria-controls="panel" aria-expanded="false" title="Liên hệ" aria-label="Liên hệ" id="trigger">${chat}</button>
  <section id="panel" hidden lang="vi" aria-label="Liên hệ">
  <header>Liên hệ<button aria-label="Đóng liên hệ">${close}</button></header>
  <details><summary>${icon('M3 21h18M5 17v-4h3v4M11 17V9h3v8M17 17V4h3v13')}Mở tài khoản chứng khoán</summary><div class="body">
  <p>Mã môi giới KB · <strong>0101001428</strong><br>Lê Thị Kim Yến</p>
  <div class="methods"><a href="https://qrbr.kbsec.com.vn/?custId=0101001428&amp;sign=c11c847b-04e5-4a58-a2cd-7246e2a32572" rel="sponsored noopener" target="_blank">Mở trên mobile</a><a href="https://kbopen.kbsec.com.vn?custid=0101001428" rel="sponsored noopener" target="_blank">Mở trên web</a></div>
  <a href="kb-code.jpg" target="_blank" rel="noopener" aria-label="Xem mã QR môi giới KB cỡ lớn"><img loading="lazy" src="kb-code.jpg" alt="QR môi giới KB của Lê Thị Kim Yến, mã 0101001428"></a><a href="tel:0346705909">Gọi hỗ trợ · 0346 705 909</a></div></details>
  <details><summary>${icon('M12 21 3.5 12A5.5 5.5 0 0 1 12 5a5.5 5.5 0 0 1 8.5 7Z')}Động viên tôi</summary><div class="body">
  <p>Cảm ơn bạn đã đồng hành và ủng hộ mình viết tiếp Kimsight.</p>
  <a href="dong-vien.jpg" target="_blank" rel="noopener" aria-label="Xem mã QR Techcombank cỡ lớn"><img loading="lazy" src="dong-vien.jpg" alt="Mã QR Techcombank của Lê Thị Kim Yến"></a><a href="dong-vien.jpg" download>Tải mã QR</a><a href="https://substack.com/@kimsight" target="_blank" rel="noopener">Theo dõi Kimsight trên Substack</a>
  </div></details>
  <details><summary>${icon('M3 7h18v13H3ZM8 7V4h8v3M3 12q9 4 18 0M12 13v3')}Tuyển dụng và hợp tác</summary><div class="body">
  <p>Mình sẵn sàng trao đổi về cơ hội nghề nghiệp và dự án phân tích tài chính.</p>
  <a href="portfolio.html">Xem hồ sơ tiếng Anh</a><a href="mailto:lethikimyen2311@gmail.com">lethikimyen2311@gmail.com</a></div></details>
  </section>`;
  const trigger=root.querySelector('#trigger'), panel=root.querySelector('#panel');
  const groups=[...root.querySelectorAll('details')];
  function show(open,focus=false){
    panel.hidden=!open;
    trigger.setAttribute('aria-expanded',String(open));
    trigger.innerHTML=open?close:chat;
    trigger.title=open?'Đóng liên hệ':'Liên hệ';
    trigger.setAttribute('aria-label',trigger.title);
    if(!open)groups.forEach(g=>g.open=false);
    if(focus)(open?panel.querySelector('summary'):trigger).focus({preventScroll:true});
  }
  trigger.onclick=()=>show(panel.hidden,true);
  panel.querySelector('button').onclick=()=>show(false,true);
  groups.forEach(g=>g.ontoggle=()=>{if(g.open){groups.forEach(other=>{if(other!==g)other.open=false});panel.scrollTop=Math.max(0,g.offsetTop-10)}});
  document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!e.composedPath().includes(host))show(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)show(false,true)});
  const linked=()=>{if(location.hash==='#contact'){show(true,true);history.replaceState(null,'',location.pathname+location.search)}};
  window.addEventListener('hashchange',linked);linked();
})();
