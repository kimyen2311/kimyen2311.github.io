(()=>{
 const id='G-Z7PKZ5GBJ2', key='kimsight-analytics-v1',en=document.documentElement.lang==='en';
 const text=(vi,eng)=>en?eng:vi;
 let choice='',started=false;
 try{choice=localStorage.getItem(key)||''}catch{}
 const ui=document.createElement('div');document.body.append(ui);
 const shadow=ui.attachShadow({mode:'open'});
 shadow.innerHTML=`<style>
 *{box-sizing:border-box}div,button{font:14px/1.5 Arial,sans-serif;color:#102c45}
 button{border:1px solid #a4b2bb;border-radius:7px;padding:7px 13px;background:#fff;cursor:pointer}
 #box{position:fixed;z-index:990;bottom:14px;left:14px;width:min(420px,calc(100vw - 104px));max-height:50dvh;overflow:auto;background:#fffefa;border:1px solid #d5d3cc;border-radius:14px;padding:15px;box-shadow:0 6px 28px #102c4522}
 #box button{margin:10px 5px 0 0}#more{display:block;margin:16px auto;padding:6px 12px;font-size:13px}#box[hidden]{display:none}@media print{:host{display:none}}</style>
 <button id="more">${text('Cài đặt quyền riêng tư','Privacy settings')}</button>
 <div id="box" hidden role="region" aria-label="Analytics"><strong>${text('Quyền riêng tư','Privacy')}</strong><br>${text('Bạn có đồng ý cho Kimsight dùng cookie Google Analytics để đo lượt xem và tương tác? Bạn có thể đổi lựa chọn ở cuối trang.','Allow Kimsight to use Google Analytics cookies for views and interactions? Change your choice at the bottom of this page.')}<br>
 <button id="yes">${text('Đồng ý','Allow')}</button><button id="no">${text('Từ chối','Decline')}</button></div>`;
 const box=shadow.querySelector('#box');
 function start(){
  if(started)return;
  started=true;window['ga-disable-'+id]=false;
  window.dataLayer=window.dataLayer||[];
  function gtag(){window.dataLayer.push(arguments)}
  gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  gtag('js',new Date());
  let ref='';try{ref=new URL(document.referrer).origin}catch{}
  gtag('config',id,{page_location:location.origin+location.pathname,page_referrer:ref,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:'kimyen2311.github.io'});
  const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(tag);
  const track=(name,params={})=>{if(choice==='yes')gtag('event',name,params)};
  document.addEventListener('click',e=>{
   const el=e.composedPath().find(n=>n.matches?.('button,a,summary'));if(!el)return;
   if(el.getAttribute('aria-controls')==='zalo-qr'&&el.getAttribute('aria-expanded')==='false')track('zalo_qr_view');
   if(el.id==='ky-account')track('kb_open');
   if(el.id==='trigger'&&el.getAttribute('aria-expanded')==='false')track('contact_open');
   if(el.tagName==='SUMMARY'&&el.getRootNode().host){const n=[...el.getRootNode().querySelectorAll('summary')].indexOf(el);if(!el.parentElement.open)track(['support_open','hiring_open'][n]);}
   if(el.closest('#tabs'))track('stock_lab_view',{metric_name:el.textContent});
   if(el.matches('.post'))track('article_open');
   const target=el.getAttribute('href')||'';
   const action=[['https://zalo.me/g/','zalo_group_click'],['https://qrbr.kbsec.com.vn/','kb_mobile'],['https://kbopen.kbsec.com.vn','kb_web'],['mailto:','contact_email'],['tel:','contact_phone'],['portfolio.html','portfolio_view'],['hose.csv','data_download'],['https://substack.com/','substack_visit']];
   const matched=action.find(a=>target.startsWith(a[0]));if(matched)track(matched[1]);
  },true);
  let read=false;window.addEventListener('scroll',()=>{if(!read&&scrollY>0&&scrollY+innerHeight>=document.documentElement.scrollHeight*.9){read=true;track('scroll_90')}},{passive:true});
 }
 function choose(next){
  choice=next;box.hidden=true;
  try{localStorage.setItem(key,next)}catch{}
  if(next==='yes')start();
  else if(started){window['ga-disable-'+id]=true;for(const name of ['_ga','_ga_'+id.slice(2)])document.cookie=name+'=; Max-Age=0; Path=/; Domain=kimyen2311.github.io';location.reload()}
 }
 shadow.querySelector('#yes').onclick=()=>choose('yes');
 shadow.querySelector('#no').onclick=()=>choose('no');
 shadow.querySelector('#more').onclick=()=>box.hidden=!box.hidden;
 if(choice==='yes')start();else if(!choice)box.hidden=false;
})();
