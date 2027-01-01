(function(){
  'use strict';
  document.querySelectorAll('form.quote-form').forEach(function(f){
    var venue=f.querySelector('[name="venue_type"]');
    var requested=new URLSearchParams(location.search).get('venue');
    if(requested&&venue){
      Array.prototype.forEach.call(venue.options,function(o){if(o.value===requested){venue.value=o.value;}});
    }
    var eq=f.querySelector('[name="equipment_type"]');
    var want=new URLSearchParams(location.search).get('equipment');
    if(want&&eq){Array.prototype.forEach.call(eq.options,function(o){if(o.value===want){eq.value=o.value;}});}
    f.addEventListener('submit',function(e){
      Array.prototype.forEach.call(f.elements,function(el){
        if(el.willValidate&&el.setCustomValidity){
          el.setCustomValidity('');
          if(el.required&&el.type!=='select-one'&&el.value&&!el.value.trim())el.setCustomValidity('Please fill in this field.');
        }
      });
      if(!f.checkValidity()){e.preventDefault();f.reportValidity();return;}
      try{
        sessionStorage.removeItem('pc_lead_done');
        sessionStorage.setItem('pc_lead_token',String(Date.now()));
        sessionStorage.setItem('pc_form_name',f.getAttribute('data-form')||'wine_cellar_quote');
      }catch(_){}
      if(window.PC_GA_ENABLED&&window.gtag)gtag('event','quote_submit',{form_name:f.getAttribute('data-form'),page_path:location.pathname,transport_type:'beacon'});
    });
    f.addEventListener('input',function(e){if(e.target.setCustomValidity)e.target.setCustomValidity('');});
  });
})();
