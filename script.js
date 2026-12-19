(function(){
var f=document.getElementById('fecha'),h=document.getElementById('hora'),hint=document.getElementById('hint');
var L=['13:15','13:45','14:15','14:45'],N=['19:15','19:45','20:15','20:45','21:15'];
var dpb=document.getElementById('dpb'),cal=document.getElementById('cal'),today=new Date();
today.setHours(0,0,0,0);
var view=new Date(today.getFullYear(),today.getMonth(),1),minM=view.getTime();
var MES=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
function iso(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function render(){
  var y=view.getFullYear(),m=view.getMonth(),first=(new Date(y,m,1).getDay()+6)%7,n=new Date(y,m+1,0).getDate(),i,d,dt,off,c;
  var h='<div class="ch"><button type="button" class="cn" data-n="-1" aria-label="Mes anterior"'+(view.getTime()<=minM?' disabled':'')+'>‹</button><span>'+MES[m]+' '+y+'</span><button type="button" class="cn" data-n="1" aria-label="Mes siguiente">›</button></div><div class="cg">';
  'LMXJVSD'.split('').forEach(function(w){h+='<span class="cw">'+w+'</span>'});
  for(i=0;i<first;i++)h+='<span></span>';
  for(d=1;d<=n;d++){
    dt=new Date(y,m,d);off=dt<today||dt.getDay()===1;
    c='cd'+(iso(dt)===f.value?' sel':'')+(dt.getTime()===today.getTime()?' hoy':'');
    h+='<button type="button" class="'+c+'" data-d="'+iso(dt)+'"'+(off?' disabled':'')+'>'+d+'</button>';
  }
  cal.innerHTML=h+'</div><p class="cl">Los lunes cerramos.</p>';
}
function close(){cal.classList.remove('open');dpb.setAttribute('aria-expanded','false')}
dpb.addEventListener('click',function(){
  var o=cal.classList.toggle('open');dpb.setAttribute('aria-expanded',o?'true':'false');
  if(o)render();
});
cal.addEventListener('click',function(e){
  var b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.n){view=new Date(view.getFullYear(),view.getMonth()+Number(b.dataset.n),1);render();return}
  if(b.dataset.d){
    f.value=b.dataset.d;
    dpb.textContent=new Date(b.dataset.d+'T12:00:00').toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'});
    close();f.dispatchEvent(new Event('change'));dpb.focus();
  }
});
document.addEventListener('click',function(e){if(!e.target.closest('.field'))close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){close();dpb.focus()}});
function slots(){
  h.innerHTML='';
  if(!f.value){hint.textContent='Elige una fecha para ver las horas disponibles.';return}
  var d=new Date(f.value+'T12:00:00').getDay(),s;
  if(d===1){hint.textContent='Los lunes estamos cerrados. Elige otro día.';return}
  s=d===0?L:L.concat(N);
  hint.textContent=d===0?'Los domingos solo abrimos a mediodía.':'';
  s.forEach(function(x){var o=document.createElement('option');o.textContent=x;h.appendChild(o)});
}
f.addEventListener('change',slots);slots();
document.getElementById('rf').addEventListener('submit',function(e){
  e.preventDefault();
  if(!f.value||!h.value||!nombre.value.trim()||!tel.value.trim()||!mail.value.trim()){hint.textContent='Completa fecha, hora, nombre, teléfono y correo para reservar.';return}
  var p=pax.value,fd=new Date(f.value+'T12:00:00').toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'});
  okt.textContent='Mesa para '+p+(p==='1'?' persona':' personas')+', el '+fd+' a las '+h.value+', a nombre de '+nombre.value.trim()+'. Para comer: '+document.querySelector('input[name="menu"]:checked').value+'. Es una demostración: la reserva no se registra.';
  rf.style.display='none';ok.style.display='block';
});
})();
