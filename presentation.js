// Simulate a fictional Fire Eye smoke event; no device access or network requests.
(() => {
 const panel=document.querySelector('.presentation-fireeye');
 if(!panel)return;
 const start=document.getElementById('fireeye-simulate'),reset=document.getElementById('fireeye-reset'),status=document.getElementById('fireeye-sim-status');
 if(!start||!reset||!status)return;
 function setActive(active){panel.dataset.active=String(active);start.setAttribute('aria-pressed',String(active));status.textContent=active?status.dataset.event:status.dataset.standby;}
 start.addEventListener('click',()=>setActive(true));
 reset.addEventListener('click',()=>setActive(false));
 setActive(false);
})();
