(function(){
var WA="5592900000000"; /* troque pelo WhatsApp da clínica: 55 + DDD + número */
var g=function(i){return document.getElementById(i).value.trim()};
document.getElementById("wa").href="https://wa.me/"+WA+"?text="+encodeURIComponent("Olá! Gostaria de agendar uma avaliação na Vittaderme.");
function send(){
  if(!g("n")){document.getElementById("n").focus();return}
  var m="Olá! Meu nome é "+g("n")+". Gostaria de agendar uma avaliação ("+g("q").toLowerCase()+") para: "+g("t")+"."+(g("w")?" Meu WhatsApp: "+g("w")+".":"");
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(m),"_blank","noopener");
}
var top=document.getElementById("top"),vs=document.querySelectorAll(".bgv,.tv");
function sc(){top.classList.toggle("solid",window.scrollY>40)}sc();window.addEventListener("scroll",sc,{passive:true});
if(matchMedia("(prefers-reduced-motion:reduce)").matches||(navigator.connection&&navigator.connection.saveData)){vs.forEach(function(v){v.removeAttribute("autoplay");v.pause()})}else{vs.forEach(function(v){var p=v.play();if(p&&p.catch)p.catch(function(){addEventListener("pointerdown",function(){v.play()},{once:true})})})}
var b=document.getElementById("go");
b.addEventListener("click",send);
b.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();send()}});
})();
