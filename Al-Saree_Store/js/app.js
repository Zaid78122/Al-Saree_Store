// js/app.js - interactions and form validation
document.addEventListener('DOMContentLoaded', function(){
  // Simple show/hide for mobile nav (if present)
  const toggles = document.querySelectorAll('[data-toggle-target]');
  toggles.forEach(btn=>{
    btn.addEventListener('click', ()=> {
      const sel = btn.getAttribute('data-toggle-target');
      document.querySelectorAll(sel).forEach(el=>el.classList.toggle('hidden'));
    });
  });

  // Form validation for login/signup
  function attachValidation(formSelector){
    const form = document.querySelector(formSelector);
    if(!form) return;
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('[required]').forEach(inp=>{
        if(!inp.value.trim()){
          valid = false;
          inp.classList.add('error');
          showMessage(form, 'يرجى تعبئة الحقول المطلوبة', true);
        } else {
          inp.classList.remove('error');
        }
      });
      if(valid){
        showMessage(form, 'تم الإرسال بنجاح (محليًا)', false);
        // simulate success
        setTimeout(()=> {
          if(form.dataset.redirect) window.location.href = form.dataset.redirect;
        }, 900);
      }
    });
  }

  function showMessage(form, text, isError){
    let box = form.querySelector('.form-msg');
    if(!box){
      box = document.createElement('div');
      box.className = 'form-msg';
      box.style.marginTop='8px';
      form.prepend(box);
    }
    box.textContent = text;
    box.style.color = isError ? 'crimson' : '#0a0';
    setTimeout(()=> box.textContent = '', 2500);
  }

  attachValidation('#loginForm');
  attachValidation('#signupForm');

  // Simple countdown example (sale)
  const cd = document.querySelector('#countdown');
  if(cd){
    let seconds = 3600; // 1 hour
    const tick = ()=>{
      const h = Math.floor(seconds/3600);
      const m = Math.floor((seconds%3600)/60);
      const s = seconds%60;
      cd.textContent = `${h.toString().padStart(2,'0')}:${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
      if(seconds>0) seconds--;
      else clearInterval(interval);
    }
    tick();
    const interval = setInterval(tick,1000);
  }

  // show/hide product details
  document.querySelectorAll('.show-desc').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const target = btn.dataset.target;
      document.querySelectorAll(target).forEach(el=>el.classList.toggle('hidden'));
    });
  });

});