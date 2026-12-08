const button = document.querySelector('button');
const intro = document.querySelector('.introduction');

const sayThanks = function() {
  intro.textContent = 'Hello, thank you for clicking the button!';
}

button.addEventListener('click', sayThanks);