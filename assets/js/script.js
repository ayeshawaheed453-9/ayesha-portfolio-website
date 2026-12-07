(function(){
var K="aw-portfolio-v5",P="aw-pic-v4",root=document.documentElement,main=document.getElementById("main"),img=document.getElementById("img");
try{var t=localStorage.getItem("aw-theme");if(t)root.setAttribute("data-theme",t);var s=localStorage.getItem(K);if(s)main.innerHTML=s;var p=localStorage.getItem(P);if(p)img.src=p}catch(e){}
function save(){try{localStorage.setItem(K,main.innerHTML.replace(/ contenteditable="true"/g,""))}catch(e){}}
function setEd(on){document.body.classList.toggle("edit",on);main.querySelectorAll("[data-e]").forEach(function(n){on?n.setAttribute("contenteditable","true"):n.removeAttribute("contenteditable")});if(!on)save()}
document.getElementById("th").onclick=function(){var d=root.getAttribute("data-theme")||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light");var n=d==="dark"?"light":"dark";root.setAttribute("data-theme",n);try{localStorage.setItem("aw-theme",n)}catch(e){}};
document.addEventListener("click",function(e){
var x=e.target.closest(".x");if(x){x.parentNode.remove();save();return}
var a=e.target.closest(".add");if(a){var ul=a.previousElementSibling,li=document.createElement("li");li.setAttribute("data-e","");li.setAttribute("contenteditable","true");li.innerHTML='New item<button class="x" aria-label="Remove">×</button>';ul.appendChild(li);save();return}
if(e.target.closest(".hf")&&document.body.classList.contains("edit"))document.getElementById("upf").click()});
document.addEventListener("input",function(){if(document.body.classList.contains("edit"))save()});
document.addEventListener("change",function(e){if(e.target.id!=="upf")return;var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){img.src=r.result;try{localStorage.setItem(P,r.result)}catch(x){}};r.readAsDataURL(f)});
document.addEventListener("submit",function(e){if(e.target.id!=="cf")return;e.preventDefault();var f=e.target;
location.href="mailto:ayeshawaheed1254@gmail.com?subject="+encodeURIComponent("Portfolio message from "+f.n.value)+"&body="+encodeURIComponent(f.m.value+"\n\nFrom: "+f.n.value+" ("+f.e.value+")");
document.getElementById("cfm").textContent="Opening your email app to send this message."});
var secs=document.querySelectorAll("main section[id]"),links=document.querySelectorAll("#nv a");
if("IntersectionObserver" in window){
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add("on");io.unobserve(en.target)}})},{threshold:.1});
document.querySelectorAll(".rv").forEach(function(n){io.observe(n)});
var so=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){links.forEach(function(l){l.classList.toggle("on",l.getAttribute("href")==="#"+en.target.id)})}})},{rootMargin:"-40% 0px -55% 0px"});
secs.forEach(function(n){so.observe(n)})}else document.querySelectorAll(".rv").forEach(function(n){n.classList.add("on")});
})();
