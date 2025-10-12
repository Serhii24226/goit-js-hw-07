function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}
const div = document.querySelector('.widget');
const color = document.querySelector('.color');

const changeColor = () => {
  const randomColor = getRandomHexColor();
  div.style.backgroundColor = randomColor;
  color.textContent = randomColor;
};

const button = document.querySelector('.change-color');
button.addEventListener('click', changeColor);
