const contactForm = document.querySelector('#contact-form');

document.querySelectorAll('[data-scroll]').forEach((button) => {
	button.addEventListener('click', () => {
		document.querySelector(button.dataset.scroll)?.scrollIntoView({ behavior: 'smooth' });
	});
});

contactForm.addEventListener('submit', (event) => {
	event.preventDefault();
	const feedback = contactForm.parentElement.querySelector('.form-feedback');
	feedback.textContent = 'Recebemos seu contato. Em breve falaremos com você.';
	contactForm.reset();
});
