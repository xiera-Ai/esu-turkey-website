(function(){
  var D=document,L=D.documentElement.lang;if(L!=='en'&&L!=='tr')L='ar';
  D.querySelectorAll('.pv article').forEach(function(a){a.classList.toggle('on',a.dataset.l===L)});
  D.querySelectorAll('.pv-lang button').forEach(function(b){
    b.setAttribute('aria-pressed',b.dataset.l===L);
    b.addEventListener('click',function(){try{localStorage.setItem('mobt-lang',b.dataset.l)}catch(e){}location.reload()});
  });
  var T={ar:['سياسة الخصوصية · اتحاد الطلاب المصريين في تركيا','الرئيسية'],en:['Privacy policy · Egyptian Students’ Union in Türkiye','Home'],tr:['Gizlilik politikası · Mısırlı Öğrenciler Birliği – Türkiye','Ana sayfa']}[L];
  D.title=T[0];D.getElementById('back').textContent=T[1];
})();
