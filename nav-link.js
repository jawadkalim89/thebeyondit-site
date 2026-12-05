(function(){
function add(){
  var links=document.querySelectorAll('header a[href="/services/consulting"]');
  links.forEach(function(a){
    var p=a.parentNode;
    if(p.querySelector('a[data-cs]'))return;
    var c=a.cloneNode(true);c.setAttribute('href','/case-studies');c.setAttribute('data-cs','1');c.textContent='Case Studies';
    a.insertAdjacentElement('afterend',c);
  });
  document.querySelectorAll('header a[href="/contact"]').forEach(function(a){
    var p=a.parentNode;
    if(p.querySelector('a[data-vd]'))return;
    var v=a.cloneNode(true);v.setAttribute('href','/vendors.html');v.setAttribute('data-vd','1');v.textContent='Vendors';
    a.insertAdjacentElement('beforebegin',v);
  });
}
function go(){setTimeout(add,1200);document.addEventListener('click',function(){setTimeout(add,300)},true)}
if(document.readyState==='complete')go();else window.addEventListener('load',go);
})();
