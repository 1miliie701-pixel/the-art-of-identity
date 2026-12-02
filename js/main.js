// THE ART OF IDENTITY — navigation and demo interactions
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
}
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const note = document.querySelector('#formNote');
    if (note) note.textContent = '感謝你的訊息！目前為展示網站，表單尚未實際寄出。';
    contactForm.reset();
  });
}
