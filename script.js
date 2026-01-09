
    // year
    document.getElementById('year').textContent = new Date().getFullYear();

    // mobile menu (simple)
    const menuToggle = document.getElementById('menuToggle');
    menuToggle && menuToggle.addEventListener('click', () => {
      const nav = document.querySelector('nav ul');
      if (!nav) return;
      if (nav.style.display === 'flex') {
        nav.style.display = '';
      } else {
        nav.style.display = 'flex';
        nav.style.flexDirection = 'column';
        nav.style.background = 'transparent';
        nav.style.position = 'absolute';
        nav.style.right = '18px';
        nav.style.top = '64px';
        nav.style.padding = '12px';
        nav.style.borderRadius = '10px';
      }
    });

    // smooth reveal on scroll
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          // animate children skill bars if present
          entry.target.querySelectorAll('.bar > i').forEach(i => {
            const w = i.getAttribute('data-width') || '60%';
            i.style.width = w;
          });
        }
      });
    }, {threshold: 0.12});

    document.querySelectorAll('[data-animate]').forEach(el => {
      observer.observe(el);
    });

    // Also observe sections with fade-up class
    document.querySelectorAll('.fade-up').forEach(el => {
      observer.observe(el);
    });

    // Testimonials slider
    (function(){
      const slides = document.getElementById('slides');
      const dotsContainer = document.getElementById('dots');
      if(!slides || !dotsContainer) return;
      const total = slides.children.length;
      let index = 0;
      // build dots
      for(let i=0;i<total;i++){
        const d = document.createElement('button');
        d.setAttribute('aria-label','go to slide '+(i+1));
        d.style.width='10px'; d.style.height='10px'; d.style.borderRadius='50%';
        d.style.border='0'; d.style.background=i===0? 'linear-gradient(90deg,var(--accent),var(--accent-2))' : 'rgba(255,255,255,0.06)';
        d.style.cursor='pointer';
        d.addEventListener('click', ()=> { go(i); resetAuto(); });
        dotsContainer.appendChild(d);
      }
      const dots = Array.from(dotsContainer.children);
      function go(i){
        index = i;
        const w = slides.children[0].getBoundingClientRect().width + 12; // gap
        slides.style.transform = `translateX(-${i * (100)}%)`; // use percent - simpler
        dots.forEach((d,ii)=> d.style.background = ii===i? 'linear-gradient(90deg,var(--accent),var(--accent-2))' : 'rgba(255,255,255,0.06)');
      }
      // autoplay
      let timer = setInterval(()=> { index = (index+1) % total; go(index); }, 4200);
      function resetAuto(){ clearInterval(timer); timer = setInterval(()=> { index = (index+1) % total; go(index); }, 4200); }
      // initial
      go(0);
    })();

    // Contact form demo: simple validation + fake send
    const form = document.getElementById('contactForm');
    const formMsg = document.getElementById('formMsg');
    form && form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      if (!name || !email || !message) {
        formMsg.textContent = 'Please fill required fields.';
        return;
      }
      // Basic email pattern
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        formMsg.textContent = 'Please enter a valid email.';
        return;
      }
      formMsg.style.color = 'var(--muted)';
      formMsg.textContent = 'Sending message...';
      // simulate send
      setTimeout(()=>{
        form.reset();
        formMsg.style.color = '#8ff0c2';
        formMsg.textContent = `Thanks, ${name}! Message sent (demo).`;
      }, 900);
    });

    // Tiny visual polish: avatar parallax on mouse move
    const avatar = document.getElementById('avatar');
    if (avatar) {
      document.addEventListener('mousemove', (e) => {
        const rect = avatar.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width/2)) / 40;
        const dy = (e.clientY - (rect.top + rect.height/2)) / 40;
        avatar.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx/10}deg)`;
      });
      document.addEventListener('mouseleave', ()=> avatar.style.transform = '');
    }

    // make slides container widths consistent (for transform percent behavior)
    window.addEventListener('load', () => {
      const slides = document.getElementById('slides');
      if (slides) {
        slides.style.width = '100%';
        Array.from(slides.children).forEach(c => c.style.width = '100%');
      }
    });