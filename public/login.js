document.querySelector('#sign-in').addEventListener('submit',async e=>{e.preventDefault();const button=e.target.querySelector('button'),error=document.querySelector('#error');button.disabled=true;error.textContent='';try{const r=await fetch('/api/index?action=login',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:document.querySelector('#username').value,password:document.querySelector('#password').value})});const data=await r.json();if(!r.ok)throw Error(data.error||'Unable to sign in.');location.replace('/');}catch(err){error.textContent=err.message;}finally{button.disabled=false;}});

// Gentle card tilt with a fine pointer; off for reduced motion.
(function () {
  var card = document.querySelector("main");
  if (!card || matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(pointer: fine)").matches) return;
  card.style.transition = "transform .5s cubic-bezier(.2,.7,.2,1)";
  document.addEventListener("pointermove", function (e) {
    var x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    card.style.transform = "perspective(1100px) rotateY(" + (x * 4).toFixed(2) + "deg) rotateX(" + (-y * 4).toFixed(2) + "deg)";
  });
  document.addEventListener("pointerleave", function () { card.style.transform = ""; });
})();
