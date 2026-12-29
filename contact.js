(() => {
  const host = document.createElement('aside');
  host.setAttribute('aria-label','Liên hệ với Kim Yến');
  host.style.cssText='position:fixed;right:max(16px,env(safe-area-inset-right))!important;left:auto!important;bottom:max(18px,env(safe-area-inset-bottom));top:auto;z-index:1000;width:50px;height:50px;margin:0;padding:0';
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
  #panel{position:absolute;bottom:62px;right:0;width:min(340px,calc(100vw - 40px));max-height:calc(100dvh - 112px);overflow:auto;background:#fffefa;color:#102c45;font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;text-align:left;border:1px solid #ded8c9;border-radius:17px;box-shadow:0 12px 44px #112e4630;padding:8px 16px 12px}
  header{display:flex;align-items:center;justify-content:space-between;padding:6px 0 10px;font:24px Georgia,serif}
  header button{width:34px;height:34px}
  details{border-top:1px solid #e9e3d7}summary{display:flex;align-items:center;gap:10px;cursor:pointer;padding:15px 0;font-weight:550;list-style:none;font-size:15px}
  summary::-webkit-details-marker{display:none}summary svg{color:#986d2f;flex:none}
  summary:after{content:'+';margin-left:auto;font-size:19px;font-weight:400}details[open] summary:after{content:'−'}
  .body{padding:0 2px 14px;font-size:14px;color:#46576a}a{display:block;color:#143d5c;font-weight:550;padding:8px 0;text-decoration:underline;text-underline-offset:4px;overflow-wrap:anywhere}
  img{display:block;width:100%;max-height:42dvh;object-fit:contain}p{margin:0 0 6px}
  .methods{display:flex;gap:8px;margin-top:10px}.methods a{flex:1;text-decoration:none;text-align:center;background:#102c45;color:white;border-radius:7px;font-size:14px;padding:11px 4px}.methods a+a{background:#f5e7ca;color:#102c45}
    #shade{position:fixed;inset:0;background:#0d243b42;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}
  #trigger{position:relative;isolation:isolate}
  #trigger[aria-expanded=true]{background:#efce94;color:#102c45}
  #trigger[aria-expanded=false]:before{content:"";position:absolute;inset:-4px;border:1px solid #bc944f;border-radius:50%;pointer-events:none}
  #trigger[aria-expanded=false]:after{content:"Liên hệ";position:absolute;right:62px;white-space:nowrap;border-radius:28px;padding:8px 16px;background:#fffefa;color:#102c45;font:600 14px/1.4 Arial,sans-serif;box-shadow:0 3px 15px #102c4526;opacity:0;pointer-events:none}
  #trigger[aria-expanded=false]:is(:hover,:focus-visible):after{opacity:1}
  #panel{background:transparent;padding:4px 2px;box-shadow:none;border:0;scrollbar-width:thin}
  header{display:none}
  details{background:#fffefa;border:1px solid #ede4d3;border-radius:24px;margin-top:9px;overflow:hidden;transition:background .2s}
  details:hover{background:#fff9ec}
  summary{padding:12px 16px;min-height:50px}
  summary:focus-visible{outline-offset:-4px;border-radius:24px}
  summary:after{transition:transform .24s}
  details[open] summary:after{content:'+';transform:rotate(45deg)}
  .body{padding:0 16px 14px}
  .zalo{margin:0 0 14px;padding:12px;background:#edf4ff;border-radius:14px;color:#12345c}
  .zalo p{font-size:13px;margin:2px 0 9px}
  .zalo a.join{background:#075ac7;color:#fff;border-radius:9px;text-align:center;text-decoration:none;padding:10px 4px}
  .zalo button{width:100%;font-size:13px;padding:10px 0 2px;text-decoration:underline;text-underline-offset:3px}
  .zalo [hidden]{display:none}
  @media(prefers-reduced-motion:no-preference){
  @keyframes ring{0%,25%{opacity:.8;transform:scale(.94)}85%,100%{opacity:0;transform:scale(1.38)}}
  @keyframes enter{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:none}}
  @keyframes veil{from{opacity:0}to{opacity:1}}
  @keyframes pivot{from{transform:rotate(-70deg) scale(.65)}to{transform:none}}
  #trigger[aria-expanded=false]:before{animation:ring 2.9s ease-out infinite}
  #trigger svg{animation:pivot .32s ease-out}
  #trigger:after{transition:opacity .22s}
  #shade:not([hidden]){animation:veil .25s ease-out}
  #panel:not([hidden]) details{transform-origin:right bottom;animation:enter .32s ease-out both}
  #panel:not([hidden]) details:first-of-type{animation-delay:.10s}
  #panel:not([hidden]) details:nth-of-type(2){animation-delay:.05s}
  details[open] .body{animation:veil .26s ease-out}
  }
  @media(prefers-reduced-motion:reduce){*{transition:none!important}}
@media print{:host{display:none}}
  dialog{width:min(424px,94vw);max-height:90dvh;border:0;border-radius:22px;padding:0;background:#fffefa;box-shadow:0 16px 70px #00162c55;color:#102c45;font:16px/1.5 Arial,sans-serif;text-align:left;overscroll-behavior:contain}
  dialog::backdrop{background:#061e36a8;backdrop-filter:blur(5px)}
  .kb-head{position:sticky;top:0;display:flex;align-items:center;justify-content:space-between;padding:12px 12px 12px 20px;background:#102c45;color:#ffe2a3;font:21px Georgia}
  .kb-head button{width:38px;height:38px;border-radius:50%;background:#ffffff18}
  dialog .body{padding:16px 20px}dialog img{max-height:min(26dvh,206px)}dialog .zalo img{max-height:46dvh}
  dialog .zalo{margin:10px 0 0}dialog .methods a{display:grid;place-items:center}
  #trigger{width:56px;height:56px;margin:-6px 0 0 -6px;background:linear-gradient(140deg,#ffe5a4,#e5ad48);color:#0b2942;border:2px solid #fff6da;box-shadow:0 5px 20px #102c4555,0 0 0 3px #16354b}
  #trigger:hover{background:#ffdf85}#trigger svg{width:28px;height:28px}
  #trigger[aria-expanded=false]:before{border:2px solid #db9c24;inset:-5px}
  #panel{bottom:70px}
  @media(prefers-reduced-motion:no-preference){
    @keyframes wave{0%,38%,100%{transform:rotate(0)}8%,24%{transform:rotate(-15deg) scale(1.1)}16%,32%{transform:rotate(14deg) scale(1.1)}}
    @keyframes glow{0%{opacity:0;transform:scale(.94)}12%{opacity:1}70%,100%{opacity:0;transform:scale(1.5)}}
    #trigger[aria-expanded=false]:before{animation:glow 2s ease-out infinite}
    #trigger[aria-expanded=false] svg{animation:wave 4.6s ease-in-out infinite}
    dialog[open]{animation:enter .24s ease-out}
  }
  </style>
  <div hidden id="shade" aria-hidden="true"></div><button aria-controls="panel" aria-expanded="false" title="Liên hệ" aria-label="Liên hệ" id="trigger">${chat}</button>
  <section id="panel" hidden lang="vi" aria-label="Liên hệ">
  <header>Liên hệ<button aria-label="Đóng liên hệ">${close}</button></header>
  <details><summary>${icon('M12 21 3.5 12A5.5 5.5 0 0 1 12 5a5.5 5.5 0 0 1 8.5 7Z')}Động viên tôi</summary><div class="body">
  <p>Cảm ơn bạn đã đồng hành và ủng hộ mình viết tiếp Kimsight.</p>
  <a href="dong-vien.jpg" target="_blank" rel="noopener" aria-label="Xem mã QR Techcombank cỡ lớn"><img loading="lazy" src="dong-vien.jpg" alt="Mã QR Techcombank của Lê Thị Kim Yến"></a><a href="dong-vien.jpg" download>Tải mã QR</a><a href="https://substack.com/@kimsight" target="_blank" rel="noopener">Theo dõi Kimsight trên Substack</a>
  </div></details>
  <details><summary>${icon('M3 7h18v13H3ZM8 7V4h8v3M3 12q9 4 18 0M12 13v3')}Tuyển dụng và hợp tác</summary><div class="body">
  <p>Mình sẵn sàng trao đổi về cơ hội nghề nghiệp và dự án phân tích tài chính.</p>
  <a href="mailto:lethikimyen2311@gmail.com">lethikimyen2311@gmail.com</a><a href="tel:0346705909">Gọi Kim Yến · 0346 705 909</a><a href="portfolio.html">Xem hồ sơ tiếng Anh</a></div></details>
  </section>
  <dialog lang="vi" aria-labelledby="kb-title">
    <div class="kb-head"><strong id="kb-title">Mở tài khoản KBSV</strong><button aria-label="Đóng cửa sổ" autofocus>${close}</button></div>
    <div class="body">  <p>Mã môi giới KB · <strong>0101001428</strong><br>Lê Thị Kim Yến</p>
  <section style="margin:12px 0;padding:12px 14px;background:#f8f3e7;border-left:3px solid #c99b4e;border-radius:6px"><strong style="color:#102c45;font-size:16px">Dùng BrokerDesk miễn phí</strong><p style="margin:6px 0">Bạn có thể đăng nhập gói Cơ bản để xem bảng giá, biểu đồ và lịch sự kiện ngay cả khi chưa mở tài khoản chứng khoán.</p>Khi mở tài khoản KBSV qua Kim Yến, bạn được hỗ trợ kiểm tra điều kiện và hướng dẫn kích hoạt gói Nâng cao miễn phí nếu đủ điều kiện.<a href="https://brokerdesk.opvia.vn/goi" target="_blank" rel="noopener">Xem các gói BrokerDesk ↗</a></section><div class="methods"><a href="https://qrbr.kbsec.com.vn/?custId=0101001428&amp;sign=c11c847b-04e5-4a58-a2cd-7246e2a32572" rel="sponsored noopener" target="_blank">Mở trên mobile</a><a href="https://kbopen.kbsec.com.vn?custid=0101001428" rel="sponsored noopener" target="_blank">Mở trên web</a></div>
  <a href="kb-code.jpg" target="_blank" rel="noopener" aria-label="Xem mã QR môi giới KB cỡ lớn"><img loading="lazy" src="kb-code.jpg" alt="QR môi giới KB của Lê Thị Kim Yến, mã 0101001428"></a><a href="tel:0346705909">Gọi hỗ trợ · 0346 705 909</a>  <div class="zalo">
    <strong>Nhận tin tức thị trường</strong>
    <p>ROOM2_LA BÀN ĐẦU TƯ</p>
    <a class="join" href="https://zalo.me/g/3fngeyko3xstkgduoqup" target="_blank" rel="noopener noreferrer">Tham gia nhóm Zalo ↗</a>
    <button type="button" aria-expanded="false" aria-controls="zalo-qr">Xem mã QR nhóm Zalo</button>
    <div hidden id="zalo-qr"><p style="margin:10px 0 0">Quét mã bằng Zalo. Nếu đang dùng điện thoại, tải ảnh rồi chọn ảnh trong trình quét QR của Zalo.</p><a href="zalo-group.jpg" target="_blank" rel="noopener"><img loading="lazy" src="zalo-group.jpg" alt="QR nhóm Zalo ROOM2_LA BÀN ĐẦU TƯ"></a><a href="zalo-group.jpg" download>Tải mã QR nhóm Zalo</a></div>
  </div>
</div>
  </dialog>`;
  const trigger=root.querySelector('#trigger'), panel=root.querySelector('#panel');
  const groups=[...root.querySelectorAll('details')];
  const toggleQR=root.querySelector('.zalo button'),qr=root.querySelector('#zalo-qr');
  function showQR(open){
    qr.hidden=!open;
    toggleQR.setAttribute('aria-expanded',String(open));
    toggleQR.textContent=open?'Ẩn mã QR nhóm Zalo':'Xem mã QR nhóm Zalo';
    if(open)requestAnimationFrame(()=>qr.scrollIntoView({block:'nearest'}));
  }
  toggleQR.onclick=()=>showQR(qr.hidden);
  const account=document.getElementById('ky-account'),modal=root.querySelector('dialog');
  function showAccount(){
    show(false);
    document.getElementById('nav')?.classList.remove('open');
    document.getElementById('menu')?.setAttribute('aria-expanded','false');
    modal.showModal();
    modal.scrollTop=0;
  }
  account.onclick=showAccount;
  modal.querySelector('.kb-head button').onclick=()=>modal.close();
  modal.onclose=()=>showQR(false);
  modal.onclick=e=>{
    if(e.target!==modal)return;
    const r=modal.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
  };
  function show(open,focus=false){
    panel.hidden=!open;
    root.querySelector('#shade').hidden=!open;
    trigger.setAttribute('aria-expanded',String(open));
    trigger.innerHTML=open?close:chat;
    trigger.title=open?'Đóng liên hệ':'Liên hệ';
    trigger.setAttribute('aria-label',trigger.title);
    if(!open)groups.forEach(g=>g.open=false);
    if(focus)(open?panel.querySelector('summary'):trigger).focus({preventScroll:true});
  }
  root.querySelector('#shade').onclick=()=>show(false,true);
  // Focus is transiently empty between controls inside the same shadow root.
  document.addEventListener('focusin',e=>{
    if(!panel.hidden&&!e.composedPath().includes(host))show(false);
  });
  trigger.onclick=()=>show(panel.hidden,true);
  panel.querySelector('button').onclick=()=>show(false,true);
  groups.forEach(g=>g.ontoggle=()=>{if(g.open){groups.forEach(other=>{if(other!==g)other.open=false});panel.scrollTop=g.offsetTop+g.offsetHeight>panel.clientHeight?Math.max(0,g.offsetTop-10):0}});
  document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!e.composedPath().includes(host))show(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)show(false,true)});
  const linked=()=>{
    if(location.hash==='#mo-tai-khoan'){showAccount();history.replaceState(null,'',location.pathname+location.search);return}
    const index=['#contact','#ung-ho','#hop-tac'].indexOf(location.hash);
    if(index<0)return;
    show(true,true);
    if(index){groups[index-1].open=true;groups[index-1].querySelector('summary').focus({preventScroll:true})}
    history.replaceState(null,'',location.pathname+location.search);
  };
  window.addEventListener('hashchange',linked);linked();
})();
