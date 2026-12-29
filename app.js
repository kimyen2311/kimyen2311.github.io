const data=[["2026-12-09",1671.98,10646.93,405.38],["2026-12-10",1672.03,7005.48,-59.98],["2026-12-11",1660.1,7953.49,-734.7],["2026-12-14",1662.02,7799.71,-399.18],["2026-12-15",1659.18,7549.99,122.9],["2026-12-16",1657.6,8093.16,-588.69],["2026-12-17",1648.63,7268.51,-746.71],["2026-12-18",1643.33,9424.43,107.91],["2026-12-21",1618.66,9568.03,-765.09]];
const $=s=>document.querySelector(s);
const posts=[
 ['mindset03','Mindset','Bạn đầu tư 5 năm. Tiền của bạn có đợi được không?','mindset03','28.12.2026','Morgan Housel tâm lý học về tiền học phí'],
 ['swan24','Market Brief','Thiên nga đen hay một đợt biến động mạnh?','swan24','24.12.2026','Black Swan Stock Lab MA50 20 phiên'],
 ['stocklab01','Stock Lab','Cổ phiếu 10.000 đồng có thực sự rẻ hơn cổ phiếu 100.000 đồng?','stocklab01','23.12.2026','Máy tính P/E EPS định giá'],
 ['mindset02','Mindset','Lỗ 20%, tăng lại 20% đã hòa vốn chưa?','mindset02','23.12.2026','nhật ký quyết định đầu tư'],
 ['brief','Market Brief','VN-Index mất gần 25 điểm, thanh khoản kể câu chuyện gì?','market','21.12.2026',
 'Phiên 21/12 khép lại ở 1.618,66 điểm, giảm 24,67 điểm so với phiên 18/12. Trong khi đó, giá trị khớp lệnh HOSE tăng từ 9.424,43 lên 9.568,03 tỷ đồng. Điều khiến mình chú ý là khoảng cách giữa hai con số về thanh khoản.',
 'Khớp lệnh và thỏa thuận','Tổng giao dịch ngày 21/12 đạt 14.722,36 tỷ đồng. Trong đó, 5.154,33 tỷ đồng đến từ giao dịch thỏa thuận, tương đương khoảng 35%. Nếu lấy tổng giao dịch hôm nay so với khớp lệnh phiên trước, mức tăng trông rất lớn. Khi so cùng loại giao dịch, khớp lệnh chỉ tăng 1,52%.',
 'Khối ngoại đổi chiều','Từ mua ròng 107,91 tỷ đồng ngày 18/12, nhà đầu tư nước ngoài chuyển sang bán ròng 765,09 tỷ đồng trên HOSE. Dữ liệu này cho biết hướng giao dịch của một nhóm nhà đầu tư. Để giải thích mức giảm của chỉ số, mình cần xem thêm đóng góp của từng cổ phiếu và độ rộng theo ngành.'],
 ['pb','Stock Lab','Cùng là ngân hàng, vì sao P/B lại khác nhau?','banks','Phương pháp',
 'Giả sử hai ngân hàng đều có giá trị sổ sách 20.000 đồng mỗi cổ phiếu. Một bên giao dịch ở 24.000 đồng, bên kia ở 30.000 đồng. Khi chia giá cho giá trị sổ sách, ta được P/B lần lượt là 1,2 và 1,5 lần. Khoảng cách này cần được giải thích trước khi gọi bên nào là rẻ.',
 'So cùng một thời điểm','Mình chọn cùng ngày giá, cùng kỳ báo cáo và kiểm tra thay đổi số lượng cổ phiếu. Sau đó mình đặt P/B cạnh ROE, tỷ lệ nợ xấu và mức trích lập dự phòng qua nhiều quý. Một khoản thu bất thường có thể khiến lợi nhuận của một quý trông đẹp hơn mức bình thường.',
 'Điều gì có thể làm mình đổi ý?','Nếu ngân hàng có P/B thấp hơn nhưng chất lượng khoản vay đang giảm, mình sẽ kiểm tra phần thuyết minh nợ theo nhóm và chi phí dự phòng. Nếu chất lượng tài sản ổn định, câu hỏi tiếp theo là khả năng duy trì lợi nhuận. Hai con số giả định ban đầu chỉ là điểm xuất phát.'],
 ['mindset','Mindset','Lỗ tiền để mua nguyên tắc','mind','Tâm lý đầu tư'],
 ['week','Weekly Insights','Một phiên mua ròng có đảo ngược cả tuần?','market','14–18.12.2026',
 'Phiên cuối tuần 18/12, khối ngoại mua ròng 107,91 tỷ đồng trên HOSE. Mình muốn biết con số đó thay đổi bức tranh của cả tuần đến đâu.',
 'Cộng giá trị ròng theo ngày','Ngày 14/12 ghi nhận −399,18 tỷ đồng, tiếp theo là +122,90, −588,69, −746,71 và +107,91 tỷ đồng. Hai phiên dương cộng lại đạt 230,81 tỷ đồng, trong khi ba phiên âm có tổng giá trị bán ròng 1.734,58 tỷ đồng.',
 'Nhìn lại cả tuần','Khối ngoại bán ròng 1.503,77 tỷ đồng trong tuần. Riêng ngày 17/12, mức bán ròng đã lớn hơn tổng mua ròng của cả hai phiên dương. Vì vậy mình luôn ghi cả số phiên và tổng giá trị khi mô tả dòng vốn. Bộ số liệu này chưa cho biết dòng vốn tập trung ở mã nào.']
];
const paths={"mindset03":"dau-tu-5-nam.html","swan24":"thien-nga-den-du-bao-20-phien.html","stocklab01":"stock-lab-01-may-tinh-pe.html","mindset02":"lo-20-tang-20-hoa-von.html","mindset":"mindset.html","brief":"vn-index-21-12-2026.html","pb":"pb-ngan-hang.html","week":"khoi-ngoai-14-18-12-2026.html"};
const link=p=>paths[p[0]];
function render(){
 const all=!$('#filters').hidden;
 const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d');
 const list=all?posts.filter(p=>(!$('#category').value||p[1]===$('#category').value)&&norm(p.join(' ')).includes(norm($('#search').value.trim()))):posts.slice(0,3);
 $('#posts').innerHTML=list.map(p=>`<a class="post" href="${link(p)}"><img src="${p[3]==="mindset03"?"share-mindset03.jpg":p[3]==="swan24"?"assets/kimsight-black-swan.jpg":p[3]+".svg"}" alt=""><div class="tag">${p[1]} · ${p[4]}</div><h3>${p[2]}</h3></a>`).join('')||'<p>Chưa có bài phù hợp. Hãy thử từ khóa khác hoặc chọn tất cả chuyên mục.</p>';
}
$('#browse').onclick=()=>{$('#filters').hidden=!$('#filters').hidden;$('#browse').textContent=$('#filters').hidden?'Tất cả bài viết':'Thu gọn';$('.head h2').textContent=$('#filters').hidden?'Bài viết nổi bật':'Tất cả bài viết';render()};
$('#category').onchange=$('#search').oninput=render;render();
const dlg=$('#reader');
function route(){
 if(location.hash==='#may-tinh'){const box=$('#calc').closest('details');box.open=true;box.scrollIntoView()}
 const id=location.hash.slice(1)||'home';
 $('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');
 if(id==='mindset02'||id==='stocklab01'){location.replace(paths.mindset02);return}
 if(id==='swan24'){location.replace(paths.swan24);return}
 const p=posts.find(x=>x[0]===id&&id!=='mindset');
 if(!p){if(dlg.open)dlg.close();return}
 $('article').innerHTML=`<div class="tag">${p[1]} · ${p[4]}</div><h2>${p[2]}</h2>`+p.slice(5).map((v,i)=>i%2?'<h3>'+v+'</h3>':'<p>'+v+'</p>').join('')+(id==='pb'?'<a href="#projects" id="try">Thử tính P/B với số liệu của bạn</a>':'<p>Nguồn dữ liệu · BrokerDesk, HOSE, tháng 12/2026.</p><a href="#lab">Xem dữ liệu trong Stock Lab</a>')+'<p><a href="#contact">Trao đổi với Kim Yến</a></p>';
 if($('#try'))$('#try').onclick=()=>$('#calc').closest('details').open=true;
 dlg.showModal();dlg.scrollTop=0
}
dlg.onclose=()=>{if(posts.some(p=>location.hash==='#'+p[0]))location.replace('#blog')};
window.addEventListener('hashchange',route);route();
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
$('#nav').onclick=()=>{$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')};
function mark(){let current='home';for(const el of document.querySelectorAll('main section[id]'))if(el.getBoundingClientRect().top<170)current=el.id;document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+current))}
window.addEventListener('scroll',mark);mark();
const fmt=v=>v.toLocaleString('vi-VN',{minimumFractionDigits:2,maximumFractionDigits:2});
const labels=['VN-Index','Khớp lệnh','Khối ngoại'];
let col=1;
function selectDay(i){
 const row=data[i];$('#value').textContent=row[0].slice(5).split('-').reverse().join('/')+' · '+fmt(row[col])+(col===1?' điểm':' tỷ đồng');
 document.querySelectorAll('#graph button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
}
function plot(c){
 col=c;const vals=data.map(r=>r[c]),min=c===1?Math.floor(Math.min(...vals)/10)*10:Math.min(0,...vals),max=Math.max(...vals),base=c===1?min:0;
 const y=v=>100*(v-min)/(max-min);
 $('#tabs').innerHTML=labels.map((s,i)=>`<button aria-pressed="${i+1===c}">${s}</button>`).join('');
 document.querySelectorAll('#tabs button').forEach((b,i)=>b.onclick=()=>plot(i+1));
 $('#graph').innerHTML=vals.map((v,i)=>`<button aria-label="${data[i][0]} · ${fmt(v)}"><i style="height:${Math.abs(y(v)-y(base))}%;bottom:${Math.min(y(base),y(v))}%"></i></button>`).join('');
 $('#scale').textContent=c===1?'Trục dọc từ '+min+' điểm':'Đơn vị tỷ đồng · '+(c===3?'Cột dưới mốc 0 là bán ròng':'Chỉ tính khớp lệnh HOSE');
 $('#graph').style.borderBottom=c===3?'0':'1px solid #fff9';
 $('#graph').style.backgroundImage=c===3?'linear-gradient(transparent calc('+ (100-y(0))+'% - 1px), #fff9 '+(100-y(0))+'%, transparent calc('+(100-y(0))+'% + 1px))':'';
 document.querySelectorAll('#graph button').forEach((b,i)=>b.onclick=b.onfocus=b.onmouseenter=()=>selectDay(i));selectDay(8)
}
$('.dates').insertAdjacentHTML('afterend','<small id="scale"></small>');plot(1);
$('#calc').innerHTML=[24000,20000,30000,20000].map((v,i)=>`<label>${i%2?'Giá trị sổ sách':'Thị giá'} ${i<2?'A':'B'} (đồng/cp)<input type="number" min="1" value="${v}"></label>`).join('');
function calc(){const [a,b,c,d]=Array.from(document.querySelectorAll('#calc input'),e=>e.valueAsNumber);$('#result').textContent=[a,b,c,d].every(v=>Number.isFinite(v)&&v>0)?'P/B của A = '+fmt(a/b)+' lần · B = '+fmt(c/d)+' lần · Chênh lệch tuyệt đối '+fmt(Math.abs(a/b-c/d))+' lần':'Vui lòng nhập bốn giá trị lớn hơn 0.'}
$('#calc').oninput=calc;calc();
