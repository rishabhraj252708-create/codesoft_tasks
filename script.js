document.addEventListener('DOMContentLoaded', () => {
	// year
	const yearEl = document.getElementById('year');
	if (yearEl) yearEl.textContent = new Date().getFullYear();

	// nav toggle
	const nav = document.getElementById('nav');
	const navToggle = document.getElementById('navToggle');
	navToggle && navToggle.addEventListener('click', () => {
		nav && nav.classList.toggle('open');
		navToggle.classList.toggle('opened');
	});

	// smooth scroll for internal links
	document.querySelectorAll('a[href^="#"]').forEach(a=>{
		a.addEventListener('click', e=>{
			const href = a.getAttribute('href');
			if(href === '#' || href === '#!') return;
			const t = document.querySelector(href);
			if(t){ e.preventDefault(); t.scrollIntoView({behavior:'smooth',block:'start'}); if(nav) nav.classList.remove('open'); }
		})
	});

	// reveal on scroll
	const revealEls = document.querySelectorAll('.reveal');
	const io = new IntersectionObserver((entries)=>{
		entries.forEach(e=>{ if(e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
	},{threshold:0.12});
	revealEls.forEach(el=>io.observe(el));

	// form handling (demo only)
	const form = document.getElementById('contactForm');
	const msg = document.getElementById('formMessage');
	if(form){
		form.addEventListener('submit', (e)=>{
			e.preventDefault();
			const name = form.name.value.trim();
			const email = form.email.value.trim();
			const message = form.message.value.trim();
			if(!name||!email||!message){ msg.textContent = 'Please complete all fields.'; return; }
			msg.textContent = 'Sending…';
			// Simulate async send
			setTimeout(()=>{ form.reset(); msg.textContent = 'Thanks! We will get back to you soon.'; },800);
		});
	}
});

