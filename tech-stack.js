(function(){
function build(){
  if(document.getElementById('tech-stack'))return;
  var a=document.querySelector('section[aria-label="Contact Information"]');
  if(!a)return;
  var g=[
   ['Cloud & Data',['Microsoft Azure','Microsoft Fabric','Databricks','Azure Synapse','Azure Data Factory','SQL Server tuning']],
   ['AI & Automation',['Botpress AI agents','Python','Workflow automation','Customer-chat bots']],
   ['Reporting & Delivery',['Power BI dashboards','Azure-certified engineer','PMP-led projects']]
  ];
  var h='';
  g.forEach(function(x){
    h+='<div style="background:#fff;border-radius:12px;padding:24px;box-shadow:0 1px 3px rgba(0,0,0,.08)"><h3 style="font-family:Montserrat,Inter,sans-serif;color:#002142;font-size:18px;font-weight:700;margin:0 0 14px">'+x[0]+'</h3><div style="display:flex;flex-wrap:wrap;gap:8px">'+
    x[1].map(function(t){return '<span style="background:#f1f5f9;color:#002142;border:1px solid #d6e0ea;border-radius:999px;padding:6px 12px;font-size:14px;font-family:Inter,system-ui,sans-serif">'+t+'</span>'}).join('')+'</div></div>';
  });
  var s=document.createElement('section');s.id='tech-stack';s.setAttribute('aria-label','Technology');
  s.style.cssText='padding:64px 16px;background:#f1f5f9';
  s.innerHTML='<div style="max-width:1100px;margin:0 auto;text-align:center"><h2 style="font-family:Montserrat,Inter,sans-serif;color:#002142;font-size:32px;font-weight:700;margin:0 0 12px">Built on the platforms big companies trust</h2><p style="font-family:Inter,system-ui,sans-serif;color:#475569;max-width:720px;margin:0 auto 32px;font-size:17px;line-height:1.6">Over 11 years of designing data and cloud systems for healthcare, manufacturing and enterprise teams, now applied to small businesses at a fair price.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px;text-align:left">'+h+'</div></div>';
  a.parentNode.insertBefore(s,a);
}
function go(){setTimeout(build,1200)}
if(document.readyState==='complete')go();else window.addEventListener('load',go);
})();
