document.addEventListener('DOMContentLoaded', () => {
  const carSelect = document.getElementById('preferred-car');
  const form = document.getElementById('contact-form');
  const successMsg = document.getElementById('success-msg');

  // Populate car select
  const sortedCars = [...carsData].sort((a, b) => a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model));
  
  sortedCars.forEach(car => {
    const option = document.createElement('option');
    option.value = car.id;
    option.textContent = `${car.brand} ${car.model} (₹ ${car.priceRange})`;
    carSelect.appendChild(option);
  });

  // Handle Form Submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simulate API Call
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
      form.style.display = 'none';
      successMsg.style.display = 'block';
    }, 1500);
  });
});
