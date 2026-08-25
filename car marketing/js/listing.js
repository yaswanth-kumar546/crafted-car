document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('cars-grid');
  const brandSelect = document.getElementById('filter-brand');
  const typeSelect = document.getElementById('filter-type');
  const fuelContainer = document.getElementById('filter-fuel');

  // Populate Filters
  const brands = [...new Set(carsData.map(car => car.brand))].sort();
  const types = [...new Set(carsData.map(car => car.type))].sort();
  
  const allFuels = new Set();
  carsData.forEach(car => car.fuelOptions.forEach(f => allFuels.add(f)));
  const fuels = [...allFuels].sort();

  brands.forEach(brand => {
    const option = document.createElement('option');
    option.value = brand;
    option.textContent = brand;
    brandSelect.appendChild(option);
  });

  types.forEach(type => {
    const option = document.createElement('option');
    option.value = type;
    option.textContent = type;
    typeSelect.appendChild(option);
  });

  fuels.forEach(fuel => {
    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.value = fuel;
    checkbox.className = 'fuel-checkbox';
    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(` ${fuel}`));
    fuelContainer.appendChild(label);
  });

  // Render Cars
  const renderCars = (cars) => {
    grid.innerHTML = '';
    if (cars.length === 0) {
      grid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: var(--text-muted);">No cars found matching your filters.</p>';
      return;
    }

    cars.forEach(car => {
      const isSaved = isInWishlist(car.id);
      
      const card = document.createElement('div');
      card.className = 'car-card';
      card.innerHTML = `
        <div class="car-img-wrapper">
          <span class="car-badge">${car.year}</span>
          <img src="${car.image}" alt="${car.brand} ${car.model}" class="car-image">
        </div>
        <div class="car-info">
          <span class="car-brand">${car.brand}</span>
          <h2 class="car-model">${car.model}</h2>
          <div class="car-price">₹ ${car.priceRange}</div>
          
          <div class="car-specs-mini">
            <span>${car.type}</span>
            <span>•</span>
            <span>${car.fuelOptions.join(', ')}</span>
          </div>
          
          <div class="car-actions">
            <a href="details.html?id=${car.id}" class="btn btn-primary btn-view">View Details</a>
            <button class="btn-icon wishlist-btn ${isSaved ? 'active' : ''}" data-id="${car.id}" title="Add to Wishlist">
              ${isSaved ? '♥' : '♡'}
            </button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });

    // Add event listeners to wishlist buttons
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.closest('.wishlist-btn').dataset.id;
        const active = toggleWishlist(id);
        
        // Update styling instantly
        const btnElement = e.target.closest('.wishlist-btn');
        if (active) {
          btnElement.classList.add('active');
          btnElement.textContent = '♥';
        } else {
          btnElement.classList.remove('active');
          btnElement.textContent = '♡';
        }
      });
    });
  };

  // Filtering Logic
  const applyFilters = () => {
    const selectedBrand = brandSelect.value;
    const selectedType = typeSelect.value;
    const checkedFuels = Array.from(document.querySelectorAll('.fuel-checkbox:checked')).map(cb => cb.value);

    const filtered = carsData.filter(car => {
      const matchBrand = selectedBrand === 'all' || car.brand === selectedBrand;
      const matchType = selectedType === 'all' || car.type === selectedType;
      const matchFuel = checkedFuels.length === 0 || checkedFuels.some(f => car.fuelOptions.includes(f));

      return matchBrand && matchType && matchFuel;
    });

    renderCars(filtered);
  };

  // Event Listeners for Filters
  brandSelect.addEventListener('change', applyFilters);
  typeSelect.addEventListener('change', applyFilters);
  document.querySelectorAll('.fuel-checkbox').forEach(cb => {
    cb.addEventListener('change', applyFilters);
  });

  // Initial Render
  renderCars(carsData);
});
