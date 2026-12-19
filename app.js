// ===== Barcha yozuvlar usı jerde / Barcha yozuvlar shu yerda =====
const D={
kaa:{
  title:"Ustaz: Begis Joldasbaev",
  install:"Telefonǵa ornatıw",
  ios:"iPhone: Safari'de «Bólisiw» → «Bas ekranǵa qosıw» dı basıń.",
  noConfig:"Sozlanbaǵan: config.js faylına Supabase mánzili hám kilitin kiritiń.",
  noNet:"Internetti tekserip, betti jańalań.",
  err:"Qátelik: ",
  reg:"Dizimnen ótiw", login:"Kiriw", logout:"Shıǵıw", haveAcc:"Akkauntım bar",
  fullName:"Atı-familiyańız", pass:"Parol (keminde 8 belgi)",
  checkMail:"Emailińizge kelgen siltemeni basıń, soń kiriń.",
  emailUsed:"Bul email dizimnen ótken. Kiriw bólimine ótiń.",
  profileFail:"Profil júklenbedi: ",
  hello:"Sálem, ",
  subLeft:n=>`Jazılıw: ${n} kún qaldı`,
  subOff:"Jazılıw aktiv emes. Tólem chegin ustazǵa Telegramnan jiberiń.",
  back:"Artqa",
  soon:"Videolar tez arada qosıladı.",
  vName:"Video atı", vLink:"YouTube siltemesi", vWord:"Video",
  save:"Saqlaw", saved:"Saqlandı.",
  badLink:p=>`Video ${p}: silteme qáte.`,
  students:"Oqıwshılar",
  active:"Aktiv", inactive:"Aktiv emes", ends7:"7 kún ishinde pitedi",
  search:"Atı yamasa email boyınsha izlew",
  none:"Hesh kim tabılmadı.",
  act30:"30 kúnge aktivlestiriw",
  ask30:n=>`${n}: jazılıwdı 30 kúnge uzaytırasız ba?`,
  close:"Jabıw",
  askClose:n=>`${n}: jazılıwdı házir jabasız ba?`,
  activeLeft:(d,x)=>`Aktiv: ${d} kún qaldı (${x} shekem)`,
  endedOn:x=>`Aktiv emes (${x} de pitken)`,
  unpaid:"Aktiv emes (tólem qılınbaǵan)",
  noName:"(atısız)",
  topics:"Temalar",
  hiddenTxt:"Jasırın: oqıwshılar kórmeydi", visibleTxt:"Kórinedi",
  hide:"Jasırıw", showT:"Kórsetiw", unchanged:"ózgermedi",
  videos:"Videolar",
  csvBtn:"Excel (CSV) júklep alıw",
  csvHead:["Atı-familiyası","Email","Dizimnen ótken","Jazılıw pitedi","Jaǵdayı","Qalǵan kún"],
  csvOn:"Aktiv", csvOff:"Aktiv emes",
  addTopic:"Jańa tema qosıw", tNum:"Tema nomeri (mısalı: 3)", tNameKaa:"Tema atı (qaraqalpaqsha)", tNameUz:"Tema atı (oʻzbekcha)", add:"Qosıw",
  badTopic:"Tema nomeri (1-99) hám atın jazıń.",
  edit:"Ózgertiw", del:"Óshiriw",
  askDel:n=>`«${n}» temasın óshiresiz be? Usı temanıń videoları da óshedi.`,
  delStu:"Oqıwshını óshiriw",
  askDelStu:n=>`${n}: oqıwshını pútkilley óshiresiz be? Qayta tiklap bolmaydı.`,
  night:"Túngi rejim", day:"Kúndizgi rejim", sub:"Jazılıw", daysWord:" kún",
  wTitle:"Milliy sertifikat: matematikadan tayarlıq",
  wText:"Qısqasha video menen tanısıń, soń dizimnen ótiń.",
  introSoon:"Tanıstırıw videosı tez arada qosıladı.",
  gradeQ:"Qaysı darajanı almaqshısız?",
  gradeHint:"Maqset qoysańız, nátiyjeńiz hámme waqıt sonıń menen salıstırıladı.",
  gradeBest:"Eń joqarı",
  examQ:"Qashan tapsırmaqshısız?",
  examHint:"Sanalar agentlik járiyalaǵan kestege tiykarlanǵan, ózgeriwi múmkin.",
  regionQ:"Qaysı aymaqta jasaysız?",
  districtQ:"Qaysı rayon yamasa qalada?",
  heardQ:"Kurs haqqında qayerden esittińiz?",
  hFriend:"Dos yamasa tanıs", hSchool:"Mektep yamasa oqıw orayı", hOther:"Basqa",
  contactsQ:"Sońǵı qádem: mǵlıwmatlarıńız",
  phoneMine:"Óz telefon nomerińiz", phoneParent:"Úydegilerdiń telefon nomeri",
  consent:"Nomerlerimniń oqıw barısı boyınsha baylanıs ushın paydalanılıwına razıman.",
  phoneBad:"Telefon nomeri 9 cifrdan ibarat bolıwı kerek.",
  passShort:"Parol keminde 8 belgi bolsın.",
  needConsent:"Razılıq belgisin qoyıń.", needName:"Atı-familiyańızdı jazıń.",
  introTitle:"Kurs haqqında video", introHint:"Dizimnen ótiwden aldın kórsetiledi.",
  gradeL:"Daraje", examL:"Imtihan", heardL:"Qayerden bildi", parentL:"Úydegiler",
  etTitle:"Kirisiw testi", etInfo:"30 soraw · 1 saat 10 minut · ótiw bali 60%",
  etWhy:"Test bilim dárejeńizdi anıqlaydı. Testti baslaǵannan keyin waqıt toqtamaydı.",
  etNow:"Házir isleymen", etLater:"Keyinirek", etStart:"Testti baslaw", etContinue:"Dawam etiw",
  etLeft:"Qalǵan waqıt", etNone:"Testti áli tapsırmadıńız", etOpen:"Test dawam etpekte",
  etPass:"Tábrik, testten óttińiz!", etFail:"Bul gezde ótpedińiz. Tayarlanıp, qayta tapsırıń.",
  etRetry:x=>`Qayta tapsırıw: ${x} den keyin`,
  etNoQ:"Test sorawları áli tayın emes. Keyinirek urınıp kóriń.",
  etScore:(c,t)=>`${c} / ${t} (${t?Math.round(c*100/t):0}%)`,
  qOf:(i,n)=>`${i} / ${n}`, prev:"Aldınǵı", next:"Keyingi", finish:"Juwmaqlaw",
  askFinish:n=>`${n} soraw juwapsız qaldı. Juwmaqlaysız ba?`, askFinish0:"Testti juwmaqlaysız ba?",
  timeUp:"Waqıt pitti. Test jiberildi.", toCab:"Kabinetke", byTopic:"Temalar boyınsha",
  fAll:"Barlıǵı", fPass:"Ótti", fFail:"Ótpedi", fNone:"Tapsırmaǵan",
  etLineNone:"Kirisiw testi: tapsırmaǵan", etLineOpen:"Kirisiw testi: islep atır",
  etLineDone:(c,t,p)=>`${p?'✓':'✗'} Kirisiw testi: ${c}/${t}`,
  call:"Qońıraw", tg:"Telegram", callParent:"Úydegilerge qońıraw",
  qTitle:"Sorawlar", qFile:"Excel yamasa CSV fayl", qFormat:"Baǵanalar: tema, soraw, A, B, C, D, juwap (A-D)",
  qFound:n=>`${n} soraw tabıldı`, qUpload:"Júklew", qUploaded:n=>`${n} soraw júklendi.`,
  qBad:(n,w)=>`${n}-qator: ${w}`, qW1:"tema nomeri qáte yamasa joq", qW2:"juwap A-D bolıwı kerek", qW3:"soraw yamasa variant bos",
  qDel:"Óshiriw", qAskDel:n=>`${n}-tema sorawların pútkilley óshiresiz be?`, qCount:n=>`${n} soraw`
},
uz:{
  title:"Ustoz: Begis Joldasbaev",
  install:"Telefonga oʻrnatish",
  ios:"iPhone: Safariʼda «Ulashish» → «Bosh ekranga qoʻshish» ni bosing.",
  noConfig:"Sozlanmagan: config.js fayliga Supabase manzili va kalitini kiriting.",
  noNet:"Internetni tekshirib, sahifani yangilang.",
  err:"Xatolik: ",
  reg:"Roʻyxatdan oʻtish", login:"Kirish", logout:"Chiqish", haveAcc:"Akkauntim bor",
  fullName:"Ism-familiyangiz", pass:"Parol (kamida 8 belgi)",
  checkMail:"Emailingizga kelgan havolani bosing, keyin kiring.",
  emailUsed:"Bu email roʻyxatdan oʻtgan. Kirish boʻlimiga oʻting.",
  profileFail:"Profil yuklanmadi: ",
  hello:"Salom, ",
  subLeft:n=>`Obuna: ${n} kun qoldi`,
  subOff:"Obuna faol emas. Toʻlov chekini ustozga Telegramdan yuboring.",
  back:"Orqaga",
  soon:"Videolar tez orada qoʻshiladi.",
  vName:"Video nomi", vLink:"YouTube havolasi", vWord:"Video",
  save:"Saqlash", saved:"Saqlandi.",
  badLink:p=>`Video ${p}: havola notoʻgʻri.`,
  students:"Oʻquvchilar",
  active:"Faol", inactive:"Faol emas", ends7:"7 kun ichida tugaydi",
  search:"Ism yoki email boʻyicha qidirish",
  none:"Hech kim topilmadi.",
  act30:"30 kunga faollashtirish",
  ask30:n=>`${n}: obunani 30 kunga uzaytirasizmi?`,
  close:"Yopish",
  askClose:n=>`${n}: obunani hozir yopasizmi?`,
  activeLeft:(d,x)=>`Faol: ${d} kun qoldi (${x} gacha)`,
  endedOn:x=>`Faol emas (${x} da tugagan)`,
  unpaid:"Faol emas (toʻlov qilinmagan)",
  noName:"(ismsiz)",
  topics:"Mavzular",
  hiddenTxt:"Yashirin: oʻquvchilar koʻrmaydi", visibleTxt:"Koʻrinadi",
  hide:"Yashirish", showT:"Koʻrsatish", unchanged:"oʻzgarmadi",
  videos:"Videolar",
  csvBtn:"Excel (CSV) yuklab olish",
  csvHead:["Ism-familiya","Email","Roʻyxatdan oʻtgan","Obuna tugaydi","Holati","Qolgan kun"],
  csvOn:"Faol", csvOff:"Faol emas",
  addTopic:"Yangi mavzu qoʻshish", tNum:"Mavzu raqami (masalan: 3)", tNameKaa:"Mavzu nomi (qoraqalpoqcha)", tNameUz:"Mavzu nomi (oʻzbekcha)", add:"Qoʻshish",
  badTopic:"Mavzu raqami (1-99) va nomini yozing.",
  edit:"Oʻzgartirish", del:"Oʻchirish",
  askDel:n=>`«${n}» mavzusini oʻchirasizmi? Bu mavzuning videolari ham oʻchadi.`,
  delStu:"Oʻquvchini oʻchirish",
  askDelStu:n=>`${n}: oʻquvchini butunlay oʻchirasizmi? Qayta tiklab boʻlmaydi.`,
  night:"Tungi rejim", day:"Kunduzgi rejim", sub:"Obuna", daysWord:" kun",
  wTitle:"Milliy sertifikat: matematikadan tayyorgarlik",
  wText:"Qisqa video bilan tanishing, soʻng roʻyxatdan oʻting.",
  introSoon:"Tanishuv videosi tez orada qoʻshiladi.",
  gradeQ:"Qaysi darajani olmoqchisiz?",
  gradeHint:"Maqsad qoʻysangiz, natijangiz doim shunga nisbatan koʻrsatiladi.",
  gradeBest:"Eng yuqori",
  examQ:"Qachon topshirmoqchisiz?",
  examHint:"Sanalar agentlik eʼlon qilgan jadvalga asoslangan, oʻzgarishi mumkin.",
  regionQ:"Qaysi viloyatda yashaysiz?",
  districtQ:"Qaysi tuman yoki shaharda?",
  heardQ:"Kurs haqida qayerdan eshitdingiz?",
  hFriend:"Doʻst yoki tanish", hSchool:"Maktab yoki oʻquv markazi", hOther:"Boshqa",
  contactsQ:"Soʻnggi qadam: maʼlumotlaringiz",
  phoneMine:"Oʻz telefon raqamingiz", phoneParent:"Uydagilarning telefon raqami",
  consent:"Raqamlarim oʻquv jarayoni boʻyicha bogʻlanish uchun ishlatilishiga roziman.",
  phoneBad:"Telefon raqami 9 ta raqamdan iborat boʻlishi kerak.",
  passShort:"Parol kamida 8 belgi boʻlsin.",
  needConsent:"Rozilik belgisini qoʻying.", needName:"Ism-familiyangizni yozing.",
  introTitle:"Kurs haqida video", introHint:"Roʻyxatdan oʻtishdan oldin koʻrsatiladi.",
  gradeL:"Daraja", examL:"Imtihon", heardL:"Qayerdan bilgan", parentL:"Uydagilar",
  etTitle:"Kirish testi", etInfo:"30 ta savol · 1 soat 10 daqiqa · oʻtish bali 60%",
  etWhy:"Test bilim darajangizni aniqlaydi. Test boshlangach vaqt toʻxtamaydi.",
  etNow:"Hozir ishlayman", etLater:"Keyinroq", etStart:"Testni boshlash", etContinue:"Davom etish",
  etLeft:"Qolgan vaqt", etNone:"Testni hali topshirmadingiz", etOpen:"Test davom etmoqda",
  etPass:"Tabriklaymiz, testdan oʻtdingiz!", etFail:"Bu safar oʻtmadingiz. Tayyorlanib, qayta topshiring.",
  etRetry:x=>`Qayta topshirish: ${x} dan keyin`,
  etNoQ:"Test savollari hali tayyor emas. Keyinroq urinib koʻring.",
  etScore:(c,t)=>`${c} / ${t} (${t?Math.round(c*100/t):0}%)`,
  qOf:(i,n)=>`${i} / ${n}`, prev:"Oldingi", next:"Keyingi", finish:"Yakunlash",
  askFinish:n=>`${n} ta savol javobsiz qoldi. Yakunlaysizmi?`, askFinish0:"Testni yakunlaysizmi?",
  timeUp:"Vaqt tugadi. Test yuborildi.", toCab:"Kabinetga", byTopic:"Mavzular boʻyicha",
  fAll:"Hammasi", fPass:"Oʻtdi", fFail:"Oʻtmadi", fNone:"Topshirmagan",
  etLineNone:"Kirish testi: topshirmagan", etLineOpen:"Kirish testi: ishlayapti",
  etLineDone:(c,t,p)=>`${p?'✓':'✗'} Kirish testi: ${c}/${t}`,
  call:"Qoʻngʻiroq", tg:"Telegram", callParent:"Uydagilarga qoʻngʻiroq",
  qTitle:"Savollar", qFile:"Excel yoki CSV fayl", qFormat:"Ustunlar: mavzu, savol, A, B, C, D, javob (A-D)",
  qFound:n=>`${n} ta savol topildi`, qUpload:"Yuklash", qUploaded:n=>`${n} ta savol yuklandi.`,
  qBad:(n,w)=>`${n}-qator: ${w}`, qW1:"mavzu raqami notoʻgʻri yoki yoʻq", qW2:"javob A-D boʻlishi kerak", qW3:"savol yoki variant boʻsh",
  qDel:"Oʻchirish", qAskDel:n=>`${n}-mavzu savollarini butunlay oʻchirasizmi?`, qCount:n=>`${n} ta savol`
}};
let L=null;try{L=localStorage.getItem('lang');}catch(e){}
if(L!=='kaa'&&L!=='uz') L=null;
const T=new Proxy({},{get:(_,k)=>D[L||'kaa'][k]});

// ===== Hududlar (viloyat va tumanlar) =====
const REG=[
{c:'qr',uz:'Qoraqalpogʻiston Respublikasi',kaa:'Qaraqalpaqstan Respublikası',d:['Nukus shahri','Amudaryo','Beruniy','Boʻzatov','Chimboy','Ellikqalʼa','Kegeyli','Moʻynoq','Nukus tumani','Qanlikoʻl','Qoraoʻzak','Qoʻngʻirot','Shumanay','Taxiatosh shahri','Taxtakoʻpir','Toʻrtkoʻl','Xoʻjayli']},
{c:'tsh',uz:'Toshkent shahri',kaa:'Tashkent qalası',d:['Bektemir','Chilonzor','Mirobod','Mirzo Ulugʻbek','Olmazor','Sergeli','Shayxontohur','Uchtepa','Yakkasaroy','Yashnobod','Yunusobod','Yangihayot']},
{c:'tv',uz:'Toshkent viloyati',kaa:'Tashkent wálayatı',d:['Nurafshon shahri','Angren shahri','Bekobod shahri','Chirchiq shahri','Olmaliq shahri','Ohangaron shahri','Yangiyoʻl shahri','Bekobod tumani','Boʻka','Boʻstonliq','Chinoz','Qibray','Ohangaron tumani','Oqqoʻrgʻon','Parkent','Piskent','Quyi Chirchiq','Oʻrta Chirchiq','Yangiyoʻl tumani','Yuqori Chirchiq','Zangiota','Toshkent tumani']},
{c:'and',uz:'Andijon',kaa:'Andijan',d:['Andijon shahri','Xonobod shahri','Andijon tumani','Asaka','Baliqchi','Boʻz','Buloqboshi','Izboskan','Jalaquduq','Marhamat','Oltinkoʻl','Paxtaobod','Qoʻrgʻontepa','Shahrixon','Ulugʻnor','Xoʻjaobod']},
{c:'bux',uz:'Buxoro',kaa:'Buxara',d:['Buxoro shahri','Kogon shahri','Buxoro tumani','Gʻijduvon','Jondor','Kogon tumani','Olot','Peshku','Qorakoʻl','Qorovulbozor','Romitan','Shofirkon','Vobkent']},
{c:'far',uz:'Fargʻona',kaa:'Ferǵana',d:['Fargʻona shahri','Margʻilon shahri','Qoʻqon shahri','Quvasoy shahri','Beshariq','Bogʻdod','Buvayda','Dangʻara','Fargʻona tumani','Furqat','Oltiariq','Oʻzbekiston','Qoʻshtepa','Quva','Rishton','Soʻx','Toshloq','Uchkoʻprik','Yozyovon']},
{c:'jiz',uz:'Jizzax',kaa:'Jizzaq',d:['Jizzax shahri','Arnasoy','Baxmal','Doʻstlik','Forish','Gʻallaorol','Mirzachoʻl','Paxtakor','Sharof Rashidov','Yangiobod','Zafarobod','Zarbdor','Zomin']},
{c:'xor',uz:'Xorazm',kaa:'Xorezm',d:['Urganch shahri','Xiva shahri','Bogʻot','Gurlan','Qoʻshkoʻpir','Shovot','Tuproqqalʼa','Urganch tumani','Xazorasp','Xiva tumani','Xonqa','Yangiariq','Yangibozor']},
{c:'nam',uz:'Namangan',kaa:'Namangan',d:['Namangan shahri','Chortoq','Chust','Davlatobod','Kosonsoy','Mingbuloq','Namangan tumani','Norin','Pop','Toʻraqoʻrgʻon','Uchqoʻrgʻon','Uychi','Yangiqoʻrgʻon']},
{c:'nav',uz:'Navoiy',kaa:'Nawayı',d:['Navoiy shahri','Zarafshon shahri','Karmana','Konimex','Navbahor','Nurota','Qiziltepa','Tomdi','Uchquduq','Xatirchi','Yangirabot']},
{c:'qq',uz:'Qashqadaryo',kaa:'Qashqadárya',d:['Qarshi shahri','Shahrisabz shahri','Chiroqchi','Dehqonobod','Gʻuzor','Kasbi','Kitob','Koson','Koʻkdala','Mirishkor','Muborak','Nishon','Qamashi','Qarshi tumani','Shahrisabz tumani','Yakkabogʻ']},
{c:'sam',uz:'Samarqand',kaa:'Samarqand',d:['Samarqand shahri','Kattaqoʻrgʻon shahri','Bulungʻur','Ishtixon','Jomboy','Kattaqoʻrgʻon tumani','Narpay','Nurobod','Oqdaryo','Pastdargʻom','Paxtachi','Payariq','Qoʻshrabot','Samarqand tumani','Toyloq','Urgut']},
{c:'sir',uz:'Sirdaryo',kaa:'Sırdárya',d:['Guliston shahri','Shirin shahri','Yangiyer shahri','Boyovut','Guliston tumani','Mirzaobod','Oqoltin','Sardoba','Sayxunobod','Sirdaryo tumani','Xovos']},
{c:'sur',uz:'Surxondaryo',kaa:'Sursxandárya',d:['Termiz shahri','Angor','Bandixon','Boysun','Denov','Jarqoʻrgʻon','Muzrabot','Oltinsoy','Qiziriq','Qumqoʻrgʻon','Sariosiyo','Sherobod','Shoʻrchi','Termiz tumani','Uzun']},
{c:'other',uz:'Boshqa davlat',kaa:'Basqa mámleket',d:[]}
];
const regionName=c=>{const r=REG.find(x=>x.c===c);return r?(L==='uz'?r.uz:r.kaa):'';};
const GR=['A+','A','B+','B','C+','C'];
const HEARD=()=>[['youtube','YouTube'],['telegram','Telegram'],['instagram','Instagram'],['tiktok','TikTok'],['friend',T.hFriend],['school',T.hSchool],['other',T.hOther]];
const heardName=c=>{const h=HEARD().find(x=>x[0]===c);return h?h[1]:'';};
const topicName=t=>(L==='uz'&&t.title_uz)?t.title_uz:t.title;

// ===== Asosiy yordamchilar =====
const $=s=>document.querySelector(s);
const root=document.documentElement;
function el(tag,props={},...kids){const n=Object.assign(document.createElement(tag),props);n.append(...kids);return n;}
function say(t){$('#msg').textContent=t||'';$('#msg').hidden=!t;}
const show=(...n)=>$('#view').replaceChildren(el('div',{style:'display:flex;flex-direction:column;gap:14px'},...n.filter(Boolean)));
function paintTheme(){const l=root.dataset.theme==='light';$('#theme').textContent=l?'☾':'☀';$('#theme').setAttribute('aria-label',l?T.night:T.day);const m=document.querySelector('meta[name=theme-color]');if(m)m.content=l?'#F1EFEA':'#0A0A0B';}
$('#theme').onclick=()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('theme',root.dataset.theme);}catch(e){}paintTheme();};
function applyStatic(){
  root.lang=L==='uz'?'uz':'kaa';
  document.querySelector('header small').textContent=T.title;
  $('#install').textContent=T.install;$('#ios').textContent=T.ios;
  $('#lang').textContent=L==='uz'?'UZ':'QQ';
  paintTheme();
}
function setLang(l){L=l;try{localStorage.setItem('lang',l);}catch(e){}applyStatic();say('');boot();}
$('#lang').onclick=()=>setLang(L==='uz'?'kaa':'uz');
applyStatic();
const tile=(cls,k,v)=>el('div',{className:'tl '+cls},el('span',{className:'k',textContent:k}),el('span',{className:'v'},String(v)));
const pad=n=>String(n).padStart(2,'0');
const opt=(label,sub,sel,fn,big)=>{
  const b=el('button',{type:'button',className:'opt'+(sel?' on':'')+(big?' big':'')},el('span',{textContent:label}),...(sub?[el('small',{textContent:sub})]:[]));
  b.onclick=()=>{if(b.parentNode)b.parentNode.style.pointerEvents='none';b.classList.add('on');setTimeout(fn,220);};
  return b;
};
const showA=(...n)=>{show(...n);const w=$('#view').firstChild;if(w)w.classList.add('anim');};
const fmt=d=>{const x=new Date(d);return String(x.getDate()).padStart(2,'0')+'.'+String(x.getMonth()+1).padStart(2,'0')+'.'+x.getFullYear();};
const daysLeft=d=>d?Math.max(0,Math.ceil((new Date(d)-Date.now())/864e5)):0;
const ytId=u=>{u=(u||'').trim();if(!u)return '';if(/^[\w-]{11}$/.test(u))return u;
  try{const x=new URL(u);const h=x.hostname.replace(/^www\.|^m\./,'');let id='';
    if(h==='youtu.be')id=x.pathname.slice(1).split('/')[0];
    else if(h.endsWith('youtube.com'))id=x.searchParams.get('v')||((x.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)||[])[1]||'');
    return /^[\w-]{11}$/.test(id)?id:null;}catch{return null;}};
const ytFrame=(id,title)=>el('iframe',{src:`https://www.youtube-nocookie.com/embed/${id}?rel=0`,allow:'fullscreen; picture-in-picture',allowFullscreen:true,referrerPolicy:'strict-origin-when-cross-origin',title:title||'Video',style:'width:100%;aspect-ratio:16/9;border:0;border-radius:16px'});

let fresh=false,timerId=null;
const mmss=ms=>{const t=Math.max(0,Math.floor(ms/1000));return pad(Math.floor(t/60))+':'+pad(t%60);};
const fmtDT=iso=>{const x=new Date(iso);return pad(x.getDate())+'.'+pad(x.getMonth()+1)+' '+pad(x.getHours())+':'+pad(x.getMinutes());};
function math(n){if(window.renderMathInElement){try{renderMathInElement(n,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false});}catch(e){}}}

// PWA
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});
let prompt_;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt_=e;$('#install').hidden=false;});
$('#install').onclick=async()=>{await prompt_.prompt();$('#install').hidden=true;};
if(/iphone|ipad/i.test(navigator.userAgent)&&!navigator.standalone) $('#ios').hidden=false;

let db;
const logout=()=>el('button',{className:'ghost',textContent:T.logout,onclick:async()=>{await db.auth.signOut();boot();}});

// ===== Kirish =====
function langScreen(){
  showA(el('h2',{textContent:'Tildi tańlań · Tilni tanlang'}),
    el('div',{className:'ol'},opt('Qaraqalpaqsha','',false,()=>setLang('kaa')),opt('Oʻzbekcha','',false,()=>setLang('uz'))));
}
async function welcome(){
  say('');
  const r=await db.from('settings').select('value').eq('key','intro_video').maybeSingle();
  const id=r.data&&r.data.value;
  showA(el('h2',{textContent:T.wTitle}),el('span',{className:'muted',textContent:T.wText}),
    id?ytFrame(id,T.introTitle):el('div',{className:'card muted',textContent:T.introSoon}),
    el('button',{textContent:T.reg,onclick:()=>{R={};stepGrade();}}),
    el('button',{className:'ghost',textContent:T.login,onclick:loginView}));
}
function loginView(){
  say('');
  const mail=el('input',{type:'email',required:true,autocomplete:'email'});
  const pass=el('input',{type:'password',required:true,minLength:8,autocomplete:'current-password'});
  const go=el('button',{type:'submit',textContent:T.login});
  const form=el('form',{className:'card'},el('h2',{textContent:T.login}),el('label',{},'Email',mail),el('label',{},T.pass,pass),go);
  form.onsubmit=async e=>{
    e.preventDefault();go.disabled=true;say('');
    const {data,error}=await db.auth.signInWithPassword({email:mail.value.trim(),password:pass.value});
    go.disabled=false;
    if(error) return say(T.err+error.message);
    if(!data.session) return say(T.checkMail);
    home();
  };
  showA(form,el('button',{className:'ghost',textContent:T.reg,onclick:()=>{R={};stepGrade();}}),el('button',{className:'ghost',textContent:T.back,onclick:welcome}));
}

// ===== Ro'yxatdan o'tish (bosqichma-bosqich) =====
let R={};
const SEGS=5;
function bar(i,back){
  const d=el('div',{style:'display:flex;gap:6px;align-items:center'},
    el('button',{type:'button',className:'tg',textContent:'‹',onclick:back,'aria-label':T.back}),
    ...Array.from({length:SEGS},(_,k)=>el('i',{style:'flex:1;height:4px;border-radius:2px;background:var(--br);overflow:hidden'},
      el('span',{className:'sg'+(k<i?'':(k===i?' gr':' off'))}))));
  d.dataset.bar='1';return d;
}
function stepGrade(){
  say('');
  showA(bar(0,welcome),el('h2',{textContent:T.gradeQ}),el('span',{className:'muted',textContent:T.gradeHint}),
    el('div',{className:'og'},...GR.map(g=>opt(g,g==='A+'?T.gradeBest:'',R.grade===g,()=>{R.grade=g;stepExam();},true))));
}
const FALLBACK_EXAMS=[{code:'unknown',label_uz:'Hali bilmayman',label_kaa:'Ele bilmeymen',exam_from:null,exam_to:null}];
async function loadExams(){const r=await db.from('exam_dates').select('*').order('sort');return (r.data&&r.data.length)?r.data:FALLBACK_EXAMS;}
const examLabel=x=>L==='uz'?x.label_uz:x.label_kaa;
const examDates=x=>x.exam_from?`${fmt(x.exam_from).slice(0,5)} – ${fmt(x.exam_to||x.exam_from).slice(0,5)}`:'';
async function stepExam(){
  say('');
  const ex=await loadExams();
  showA(bar(1,stepGrade),el('h2',{textContent:T.examQ}),el('span',{className:'muted',textContent:T.examHint}),
    el('div',{className:'ol'},...ex.map(x=>opt(examLabel(x),examDates(x),R.exam===x.code,()=>{R.exam=x.code;stepRegion();}))));
}
function stepRegion(){
  say('');
  showA(bar(2,stepExam),el('h2',{textContent:T.regionQ}),
    el('div',{className:'og'},...REG.map(r=>opt(L==='uz'?r.uz:r.kaa,'',R.region===r.c,()=>{R.region=r.c;R.district='';(r.c==='other')?stepHeard():stepDistrict();}))));
}
function stepDistrict(){
  say('');
  const r=REG.find(x=>x.c===R.region);
  showA(bar(2,stepRegion),el('h2',{textContent:T.districtQ}),el('span',{className:'muted',textContent:L==='uz'?r.uz:r.kaa}),
    el('div',{className:'og'},...r.d.map(n=>opt(n,'',R.district===n,()=>{R.district=n;stepHeard();}))));
}
function stepHeard(){
  say('');
  showA(bar(3,()=>R.region==='other'?stepRegion():stepDistrict()),el('h2',{textContent:T.heardQ}),
    el('div',{className:'ol'},...HEARD().map(h=>opt(h[1],'',R.heard===h[0],()=>{R.heard=h[0];stepForm();}))));
}
const digits=v=>{let d=String(v).replace(/\D/g,'');if(d.length>9)d=d.slice(-9);return d;};
function phoneField(label){
  const i=el('input',{type:'tel',inputMode:'numeric',maxLength:14,placeholder:'90 123 45 67',autocomplete:'off'});
  i.oninput=()=>{i.value=digits(i.value);};
  return {i,node:el('label',{},label,el('div',{className:'ph'},el('b',{textContent:'+998'}),i))};
}
function stepForm(){
  say('');
  const name=el('input',{required:true,autocomplete:'name',maxLength:100});
  const p1=phoneField(T.phoneMine),p2=phoneField(T.phoneParent);
  const mail=el('input',{type:'email',required:true,autocomplete:'email'});
  const pass=el('input',{type:'password',required:true,minLength:8,autocomplete:'new-password'});
  const ck=el('input',{type:'checkbox'});
  const go=el('button',{type:'submit',textContent:T.reg});
  const form=el('form',{className:'card'},
    el('label',{},T.fullName,name),p1.node,p2.node,el('label',{},'Email',mail),el('label',{},T.pass,pass),
    el('label',{className:'ck'},ck,el('span',{textContent:T.consent})),go);
  form.onsubmit=async e=>{
    e.preventDefault();say('');
    if(!name.value.trim()) return say(T.needName);
    if(p1.i.value.length!==9||p2.i.value.length!==9) return say(T.phoneBad);
    if(pass.value.length<8) return say(T.passShort);
    if(!ck.checked) return say(T.needConsent);
    go.disabled=true;
    const {data,error}=await db.auth.signUp({email:mail.value.trim(),password:pass.value,options:{data:{
      full_name:name.value.trim(),lang:L||'kaa',target_grade:R.grade||'',exam_choice:R.exam||'',region:R.region||'',district:R.district||'',
      heard_from:R.heard||'',phone:'+998'+p1.i.value,parent_phone:'+998'+p2.i.value,consent:'true'}}});
    go.disabled=false;
    if(error) return say(/already|registered/i.test(error.message)?T.emailUsed:T.err+error.message);
    if(!data.session) return say(T.checkMail);
    fresh=true;home();
  };
  showA(bar(4,stepHeard),el('h2',{textContent:T.contactsQ}),form);
}

// ===== Bosh sahifa =====
async function boot(){
  const {data:{session}}=await db.auth.getSession();
  if(session) return home();
  if(!L) return langScreen();
  return welcome();
}
async function home(){
  const {data:{session}}=await db.auth.getSession();
  if(!session) return boot();
  const {data:me,error}=await db.from('profiles').select('*').eq('id',session.user.id).single();
  if(error){say(T.profileFail+error.message);return show(logout());}
  if(!L&&(me.lang==='kaa'||me.lang==='uz')){L=me.lang;applyStatic();}
  say('');
  if(fresh&&me.role==='student'){fresh=false;return entryIntro(me);}
  return me.role==='teacher'?teacher():student(me);
}

// ===== O'quvchi =====
function entryIntro(me){
  say('');
  showA(el('h2',{textContent:T.etTitle}),
    el('div',{className:'card'},el('strong',{textContent:T.etInfo}),el('span',{className:'muted',textContent:T.etWhy})),
    el('button',{textContent:T.etNow,onclick:()=>startTest(me)}),
    el('button',{className:'ghost',textContent:T.etLater,onclick:home}));
}
async function startTest(me){
  say('');
  const r=await db.rpc('start_entry_test');
  if(r.error){
    const m=r.error.message||'';
    const w=m.match(/WAIT:(\S+)/);
    if(w) say(T.etRetry(fmtDT(w[1])));
    else if(m.includes('EMPTY')) say(T.etNoQ);
    else say(T.err+m);
    return home();
  }
  runTest(me,r.data);
}
function runTest(me,data){
  clearInterval(timerId);
  const qs=data.questions||[];
  const key='ans_'+data.attempt_id;
  let ans={};try{ans=JSON.parse(localStorage.getItem(key)||'{}');}catch(e){}
  const offset=new Date(data.now)-Date.now(),deadline=new Date(data.deadline);
  let i=0,done=false;
  const tm=el('span',{className:'tm'});
  const tick=()=>{const r=deadline-(Date.now()+offset);tm.textContent=mmss(r);if(r<=0&&!done) finish(true);};
  const finish=async auto=>{
    if(done) return;done=true;clearInterval(timerId);say('');
    const r=await db.rpc('submit_entry_test',{attempt:data.attempt_id,ans});
    if(r.error){done=false;timerId=setInterval(tick,1000);return say(T.err+r.error.message);}
    try{localStorage.removeItem(key);}catch(e){}
    resultView(r.data,auto);
  };
  const draw=()=>{
    const q=qs[i];
    const body=(L==='kaa'&&q.body_kaa)?q.body_kaa:q.body;
    const opts=['a','b','c','d'].map(k=>{
      const K=k.toUpperCase();
      const b=el('button',{type:'button',className:'qo'+(ans[q.id]===K?' on':'')},el('b',{textContent:K}),el('span',{textContent:q[k]}));
      b.onclick=()=>{ans[q.id]=K;try{localStorage.setItem(key,JSON.stringify(ans));}catch(e){}draw();};
      return b;
    });
    const last=i===qs.length-1;
    const prev=el('button',{className:'ghost',textContent:T.prev,disabled:i===0,onclick:()=>{i--;draw();}});
    const next=el('button',{textContent:last?T.finish:T.next,onclick:()=>{
      if(!last){i++;draw();return;}
      const un=qs.filter(x=>!ans[x.id]).length;
      if(confirm(un?T.askFinish(un):T.askFinish0)) finish(false);
    }});
    const nav=el('div',{className:'qn'},...qs.map((x,k)=>{
      const b=el('button',{type:'button',textContent:String(k+1),className:k===i?'cu':(ans[x.id]?'dn':'')});
      b.onclick=()=>{i=k;draw();};return b;}));
    show(el('div',{style:'display:flex;justify-content:space-between;align-items:center'},
        el('strong',{textContent:T.qOf(i+1,qs.length)}),el('span',{className:'muted'},T.etLeft+': ',tm)),
      el('div',{className:'card'},el('div',{className:'qb',textContent:body})),
      ...opts,el('div',{style:'display:grid;grid-template-columns:1fr 1fr;gap:10px'},prev,next),nav);
    math($('#view'));
    tick();
  };
  timerId=setInterval(tick,1000);
  draw();
}
async function resultView(res,auto){
  const {data:topics}=await db.from('topics').select('*').order('number');
  if(auto) say(T.timeUp);
  const bt=res.by_topic||{};
  const rows=(topics||[]).filter(t=>bt[t.number]).map(t=>el('div',{className:'row'},
    el('span',{textContent:`${t.number}. ${topicName(t)}`}),el('span',{className:'pc',textContent:`${bt[t.number].c}/${bt[t.number].t}`})));
  showA(el('h2',{textContent:res.passed?T.etPass:T.etFail}),
    el('div',{className:'bn'},tile('a',T.etTitle,T.etScore(res.correct,res.total)),tile('',T.byTopic,rows.length)),
    ...rows,
    el('button',{textContent:T.toCab,onclick:home}));
}
async function entryCard(me){
  const r=await db.from('attempts').select('*').eq('user_id',me.id).eq('kind','entry').order('started_at',{ascending:false}).limit(1);
  const a=(r.data||[])[0];
  const kids=[el('strong',{textContent:T.etTitle})];
  if(a&&!a.submitted_at&&new Date(a.deadline)>new Date()){
    kids.push(el('span',{className:'muted',textContent:T.etOpen}),el('button',{textContent:T.etContinue,onclick:()=>startTest(me)}));
  }else if(a&&a.submitted_at){
    const next=new Date(new Date(a.submitted_at).getTime()+864e5);
    kids.push(el('span',{textContent:T.etScore(a.correct,a.total)}),
      el('span',{className:'muted',textContent:a.passed?T.etPass:T.etFail}));
    if(next>new Date()) kids.push(el('span',{className:'muted',textContent:T.etRetry(fmtDT(next))}));
    else kids.push(el('button',{textContent:T.etStart,onclick:()=>entryIntro(me)}));
  }else{
    kids.push(el('span',{className:'muted',textContent:T.etNone}),el('button',{textContent:T.etStart,onclick:()=>entryIntro(me)}));
  }
  return el('div',{className:'card'},...kids);
}
async function student(me){
  const [tp,ec]=await Promise.all([db.from('topics').select('*').order('number'),entryCard(me)]);
  const topics=tp.data,error=tp.error;
  if(error) say(T.err+error.message);
  const list=topics||[];
  const days=daysLeft(me.paid_until);
  const nodes=[el('h2',{textContent:T.hello+me.full_name}),
    el('div',{className:'bn'},
      el('div',{className:'tl a'},el('span',{className:'k',textContent:T.sub}),el('span',{className:'v'},String(days),el('small',{textContent:T.daysWord}))),
      tile('',T.topics,list.length)),ec];
  if(!days) nodes.push(el('div',{className:'warn',textContent:T.subOff}));
  list.forEach(t=>nodes.push(days
    ?el('button',{className:'row',onclick:()=>topicView(t)},el('span',{className:'no',textContent:pad(t.number)}),el('span',{textContent:topicName(t)}),el('span',{className:'pc',textContent:'›'}))
    :el('div',{className:'row locked'},el('span',{className:'no',textContent:pad(t.number)}),el('span',{textContent:topicName(t)}),el('span',{className:'pc',textContent:'🔒'}))));
  nodes.push(logout());
  show(...nodes);
}
async function topicView(t){
  const {data,error}=await db.from('videos').select('*').eq('topic_number',t.number).order('position');
  say(error?T.err+error.message:'');
  const items=(data||[]).map(v=>{
    const holder=el('div');
    const b=el('button',{className:'row'},el('span',{className:'no',textContent:'▶'}),el('span',{textContent:`${v.position}. ${v.title||T.vWord}`}));
    b.onclick=()=>{
      if(holder.firstChild){holder.replaceChildren();return;}
      holder.replaceChildren(ytFrame(v.youtube_id,v.title||T.vWord));holder.firstChild.style.marginTop='8px';
    };
    return el('div',{},b,holder);
  });
  show(el('h2',{textContent:`${t.number}. ${topicName(t)}`}),
    ...(items.length?items:[el('div',{className:'card muted',textContent:T.soon})]),
    el('button',{className:'ghost',textContent:T.back,onclick:home}));
}

// ===== Ustoz =====
async function topicEditor(x){
  say('');
  const nk=el('input',{maxLength:150,value:x.title}),nu=el('input',{maxLength:150,value:x.title_uz||''});
  const save=el('button',{textContent:T.save});
  save.onclick=async()=>{
    const title=nk.value.trim(),title_uz=nu.value.trim();
    if(!title) return say(T.badTopic);
    save.disabled=true;
    const r=await db.from('topics').update({title,title_uz}).eq('number',x.number).select();
    save.disabled=false;
    if(r.error||!(r.data||[]).length) return say(T.err+(r.error?r.error.message:T.unchanged));
    x.title=title;x.title_uz=title_uz;say(T.saved);
  };
  show(el('h2',{textContent:`${T.topics}: ${x.number}`}),
    el('div',{className:'card'},el('label',{},T.tNameKaa,nk),el('label',{},T.tNameUz,nu)),
    save,el('button',{className:'ghost',textContent:T.back,onclick:()=>{say('');teacher();}}));
}
async function videosEditor(t){
  const {data,error}=await db.from('videos').select('*').eq('topic_number',t.number);
  say(error?T.err+error.message:'');
  const by={};(data||[]).forEach(v=>{by[v.position]=v;});
  const rows=[1,2,3,4].map(p=>({p,
    title:el('input',{placeholder:T.vName,maxLength:120,value:by[p]?by[p].title:''}),
    link:el('input',{placeholder:T.vLink,value:by[p]?'https://youtu.be/'+by[p].youtube_id:''})}));
  const save=el('button',{textContent:T.save});
  save.onclick=async()=>{
    const up=[],del=[];
    for(const r of rows){
      const id=ytId(r.link.value);
      if(id===null) return say(T.badLink(r.p));
      if(id) up.push({topic_number:t.number,position:r.p,title:r.title.value.trim(),youtube_id:id}); else del.push(r.p);
    }
    save.disabled=true;
    let e=null;
    if(up.length) e=(await db.from('videos').upsert(up,{onConflict:'topic_number,position'})).error;
    if(!e&&del.length) e=(await db.from('videos').delete().eq('topic_number',t.number).in('position',del)).error;
    save.disabled=false;
    say(e?T.err+e.message:T.saved);
  };
  show(el('h2',{textContent:`${t.number}. ${topicName(t)}`}),
    ...rows.map(r=>el('div',{className:'card'},el('strong',{textContent:T.vWord+' '+r.p}),r.title,r.link)),
    save,el('button',{className:'ghost',textContent:T.back,onclick:()=>{say('');teacher();}}));
}
const csvCell=v=>{v=String(v??'');if(/^[=+\-@]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"';};
function downloadCsv(list){
  const rows=[T.csvHead];
  list.forEach(s=>{const d=daysLeft(s.paid_until);
    rows.push([s.full_name,s.email||'',fmt(s.created_at),s.paid_until?fmt(s.paid_until):'',d?T.csvOn:T.csvOff,d]);});
  const csv='\ufeff'+rows.map(r=>r.map(csvCell).join(';')).join('\r\n');
  const a=el('a',{href:URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})),download:'oquvchilar-'+fmt(Date.now())+'.csv'});
  document.body.append(a);a.click();a.remove();
}
function parseCsv(text){
  text=text.replace(/^\uFEFF/,'');
  const first=text.split(/\r?\n/)[0]||'';
  const delim=[';','\t',','].map(d=>[d,first.split(d).length]).sort((x,y)=>y[1]-x[1])[0][0];
  const rows=[];let row=[],cur='',q=false;
  for(let i=0;i<text.length;i++){
    const ch=text[i];
    if(q){if(ch==='"'){if(text[i+1]==='"'){cur+='"';i++;}else q=false;}else cur+=ch;}
    else if(ch==='"') q=true;
    else if(ch===delim){row.push(cur);cur='';}
    else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&text[i+1]==='\n')i++;row.push(cur);cur='';if(row.some(c=>c.trim()!==''))rows.push(row);row=[];}
    else cur+=ch;
  }
  row.push(cur);if(row.some(c=>c.trim()!==''))rows.push(row);
  return rows;
}
const loadXlsx=()=>new Promise((res,rej)=>{if(window.XLSX)return res();document.head.append(el('script',{src:'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js',onload:res,onerror:()=>rej(new Error(T.noNet))}));});
async function readRows(f){
  if(/\.xlsx?$/i.test(f.name)){
    await loadXlsx();
    const wb=XLSX.read(await f.arrayBuffer());
    return XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,raw:false,defval:''}).filter(r=>r.some(c=>String(c).trim()!==''));
  }
  return parseCsv(await f.text());
}
function toQuestions(rows,validTopics){
  if(!rows.length) return {err:T.none};
  const cell=v=>String(v==null?'':v).trim();
  let map={topic:0,body:1,a:2,b:3,c:4,d:5,correct:6,body_kaa:7,kind:-1},start=0;
  if(!/^\d+$/.test(cell(rows[0][0]))){
    start=1;map={topic:-1,body:-1,a:-1,b:-1,c:-1,d:-1,correct:-1,body_kaa:-1,kind:-1};
    rows[0].forEach((h,k)=>{
      const x=cell(h).toLowerCase();
      if(/mavzu|tema|topic/.test(x)) map.topic=k;
      else if(/(kaa|qaraqalpaq|qoraqalpoq|qq)/.test(x)&&/savol|soraw|question|body/.test(x)) map.body_kaa=k;
      else if(/savol|soraw|question|body/.test(x)) map.body=k;
      else if(/javob|juwap|answer|correct|kalit/.test(x)) map.correct=k;
      else if(/tur|kind/.test(x)) map.kind=k;
      else if(x==='a'||x==='b'||x==='c'||x==='d') map[x]=k;
    });
  }
  const list=[];
  for(let r=start;r<rows.length;r++){
    const row=rows[r],no=r+1,g=k=>k<0?'':cell(row[k]);
    const topic=parseInt(g(map.topic),10);
    if(!validTopics.has(topic)) return {err:T.qBad(no,T.qW1)};
    let c=g(map.correct).toUpperCase().slice(0,1);
    if(/[1-4]/.test(c)) c='ABCD'[parseInt(c,10)-1];
    if(!'ABCD'.includes(c)||!c) return {err:T.qBad(no,T.qW2)};
    const o={topic,body:g(map.body),body_kaa:g(map.body_kaa),a:g(map.a),b:g(map.b),c:g(map.c),d:g(map.d),correct:c,kind:g(map.kind)};
    if(!o.body||!o.a||!o.b||!o.c||!o.d) return {err:T.qBad(no,T.qW3)};
    list.push(o);
  }
  return {list};
}
async function teacher(q='',flt='all'){
  const [s,t,ex,iv,at,qc]=await Promise.all([
    db.from('profiles').select('*').eq('role','student'),
    db.from('topics').select('*').order('number'),
    loadExams(),
    db.from('settings').select('value').eq('key','intro_video').maybeSingle(),
    db.from('attempts').select('user_id,correct,total,passed,submitted_at,started_at,deadline').eq('kind','entry').order('started_at',{ascending:false}),
    db.rpc('question_counts')]);
  if(s.error||t.error) say(T.err+(s.error||t.error).message);
  const exMap={};ex.forEach(x=>{exMap[x.code]=examLabel(x);});
  const last={};(at.data||[]).forEach(a=>{if(!last[a.user_id])last[a.user_id]=a;});
  const etState=x=>{const a=last[x.id];if(!a)return 'none';if(a.submitted_at)return a.passed?'pass':'fail';return new Date(a.deadline)>new Date()?'open':'none';};
  const rank=x=>daysLeft(x.paid_until)||1e9;
  const list=(s.data||[]).slice().sort((x,y)=>rank(x)-rank(y)||new Date(y.created_at)-new Date(x.created_at));
  const topics=t.data||[];
  const active=list.filter(x=>daysLeft(x.paid_until)>0).length;
  const soon=list.filter(x=>{const d=daysLeft(x.paid_until);return d>0&&d<=7;}).length;

  const search=el('input',{type:'search',placeholder:T.search,value:q});
  const box=el('div',{style:'display:flex;flex-direction:column;gap:14px'});
  const act=async(b,fn,ask)=>{
    if(!confirm(ask)) return;
    b.disabled=true;
    const r=await fn();
    if(r.error){b.disabled=false;return say(T.err+r.error.message);}
    say('');teacher(search.value,flt);
  };
  const lnk=(href,text)=>el('a',{className:'lnk',href,textContent:text});
  const info=x=>{
    const out=[];
    const l1=[x.target_grade?`${T.gradeL}: ${x.target_grade}`:'',x.exam_choice?`${T.examL}: ${exMap[x.exam_choice]||x.exam_choice}`:''].filter(Boolean).join(' · ');
    if(l1) out.push(el('span',{className:'muted',textContent:l1}));
    const l2=[[regionName(x.region),x.district].filter(Boolean).join(', '),x.heard_from?`${T.heardL}: ${heardName(x.heard_from)}`:''].filter(Boolean).join(' · ');
    if(l2) out.push(el('span',{className:'muted',textContent:l2}));
    const st=etState(x),a=last[x.id];
    if(st==='pass'||st==='fail') out.push(el('span',{style:st==='fail'?'color:var(--w);font-weight:600':'font-weight:600',textContent:T.etLineDone(a.correct,a.total,st==='pass')}));
    else out.push(el('span',{className:'muted',textContent:st==='open'?T.etLineOpen:T.etLineNone}));
    const ph=[];
    if(x.phone) ph.push(lnk('tel:'+x.phone,T.call),lnk('https://t.me/'+x.phone,T.tg));
    if(x.parent_phone) ph.push(lnk('tel:'+x.parent_phone,T.callParent));
    if(x.phone||x.parent_phone) out.push(el('span',{className:'muted',textContent:[x.phone,x.parent_phone].filter(Boolean).join(' · ')}));
    if(ph.length) out.push(el('div',{className:'lr'},...ph));
    return out;
  };
  const draw=()=>{
    const w=search.value.trim().toLowerCase();
    const shown=list.filter(x=>{
      if(w&&!((x.full_name||'').toLowerCase().includes(w)||(x.email||'').toLowerCase().includes(w)||(x.phone||'').includes(w))) return false;
      const st=etState(x);
      return flt==='all'||(flt==='none'?(st==='none'||st==='open'):st===flt);
    });
    box.replaceChildren(...(shown.length?shown:[el('div',{className:'muted',textContent:T.none})]).map(x=>{
      if(!x.id) return x;
      const d=daysLeft(x.paid_until);
      const on=el('button',{textContent:T.act30});
      on.onclick=()=>act(on,()=>db.rpc('activate_student',{student:x.id}),T.ask30(x.full_name));
      const kids=[el('strong',{textContent:x.full_name||T.noName})];
      if(x.email) kids.push(el('span',{className:'muted',textContent:x.email}));
      kids.push(...info(x));
      kids.push(el('span',{className:d&&d<=3?'warn':'muted',
        textContent:d?T.activeLeft(d,fmt(x.paid_until)):(x.paid_until?T.endedOn(fmt(x.paid_until)):T.unpaid)}));
      kids.push(on);
      if(d){
        const off=el('button',{className:'ghost',textContent:T.close});
        off.onclick=()=>act(off,()=>db.rpc('deactivate_student',{student:x.id}),T.askClose(x.full_name));
        kids.push(off);
      }
      const rm=el('button',{className:'ghost',style:'border-color:#F87171;color:#F87171',textContent:T.delStu});
      rm.onclick=()=>act(rm,()=>db.rpc('delete_student',{student:x.id}),T.askDelStu(x.full_name));
      kids.push(rm);
      return el('div',{className:'card'},...kids);
    }));
  };
  search.oninput=draw;draw();
  const chips=el('div',{className:'chips'},...[['all',T.fAll],['pass',T.fPass],['fail',T.fFail],['none',T.fNone]].map(([k,l])=>
    el('button',{type:'button',className:'chip'+(flt===k?' on':''),textContent:l,onclick:()=>teacher(search.value,k)})));

  const topicCards=topics.map(x=>{
    const b=el('button',{className:'ghost',textContent:x.hidden?T.showT:T.hide});
    b.onclick=async()=>{
      b.disabled=true;
      const r=await db.from('topics').update({hidden:!x.hidden}).eq('number',x.number).select();
      if(r.error||!(r.data||[]).length){b.disabled=false;return say(T.err+(r.error?r.error.message:T.unchanged));}
      say('');teacher(search.value,flt);
    };
    return el('div',{className:x.hidden?'card locked':'card'},
      el('strong',{textContent:`${x.number}. ${topicName(x)}`}),
      el('span',{className:'muted',textContent:x.hidden?T.hiddenTxt:T.visibleTxt}),
      el('button',{textContent:T.videos,onclick:()=>videosEditor(x)}),
      el('button',{className:'ghost',textContent:T.edit,onclick:()=>topicEditor(x)}),b,
      el('button',{className:'ghost',style:'border-color:#F87171;color:#F87171',textContent:T.del,onclick:async e=>{
        if(!confirm(T.askDel(topicName(x)))) return;
        e.target.disabled=true;
        const r=await db.from('topics').delete().eq('number',x.number).select();
        if(r.error||!(r.data||[]).length){e.target.disabled=false;return say(T.err+(r.error?r.error.message:T.unchanged));}
        say('');teacher(search.value,flt);
      }}));
  });

  // Savollar bazasi
  const cnt={};(qc.data||[]).forEach(r=>{cnt[r.topic]=Number(r.total);});
  const qRows=topics.map(x=>{
    const n=cnt[x.number]||0;
    const del=el('button',{className:'ghost',style:'min-height:36px;padding:0 12px;font-size:13px;border-color:#F87171;color:#F87171',textContent:T.qDel});
    del.onclick=async()=>{
      if(!confirm(T.qAskDel(x.number))) return;
      del.disabled=true;
      const r=await db.from('questions').delete().eq('topic_number',x.number).select('id');
      if(r.error){del.disabled=false;return say(T.err+r.error.message);}
      say('');teacher(search.value,flt);
    };
    return el('div',{style:'display:flex;align-items:center;gap:8px;font-size:14px'},
      el('span',{style:'flex:1',textContent:`${x.number}. ${topicName(x)}`}),el('span',{className:'muted',textContent:T.qCount(n)}),...(n?[del]:[]));
  });
  const file=el('input',{type:'file',accept:'.xlsx,.csv,.txt',style:'height:auto;padding:12px'});
  const finfo=el('div',{className:'muted'});
  const up=el('button',{textContent:T.qUpload,hidden:true});
  let parsed=[];
  file.onchange=async()=>{
    say('');up.hidden=true;parsed=[];finfo.textContent='';
    const f=file.files[0];if(!f) return;
    try{
      const r=toQuestions(await readRows(f),new Set(topics.map(x=>x.number)));
      if(r.err){finfo.textContent=r.err;return;}
      parsed=r.list;finfo.textContent=T.qFound(parsed.length);up.hidden=false;
    }catch(e){finfo.textContent=T.err+(e.message||e);}
  };
  up.onclick=async()=>{
    up.disabled=true;
    for(let i=0;i<parsed.length;i+=200){
      const r=await db.rpc('import_questions',{rows:parsed.slice(i,i+200)});
      if(r.error){up.disabled=false;return say(T.err+r.error.message);}
    }
    up.disabled=false;say(T.qUploaded(parsed.length));teacher(search.value,flt);
  };
  const qCard=el('div',{className:'card'},el('strong',{textContent:T.qTitle}),...qRows,
    el('span',{className:'muted',textContent:T.qFormat}),el('label',{},T.qFile,file),finfo,up);

  const nn=el('input',{type:'number',min:1,max:99,inputMode:'numeric',placeholder:T.tNum});
  const nk=el('input',{maxLength:150,placeholder:T.tNameKaa}),nu=el('input',{maxLength:150,placeholder:T.tNameUz});
  const nb=el('button',{textContent:T.add});
  nb.onclick=async()=>{
    const n=parseInt(nn.value,10),title=nk.value.trim()||nu.value.trim(),title_uz=nu.value.trim()||nk.value.trim();
    if(!(n>=1&&n<=99)||!title) return say(T.badTopic);
    nb.disabled=true;
    const r=await db.from('topics').insert({number:n,title,title_uz,hidden:true}).select();
    if(r.error||!(r.data||[]).length){nb.disabled=false;return say(T.err+(r.error?r.error.message:T.unchanged));}
    say('');teacher(search.value,flt);
  };
  const addCard=el('div',{className:'card'},el('strong',{textContent:T.addTopic}),nn,nk,nu,nb);

  const il=el('input',{placeholder:T.vLink,value:(iv.data&&iv.data.value)?'https://youtu.be/'+iv.data.value:''});
  const ib=el('button',{textContent:T.save});
  ib.onclick=async()=>{
    const id=ytId(il.value);
    if(id===null) return say(T.badLink(''));
    ib.disabled=true;
    const r=await db.from('settings').upsert({key:'intro_video',value:id},{onConflict:'key'});
    ib.disabled=false;
    say(r.error?T.err+r.error.message:T.saved);
  };
  const introCard=el('div',{className:'card'},el('strong',{textContent:T.introTitle}),el('span',{className:'muted',textContent:T.introHint}),il,ib);

  const csv=el('button',{className:'ghost',textContent:T.csvBtn});
  csv.onclick=()=>downloadCsv(list);
  show(el('h2',{textContent:`${T.students} (${list.length})`}),
    el('div',{className:'bn'},tile('a',T.active,active),tile('',T.inactive,list.length-active)),
    el('div',{className:soon?'warn':'muted',textContent:`${T.ends7}: ${soon}`}),
    chips,search,box,csv,
    el('h2',{textContent:T.topics}),...topicCards,qCard,addCard,introCard,
    logout());
}

if(!window.CONFIG.url||!window.CONFIG.key) say(T.noConfig);
else if(!window.supabase) say(T.noNet);
else{db=window.supabase.createClient(CONFIG.url,CONFIG.key);boot();}
