const getCodeButton = document.getElementById('getCodeButton');
const giftBoxLink = document.getElementById('giftBoxLink');

if (getCodeButton && giftBoxLink) {
  giftBoxLink.classList.add('disabled');
  giftBoxLink.setAttribute('aria-disabled', 'true');

  getCodeButton.addEventListener('click', (event) => {
    event.preventDefault();
    window.open('https://wa.link/u4dd9e', '_blank', 'noopener,noreferrer');
    giftBoxLink.classList.remove('disabled');
    giftBoxLink.setAttribute('aria-disabled', 'false');
  });

  giftBoxLink.addEventListener('click', () => {
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 5000);
  });
}
