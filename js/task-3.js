const textInput = document.querySelector('#name-input');
const output = document.querySelector('#name-output');

textInput.addEventListener('input', event => {
  const outputName = event.currentTarget.value.trim();
  output.textContent = outputName === '' ? 'Anonymous' : outputName;
});
