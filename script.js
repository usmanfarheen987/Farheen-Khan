(function(){
  var d={call:'tel:+91'+'7011039377',mail:'https://mail.google.com/mail/?view=cm&fs=1&to='+['usmanfarheen590','gmail.com'].join('@'),wa:'https://wa.me/91'+'7011039377',li:'https://www.linkedin.com/in/farheen-usman-803841456',blog:'https://deliciousdailyrecipes26.blogspot.com'};
  function showFb(){hi['Didn’t open? Copy it from here:']='नहीं खुला? यहाँ से कॉपी करें:';hi['Copy']='कॉपी करें';var f=document.getElementById('fb'),s=document.createElement('strong');if(f.parentNode!==document.body)document.body.appendChild(f);f.innerHTML='';s.textContent=T('Didn’t open? Copy it from here:');f.appendChild(s);[['Email',['usmanfarheen590','gmail.com'].join('@')],['WhatsApp','+91 '+'7011039377'],['LinkedIn','https://www.linkedin.com/in/farheen-usman-803841456'],['Blog','https://deliciousdailyrecipes26.blogspot.com']].forEach(function(r){var row=document.createElement('div'),l=document.createElement('span'),c=document.createElement('code'),b=document.createElement('button');l.textContent=r[0]+':';c.textContent=r[1];b.type='button';b.className='tg';b.textContent=T('Copy');b.addEventListener('click',function(){try{navigator.clipboard.writeText(r[1]).then(function(){b.textContent=T('Copied!')},function(){})}catch(e){}});row.appendChild(l);row.appendChild(c);row.appendChild(b);if(r[0]==='Email'){hi['Open mail app']='मेल ऐप खोलें';var m=document.createElement('a');m.href='mailto:'+r[1];m.textContent=T('Open mail app');m.className='tg';m.style.textDecoration='none';row.appendChild(m)}f.appendChild(row)});var x=document.createElement('button');x.type='button';x.className='tg';x.textContent='✕';x.setAttribute('aria-label','Close');x.style.cssText='position:absolute;top:8px;right:8px;padding:2px 9px';x.addEventListener('click',function(){f.hidden=true});f.appendChild(x);f.hidden=false}
  document.querySelectorAll('[data-c]').forEach(function(b){b.href=d[b.dataset.c];b.addEventListener('click',function(){var left=false,f=function(){left=true};window.addEventListener('blur',f,{once:true});document.addEventListener('visibilitychange',f,{once:true});setTimeout(function(){window.removeEventListener('blur',f);document.removeEventListener('visibilitychange',f);if(!left)showFb()},900)})});
  document.querySelectorAll('.flip').forEach(function(f){f.addEventListener('click',function(){f.classList.toggle('on')})});
  var hi={'Farheen':'फरहीन','Khan':'खान','Farheen Khan':'फरहीन खान','About':'परिचय','Skills':'कौशल','Services':'सेवाएँ','Tool':'टूल','Contact':'संपर्क',
  'I build simple web pages, WordPress sites and email campaigns. Based in Delhi, always learning something new.':'मैं सरल वेब पेज, वर्डप्रेस साइट और ईमेल कैंपेन बनाती हूँ। दिल्ली में रहती हूँ और हमेशा कुछ नया सीखती रहती हूँ।',
  'Hire me':'मुझे काम दें','See my skills':'मेरे कौशल देखें','About me':'मेरे बारे में',
  'To make contribution in the organization with best of my ability and also to develop new skills during the interaction to achieve new heights.':'संगठन में अपनी पूरी क्षमता से योगदान देना और इस दौरान नए कौशल सीखकर नई ऊँचाइयाँ हासिल करना।',
  'Languages:':'भाषाएँ:','English, Hindi, Urdu':'अंग्रेज़ी, हिंदी, उर्दू','Nationality:':'राष्ट्रीयता:','Indian':'भारतीय','Location:':'स्थान:','Delhi, India':'दिल्ली, भारत',
  'Hover to pause, then click a skill to open its official page.':'रोकने के लिए माउस ऊपर ले जाएँ, फिर किसी कौशल पर क्लिक करके उसका आधिकारिक पेज खोलें।',
  'What I can do for you':'मैं आपके लिए क्या कर सकती हूँ','WordPress pages':'वर्डप्रेस पेज','Email campaigns':'ईमेल कैंपेन','Simple web pages':'सरल वेब पेज','Office work':'ऑफिस का काम',
  'Set up and update pages and posts on a WordPress site.':'वर्डप्रेस साइट पर पेज और पोस्ट बनाना और अपडेट करना।','Create and send email campaigns using Brevo.':'Brevo से ईमेल कैंपेन बनाना और भेजना।',
  'Build clean pages with HTML, CSS and a little JavaScript.':'HTML, CSS और थोड़े JavaScript से साफ़-सुथरे पेज बनाना।','Prepare documents, spreadsheets and slides in Word, Excel and PowerPoint.':'Word, Excel और PowerPoint में दस्तावेज़, स्प्रेडशीट और स्लाइड तैयार करना।',
  'Hover or tap a card to flip it.':'कार्ड पलटने के लिए उस पर माउस ले जाएँ या टैप करें।',
  'Education':'शिक्षा','S.No.':'क्र.सं.','Qualification':'योग्यता','University / Board':'विश्वविद्यालय / बोर्ड','Year':'वर्ष',
  'Skill match tool':'कौशल मिलान टूल','Paste a job description to see how well my skills fit it.':'नौकरी का विवरण (job description) पेस्ट करें और देखें कि मेरे कौशल कितने मेल खाते हैं।','Check match':'मिलान जाँचें',
  'Let’s work together':'आइए साथ काम करें','Choose how you would like to reach me.':'चुनें कि आप मुझसे कैसे संपर्क करना चाहेंगे।','Call me':'कॉल करें','Email me':'ईमेल करें',
  'I hereby declare that the above information is true to the best of my knowledge. · Farheen Khan, Delhi':'मैं घोषणा करती हूँ कि ऊपर दी गई जानकारी मेरी जानकारी के अनुसार सत्य है। · फरहीन खान, दिल्ली',
  'Paste a job description first.':'पहले नौकरी का विवरण पेस्ट करें।','% match':'% मेल','Skills that match:':'मेल खाने वाले कौशल:','None found':'कोई नहीं मिला','Asked for, still to learn:':'माँगे गए, जो अभी सीखने हैं:','No matching skills found. Try adding tools like HTML, WordPress or Excel.':'कोई मेल खाता कौशल नहीं मिला। HTML, WordPress या Excel जैसे टूल का नाम जोड़कर देखें।'};
  var lang='en',orig=new Map(),root=document.documentElement,thB=document.getElementById('th'),lgB=document.getElementById('lg'),ta=document.getElementById('jd');
  function T(s){return lang==='hi'&&hi[s]?hi[s]:s}
  function store(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function load(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function curTheme(){return root.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}
  function ctl(){var dk=curTheme()==='dark';thB.textContent=lang==='hi'?(dk?'लाइट मोड':'डार्क मोड'):(dk?'Light mode':'Dark mode');lgB.textContent=lang==='hi'?'English':'हिंदी'}
  function apply(){
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n,list=[];while(n=w.nextNode())list.push(n);
    list.forEach(function(n){var p=n.parentNode;if(p.closest('script,style,.ctl,.nt,.mt,#wo,#fb'))return;if(!orig.has(n))orig.set(n,n.nodeValue);var o=orig.get(n),k=o.trim();n.nodeValue=(lang==='hi'&&hi[k])?o.replace(k,hi[k]):o});
    ta.placeholder=lang==='hi'?'उदाहरण: हमें वर्डप्रेस, HTML, CSS और ईमेल मार्केटिंग जानने वाला चाहिए...':'Example: We need someone with WordPress, HTML, CSS and email marketing experience...';
    document.title=lang==='hi'?'फरहीन खान – पोर्टफोलियो':'Farheen Khan – Portfolio';root.lang=lang==='hi'?'hi':'en';ctl();var tpE=document.getElementById('tp');if(tpE)tpE.placeholder=lang==='hi'?'उदाहरण: दिवाली सेल, 20% छूट':'Example: Diwali sale, 20% off';ci=0;del=false;ri=0;if(rm)tick();
  }
  thB.addEventListener('click',function(){var t=curTheme()==='dark'?'light':'dark';root.dataset.theme=t;store('fk-theme',t);ctl()});
  lgB.addEventListener('click',function(){lang=lang==='hi'?'en':'hi';store('fk-lang',lang);document.getElementById('out').innerHTML='';apply()});
  var st=load('fk-theme');if(st==='light'||st==='dark')root.dataset.theme=st;
  if(load('fk-lang')==='hi')lang='hi';
  apply();
  var hi2={'Subject line writer':'सब्जेक्ट लाइन राइटर','Type your email topic and pick a tone to get ready-to-use subject lines.':'अपने ईमेल का विषय लिखें और टोन चुनें, तैयार सब्जेक्ट लाइन मिल जाएँगी।','Write subject lines':'सब्जेक्ट लाइन लिखें','Friendly':'दोस्ताना','Urgent':'ज़रूरी','Professional':'प्रोफेशनल','Click a line to copy it.':'कॉपी करने के लिए किसी लाइन पर क्लिक करें।','Copied!':'कॉपी हो गया!','Type a topic first.':'पहले विषय लिखें।'};
  hi['Bachelor of Arts (Graduate)']='स्नातक (बैचलर ऑफ आर्ट्स)';hi['University of Delhi (DU)']='दिल्ली विश्वविद्यालय (DU)';for(var k in hi2)hi[k]=hi2[k];
  var roles={en:['Web builder','WordPress learner','Email marketer','Always learning'],hi:['वेब बिल्डर','वर्डप्रेस सीखने वाली','ईमेल मार्केटर','हमेशा सीखती हुई']},ri=0,ci=0,del=false,rEl=document.getElementById('role'),rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tick(){var r=roles[lang==='hi'?'hi':'en'],w=r[ri%r.length],t;if(rm){rEl.textContent=w;return}ci+=del?-1:1;rEl.textContent=w.slice(0,ci);t=del?40:90;if(!del&&ci>=w.length){del=true;t=1400}else if(del&&ci<=0){del=false;ri++;t=300}setTimeout(tick,t)}
  var mt=document.getElementById('mt');mt.innerHTML+=mt.innerHTML;
  var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}})},{threshold:.12});
  document.querySelectorAll('main section').forEach(function(s){s.classList.add('rv');io.observe(s)});
  var ew=document.querySelector('.ew'),hh=document.querySelector('.hero');
  hh.addEventListener('mousemove',function(e){var r=hh.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;ew.style.transform='perspective(700px) rotateY('+(x*34)+'deg) rotateX('+(-y*34)+'deg)'});
  hh.addEventListener('mouseleave',function(){ew.style.transform=''});
  var tpl={fr:{en:['Hey! {t} is here 🎉','You’ll love this: {t}','Psst… we saved {t} for you','{t}? Yes, please!','A little something for you: {t}'],hi:['नमस्ते! {t} आ गया 🎉','आपको यह पसंद आएगा: {t}','{t}? बिल्कुल!','आपके लिए खास: {t}','ज़रा देखिए: {t}']},ur:{en:['Last chance: {t}','Ends tonight: {t}','Don’t miss out – {t}','Only a few hours left for {t}','Act now: {t}'],hi:['आख़िरी मौका: {t}','आज रात खत्म: {t}','मौका न चूकें – {t}','{t} के बस कुछ घंटे बाकी','अभी करें: {t}']},pr:{en:['Introducing {t}','Update: {t}','{t} – everything you need to know','Your guide to {t}','Announcement: {t}'],hi:['पेश है {t}','अपडेट: {t}','{t} – जानने योग्य सब कुछ','{t} के लिए आपकी गाइड','घोषणा: {t}']}};
  document.getElementById('wg').addEventListener('click',function(){
    var t=document.getElementById('tp').value.trim(),o=document.getElementById('wo'),L=lang==='hi'?'hi':'en',p=document.createElement('p');
    o.innerHTML='';
    if(!t){p.textContent=T('Type a topic first.');o.appendChild(p);return}
    p.className='hint';p.style.textAlign='left';p.textContent=T('Click a line to copy it.');o.appendChild(p);
    tpl[document.getElementById('tn').value][L].forEach(function(s,i){var b=document.createElement('button');b.type='button';b.className='line';b.textContent=s.replace('{t}',function(){return t});b.style.animation='up .6s '+(i*.1)+'s both';b.addEventListener('click',function(){var v=b.textContent;try{navigator.clipboard.writeText(v).then(function(){b.textContent=T('Copied!');setTimeout(function(){b.textContent=v},1200)},function(){})}catch(e){}});o.appendChild(b)});
  });
  lgB.addEventListener('click',function(){document.getElementById('wo').innerHTML='';document.getElementById('fb').hidden=true});
  apply();if(!rm)tick();
  var h=document.querySelector('.hero');
  h.addEventListener('mousemove',function(e){var r=h.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;document.getElementById('name').style.transform='rotateY('+(x*14)+'deg) rotateX('+(-y*14)+'deg)'});
  h.addEventListener('mouseleave',function(){document.getElementById('name').style.transform=''});
  var skills={'MS Word':['word','documentation','typing'],'MS Excel':['excel','spreadsheet','data entry','mis'],'PowerPoint':['powerpoint','ppt','presentation','slides'],'HTML':['html'],'CSS':['css','styling'],'JavaScript':['javascript','js ','js,','js.'],'WordPress':['wordpress','cms'],'Email marketing (Brevo)':['email marketing','brevo','newsletter','mailchimp','campaign']};
  document.getElementById('go').addEventListener('click',function(){
    var t=' '+document.getElementById('jd').value.toLowerCase()+' ',out=document.getElementById('out');
    if(t.trim().length<3){out.innerHTML='<p>'+T('Paste a job description first.')+'</p>';return}
    var hit=[];Object.keys(skills).forEach(function(k){if(skills[k].some(function(w){return t.indexOf(w)>-1}))hit.push(k)});
    var extra=['seo','social media','photoshop','python','react','sql','accounts','tally'].filter(function(w){return t.indexOf(w)>-1});
    var total=hit.length+extra.length,pct=total?Math.round(hit.length/total*100):0;
    out.innerHTML=total?('<div class="bar"><i id="fill"></i></div><strong>'+pct+T('% match')+'</strong><p style="margin:8px 0 4px">'+T('Skills that match:')+'</p>'+(hit.map(function(s){return '<span class="tag">'+s+'</span>'}).join('')||'<span class="hint">'+T('None found')+'</span>')+(extra.length?'<p style="margin:8px 0 4px">'+T('Asked for, still to learn:')+'</p>'+extra.map(function(s){return '<span class="tag no">'+s+'</span>'}).join(''):'')):'<p>'+T('No matching skills found. Try adding tools like HTML, WordPress or Excel.')+'</p>';
    var f=document.getElementById('fill');if(f)requestAnimationFrame(function(){requestAnimationFrame(function(){f.style.width=pct+'%'})});
  });
})();
