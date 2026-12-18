{
const Q=[
 ["Do you know all your tenancies became rolling (periodic) tenancies on 1 May 2026?","Fixed terms ended. Tenants can now leave with two months' notice, and you can only end a tenancy using a legal ground.","Treat every tenancy as periodic. Plan for tenants giving two months' notice, and keep records in case you need a possession ground later."],
 ["Did your existing tenants get the government's Renters' Rights Act information sheet by 31 May 2026?","This was a legal requirement for tenancies already running on 1 May 2026.","Serve the official Renters' Rights Act information sheet now and keep proof of how and when you gave it."],
 ["Do new tenancies have a written agreement containing the information the Act now requires?","Tenancies from 1 May 2026 need written terms that set out the tenant's rights.","Switch to an up-to-date Renters' Rights Act tenancy agreement for every new let."],
 ["Do you only raise the rent once a year using a Section 13 notice (Form 4A) with two months' notice?","Rent review clauses no longer work. Tenants can challenge increases at the tribunal.","Use Form 4A for increases, no more than once a year, set at market rent with evidence of local comparables."],
 ["Do your adverts show a fixed rent, and do you refuse offers above it?","Rental bidding is banned for landlords and agents.","Advertise one clear rent and never invite or accept higher offers."],
 ["Do you take no more than one month's rent in advance, and nothing before the agreement is signed?","Large upfront payments are now banned.","Limit advance rent to one month and only take it after the tenancy agreement is signed."],
 ["Do you reply in writing to pet requests within 28 days, refusing only for a good reason?","Blanket 'no pets' policies are out.","Set up a written pet request process with a 28-day reply and recorded reasons."],
 ["Are your gas safety, EICR and EPC certificates in date, with copies given to your tenants?","Missing certificates can bring fines and stop you ending a tenancy.","Check every certificate's expiry date now and book renewals before they lapse."],
 ["Was every deposit protected within 30 days, with the prescribed information served?","Late protection can cost up to three times the deposit.","Check each deposit's protection certificate and prescribed information, and fix any gaps straight away."],
 ["Are you ready to register yourself and your properties on the new 'Register your rental property' service?","It opened on 15 December 2026, region by region, at £65 per property per year. London homes must be registered between 15 July and 14 October 2027, and Watford homes between 15 January and 14 April 2027.","Gather your property details and certificates now so you can register as soon as your region opens."]
];
const $=id=>document.getElementById(id);
if($('quiz')){let i=0;const ans=[];
function show(){if(i>=Q.length){done();return}
 $('qnum').textContent='Question '+(i+1)+' of '+Q.length;$('bar').style.width=(i/Q.length*100)+'%';
 $('qtext').textContent=Q[i][0];$('qwhy').textContent=Q[i][1];$('back').style.visibility=i?'visible':'hidden'}
function done(){const yes=ans.filter(a=>a==='yes').length;const fixes=Q.map((q,k)=>ans[k]!=='yes'?q[2]:null).filter(Boolean);
 const [label,col,msg]=yes>=9?['Green: well prepared','var(--green)','You are in good shape. Keep certificates and records up to date as the next phases arrive.']:yes>=6?['Amber: some gaps','var(--amber)','A few things need attention before they turn into fines or a failed possession claim.']:['Red: action needed','var(--red)','Several legal requirements are not covered yet. These are worth fixing this month.'];
 $('quiz').hidden=true;const r=$('result');r.hidden=false;
 r.innerHTML='<span class="rag" style="background:'+col+'">'+label+'</span><h3>You answered yes to '+yes+' of '+Q.length+'</h3><p>'+msg+'</p>'+(fixes.length?'<p><b>What to fix:</b></p><ol class="fixes">'+fixes.map(f=>'<li>'+f+'</li>').join('')+'</ol>':'')+
 '<p>Want us to handle it? On managed lets we take care of every item on this list.</p><p><a class="btn btn-lamp" href="contact.html?who=landlord">Book a free valuation</a> <button class="btn btn-ghost" type="button" id="again">Start again</button></p><p class="disc">General information, not legal advice.</p>';
 $('again').onclick=()=>{i=0;ans.length=0;r.hidden=true;$('quiz').hidden=false;show()}}
document.querySelectorAll('.answers button').forEach(b=>b.onclick=()=>{ans[i]=b.dataset.a;i++;show()});
$('back').onclick=()=>{if(i>0){i--;show()}};show();}

const C=[
 ["Section 21 has gone","You can no longer end a tenancy without a reason. You need a valid ground under Section 8 and, if the tenant doesn't leave, a court order."],
 ["Every tenancy is periodic","Fixed terms have ended. Tenants can leave with two months' notice at any time."],
 ["Rent rises once a year","Use a Section 13 notice (Form 4A) with two months' notice. Tenants can challenge above-market increases at the tribunal."],
 ["No rental bidding","Advertise one rent and stick to it. You can't invite or accept higher offers."],
 ["One month's rent in advance, at most","And nothing can be taken before the tenancy agreement is signed."],
 ["Pets must be considered","Reply to a written request within 28 days and only refuse for a good reason."],
 ["No 'no DSS' or 'no children'","You can't refuse tenants because they have children or receive benefits."],
 ["Selling or moving in","These are now possession grounds, but need four months' notice and can't be used in the first 12 months of a tenancy."],
 ["Rent arrears","The mandatory arrears ground now needs at least three months' arrears and four weeks' notice."]
];
if($('changeGrid'))$('changeGrid').innerHTML=C.map(c=>'<div class="card"><h3>'+c[0]+'</h3><p>'+c[1]+'</p></div>').join('');

const T=[
 ["27 Oct 2025","The Act becomes law","Royal Assent. Nothing changes for tenancies yet.",0,0],
 ["1 May 2026","Phase 1 starts","Section 21 ends, all tenancies become periodic, and the new rules on rent, bidding, pets and discrimination apply.",1,0],
 ["31 May 2026","Information sheet deadline","Existing tenants had to receive the government's Renters' Rights Act information sheet.",0,0],
 ["31 Jul 2026","Last date for old Section 21 claims","Court action on a Section 21 notice served before 1 May 2026 had to start by this date.",0,0],
 ["15 Dec 2026","Landlord register opens","The 'Register your rental property' service opens region by region, starting in the West Midlands. It costs £65 per property each year, and the landlord must register even if an agent manages the home.",1,0],
 ["15 Jan – 14 Apr 2027","Watford homes register","Watford is in the East of England region, so homes there must be registered in this window.",0,0],
 ["15 Jul – 14 Oct 2027","London homes register","Homes in Harrow, Brent and the rest of London must be registered in this window. You can register early once the service is open.",0,0],
 ["2028","Landlord Ombudsman","Membership is expected to become compulsory for private landlords.",0,1],
 ["To be confirmed","Awaab's Law for private rentals","Fixed deadlines to fix serious hazards such as damp and mould. The government is still consulting.",0,1],
 ["2035","Decent Homes Standard","A minimum standard for private rented homes, proposed for 2035.",0,1]
];
if($('tl'))$('tl').innerHTML=T.map(t=>'<li class="'+(t[3]?'now':'')+'"><div class="when">'+t[0]+(t[4]?'<div class="est">Expected</div>':'')+'</div><div class="what"><b>'+t[1]+'</b><p>'+t[2]+'</p></div></li>').join('');

const K=[
 ["Gas safety certificate","Every 12 months","By a Gas Safe engineer. Give the tenant a copy within 28 days."],
 ["Electrical report (EICR)","Every 5 years","Give the tenant a copy, and fix any urgent issues it finds."],
 ["Energy certificate (EPC)","Every 10 years","The property must be rated E or above to let."],
 ["Smoke and carbon monoxide alarms","Check at the start of each tenancy","A smoke alarm on every storey, and a CO alarm in rooms with a fixed combustion appliance."],
 ["Deposit protection","Within 30 days","Protect it in a government scheme and serve the prescribed information."],
 ["Right to rent","Before the tenancy starts","Check every adult. Follow up time-limited permissions before they expire."],
 ["Legionella","Risk assessment","Assess the water system and keep a record."],
 ["Property licensing","Before letting","Harrow, Brent and Watford run different schemes. Check with your council."],
 ["Landlord register","Once, then yearly","£65 per property per year. London homes: register 15 Jul to 14 Oct 2027. Watford homes: 15 Jan to 14 Apr 2027. The landlord registers; an agent can help keep the details up to date."]
];
if($('ck'))$('ck').innerHTML=K.map(k=>'<tr><td data-l="What"><b>'+k[0]+'</b></td><td data-l="How often">'+k[1]+'</td><td data-l="Know">'+k[2]+'</td></tr>').join('');

const gbp=n=>'£'+Math.round(n).toLocaleString('en-GB');
if($('rent')){function calc(){const rent=Math.max(0,+$('rent').value||0),pct=Math.max(0,+$('pct').value||0),tf=Math.max(0,+$('tf').value||0);
 const ourTf=0,ourMgmt=rent*12*0.065,ours=ourTf+ourMgmt;
 const theirTf=rent*tf,theirMgmt=rent*12*pct/100,theirs=theirTf+theirMgmt;const s=theirs-ours;
 $('save').textContent=s>=0?gbp(s):'−'+gbp(-s);
 $('rows').innerHTML=[['Beacon tenant find (included free with management)',ourTf],['Beacon management (12 months at 6.5%)',ourMgmt],['Beacon year one',ours],['Other agent year one',theirs],['Your saving every year after',theirMgmt-ourMgmt]].map(r=>'<div><span>'+r[0]+'</span><b>'+gbp(r[1])+'</b></div>').join('')}
['rent','pct','tf'].forEach(id=>$(id).addEventListener('input',calc));calc();}

const fr=$('apex27-widget');
if(fr){window.addEventListener('message',e=>{if(e.origin!=='https://portals-59cb65bc.apex27.co.uk')return;const d=e.data;if(d&&d.height)fr.style.height=d.height+'px'});
fr.addEventListener('load',()=>{try{fr.contentWindow.postMessage({action:'get-document-height'},'*')}catch(err){}});}

const tabs=[...document.querySelectorAll('.tabs [role=tab]')];
function pick(who){tabs.forEach(t=>{const on=t.id==='t-'+who;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!on})}
tabs.forEach((t,k)=>{t.onclick=()=>pick(t.id.slice(2));t.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=tabs[(k+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length];pick(n.id.slice(2));n.focus()}}});
const ck=$('cookie');let choice=null;try{choice=localStorage.getItem('beacon-cookies')}catch(e){}
function loadSearch(){if(fr&&!fr.getAttribute('src')&&fr.dataset.src)fr.src=fr.dataset.src}
function setChoice(v){choice=v;try{localStorage.setItem('beacon-cookies',v)}catch(e){}ck.hidden=true;if(v==='yes')loadSearch()}
if(choice==='yes')loadSearch();else if(!choice&&fr)ck.hidden=false;
$('ckYes').onclick=()=>setChoice('yes');$('ckNo').onclick=()=>setChoice('no');if($('cookieSettings'))$('cookieSettings').onclick=()=>{ck.hidden=false;$('ckYes').focus()};
document.querySelectorAll('[data-who]').forEach(a=>a.addEventListener('click',()=>pick(a.dataset.who)));

try{const w=new URLSearchParams(location.search).get('who');if(w&&$('t-'+w))pick(w)}catch(e){}
(function(){var f=function(){document.body.classList.toggle('scrolled',window.scrollY>40)};window.addEventListener('scroll',f,{passive:true});f()})();
if($('cookieSettings2'))$('cookieSettings2').onclick=e=>{e.preventDefault();ck.hidden=false;$('ckYes').focus()};
}
