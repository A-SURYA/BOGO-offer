const options = document.querySelectorAll('.option');
const total = document.getElementById('total');

options.forEach(option => {
  const sizeColor = option.querySelector('.size-color');

  option.addEventListener('click', () => {
    // Collapse all options
    options.forEach(o => {
      o.classList.remove('expanded');
      const sc = o.querySelector('.size-color');
      if (sc) sc.classList.remove('active');
    });

    // Expand clicked option
    option.classList.add('expanded');
    if (sizeColor) sizeColor.classList.add('active');

    // Check radio
    option.querySelector('input[type="radio"]').checked = true;

    // Update total price
    const price = option.getAttribute('data-price');
    total.textContent = parseFloat(price).toFixed(2);
  });
});
