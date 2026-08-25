document.addEventListener('DOMContentLoaded', () => {
  const emptyView = document.getElementById('empty-wishlist');
  const contentView = document.getElementById('wishlist-content');
  const grid = document.getElementById('wishlist-grid');
  const compareTable = document.getElementById('compare-table');

  const renderWishlist = () => {
    // Refresh wishlist from localStorage just in case
    const currentWishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    if (currentWishlist.length === 0) {
      emptyView.style.display = 'block';
      contentView.style.display = 'none';
      return;
    }

    emptyView.style.display = 'none';
    contentView.style.display = 'block';
    grid.innerHTML = '';
    compareTable.innerHTML = '';

    const savedCars = carsData.filter(car => currentWishlist.includes(car.id));

    // Render Grid
    savedCars.forEach(car => {
      const card = document.createElement('div');
      card.className = 'car-card';
      card.innerHTML = `
        <div class="car-img-wrapper">
          <img src="${car.image}" alt="${car.brand} ${car.model}" class="car-image">
        </div>
        <div class="car-info">
          <span class="car-brand">${car.brand}</span>
          <h2 class="car-model">${car.model}</h2>
          <div class="car-price">₹ ${car.priceRange}</div>
          
          <div class="car-actions">
            <a href="details.html?id=${car.id}" class="btn btn-primary btn-view">View Details</a>
            <button class="btn-icon remove-wishlist-btn active" data-id="${car.id}" title="Remove from Wishlist">
              ♥
            </button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });

    // Handle Removes
    document.querySelectorAll('.remove-wishlist-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.id;
        toggleWishlist(id);
        renderWishlist(); // Re-render everything
      });
    });

    // Render Comparison Table (max 4 cars for UI sake)
    const compareCars = savedCars.slice(0, 4);

    let tableHTML = `
      <thead>
        <tr>
          <th style="width: 20%; text-align: left;">Feature</th>
          ${compareCars.map(car => `
            <th>
              <img src="${car.image}" alt="${car.model}">
              <br>
              <a href="details.html?id=${car.id}" style="color: var(--text-light); text-decoration: none;">
                ${car.brand} <br> <span style="color: var(--primary-color);">${car.model}</span>
              </a>
              <br>
              <button class="remove-compare" onclick="toggleWishlist('${car.id}'); location.reload();" title="Remove">&times;</button>
            </th>
          `).join('')}
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="text-align: left; font-weight: 600;">Price</td>
          ${compareCars.map(car => `<td>₹ ${car.priceRange}</td>`).join('')}
        </tr>
        <tr>
          <td style="text-align: left; font-weight: 600;">Body Type</td>
          ${compareCars.map(car => `<td>${car.type}</td>`).join('')}
        </tr>
        <tr>
          <td style="text-align: left; font-weight: 600;">Fuel Options</td>
          ${compareCars.map(car => `<td>${car.fuelOptions.join(', ')}</td>`).join('')}
        </tr>
        <tr>
          <td style="text-align: left; font-weight: 600;">Engine</td>
          ${compareCars.map(car => `<td>${car.engine}</td>`).join('')}
        </tr>
        <tr>
          <td style="text-align: left; font-weight: 600;">Mileage</td>
          ${compareCars.map(car => `<td>${car.mileage}</td>`).join('')}
        </tr>
        <tr>
          <td style="text-align: left; font-weight: 600;">Seating</td>
          ${compareCars.map(car => `<td>${car.seating}</td>`).join('')}
        </tr>
        <tr>
          <td style="text-align: left; font-weight: 600;">Safety</td>
          ${compareCars.map(car => `<td>${car.safety}</td>`).join('')}
        </tr>
      </tbody>
    `;

    compareTable.innerHTML = tableHTML;
  };

  renderWishlist();
});
