/* ข้อมูลทั้งหมดในแท็บถอดจากภาพอ้างอิงที่ผู้ใช้แนบ เป็นข้อมูลตัวอย่าง */
(() => {
  const maskPersonal = value => String(value ?? '')
    .replace(/\b\d{13}\b/g, id => `${id.slice(0,3)}******${id.slice(-4)}`)
    .replace(/\b0\d{8,9}\b/g, phone => `${phone.slice(0,3)}****${phone.slice(-3)}`)
    .replace(/(นาย|นางสาว|นาง)([ก-๙]+)\s+([ก-๙]+)(?:\s*\([^)]+\))?/g, (_,title,first,last) => `${title}${first.slice(0,1)}*** ${last.slice(0,1)}***`)
    .replace(/53\/837/g,'**/***')
    .replace(/ณัฐวัฒน์/g,'ณั******').replace(/เกตุวิชิต/g,'เก******')
    .replace(/ไพเราะ/g,'ไ******').replace(/เกษม/g,'เก***');
  const esc = value => maskPersonal(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const blank = value => value === '' || value == null ? '<span class="empty">—</span>' : esc(value);
  const records = {
    claims: [
      ['CL6911017200','OPD ทั่วไป(H)','โรงพยาบาลบีแคร์ เมดิคอล เซ็นเตอร์','ตุ่มหนอง / ฝี','อาการบวมเฉพาะที่ หรือก้อน ไม่ระบุบริเวณ','15/11/2569','15/11/2569','อนุมัติ','1,185.00','1,185.00','0.00','2569/4',''],
      ['CL6911008479','OPD อุบัติเหตุ(D)','โรงพยาบาลซีจีเอช สายไหม','ไข้ + ปวดท้อง','ปวดท้องช่วงบน','07/11/2569','','ยกเลิกเคลม','','','','',''],
      ['CL6911001731','OPD อุบัติเหตุ(D)','โรงพยาบาลซีจีเอช สายไหม','ปวดหัว','โรคไมเกรน','02/11/2569','','ยกเลิกเคลม','','','','',''],
      ['CL6909016896','OPD อุบัติเหตุ(D)','','','','13/09/2569','','รอเอกสารจากลูกค้า','','','','',''],
      ['CL6909016898','OPD อุบัติเหตุ(D)','','','','13/09/2569','','รอเอกสารจากลูกค้า','','','','',''],
      ['CL6908004996','OPD ทั่วไป(D)','','','','04/08/2569','','รอเอกสารจากลูกค้า','','','','2569/2',''],
      ['CL6908004997','OPD ทั่วไป(D)','','','','01/08/2569','','รอเอกสารจากลูกค้า','','','','2569/3',''],
      ['CL6906016642','OPD ทั่วไป(H)','','ไข้','','16/06/2569','','ยกเลิกเคลม','','','','',''],
      ['CL6906016650','OPD อุบัติเหตุ(H)','โรงพยาบาลพริ้นซ์ ปากน้ำโพ 2','ไข้','','15/06/2569','','ยกเลิกเคลม','','','','',''],
      ['CL6905027465','OPD ทั่วไป(H)','โรงพยาบาลซีจีเอช สายไหม','ไข้ + ปวดข้อ','โรคปวดกล้ามเนื้อชนิดแพร่ระบาด','28/05/2569','','ไม่ใช้สิทธิ์','','','','','']
    ],
    benefits: [
      ['ผู้เอาประกัน PH','ความคุ้มครอง ค่าห้อง ค่ารักษาพยาบาล','การดูแลโดยแพทย์ (ค่าแพทย์เยี่ยมไข้ ผู้ป่วยใน)','500','ต่อวัน','22,500','45','วัน ต่อครั้ง',''],
      ['ผู้เอาประกัน PH','ความคุ้มครอง ค่าห้อง ค่ารักษาพยาบาล','การรักษาโดยการผ่าตัด','20,000','ต่อครั้ง','20,000','999','ต่อครั้ง ต่อโรค',''],
      ['ผู้เอาประกัน PH','ความคุ้มครอง ค่าห้อง ค่ารักษาพยาบาล','ค่ารักษาพยาบาล จากโรคภัยไข้เจ็บ กรณีผู้ป่วยนอก OPD แบบเหมาจ่าย','1,500','ต่อครั้ง','1,500','12','ครั้ง ต่อปี',''],
      ['ผู้เอาประกัน PH','ความคุ้มครอง ค่าห้อง ค่ารักษาพยาบาล','ค่ารักษาพยาบาล และค่าบริการทั่วไป','15,000','ต่อครั้ง','15,000','999','ต่อครั้ง ต่อโรค',''],
      ['ผู้เอาประกัน PH','ความคุ้มครอง ค่าห้อง ค่ารักษาพยาบาล','ค่ารักษาพยาบาลจากอุบัติเหตุ กรณีผู้ป่วยนอก OPD แบบเหมาจ่าย','10,000','ต่อครั้ง','10,000','999','ต่อครั้ง ต่อโรค',''],
      ['ผู้เอาประกัน PH','ความคุ้มครอง ค่าห้อง ค่ารักษาพยาบาล','ค่าห้องค่าอาหาร และการพยาบาลผู้ป่วยปกติ','1,300','ต่อวัน','58,500','45','วัน ต่อครั้ง',''],
      ['ผู้เอาประกัน PH','ความคุ้มครอง ค่าห้อง ค่ารักษาพยาบาล','ค่าห้องค่าอาหาร และการพยาบาลผู้ป่วยหนัก ICU','2,600','ต่อวัน','78,000','30','วัน ต่อครั้ง',''],
      ['ผู้เอาประกัน PH','ความคุ้มครองการเสียชีวิต','(อบ.2) กรณีเสียชีวิต สูญเสียอวัยวะ สายตา และทุพพลภาพ','200,000','ต่อครั้ง','200,000','999','ต่อครั้ง ต่อโรค',''],
      ['ผู้เอาประกัน PH','ความคุ้มครองการเสียชีวิต','(อบ.2) การขับขี่ หรือโดยสารรถจักรยานยนต์','100,000','ต่อครั้ง','100,000','999','ต่อครั้ง ต่อโรค',''],
      ['ผู้เอาประกัน PH','ความคุ้มครองการเสียชีวิต','(อบ.2) การถูกฆาตกรรม หรือ ถูกทำร้ายร่างกาย','100,000','ต่อครั้ง','100,000','999','ต่อครั้ง ต่อโรค',''],
      ['ผู้เอาประกัน PH','ความคุ้มครองการเสียชีวิต','กรณีเสียชีวิตจากโรคภัยไข้เจ็บที่นอกเหนือจากอุบัติเหตุ (ค่าปลงศพ)','10,000','ต่อครั้ง','10,000','999','ต่อครั้ง ต่อโรค',''],
      ['ผู้เอาประกัน PH','สิทธิพิเศษ ค่าชดเชย','(เบิกค่ารักษาจากที่อื่น) ค่าชดเชยผู้ป่วยใน ห้อง ICU (คืนละ)','2,400','ต่อคืน','72,000','30','วัน ต่อครั้ง ต่อโรค',''],
      ['ผู้เอาประกัน PH','สิทธิพิเศษ ค่าชดเชย','(เบิกค่ารักษาจากที่อื่น) ค่าชดเชยผู้ป่วยใน ห้องปกติ (คืนละ)','1,200','ต่อคืน','54,000','45','วัน ต่อครั้ง',''],
      ['ผู้เอาประกัน PH','สิทธิพิเศษ ค่าชดเชย','ค่าชดเชยการนอนรักษาพยาบาลเป็นผู้ป่วยใน','300','ต่อคืน','30,000','100','วัน ต่อครั้ง ต่อโรค',''],
      ['ผู้เอาประกัน PH','สูญเสียอวัยวะ จากอุบัติเหตุทั่วไป','สูญเสียอวัยวะ (อุบัติเหตุทั่วไป)','200,000','ต่อครั้ง','200,000','1','ต่อครั้ง ต่อโรค',''],
      ['ผู้เอาประกัน PH','สูญเสียอวัยวะ จากอุบัติเหตุรถจักรยานยนต์','สูญเสียอวัยวะ (อุบัติเหตุรถจักรยานยนต์)','100,000','ต่อครั้ง','100,000','1','ต่อครั้ง ต่อโรค',''],
      ['ผู้เอาประกัน PH','หมวดอื่น ๆ (ไม่คุ้มครอง)','ค่าบริการอื่น ๆ / ค่าใช้จ่ายอื่นที่ไม่ใช่การรักษาพยาบาล','0','','0','999','ต่อครั้ง ต่อโรค','']
    ],
    calls: [
      ['IC6512030014','20/12/2565 15:50:39','เช็คสิทธิ์ความคุ้มครอง','โรงพยาบาล',''],
      ['IC6802055024','26/2/2568 15:33:56','เช็คสิทธิ์ความคุ้มครอง','โรงพยาบาล','']
    ],
    queue: [
      ['นายณ*** เ***','นางสาวจ*** ญ***','ตรวจเอกสารลูกค้าใหม่เบื้องต้น','ปิดงาน','5/1/2559 13:01:13','8/1/2559 16:21:23'],
      ['นางสาวจ*** ญ***','นางสาวพ*** ม***','ตรวจเอกสารลูกค้าใหม่','ปิดงาน','8/1/2559 16:21:23','11/1/2559 8:50:51'],
      ['นางสาวจ*** ญ***','นางสาวส*** แ***','คัดกรองลูกค้าใหม่','ปิดงาน','8/1/2559 16:21:24','11/1/2559 13:29:23'],
      ['นางสาวช*** แ***','นางสาวช*** แ***','คำขอเปลี่ยนแผน','ปิดงาน','8/8/2562 11:50:11','8/8/2562 11:53:46'],
      ['นางสาวช*** แ***','นางสาวส*** ด***','ปรึกษาการเปลี่ยนแผน','ปิดงาน','8/8/2562 11:53:45','9/8/2562 11:16:27'],
      ['นายณ*** เ***','นางสาวอ*** ช***','ตรวจเอกสารลูกค้าใหม่เบื้องต้น','ยกเลิกคิวงาน','24/1/2563 13:41:18','24/1/2563 13:41:18']
    ],
    approvals: [
      ['AP5901003346','อนุมัติการคัดกรองลูกค้าใหม่','อนุมัติ','ธัญชนก กันทะนะ','12/1/2559 15:11:56','','02848','11/1/2559 13:29:23',''],
      ['AP6208016192','บันทึกเปลี่ยนแปลงบัตร KTB','อนุมัติ','ชนาพร แผลงฤทธิ์','23/8/2562 13:46:38','ลูกค้าเปลี่ยนแผน','02937','23/8/2562 13:46:26','']
    ],
    transactions: [
      ['CT5901006332','5/1/2559 10:36:01','Create New App','01582 นายณ*** เ***'],
      ['CT5901007147','5/1/2559 13:01:13','ส่ง App ไปตรวจเอกสารเบื้องต้น (MO)','01582 นายณ*** เ***'],
      ['CT5901020798','8/1/2559 16:21:24','ส่ง App ไปคัดกรอง','00024 นางสาวจ*** ญ***'],
      ['CT5901020799','8/1/2559 16:21:24','ส่ง App ไปตรวจเอกสาร (แผนกประกันสุขภาพ)','00024 นางสาวจ*** ญ***'],
      ['CT5901031505','11/1/2559 8:50:51','ตรวจเอกสารผ่าน','00483 นางสาวพ*** ม***'],
      ['CT5901040396','12/1/2559 16:52:31','คัดกรองสุขภาพ "ผ่าน"','02848 นางสาวส*** แ***'],
      ['CT5901060781','21/1/2559 11:21:48','เปลี่ยนแปลงหมายเลขบัตร KTB','02475 นางสาวน*** เ***'],
      ['CTB1601004965','23/1/2559 13:31:11','งวดที่ติดผลงาน','00957 นายณ*** ใ***'],
      ['CTB1601004966','23/1/2559 13:31:11','ปรับสถานะ App เป็นปกติ','00957 นายณ*** ใ***'],
      ['CTB1601017157','27/1/2559 11:32:23','โอนบริษัท','00957 นายณ*** ใ***'],
      ['CT6201011980','3/1/2562 16:32:14','เปลี่ยนแปลงข้อมูลผู้ชำระเบี้ย','03862 นางสาวพ*** เ***'],
      ['CTB1901038503','30/1/2562 14:00:06','โอนบริษัท','00485 นางสาวว*** ส***'],
      ['CT6208038514','9/8/2562 11:16:26','เปลี่ยนแผน','01630 นางสาวส*** ด***'],
      ['CT6208090016','23/8/2562 13:46:46','เปลี่ยนแปลงหมายเลขบัตร KTB','02937 นางสาวช*** แ***'],
      ['CT6209004371','2/9/2562 9:54:03','เปลี่ยนแผนล่วงหน้าสำเร็จสิ้น','03438 นางสาวป*** ผ***'],
      ['CTE6306001749','25/6/2563 14:43:46','เปลี่ยนแปลงเบอร์ติดต่อ ผู้ชำระเบี้ย','03552 นางสาวป*** เ***'],
      ['CTE6306001750','25/6/2563 14:44:03','เปลี่ยนแปลงเบอร์ติดต่อ ผู้ชำระเบี้ย','03552 นางสาวป*** เ***'],
      ['CTE6307000589','13/7/2563 15:57:47','เปลี่ยนแปลงเบอร์ติดต่อ ผู้เอาประกัน','03438 นางสาวป*** ผ***'],
      ['CTE6307000590','13/7/2563 15:58:48','เปลี่ยนแปลงเบอร์ติดต่อ ผู้เอาประกัน','03438 นางสาวป*** ผ***'],
      ['CTB2109000089','1/9/2564 15:27:42','เปลี่ยนแปลงข้อมูลเบื้องต้น','06506 นางสาวพ*** ผ***'],
      ['CTB2109000090','1/9/2564 15:27:42','เปลี่ยนแปลงข้อมูลผู้ชำระเบี้ย','06506 นางสาวพ*** ผ***'],
      ['CTB6411136313','9/11/2564 1:27:31','เปลี่ยนแปลงข้อมูลเบื้องต้น','00000 คุณสำนักงาน - (-)'],
      ['CTB6411136314','9/11/2564 1:27:31','เปลี่ยนแปลงข้อมูลผู้ชำระเบี้ย','00000 คุณสำนักงาน - (-)'],
      ['CTA65020025899','23/2/2565 12:29:07','โอนบริษัท','00000 คุณสำนักงาน - (-)'],
      ['CTB6603049452','27/3/2566 14:26:18','โอนบริษัท','00000 คุณสำนักงาน - (-)']
    ],
    notes: [
      ['CM5901002565','นางสาวส*** แ***','11/1/2559 13:17:46','คัดกรอง - บันทึกข้อความทั่วไป','เคยมีอาการหอบหืดด้วยในตอนเด็กๆ แต่ปัจจุบันก็หายเป็นปกติ ไม่ได้รับการรักษาหรือรับยาต่อเนื่องใดๆแล้ว / ไม่สูบบุหรี่-สุรา / ปัจจุบันลูกค้าทำงานอยู่บริษัทสยามสไมล์โบรกเกอร์ ประเทศไทย จำกัด เช่นกัน สังกัดสำนักงานใหญ่เชียงราย ตำแหน่งฝ่ายพัฒนาระบบ',''],
      ['CM5901003343','นางสาวธ*** ก***','12/1/2559 14:58:17','คัดกรอง - เงื่อนไขกรมธรรม์ (โรคยกเว้น)','ติดเงื่อนไข โรคหอบหืด',''],
      ['CM6212000014','นายณ*** เ***','1/12/2562 12:43:07','ทั่วไป','ทดสอบบันทึกข้อความ','']
    ]
  };
  const fields=(pairs)=>`<div class="record-grid">${pairs.map(([label,value])=>`<div class="detail"><div class="label">${esc(label)}</div><div class="value">${blank(value)}</div></div>`).join('')}</div>`;
  function table(headers,rows,{detail=false,minWidth=850,actionIndex=headers.length,actionLabel='รายละเอียด'}={}){const allHeaders=[...headers];if(detail)allHeaders.splice(actionIndex,0,actionLabel);return `<div class="table-scroll"><table class="data-table" style="min-width:${minWidth}px"><thead><tr>${allHeaders.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((row,i)=>{const cells=row.map(v=>`<td>${blank(v)}</td>`);if(detail)cells.splice(actionIndex,0,`<td data-action-cell><button class="table-link" type="button" data-detail="${i}">${esc(actionLabel==='รายละเอียด'?'ดูรายละเอียด':actionLabel)}</button></td>`);return `<tr>${cells.join('')}</tr>`;}).join('')}</tbody></table></div>`;}
  function status(value){const type=/รอ/.test(value)?'pending':/ยกเลิก|ไม่ใช้|ไม่ถูก/.test(value)?'cancel':'';return `<span class="status-text ${type}">${esc(value)}</span>`;}
  const tabRoot=document.querySelector('.tabs-card');
  if(!tabRoot)return;
  const tabKeys=['claims','contact','beneficiary','benefit','payment','call','docs','check','work','transaction','note','back'];
  const tabButtons=tabKeys.map(key=>({dataset:{tab:key}}));
  const titleMap=Object.fromEntries(window.POLICY_INVENTORY.tabs.map((tab,index)=>[tabKeys[index],tab.name]));
  const address=(heading,pairs)=>`<div class="subcard"><h3>${heading}</h3>${fields(pairs)}</div>`;
  const customerAddress=[['ที่อยู่ เลขที่','**/***'],['หมู่บ้าน','-'],['หมู่','5'],['ชั้น','-'],['ซอย','-'],['ถนน','แจ้งวัฒนะ'],['จังหวัด','นนทบุรี'],['อำเภอ','ปากเกร็ด'],['ตำบล','บางตลาด'],['รหัสไปรษณีย์','11120'],['เบอร์โทรศัพท์ (1)','081****623'],['เบอร์โทรศัพท์ (2)','-']];
  const payerAddress=[['ที่อยู่ เลขที่','**/***'],['ชื่อสถานที่','-'],['หมู่บ้าน','กฤษดานคร'],['หมู่','5'],['ชั้น','-'],['ซอย','ราชพฤกษ์ 25'],['ถนน','แจ้งวัฒนะ'],['จังหวัด','นนทบุรี'],['อำเภอ','ปากเกร็ด'],['ตำบล','บางตลาด'],['รหัสไปรษณีย์','11120'],['เบอร์โทรศัพท์ (1)','081****623'],['เบอร์โทรศัพท์ (2)','-']];
  function renderClaims(){const heads=['Code','ประเภทการเคลม','สถานพยาบาล','ChiefComplain','การวินิจฉัย (Diagnosis)','วันที่เข้า รพ.','วันที่ออก รพ.','Status','ยอดเบิก','จ่ายจริง','ค่าชดเชย','ครั้งที่ OPD','เคลมต่อเนื่องจาก'];return `<h2>รายการเคลม</h2><div class="data-toolbar"><div class="claim-metrics"><div class="metric">OPD คงเหลือในปีกรมธรรม์: <strong>8</strong></div><div class="metric">Loss: <span class="empty">ไม่ระบุ</span></div></div><button type="button" class="secondary small" data-action="loss">คำนวณ LossClaim</button></div><div class="data-toolbar"><span class="mini-count">10 รายการที่มองเห็นในภาพ</span><label class="sort">จัดเรียงตาม <select id="claim-sort-new"><option value="desc">วันที่เข้าโรงพยาบาล: ใหม่ไปเก่า</option><option value="asc">วันที่เข้าโรงพยาบาล: เก่าไปใหม่</option></select></label></div><div id="claims-table">${table(heads,records.claims,{detail:true,actionIndex:11,minWidth:1680})}</div><nav class="pagination" aria-label="เลขหน้า"><button type="button" class="page-button active" aria-current="page">1</button><button type="button" class="page-button" disabled title="ภาพไม่มีข้อมูลหน้าถัดไป">2</button><button type="button" class="page-button" disabled title="ภาพไม่มีข้อมูลหน้าถัดไป">3</button><span>…</span></nav><p class="section-note">ภาพแสดงเลขหน้าต่อ แต่ไม่มีข้อมูลของหน้าอื่นในชุดอ้างอิง</p>`;}
  function renderContact(){return `<h2>ข้อมูลลูกค้า</h2><p class="tab-intro">ข้อมูลตัวอย่างตามภาพแท็บข้อมูลการติดต่อลูกค้า</p>${fields([['คำนำหน้า','นาย'],['ชื่อ','ณั******'],['สกุล','เก******'],['เลขที่บัตรประชาชน','110******8623'],['ผลตรวจรูปแบบ','รูปแบบถูกต้อง'],['ข้อมูลซ้ำ','2 app'],['เลขที่บัตรข้าราชการ','-'],['เลขที่ Passport',''],['วันเกิด','02/06/2529'],['อายุเมื่อสมัคร','29 ปี 6 เดือน 30 วัน'],['อาชีพ','พนักงานบริษัท'],['ระดับอาชีพ','พนักงานทั่วไป'],['สถานภาพสมรส','โสด'],['หมู่โลหิต','B'],['เพศ','ชาย'],['น้ำหนัก','65 ก.ก.'],['ส่วนสูง','168 ซม.'],['โทรศัพท์บ้าน','025****398'],['โทรศัพท์ที่ทำงาน','-'],['โทรศัพท์มือถือ','081****623'],['Email','-']])}<div class="keyline"></div><h3>ที่อยู่ผู้เอาประกัน</h3><div class="mini-tabs" role="tablist" aria-label="ประเภทที่อยู่ลูกค้า"><button type="button" class="mini-tab active" data-address="id">ที่อยู่ตามบัตรประชาชน</button><button type="button" class="mini-tab" data-address="work">ที่อยู่ที่ทำงาน</button><button type="button" class="mini-tab" data-address="mail">ที่อยู่ที่สามารถติดต่อได้</button></div><div id="customer-address">${address('ที่อยู่ตามบัตรประชาชนของผู้เอาประกัน',customerAddress)}</div>`;}
  function renderBeneficiary(){return `<h2>ข้อมูลผู้ชำระเบี้ย / ผู้รับผลประโยชน์</h2><p class="tab-intro">ความสัมพันธ์: เป็นบุคคลเดียวกันกับผู้เอาประกัน</p>${fields([['เลขที่บัตรประชาชน','110******8623'],['เลขที่บัตรข้าราชการ','-'],['เลขที่ Passport',''],['คำนำหน้า','นาย'],['ชื่อ','ณั******'],['สกุล','เก******'],['อาชีพ','พนักงานบริษัท'],['ระดับอาชีพ','พนักงานทั่วไป'],['Email','-'],['เบอร์โทร','081****623'],['ประเภทหน่วยงาน','-']])}${address('ที่อยู่ที่ติดต่อได้ / ที่อยู่ผู้ชำระเบี้ย',payerAddress)}${address('ที่อยู่ที่ทำงาน', [['จังหวัด','เชียงราย'],['อำเภอ','เมืองเชียงราย'],['ตำบล','ริมกก'],['รหัสไปรษณีย์','57100'],['ชื่อหน่วยงาน','154909:บริษัท มาตรฐาน ไอ.เอส.ซี. จำกัด'],['ที่อยู่ เลขที่','-'],['หมู่บ้าน','-'],['หมู่','-'],['ชั้น','-'],['ซอย','-'],['ถนน','-'],['เบอร์โทรศัพท์ (1)','-'],['เบอร์โทรศัพท์ (2)','-']])}<div class="keyline"></div><h3>ข้อมูลผู้รับผลประโยชน์</h3>${table(['คำนำหน้าชื่อ','ชื่อ','สกุล','เบอร์โทรศัพท์','ความสัมพันธ์','ส่วนแบ่ง'],[['นาง','ไ******','เก******','089****058','มารดา','50'],['นาย','เก***','เก******','089****577','บิดา','50']],{detail:true,minWidth:680})}`;}
  function renderBenefit(){return `<h2>รายการความคุ้มครอง</h2>${table(['ประเภทผู้เอาประกัน','กลุ่มความคุ้มครอง','ชื่อความคุ้มครอง','ความคุ้มครอง','ต่อ','คุ้มครองสูงสุด (บาท)','จำนวนสูงสุด','หน่วย','ใช้ไปแล้ว'],records.benefits,{detail:true,actionIndex:0,actionLabel:'เลือก',minWidth:1500})}`;}
  const paymentDates=['1/1/2559','1/2/2559','1/3/2559','1/4/2559','1/5/2559','1/6/2559','1/7/2559','1/8/2559','1/9/2559','1/10/2559','1/11/2559','1/12/2559','1/1/2560','1/2/2560','1/3/2560','1/4/2560','1/5/2560','1/6/2560','1/7/2560','1/8/2560','1/9/2560','1/10/2560','1/11/2560','1/12/2560','1/1/2561','1/2/2561','1/3/2561'];
  const paymentRows=paymentDates.map((date,i)=>[`${date} 0:00:00`,'บริษัท ซับบ์สามัคคีประกันภัย จำกัด (มหาชน)','502-Gold','450','450',i===0?'New App':i===3||i===8?'เงินสด':'หักผ่านธนาคาร','','','','','']);
  function renderPayment(){return `<h2>ประวัติการชำระเงิน</h2><p class="tab-intro">รายการที่ปรากฏในภาพ ตั้งแต่ 1/1/2559 ถึง 1/3/2561</p>${table(['งวดความคุ้มครอง','บริษัทประกัน','แผนความคุ้มครอง','ตั้งหนี้','ชำระแล้ว','วิธีการชำระ','รหัสการยืนยัน','คืนเงิน','รหัสคืนเงิน','เลขกรมธรรม์','วันที่ชำระเงิน'],paymentRows,{minWidth:1450})}`;}
  function renderCalls(){return `<h2>ประวัติการโทร</h2><div class="mini-tabs" role="tablist" aria-label="ประเภทการโทร"><button type="button" class="mini-tab active" data-call="in">ประวัติการโทรเข้า</button><button type="button" class="mini-tab" data-call="out">ประวัติการโทรออก</button></div><div id="call-content"><h3>รายการโทรเข้า</h3>${table(['รหัส','วันที่โทร','ประเภทการโทร','ผู้โทร','รายละเอียด'],records.calls,{minWidth:700})}</div>`;}
  function renderDocs(){return `<h2>รายการเอกสาร</h2><div class="mini-tabs"><span class="mini-tab active">รายการเอกสารทั้งหมด</span></div>${table(['','รหัสเอกสาร','รหัสรายการ','ประเภท','รายละเอียด','ผลการตรวจสอบ','หมายเหตุ','Scan','จำนวนเอกสาร'],[],{minWidth:900})}<div class="empty-block"><strong>ไม่ปรากฏรายการเอกสารในภาพ</strong>ภาพแสดงเฉพาะหัวตารางและปุ่ม Refresh</div><div class="data-toolbar" style="justify-content:flex-end;margin-top:12px"><button type="button" class="secondary small" data-action="refresh">Refresh</button></div>`;}
  function checkRow(title,field,result,note=''){return `<div class="check-row"><h3>${esc(title)}</h3><div class="check-meta"><div><span class="label">ข้อมูล</span>${esc(field)}</div><div><span class="label">ผลการพิจารณา</span>${status(result)}</div>${note?`<div><span class="label">หมายเหตุ</span>${esc(note)}</div>`:''}</div></div>`;}
  function renderCheck(){return `<h2>ผลการตรวจเอกสาร</h2><div class="check-list">${checkRow('1) สำเนาบัตรประชาชน (ผู้เอาประกัน)','มี','ผ่าน')}${checkRow('2) สำเนาบัญชีธนาคาร','มี','ผ่าน')}${checkRow('3) ความถูกต้องของใบสมัคร','ถูกต้อง','ผ่าน')}${checkRow('4) ความถูกต้องของใบเสร็จ / แผน','ไม่ถูกต้อง','ผ่าน','โอนเงินเข้าบัญชี')}</div><div class="keyline"></div><h2>ข้อมูลด้านสุขภาพ</h2><div class="health-grid"><div class="subcard"><h3>1) ท่านเคยเข้ารับการรักษาด้วยโรคหรือสาเหตุอะไร</h3><div class="value">–</div></div><div class="subcard"><h3>ผลการพิจารณา ข้อ 1</h3><div class="value empty">ภาพไม่ระบุผล</div></div><div class="subcard"><h3>2) เข้ารับการรักษาเมื่อไหร่ / ที่ไหน / อย่างไร</h3><div class="value">–</div></div><div class="subcard"><h3>ผลการพิจารณา ข้อ 2</h3><div class="value empty">ภาพไม่ระบุผล</div></div></div>`;}
  function renderWork(){return `<div class="content-section"><h2>ประวัติคิวงาน</h2>${table(['สร้างคิวโดย','ผู้รับคิว','ประเภทคิว','สถานะคิว','วันที่สร้าง','วันที่ปิดงาน'],records.queue,{detail:true,actionIndex:0,actionLabel:'Select',minWidth:1050})}</div><div class="content-section"><h2>ประวัติการอนุมัติ (Approve Transaction)</h2>${table(['รหัส (เลือกเพื่อแสดง Comment)','ประเภทการขออนุมัติ','สถานะการพิจารณา','ผู้พิจารณา','วันที่พิจารณา','สาเหตุการขอยกเลิก','ผู้ทำรายการ','วันที่ทำรายการ','หมายเหตุผู้พิจารณา'],records.approvals,{minWidth:1350})}</div>`;}
  function renderTransaction(){return `<h2>ประวัติการทำรายการ (Application Transaction)</h2>${table(['Transaction Code','วันที่','ประเภท Transaction','โดย'],records.transactions,{detail:true,actionIndex:0,minWidth:960})}`;}
  function renderNotes(){return `<h2>บันทึกข้อความ</h2><div class="data-toolbar"><label class="sort">ตัวกรอง <select id="note-filter"><option value="all">ทั้งหมด</option><option value="ทั่วไป">ทั่วไป</option><option value="คัดกรอง">คัดกรอง</option></select></label><span class="local-tag">ข้อมูลใหม่ในตัวอย่างจะอยู่เฉพาะหน้านี้</span></div><div id="notes-table">${table(['Code','ชื่อ','วันที่บันทึก','ประเภทบันทึก','ข้อความ','รหัสเคลม'],records.notes,{detail:true,actionIndex:0,actionLabel:'เลือก',minWidth:1120})}</div><div class="note-editor"><label for="note-text">ข้อความ</label><textarea id="note-text" placeholder="เพิ่มบันทึกข้อความ"></textarea><div class="actions"><button type="button" class="secondary small" disabled>เพิ่ม</button><button type="button" class="secondary small" disabled>แก้ไข</button><button type="button" class="secondary small" disabled>ลบ</button><button type="button" class="secondary small" disabled>บันทึก</button><button type="button" class="secondary small" id="note-clear">ยกเลิก</button><button type="button" class="primary small" id="note-add">เพิ่มบันทึกข้อความ</button><button type="button" class="secondary small" disabled>ออก</button></div></div>`;}
  function renderBack(){return `<h2>ประวัติการสลักหลัง ยกเลิกกรมธรรม์</h2>${table(['วันที่ขออนุมัติ','ผู้ขออนุมัติ','วันที่อนุมัติ','ผู้อนุมัติคิวงาน','สาเหตุการยกเลิก','สถานะคิวงาน','รายละเอียดคิวงาน'],[],{minWidth:950})}<div class="empty-block"><strong>ไม่ปรากฏรายการในภาพ</strong>ภาพแสดงเฉพาะหัวตาราง</div>`;}
  const renderers={claims:renderClaims,contact:renderContact,beneficiary:renderBeneficiary,benefit:renderBenefit,payment:renderPayment,call:renderCalls,docs:renderDocs,check:renderCheck,work:renderWork,transaction:renderTransaction,note:renderNotes,back:renderBack};
  const inventoryFields=(tab,section)=>window.POLICY_INVENTORY.fields.filter(field=>field.tab===tab&&field.section===section);
  const inventorySection=(tab,section,values={},heading=section)=>{
    const items=inventoryFields(tab,section);
    const fields=items.filter(field=>!field.type.includes('Button')&&!field.type.includes('Sub Tab')&&!field.type.includes('Table:'));
    const actions=items.filter(field=>field.type.includes('Button'));
    return `<section class="subcard inventory-section"><h3>${esc(heading)}</h3><div class="mock-form">${fields.map(field=>{
      const value=Object.prototype.hasOwnProperty.call(values,field.name)?values[field.name]:'รอข้อมูล';
      const display=value===''?'รอข้อมูล':value;
      const kind=field.type.includes('Dropdown')?'field-select':field.type.includes('Radio')?'field-radio':field.type.includes('Checkbox')?'field-check':'';
      const icon=kind==='field-select'?'<span aria-hidden="true">⌄</span>':display==='รอข้อมูล'?'':kind==='field-radio'?'<span aria-hidden="true">◉</span>':kind==='field-check'?`<span aria-hidden="true">${display==='เลือก'?'☑':'☐'}</span>`:'';
      return `<div class="mock-field" data-field-id="${esc(field.id)}"><div class="label">${esc(field.name)}</div><div class="value ${kind}">${kind==='field-select'?`${esc(display)}${icon}`:`${icon}${esc(display)}`}</div></div>`;
    }).join('')}</div>${actions.length?`<div class="inventory-actions">${actions.map(action=>`<button class="secondary small" type="button" disabled title="ยังไม่ยืนยันสิทธิ์และพฤติกรรม">${esc(action.name)}</button>`).join('')}</div>`:''}</section>`;
  };
  const customerValues={'คำนำหน้า':'นาย','ชื่อ':'ณั******','สกุล':'เก******','ประเภทเอกสารระบุตัวตน':'บัตรประชาชน','เลขที่บัตรประชาชน':'110******8623','ผลการตรวจสอบ':'รูปแบบถูกต้อง','ข้อมูล App ซ้ำ':'ซ้ำ (2 app)','เลขที่ Passport':'—','เลขที่บัตรข้าราชการ':'-','วันเกิด':'02/06/2529','อายุเมื่อสมัคร':'29 ปี 6 เดือน 30 วัน','อาชีพ':'พนักงานบริษัท','ระดับอาชีพ':'พนักงานทั่วไป','สถานภาพสมรส':'โสด','หมู่โลหิต':'B','เพศ':'ชาย','น้ำหนัก':'65 กก.','ส่วนสูง':'168 ซม.','โทรศัพท์บ้าน':'025****398','โทรศัพท์ที่ทำงาน':'-','โทรศัพท์มือถือ':'081****623','Email':'-'};
  const customerIdAddress={'ที่อยู่ เลขที่':'**/***','หมู่บ้าน':'-','หมู่':'5','ชั้น':'-','ซอย':'-','ถนน':'แจ้งวัฒนะ','จังหวัด':'นนทบุรี','อำเภอ':'ปากเกร็ด','ตำบล':'บางตลาด','รหัสไปรษณีย์':'11120','เบอร์โทรศัพท์ (1)':'081****623','เบอร์โทรศัพท์ (2)':'-'};
  const payerValues={'ความสัมพันธ์':'เป็นบุคคลเดียวกันกับผู้เอาประกัน','ประเภทเอกสารระบุตัวตน':'บัตรประชาชน','เลขที่บัตรประชาชน':'110******8623','เลขที่ Passport':'—','เลขที่บัตรข้าราชการ':'-','คำนำหน้า':'นาย','ชื่อ':'ณั******','สกุล':'เก******','อาชีพ':'พนักงานบริษัท','ระดับอาชีพ':'พนักงานทั่วไป','ประเภทหน่วยงาน':'-','Email':'-','เบอร์โทร':'081****623'};
  const payerContactAddress={'ชื่อสถานที่':'-','ที่อยู่ เลขที่':'**/***','หมู่บ้าน':'กฤษดานคร','หมู่':'5','ชั้น':'-','ซอย':'ราชพฤกษ์ 25','ถนน':'แจ้งวัฒนะ','จังหวัด':'นนทบุรี','อำเภอ':'ปากเกร็ด','ตำบล':'บางตลาด','รหัสไปรษณีย์':'11120','เบอร์โทรศัพท์ (1)':'081****623','เบอร์โทรศัพท์ (2)':'-'};
  const payerWorkAddress={'จังหวัด':'เชียงราย','อำเภอ':'เมืองเชียงราย','ตำบล':'ริมกก','รหัสไปรษณีย์':'57100','มีหน่วยงาน เช่น โรงเรียน/อบต./เทศบาล/บริษัท เป็นต้น':'เลือก','ชื่อหน่วยงาน':'154909:บริษัท มาตรฐาน ไอ.เอส.ซี. จำกัด','ที่อยู่ เลขที่':'-','หมู่บ้าน':'-','หมู่':'-','ชั้น':'-','ซอย':'-','ถนน':'-','เบอร์โทรศัพท์ (1)':'-','เบอร์โทรศัพท์ (2)':'-'};
  renderers.contact=()=>`<h2>ข้อมูลลูกค้า</h2><p class="tab-intro">ข้อมูลที่เห็นในภาพแสดงเพื่ออ้างอิงการจัดวาง สิทธิ์แก้ไขและค่าเริ่มต้นรอยืนยัน</p>${inventorySection(2,'ข้อมูลลูกค้า',customerValues,'ข้อมูลลูกค้า')}<div class="mini-tabs" role="tablist" aria-label="ประเภทที่อยู่ผู้เอาประกัน"><button type="button" class="mini-tab active" data-address="id">ที่อยู่ตามบัตรประชาชนของผู้เอาประกัน</button><button type="button" class="mini-tab" data-address="work">ที่อยู่ที่ทำงานของผู้เอาประกัน</button><button type="button" class="mini-tab" data-address="mail">ที่อยู่ที่สามารถติดต่อได้ (ที่อยู่ที่ส่งเอกสาร) ของผู้เอาประกัน</button></div><div id="customer-address">${inventorySection(2,'ที่อยู่ตามบัตรประชาชน',customerIdAddress,'ที่อยู่ตามบัตรประชาชนของผู้เอาประกัน')}</div>`;
  renderers.beneficiary=()=>`<h2>ข้อมูลผู้ชำระเบี้ย/ผู้รับผลประโยชน์</h2><p class="tab-intro">ฟิลด์ตาม Excel; ค่าจากภาพตัวอย่างของแท็บนี้</p>${inventorySection(3,'ผู้ชำระเบี้ย',payerValues,'ผู้ชำระเบี้ย')}${inventorySection(3,'ที่อยู่ที่ติดต่อได้',payerContactAddress,'ที่อยู่ที่ติดต่อได้')}${inventorySection(3,'ที่อยู่ที่ทำงาน',payerWorkAddress,'ที่อยู่ที่ทำงาน')}<section class="subcard inventory-section"><h3>ผู้รับผลประโยชน์</h3>${table(['คำนำหน้าชื่อ','ชื่อ','สกุล','เบอร์โทรศัพท์','ความสัมพันธ์','ส่วนแบ่ง'],[['นาง','ไ******','เก******','089****058','มารดา','50'],['นาย','เก***','เก******','089****577','บิดา','50']],{detail:true,actionIndex:0,actionLabel:'เลือก',minWidth:680})}</section>`;
  renderers.check=()=>{
    const documentReviews=[
      ['ผลการตรวจเอกสาร / ข้อ 1',{'สำเนาบัตรประชาชน (ผู้เอาประกัน)':'มี','ผลการพิจารณา':'ผ่าน','เป็นการแถลงเท็จ':'ไม่เลือก','หมายเหตุ':'—'}],
      ['ผลการตรวจเอกสาร / ข้อ 2',{'สำเนาบัญชีธนาคาร':'มี','ผลการพิจารณา':'ผ่าน','เป็นการแถลงเท็จ':'ไม่เลือก','หมายเหตุ':'—'}],
      ['ผลการตรวจเอกสาร / ข้อ 3',{'ความถูกต้องของใบสมัคร':'ถูกต้อง','ผลการพิจารณา':'ผ่าน','เป็นการแถลงเท็จ':'ไม่เลือก','หมายเหตุ':'—'}],
      ['ผลการตรวจเอกสาร / ข้อ 4',{'ความถูกต้องของใบเสร็จ / แผน':'ไม่ถูกต้อง','ผลการพิจารณา':'ผ่าน','เป็นการแถลงเท็จ':'ไม่เลือก','หมายเหตุ':'โอนเงินเข้าบัญชี'}]
    ];
    return `<h2>ผลการตรวจเอกสาร</h2>${documentReviews.map(([section,values],index)=>inventorySection(8,section,values,`${index+1}) ${section.split(' / ')[1]}`)).join('')}<div class="keyline"></div><h2>ข้อมูลด้านสุขภาพ</h2>${inventorySection(8,'ข้อมูลสุขภาพ / ข้อ 1',{'ท่านเคยเข้ารับการรักษาด้วยโรคหรือสาเหตุอะไร':'–','รายละเอียดประกอบการพิจารณา':'–'},'1) ท่านเคยเข้ารับการรักษาด้วยโรคหรือสาเหตุอะไร')}${inventorySection(8,'ข้อมูลสุขภาพ / ข้อ 2',{'เข้ารับการรักษาเมื่อไหร่ / ที่ไหน / อย่างไร':'–','รายละเอียดประกอบการพิจารณา':'–'},'2) เข้ารับการรักษาเมื่อไหร่ / ที่ไหน / อย่างไร')}`;
  };
  tabRoot.innerHTML=`<div class="tabs" role="tablist" aria-label="หมวดข้อมูล">${tabButtons.map((t,i)=>`<button type="button" class="tab" role="tab" id="tab-${esc(t.dataset.tab)}" aria-controls="panel-data" aria-selected="${i===0}" tabindex="${i===0?0:-1}" data-tab="${esc(t.dataset.tab)}">${esc(titleMap[t.dataset.tab])}</button>`).join('')}</div><p class="source-discrepancy">ข้อมูลตัวอย่างของแต่ละแท็บอ้างอิงจากภาพแยกกัน ค่าและระเบียนที่ต่างกันไม่ได้ถูกรวมเป็นกรมธรรม์เดียว</p><div class="tab-panel" id="panel-data" role="tabpanel" aria-labelledby="tab-claims"></div>`;
  const panel=tabRoot.querySelector('#panel-data');const tabs=[...tabRoot.querySelectorAll('[role="tab"]')];let active='claims';
  function show(tab){active=tab.dataset.tab;tabs.forEach(t=>{const selected=t===tab;t.setAttribute('aria-selected',String(selected));t.tabIndex=selected?0:-1;});panel.setAttribute('aria-labelledby',tab.id);panel.innerHTML=renderers[active]();tab.focus({preventScroll:true});}
  tabs.forEach((tab,index)=>{tab.addEventListener('click',()=>show(tab));tab.addEventListener('keydown',e=>{if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(index+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;show(tabs[next]);tabs[next].scrollIntoView({block:'nearest',inline:'nearest'});});});
  function detailDialog(headers,row){let dialog=document.querySelector('#record-dialog');if(!dialog){dialog=document.createElement('dialog');dialog.id='record-dialog';document.body.append(dialog);}dialog.innerHTML=`<div class="modal"><h2>รายละเอียดรายการ</h2><div class="detail-modal-grid">${headers.map((h,i)=>`<div class="detail"><div class="label">${esc(h)}</div><div class="value">${blank(row[i])}</div></div>`).join('')}</div><div class="modal-actions"><button type="button" class="primary" id="record-close">ปิด</button></div></div>`;dialog.querySelector('#record-close').addEventListener('click',()=>dialog.close());dialog.showModal();}
  panel.addEventListener('click',e=>{const target=e.target.closest('button');if(!target)return;
    if(target.dataset.detail!==undefined){const tableEl=target.closest('table');const actionIndex=[...target.closest('tr').children].indexOf(target.closest('[data-action-cell]'));const heads=[...tableEl.querySelectorAll('thead th')].filter((_,i)=>i!==actionIndex).map(th=>th.textContent);const row=[...target.closest('tr').querySelectorAll('td')].filter(td=>!td.hasAttribute('data-action-cell')).map(td=>td.textContent.trim()==='—'?'':td.textContent.trim());detailDialog(heads,row);return;}
    if(target.dataset.address){panel.querySelectorAll('[data-address]').forEach(b=>b.classList.toggle('active',b===target));const modes={id:['ที่อยู่ตามบัตรประชาชน','ที่อยู่ตามบัตรประชาชนของผู้เอาประกัน',customerIdAddress],work:['ที่อยู่ที่ทำงานของผู้เอาประกัน','ที่อยู่ที่ทำงานของผู้เอาประกัน',{}],mail:['ที่อยู่ที่สามารถติดต่อได้ (ที่อยู่ที่ส่งเอกสาร) ของผู้เอาประกัน','ที่อยู่ที่สามารถติดต่อได้ (ที่อยู่ที่ส่งเอกสาร) ของผู้เอาประกัน',{}]};const [section,title,data]=modes[target.dataset.address];panel.querySelector('#customer-address').innerHTML=inventorySection(2,section,data,title);return;}
    if(target.dataset.call){panel.querySelectorAll('[data-call]').forEach(b=>b.classList.toggle('active',b===target));panel.querySelector('#call-content').innerHTML=target.dataset.call==='in'?`<h3>รายการโทรเข้า</h3>${table(['รหัส','วันที่โทร','ประเภทการโทร','ผู้โทร','รายละเอียด'],records.calls,{minWidth:700})}`:'<div class="empty-block"><strong>ประวัติการโทรออก</strong>ภาพอ้างอิงไม่แสดงข้อมูลในแท็บนี้</div>';return;}
    if(target.dataset.action==='loss'){showToast('ภาพไม่มีค่า Loss และสูตรคำนวณสำหรับต้นแบบ');return;}
    if(target.dataset.action==='refresh'){showToast('แสดงข้อมูลเอกสารตามภาพอ้างอิงแล้ว');return;}
    if(target.id==='note-clear'){panel.querySelector('#note-text').value='';return;}
    if(target.id==='note-add'){const input=panel.querySelector('#note-text');const value=input.value.trim();if(!value){input.focus();return;}records.notes.push(['ตัวอย่างในหน้านี้','','','ทั่วไป',value,'']);input.value='';const filter=panel.querySelector('#note-filter');const filtered=filter.value==='all'?records.notes:records.notes.filter(row=>row[3].includes(filter.value));panel.querySelector('#notes-table').innerHTML=table(['Code','ชื่อ','วันที่บันทึก','ประเภทบันทึก','ข้อความ','รหัสเคลม'],filtered,{detail:true,actionIndex:0,actionLabel:'เลือก',minWidth:1120});showToast('เพิ่มบันทึกบนหน้าจอแล้ว');}
  });
  panel.addEventListener('change',e=>{if(e.target.id==='claim-sort-new'){const rows=[...records.claims];if(e.target.value==='asc')rows.reverse();panel.querySelector('#claims-table').innerHTML=table(['Code','ประเภทการเคลม','สถานพยาบาล','ChiefComplain','การวินิจฉัย (Diagnosis)','วันที่เข้า รพ.','วันที่ออก รพ.','Status','ยอดเบิก','จ่ายจริง','ค่าชดเชย','ครั้งที่ OPD','เคลมต่อเนื่องจาก'],rows,{detail:true,actionIndex:11,minWidth:1680});}if(e.target.id==='note-filter'){const rows=e.target.value==='all'?records.notes:records.notes.filter(row=>row[3].includes(e.target.value));panel.querySelector('#notes-table').innerHTML=table(['Code','ชื่อ','วันที่บันทึก','ประเภทบันทึก','ข้อความ','รหัสเคลม'],rows,{detail:true,actionIndex:0,actionLabel:'เลือก',minWidth:1120});}});
  function showToast(message){const toast=document.querySelector('#toast');toast.textContent=message;toast.classList.remove('hidden');clearTimeout(window.__tabsToast);window.__tabsToast=setTimeout(()=>toast.classList.add('hidden'),3500);}
  panel.innerHTML=renderClaims();
})();
