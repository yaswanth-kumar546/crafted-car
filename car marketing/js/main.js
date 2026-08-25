// Main utility functions

// Format price in Indian Rupee format
const formatPrice = (price) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(price);
};

// Wishlist Management
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

const saveWishlist = () => {
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  updateWishlistCount();
};

const toggleWishlist = (carId) => {
  const index = wishlist.indexOf(carId);
  if (index === -1) {
    wishlist.push(carId);
  } else {
    wishlist.splice(index, 1);
  }
  saveWishlist();
  return wishlist.includes(carId);
};

const isInWishlist = (carId) => wishlist.includes(carId);

const updateWishlistCount = () => {
  const countElements = document.querySelectorAll('.wishlist-count');
  countElements.forEach(el => {
    el.textContent = wishlist.length;
  });
};

// Initialize common elements
document.addEventListener('DOMContentLoaded', () => {
  updateWishlistCount();
});
