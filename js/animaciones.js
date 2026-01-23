document.addEventListener('DOMContentLoaded', () => {
    const contactos = document.querySelectorAll('.fade-in');

    contactos.forEach((contacto, index) => {
        setTimeout(() => {
            contacto.classList.add('show');
        }, index * 150);
    });
});
