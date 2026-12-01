(function(){
function build(){
  if(document.getElementById('lead-form-wrap'))return;
  var anchor=document.querySelector('div:has(>img[src*="tenor.com"])')||document.querySelector('main section');
  if(!anchor)return;
  var w=document.createElement('section');w.id='lead-form-wrap';
  w.style.cssText='padding:48px 16px;background:#fff';
  w.innerHTML='<div style="max-width:620px;margin:0 auto;background:#f1f5f9;border-radius:12px;padding:32px;font-family:Inter,system-ui,sans-serif">'+
  '<h2 style="font-family:Montserrat,Inter,sans-serif;color:#002142;font-size:26px;font-weight:700;margin:0 0 6px;text-align:center">Tell us what you need</h2>'+
  '<p style="color:#475569;text-align:center;margin:0 0 22px">We reply within one business day. No obligation.</p>'+
  '<form id="lead-form" style="display:grid;gap:14px">'+
  '<input name="name" required placeholder="Your name" style="padding:12px;border:1px solid #cbd5e1;border-radius:8px;font-size:16px">'+
  '<input name="email" type="email" required placeholder="Work email" style="padding:12px;border:1px solid #cbd5e1;border-radius:8px;font-size:16px">'+
  '<input name="company" placeholder="Company (optional)" style="padding:12px;border:1px solid #cbd5e1;border-radius:8px;font-size:16px">'+
  '<textarea name="message" required rows="4" placeholder="What would you like to automate or build?" style="padding:12px;border:1px solid #cbd5e1;border-radius:8px;font-size:16px;font-family:inherit"></textarea>'+
  '<input name="_honey" style="display:none" tabindex="-1" autocomplete="off">'+
  '<button type="submit" style="background:#22c55e;color:#fff;border:0;border-radius:8px;padding:14px;font-size:16px;font-weight:700;cursor:pointer">Send message</button>'+
  '<p id="lead-msg" style="margin:0;text-align:center;color:#334155;font-size:14px" aria-live="polite">We use your details only to reply to your request.</p>'+
  '</form></div>';
  anchor.parentNode.insertBefore(w,anchor.nextSibling);
  document.getElementById('lead-form').addEventListener('submit',function(e){
    e.preventDefault();var f=e.target,b=f.querySelector('button'),m=document.getElementById('lead-msg');
    b.disabled=true;b.textContent='Sending...';
    var d=new FormData(f);d.append('_subject','New website inquiry - Beyond IT & Logistics Solutions');d.append('_template','table');d.append('_captcha','false');
    fetch('https://formsubmit.co/ajax/info@thebeyondit.com',{method:'POST',headers:{Accept:'application/json'},body:d})
    .then(function(r){return r.json()}).then(function(j){
      if(j&&(j.success===true||j.success==='true')){f.reset();b.textContent='Sent';m.textContent='Thank you. We received your message and will reply within one business day.';
        try{gtag('event','conversion',{send_to:'AW-18605177145/68igCLGh4sIdELny0adF'})}catch(x){}}
      else throw 0;
    }).catch(function(){b.disabled=false;b.textContent='Send message';m.innerHTML='Something went wrong. Please email us at <a href="mailto:info@thebeyondit.com">info@thebeyondit.com</a>.'});
  });
}
if(document.readyState==='complete')setTimeout(build,600);else window.addEventListener('load',function(){setTimeout(build,600)});
})();
