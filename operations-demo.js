/* Presentation demo: local deterministic state only, no sensors, network or external systems. */
(() => {
 const root=document.querySelector('.ops-demo'); if(!root)return;
 const t=JSON.parse(root.querySelector('.ops-config').textContent), q=s=>root.querySelector(s);
 const cameras=[...root.querySelectorAll('[data-camera]')], grid=q('.ops-camera-grid'), scene=q('.ops-scene');
 const controls=Object.fromEntries([...root.querySelectorAll('[data-action]')].map(b=>[b.dataset.action,b]));
 let phase='ready',selected=null,zoom=false,history=[];
 function log(message){history.push(message)}
 function render(){
  root.dataset.phase=phase;
  const states={ready:t.ready,planned:t.planned,pending:t.pending,reviewed:t.reviewed};
  q('[data-out=status]').textContent=states[phase];
  q('[data-out=count]').textContent=phase==='pending'?'1':'0';
  q('[data-out=view]').textContent=selected===null?t.mode:'CAM 0'+(selected+1)+' · '+t.labels[selected];
  q('[data-out=history]').replaceChildren(...(history.length?history:[t.empty]).map(v=>{const li=document.createElement('li');li.textContent=v;if(!history.length)li.className='ops-empty';return li}));
  if(controls.plan)controls.plan.disabled=phase!=='ready';
  controls.trigger.disabled=t.kind==='sarisa'?phase!=='planned':phase!=='ready';
  controls.review.disabled=phase!=='pending';
  if(controls.overview){controls.overview.disabled=selected===null;grid.dataset.focus=String(selected!==null)}
  cameras.forEach((cam,i)=>{cam.classList.toggle('ops-selected',selected===i);cam.setAttribute('aria-pressed',String(selected===i));cam.dataset.alert=String(phase==='pending'&&i===1)});
  if(scene){scene.dataset.zoom=String(zoom);controls.zoom.textContent=zoom?t.unzoom:t.zoom;controls.zoom.setAttribute('aria-pressed',String(zoom))}
 }
 for(const [action,button] of Object.entries(controls))button.addEventListener('click',()=>{
  switch(action){
   case 'plan': if(phase!=='ready')return;phase='planned';log(t.planEvent);break;
   case 'trigger': if(t.kind==='sarisa'?phase!=='planned':phase!=='ready')return;phase='pending';log(t.scenario);if(grid){selected=null}break;
   case 'review': if(phase!=='pending')return;phase='reviewed';log(t.done);break;
   case 'reset': phase='ready';selected=null;zoom=false;history=[];break;
   case 'overview':selected=null;break;
   case 'zoom':zoom=!zoom;break;
  }
  render();
 });
 cameras.forEach((button,i)=>button.addEventListener('click',()=>{selected=selected===i?null:i;render()}));
 render();
})();
