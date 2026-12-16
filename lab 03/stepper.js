// Drill 1 - quantity stepper: + and - buttons change the number, never below 1
const minusBtn = document.getElementById('minus');
const plusBtn = document.getElementById('plus');
const qtyOutput = document.getElementById('qty');

let quantity = 1;

function render() {
  qtyOutput.textContent = quantity;
  minusBtn.disabled = quantity <= 1;   // cannot go below 1
}

plusBtn.addEventListener('click', () => {
  quantity++;
  render();
});

minusBtn.addEventListener('click', () => {
  if (quantity > 1) quantity--;
  render();
});

render();
