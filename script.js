// WebNova — Animations & Before/After & Form handling

// Reveal on scroll (IntersectionObserver)
const observer = new IntersectionObserver((entries)=>{
  for(const e of entries){
    if(e.isIntersecting){
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  }
},{threshold: 0.15});

document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Before/After sliders
function initBeforeAfter(card){
  const after = card.querySelector('.after');
  const slider = card.querySelector('.ba-slider');
  if(!after || !slider) return;
  const setClip = (val)=>{ after.style.clipPath = `inset(0 0 0 ${val}%)`; };
  setClip(50);
  slider.addEventListener('input', e=> setClip(e.target.value));
}
document.querySelectorAll('.ba-card').forEach(initBeforeAfter);

// Formspree async submit + inline success message
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

if(form){
  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    status.textContent = 'Envoi en cours…';
    const action = form.getAttribute('action');
    if(action.includes('[ID_Formspree]')){
      status.textContent = '⚠️ Configurez Formspree : remplacez [ID_Formspree] par votre ID. Le message n\'a pas été envoyé.';
      return;
    }
    try{
      const data = new FormData(form);
      const res = await fetch(action, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } });
      if(res.ok){
        status.textContent = '✅ Merci ! Votre message a bien été envoyé.';
        form.reset();
      } else {
        status.textContent = '❌ Une erreur est survenue. Réessayez ou contactez-nous par e-mail.';
      }
    } catch(err){
      status.textContent = '❌ Erreur réseau. Vérifiez votre connexion.';
    }
  });
}
