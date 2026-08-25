document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('details-container');
  
  // Get ID from URL
  const urlParams = new URLSearchParams(window.location.search);
  const carId = urlParams.get('id');

  const car = carsData.find(c => c.id === carId);

  if (!car) {
    container.innerHTML = `
      <div style="text-align: center; padding: 5rem;">
        <h2>Car not found</h2>
        <a href="index.html" class="btn btn-primary" style="margin-top: 1rem;">Back to Explore</a>
      </div>
    `;
    return;
  }

  const isSaved = isInWishlist(car.id);

  // Render Details
  container.innerHTML = `
    <a href="index.html" style="color: var(--text-muted); text-decoration: none; display: inline-block; margin-bottom: 1rem;">&larr; Back to Listings</a>
    
    <div class="details-layout">
      <!-- Left: Images and Specs -->
      <div>
        <div class="gallery-main">
          <img id="main-image" src="${car.image}" alt="${car.model}">
        </div>
        <div class="gallery-thumbs">
          ${car.gallery.map((img, i) => `
            <img src="${img}" class="thumb ${i === 0 ? 'active' : ''}" onclick="changeImage('${img}', this)">
          `).join('')}
        </div>

        <table class="specs-table">
          <tbody>
            <tr>
              <th>Engine Capacity</th>
              <td>${car.engine}</td>
            </tr>
            <tr>
              <th>Mileage / Range</th>
              <td>${car.mileage}</td>
            </tr>
            <tr>
              <th>Seating Capacity</th>
              <td>${car.seating} Persons</td>
            </tr>
            <tr>
              <th>Safety Features</th>
              <td>${car.safety}</td>
            </tr>
            <tr>
              <th>Fuel Options</th>
              <td>${car.fuelOptions.join(', ')}</td>
            </tr>
            <tr>
              <th>Body Type</th>
              <td>${car.type}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Right: Info and Calculator -->
      <div>
        <span class="car-brand" style="font-size: 1.2rem;">${car.brand}</span>
        <h1 style="font-family: var(--font-heading); font-size: 3rem; margin-bottom: 0.5rem;">${car.model}</h1>
        <div class="car-price" style="font-size: 2rem; color: var(--primary-color);">₹ ${car.priceRange}</div>
        
        <div style="display: flex; gap: 1rem; margin: 2rem 0;">
          <button class="btn btn-primary" onclick="alert('Demo: Redirecting to test drive booking form...')">Book Test Drive</button>
          <button id="detail-wishlist-btn" class="btn btn-outline ${isSaved ? 'active' : ''}" style="${isSaved ? 'color: var(--primary-color); border-color: var(--primary-color);' : ''}">
            ${isSaved ? '♥ Saved to Wishlist' : '♡ Add to Wishlist'}
          </button>
        </div>

        <div class="emi-calculator">
          <h3 style="font-family: var(--font-heading); margin-bottom: 1.5rem;">EMI Calculator</h3>
          
          <div class="form-group">
            <label>Car Price (₹)</label>
            <input type="number" id="calc-price" value="${car.priceMin}" readonly>
          </div>
          
          <div class="form-group">
            <label>Down Payment (₹)</label>
            <input type="number" id="calc-dp" value="${Math.round(car.priceMin * 0.2)}">
          </div>
          
          <div class="form-group">
            <label>Interest Rate (%)</label>
            <input type="number" id="calc-rate" value="9.5" step="0.1">
          </div>
          
          <div class="form-group">
            <label>Loan Tenure (Years)</label>
            <select id="calc-tenure">
              <option value="1">1 Year</option>
              <option value="2">2 Years</option>
              <option value="3">3 Years</option>
              <option value="4">4 Years</option>
              <option value="5" selected>5 Years</option>
              <option value="7">7 Years</option>
            </select>
          </div>
          
          <div style="margin-top: 1rem;">
            <span style="color: var(--text-muted);">Estimated EMI</span>
            <div class="emi-result" id="emi-result">₹ 0 / month</div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Gallery Logic
  window.changeImage = (src, el) => {
    document.getElementById('main-image').src = src;
    document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
  };

  // Wishlist Logic
  const wishlistBtn = document.getElementById('detail-wishlist-btn');
  wishlistBtn.addEventListener('click', () => {
    const active = toggleWishlist(car.id);
    if (active) {
      wishlistBtn.innerHTML = '♥ Saved to Wishlist';
      wishlistBtn.style.color = 'var(--primary-color)';
      wishlistBtn.style.borderColor = 'var(--primary-color)';
    } else {
      wishlistBtn.innerHTML = '♡ Add to Wishlist';
      wishlistBtn.style.color = '';
      wishlistBtn.style.borderColor = '';
    }
  });

  // EMI Calculator Logic
  const priceInput = document.getElementById('calc-price');
  const dpInput = document.getElementById('calc-dp');
  const rateInput = document.getElementById('calc-rate');
  const tenureInput = document.getElementById('calc-tenure');
  const resultDiv = document.getElementById('emi-result');

  const calculateEMI = () => {
    const p = parseFloat(priceInput.value) - parseFloat(dpInput.value);
    const r = parseFloat(rateInput.value) / 12 / 100;
    const n = parseFloat(tenureInput.value) * 12;

    if (p <= 0) {
      resultDiv.textContent = '₹ 0 / month';
      return;
    }

    // EMI Formula: P * r * (1 + r)^n / ((1 + r)^n - 1)
    const emi = p * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
    resultDiv.textContent = formatPrice(emi) + ' / month';
  };

  [dpInput, rateInput, tenureInput].forEach(input => {
    input.addEventListener('input', calculateEMI);
  });

  // Initial Calculation
  calculateEMI();
});
