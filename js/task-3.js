const nameOutput = document.querySelector('#name-output');
const input = document.querySelector('#name-input');
input.addEventListener('input', () => {
  nameOutput.textContent = input.value;
});
