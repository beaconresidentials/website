(function(){
function fail(d){var m=document.getElementById('formMsg');var body='Name: '+d.get('name')+'\nPhone: '+d.get('phone')+'\nEmail: '+d.get('email')+'\nI am a: '+d.get('enquirer')+'\nPostcode: '+(d.get('postcode')||'')+'\n\n'+(d.get('message')||'');
 m.innerHTML='Sorry, that didn\u2019t send. <a href="mailto:info@beaconresidentials.co.uk?subject='+encodeURIComponent('Website enquiry')+'&body='+encodeURIComponent(body)+'">Email it to us instead</a> or call <a href="tel:+442036270295">020 3627 0295</a>.';}
var KEY='32e997b2-d002-4c6c-809e-6b44e543a5bd';
var fm=document.getElementById('enquiry');
if(fm)fm.addEventListener('submit',function(e){e.preventDefault();var m=document.getElementById('formMsg');
 if(!fm.checkValidity()){fm.reportValidity();return}
 var d=new FormData(fm);if(d.get('botcheck'))return;
 if(KEY.indexOf('YOUR')===0){
  var body='Name: '+d.get('name')+'\nPhone: '+d.get('phone')+'\nEmail: '+d.get('email')+'\nI am a: '+d.get('enquirer')+'\nPostcode: '+(d.get('postcode')||'')+'\n\n'+(d.get('message')||'');
  location.href='mailto:info@beaconresidentials.co.uk?subject='+encodeURIComponent('Website enquiry')+'&body='+encodeURIComponent(body);
  m.textContent='Your email app should open with your enquiry ready. Press send to reach us.';return}
 d.delete('botcheck');d.append('access_key',KEY);m.textContent='Sending…';
 fetch('https://api.web3forms.com/submit',{method:'POST',body:d}).then(function(r){return r.json()}).then(function(j){
  if(j.success){fm.reset();m.textContent='Thank you. We’ll be in touch shortly.'}else{fail(d)}
 }).catch(function(){fail(d)});
});
})();
