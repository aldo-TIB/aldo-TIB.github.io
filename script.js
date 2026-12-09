const button = document.querySelector('button');
const intro = document.querySelector('#introduction');

const sayThanks = function() {
  intro.textContent = 'Kepo banget dah, HIHUUUUUUUUU!';
}

button.addEventListener('click', sayThanks);

