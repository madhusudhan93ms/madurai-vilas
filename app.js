// Sun Empire Menu Database (with stock levels)
const MENU_DATA = [
  // Soups
  {
    id: 'soup-crab',
    name: 'Crab Soup',
    category: 'soups',
    price: 120,
    desc: 'Rich and hot spiced mud crab soup simmered with ginger, garlic, peppercorns, and fresh herbs.',
    image: 'assets/images/soup_bowl.png',
    veg: false,
    spicy: 3,
    rating: 4.8,
    stock: 4, // Limited Stock!
    prepTime: '10 mins'
  },
  {
    id: 'soup-corn',
    name: 'Sweet Corn Chicken Soup',
    category: 'soups',
    price: 90,
    desc: 'Creamy comforting soup packed with sweet corn kernels, shredded chicken, and egg drops.',
    image: 'assets/images/soup_bowl.png',
    veg: false,
    spicy: 1,
    rating: 4.5,
    stock: 12,
    prepTime: '8 mins'
  },
  {
    id: 'soup-clear',
    name: 'Veg Clear Soup',
    category: 'soups',
    price: 70,
    desc: 'Light nutritious broth loaded with finely chopped carrots, beans, mushrooms, and spring onions.',
    image: 'assets/images/soup_bowl.png',
    veg: true,
    spicy: 1,
    rating: 4.3,
    stock: 15,
    prepTime: '8 mins'
  },
  // Chicken Curry (Gravies)
  {
    id: 'curry-sun-chk',
    name: 'Sun Special Chicken Curry',
    category: 'curries',
    price: 175,
    desc: 'Our house specialty slow-cooked chicken in an authentic rich gravy infused with hand-pound native spices.',
    image: 'assets/images/chicken_curry.png',
    veg: false,
    spicy: 3,
    rating: 4.9,
    stock: 3, // Limited Stock!
    prepTime: '15 mins',
    isSpecial: true
  },
  {
    id: 'curry-butter-chk',
    name: 'Butter Chicken Curry',
    category: 'curries',
    price: 165,
    desc: 'Boneless grilled chicken pieces cooked in a creamy, sweet, tomato-butter gravy.',
    image: 'assets/images/chicken_curry.png',
    veg: false,
    spicy: 1,
    rating: 4.7,
    stock: 18,
    prepTime: '12 mins'
  },
  {
    id: 'curry-hyd-chk',
    name: 'Hyderabadi Chicken Curry',
    category: 'curries',
    price: 155,
    desc: 'Spicy green-hued gravy with yogurt, mint, coriander, and freshly ground spices.',
    image: 'assets/images/chicken_curry.png',
    veg: false,
    spicy: 3,
    rating: 4.6,
    stock: 8,
    prepTime: '15 mins'
  },
  {
    id: 'curry-paneer-butter',
    name: 'Paneer Butter Masala',
    category: 'curries',
    price: 145,
    desc: 'Soft paneer cubes simmered in a velvety tomato and cashew cream gravy.',
    image: 'assets/images/chicken_curry.png',
    veg: true,
    spicy: 1,
    rating: 4.6,
    stock: 14,
    prepTime: '10 mins'
  },
  // Starters (Andhra Style & Seafood)
  {
    id: 'start-vanjaram',
    name: 'Vanjaram Fish Fry',
    category: 'starters',
    price: 175,
    desc: 'Seer fish slice marinated in native red chili masala paste and shallow tawa fried. Super crispy outside, juicy inside.',
    image: 'assets/images/fish_fry.png',
    veg: false,
    spicy: 3,
    rating: 4.9,
    stock: 5, // Limited Stock!
    prepTime: '14 mins',
    isSpecial: true
  },
  {
    id: 'start-pepper-chk',
    name: 'Chicken Pepper Fry',
    category: 'starters',
    price: 145,
    desc: 'Spicy Andhra style stir-fried chicken tossed with crushed black peppercorns, onion, and curry leaves.',
    image: 'assets/images/fish_fry.png',
    veg: false,
    spicy: 3,
    rating: 4.8,
    stock: 22,
    prepTime: '10 mins'
  },
  {
    id: 'start-kebab',
    name: 'Andhra Chicken Kebab',
    category: 'starters',
    price: 120,
    desc: 'Crispy deep-fried spiced chicken chunks coated in native dry spices, served with onion rings.',
    image: 'assets/images/fish_fry.png',
    veg: false,
    spicy: 2,
    rating: 4.7,
    stock: 25,
    prepTime: '10 mins'
  },
  {
    id: 'start-prawn-garlic',
    name: 'Butter Garlic Prawns',
    category: 'starters',
    price: 190,
    desc: 'Fresh juicy prawns sautéed in melted butter, roasted garlic bits, and fresh herbs.',
    image: 'assets/images/fish_fry.png',
    veg: false,
    spicy: 1,
    rating: 4.8,
    stock: 0, // OUT OF STOCK!
    prepTime: '12 mins'
  },
  {
    id: 'start-gobi-manch',
    name: 'Gobi Manchurian Dry',
    category: 'starters',
    price: 100,
    desc: 'Crispy fried cauliflower florets tossed in a sweet, sour, and spicy Manchurian sauce.',
    image: 'assets/images/fish_fry.png',
    veg: true,
    spicy: 2,
    rating: 4.4,
    stock: 20,
    prepTime: '10 mins'
  },
  // Beverages, Juices, Mojitos
  {
    id: 'juice-arabian',
    name: 'Arabian Pulpy Grape Juice',
    category: 'beverages',
    price: 85,
    desc: 'Chilled pure black grape juice containing fresh grape pulps to chew on. Highly refreshing.',
    image: 'assets/images/menu_page1.jpg',
    veg: true,
    spicy: 0,
    rating: 4.9,
    stock: 2, // Limited Stock!
    prepTime: '3 mins',
    isSpecial: true
  },
  {
    id: 'mojito-lime',
    name: 'Lemon Mint Mojito',
    category: 'beverages',
    price: 70,
    desc: 'Cool summer beverage made with fresh lime chunks, muddled mint leaves, sugar syrup, and sparkling soda.',
    image: 'assets/images/menu_page1.jpg',
    veg: true,
    spicy: 0,
    rating: 4.5,
    stock: 30,
    prepTime: '4 mins'
  },
  {
    id: 'shake-oreo',
    name: 'Oreo Milk Shake',
    category: 'beverages',
    price: 130,
    desc: 'Rich creamy chocolate shake blended with crunchy Oreo cookies, vanilla ice cream, and whipped cream.',
    image: 'assets/images/menu_page1.jpg',
    veg: true,
    spicy: 0,
    rating: 4.6,
    stock: 15,
    prepTime: '5 mins'
  },
  {
    id: 'ice-sun-special',
    name: 'Sun Special Ice Cream Sundae',
    category: 'beverages',
    price: 150,
    desc: 'A premium combination of three ice cream scoops (Vanilla, Strawberry, Pistachio) topped with fresh fruit salad, dry fruits, and chocolate fudge syrup.',
    image: 'assets/images/menu_page1.jpg',
    veg: true,
    spicy: 0,
    rating: 4.8,
    stock: 8,
    prepTime: '5 mins'
  }
];

// Seating Maps Layout Data
const TABLES_DATA = [
  { id: 't1', name: 'Table 1', seats: 2, type: 'Window Booth', status: 'available' },
  { id: 't2', name: 'Table 2', seats: 2, type: 'Window Booth', status: 'booked' }, // Booked
  { id: 't3', name: 'Table 3', seats: 4, type: 'Window Booth', status: 'available' },
  { id: 't4', name: 'Table 4', seats: 4, type: 'Window Booth', status: 'available' },
  { id: 't5', name: 'Table 5', seats: 4, type: 'General Dining', status: 'available' },
  { id: 't6', name: 'Table 6', seats: 4, type: 'General Dining', status: 'booked' }, // Booked
  { id: 't7', name: 'Table 7', seats: 6, type: 'Family Table', status: 'available' },
  { id: 't8', name: 'Table 8', seats: 6, type: 'Family Table', status: 'available' },
  { id: 't9', name: 'Table 9', seats: 8, type: 'Large Family Lounge', status: 'available' },
  { id: 't10', name: 'Table 10', seats: 8, type: 'Large Family Lounge', status: 'booked' }, // Booked
  { id: 't11', name: 'Table 11', seats: 2, type: 'Quiet Corner', status: 'available' },
  { id: 't12', name: 'Table 12', seats: 2, type: 'Quiet Corner', status: 'available' }
];

// App State Management
let cart = {};
let currentCategory = 'all';
let currentFilters = {
  veg: false,
  nonveg: false,
  onlyInStock: false,
  special: false
};
let searchQuery = '';

// Reservation States
let selectedTableId = null;
let reservationDetails = {
  date: '',
  time: '',
  guests: 2,
  preorder: false
};

// Delivery States
let deliveryDetails = {
  name: '',
  phone: '',
  address: '',
  notes: ''
};

// Order Tracker States
let activeTrackerOrder = null; // Contains order details & stage (1-4)
let trackingTimer = null;

// Initialization
document.addEventListener('DOMContentLoaded', () => {
  initDateSelectors();
  initCategories();
  renderMenu();
  renderSeatingGrid();
  setupEventListeners();
  updateCartUI();
});

// Setup Date Selectors
function initDateSelectors() {
  const dateInput = document.getElementById('res-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
    dateInput.min = today;
  }
}

// Categories Scroller
function initCategories() {
  const container = document.getElementById('category-tabs');
  if (!container) return;

  const categories = [
    { id: 'all', name: 'All Items', icon: '🍽️' },
    { id: 'soups', name: 'Soups', icon: '🥣' },
    { id: 'starters', name: 'Starters & Seafood', icon: '🍤' },
    { id: 'curries', name: 'Curries & Gravies', icon: '🥘' },
    { id: 'beverages', name: 'Juices & Desserts', icon: '🍹' }
  ];

  container.innerHTML = categories.map(cat => `
    <div class="category-tab ${cat.id === currentCategory ? 'active' : ''}" data-category="${cat.id}">
      <span style="font-size:1.35rem; display:block; margin-bottom: 2px;">${cat.icon}</span>
      <span class="category-name" style="font-size:0.8rem; font-weight:600;">${cat.name}</span>
    </div>
  `).join('');

  document.querySelectorAll('.category-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelector('.category-tab.active').classList.remove('active');
      tab.classList.add('active');
      currentCategory = tab.dataset.category;
      renderMenu();
    });
  });
}

// Render Seating Grid
function renderSeatingGrid() {
  const container = document.getElementById('seating-grid');
  if (!container) return;

  container.innerHTML = TABLES_DATA.map(table => {
    let svgIcon = '';
    
    // Choose table SVG shape based on seats count
    if (table.seats === 2) {
      svgIcon = `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="6"/><circle cx="12" cy="3" r="2"/><circle cx="12" cy="21" r="2"/></svg>`;
    } else if (table.seats === 4) {
      svgIcon = `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2"><rect x="7" y="7" width="10" height="10" rx="1"/><circle cx="12" cy="3" r="1.5"/><circle cx="12" cy="21" r="1.5"/><circle cx="3" cy="12" r="1.5"/><circle cx="21" cy="12" r="1.5"/></svg>`;
    } else {
      svgIcon = `<svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="7" width="14" height="10" rx="2"/><circle cx="8" cy="3" r="1.5"/><circle cx="16" cy="3" r="1.5"/><circle cx="8" cy="21" r="1.5"/><circle cx="16" cy="21" r="1.5"/><circle cx="2" cy="12" r="1.5"/><circle cx="22" cy="12" r="1.5"/></svg>`;
    }

    const clickAttr = table.status !== 'booked' ? `onclick="selectTable('${table.id}')"` : '';
    const selectedClass = selectedTableId === table.id ? 'selected' : '';

    return `
      <div class="table-seat-card ${table.status} ${selectedClass}" id="card-${table.id}" ${clickAttr}>
        ${svgIcon}
        <h5>${table.name}</h5>
        <span style="font-weight:500;">${table.seats} Seats</span>
        <span style="font-size:0.65rem; color:var(--text-muted);">${table.type}</span>
      </div>
    `;
  }).join('');
}

window.selectTable = function(tableId) {
  const table = TABLES_DATA.find(t => t.id === tableId);
  if (!table || table.status === 'booked') return;

  // Toggle selection
  if (selectedTableId === tableId) {
    selectedTableId = null;
  } else {
    selectedTableId = tableId;
  }

  // Rerender map grid
  renderSeatingGrid();
  updateReservationSummary();
};

// Render Menu Cards
function renderMenu() {
  const menuGrid = document.getElementById('menu-grid');
  if (!menuGrid) return;

  let filtered = MENU_DATA.filter(item => {
    // Search
    if (searchQuery && !item.name.toLowerCase().includes(searchQuery.toLowerCase()) && !item.desc.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    // Category
    if (currentCategory !== 'all' && item.category !== currentCategory) {
      return false;
    }
    // Veg/Nonveg filters
    if (currentFilters.veg && !item.veg) return false;
    if (currentFilters.nonveg && item.veg) return false;
    // Specials
    if (currentFilters.special && !item.isSpecial) return false;
    // In Stock Availability filter
    if (currentFilters.onlyInStock && item.stock === 0) return false;

    return true;
  });

  if (filtered.length === 0) {
    menuGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-gray);">
        <span style="font-size: 3rem; display: block; margin-bottom: 1rem;">🔍</span>
        <h3>No dishes found</h3>
        <p style="font-size: 0.85rem; margin-top: 0.25rem;">Try modifying your search or filters.</p>
      </div>
    `;
    return;
  }

  const categoryTitles = {
    'soups': 'Soups & Appetizers',
    'curries': 'Sun Special Veg & Chicken Gravies',
    'starters': 'Andhra Starters & Prawns',
    'beverages': 'Juices, Shakes & Desserts'
  };

  if (currentCategory !== 'all') {
    menuGrid.innerHTML = `
      <div style="grid-column: 1/-1;">
        <h3 class="category-title">${categoryTitles[currentCategory] || currentCategory}</h3>
      </div>
      ${filtered.map(item => generateCardHTML(item)).join('')}
    `;
  } else {
    // Group all categories
    const groups = {};
    filtered.forEach(item => {
      if (!groups[item.category]) groups[item.category] = [];
      groups[item.category].push(item);
    });

    let html = '';
    Object.keys(groups).forEach(key => {
      html += `
        <div style="grid-column: 1/-1;">
          <h3 class="category-title">${categoryTitles[key] || key}</h3>
        </div>
        ${groups[key].map(item => generateCardHTML(item)).join('')}
      `;
    });
    menuGrid.innerHTML = html;
  }
}

function generateCardHTML(item) {
  const qty = cart[item.id] || 0;
  
  // Stock Status Tag
  let stockBadge = '';
  let disableBtn = '';
  if (item.stock === 0) {
    stockBadge = `<span class="stock-indicator out-of-stock">Sold Out</span>`;
    disableBtn = 'disabled';
  } else if (item.stock <= 5) {
    stockBadge = `<span class="stock-indicator low-stock">Only ${item.stock} left!</span>`;
  } else {
    stockBadge = `<span class="stock-indicator in-stock">Available</span>`;
  }

  let actionBtnHtml = '';
  if (item.stock === 0) {
    actionBtnHtml = `<button class="btn-add" style="background:var(--text-muted); cursor:not-allowed;" disabled>SOLD OUT</button>`;
  } else if (qty > 0) {
    actionBtnHtml = `
      <div class="qty-adjuster">
        <button class="qty-btn" onclick="updateQty('${item.id}', -1, event)">-</button>
        <span class="qty-val">${qty}</span>
        <button class="qty-btn" onclick="updateQty('${item.id}', 1, event)">+</button>
      </div>
    `;
  } else {
    actionBtnHtml = `
      <button class="btn-add" style="background: linear-gradient(135deg, var(--primary), var(--primary-light));" onclick="addToCart('${item.id}', event)">ADD</button>
    `;
  }

  return `
    <div class="menu-card" data-id="${item.id}" onclick="openDetailModal('${item.id}')">
      <div class="menu-card-image">
        <img src="${item.image}" alt="${item.name}">
        ${stockBadge}
      </div>
      <div class="menu-card-details">
        <div class="menu-card-header">
          <div style="display:flex; align-items:center; gap:6px; margin-bottom:2px;">
            <div class="badge-veg-nonveg ${item.veg ? 'veg' : 'nonveg'}" style="position:static; width:14px; height:14px; border-radius:2px;">
              <div class="badge-inner" style="width:6px; height:6px;"></div>
            </div>
            <h4 style="font-size:0.9rem; font-weight:600; white-space:nowrap; text-overflow:ellipsis; overflow:hidden;">${item.name}</h4>
          </div>
          <p class="menu-card-desc">${item.desc}</p>
        </div>
        <div class="menu-card-footer">
          <div class="price-row">
            <span>₹</span>${item.price}
          </div>
          <div class="add-to-cart-wrapper">
            ${actionBtnHtml}
          </div>
        </div>
      </div>
    </div>
  `;
}

window.addToCart = function(itemId, event) {
  if (event) event.stopPropagation();
  const item = MENU_DATA.find(i => i.id === itemId);
  if (!item || item.stock === 0) return;

  cart[itemId] = 1;
  updateCartUI();
  renderMenu();
};

window.updateQty = function(itemId, amount, event) {
  if (event) event.stopPropagation();
  const item = MENU_DATA.find(i => i.id === itemId);
  if (!item) return;

  const current = cart[itemId] || 0;
  const next = current + amount;

  // Enforce stock bounds
  if (amount > 0 && next > item.stock) {
    alert(`Apologies! We only have ${item.stock} portions of ${item.name} available in stock right now.`);
    return;
  }

  if (next <= 0) {
    delete cart[itemId];
  } else {
    cart[itemId] = next;
  }
  
  updateCartUI();
  renderMenu();
};

// Update Shopping Cart UI state
function updateCartUI() {
  const itemsArray = Object.keys(cart).map(id => {
    const item = MENU_DATA.find(i => i.id === id);
    return { ...item, qty: cart[id] };
  });

  const totalQty = itemsArray.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = itemsArray.reduce((sum, item) => sum + (item.price * item.qty), 0);

  // Update floating mobile cart
  const cartBadge = document.getElementById('cart-count');
  const cartTotalMobile = document.getElementById('cart-total-mobile');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartItemsList = document.getElementById('cart-items-list');
  const cartTotalPrice = document.getElementById('cart-total-price');

  if (cartBadge) cartBadge.innerText = totalQty;
  if (cartTotalMobile) cartTotalMobile.innerText = totalPrice;
  if (cartDrawer) {
    if (totalQty > 0) {
      cartDrawer.classList.add('visible');
    } else {
      cartDrawer.classList.remove('visible');
    }
  }

  if (cartItemsList) {
    cartItemsList.innerHTML = itemsArray.map(item => `
      <div class="cart-item">
        <div class="cart-item-info">
          <span class="cart-item-name" style="font-weight:600;">${item.name}</span>
          <span style="font-size:0.75rem; color:var(--primary);">(${item.stock - item.qty} Left)</span>
        </div>
        <span class="cart-item-price">₹${item.price * item.qty}</span>
        <div class="qty-adjuster">
          <button class="qty-btn" onclick="updateQty('${item.id}', -1, event)">-</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="updateQty('${item.id}', 1, event)">+</button>
        </div>
      </div>
    `).join('');
  }
  if (cartTotalPrice) cartTotalPrice.innerText = totalPrice;

  // Update Desktop Sidebar panel
  const desktopCartItems = document.getElementById('desktop-cart-items');
  const desktopCartTotal = document.getElementById('desktop-cart-total');

  if (desktopCartItems) {
    if (totalQty === 0) {
      desktopCartItems.innerHTML = `
        <div style="text-align: center; color: var(--text-muted); margin-top: 3rem;">
          <span style="font-size: 2.5rem; display:block; margin-bottom:0.5rem;">🛒</span>
          <p style="font-size:0.85rem;">Your cart is empty.</p>
          <p style="font-size:0.75rem; margin-top:4px;">Select delicious items from our menu.</p>
        </div>
      `;
    } else {
      desktopCartItems.innerHTML = itemsArray.map(item => `
        <div class="cart-item" style="padding-bottom:8px; border-bottom:1px solid rgba(255,255,255,0.02);">
          <div class="cart-item-info">
            <span class="cart-item-name" style="font-size:0.85rem;" title="${item.name}">${item.name}</span>
          </div>
          <span class="cart-item-price" style="font-size:0.85rem;">₹${item.price * item.qty}</span>
          <div class="qty-adjuster">
            <button class="qty-btn" onclick="updateQty('${item.id}', -1, event)">-</button>
            <span class="qty-val" style="font-size:0.8rem; min-width:16px;">${item.qty}</span>
            <button class="qty-btn" onclick="updateQty('${item.id}', 1, event)">+</button>
          </div>
        </div>
      `).join('');
    }
  }
  if (desktopCartTotal) desktopCartTotal.innerText = totalPrice;

  updateReservationSummary();
}

// Update Reservation Summary Widget
function updateReservationSummary() {
  const widget = document.getElementById('res-summary-widget');
  if (!widget) return;

  const table = TABLES_DATA.find(t => t.id === selectedTableId);
  const itemsArray = Object.keys(cart).map(id => {
    const item = MENU_DATA.find(i => i.id === id);
    return { ...item, qty: cart[id] };
  });

  const totalQty = itemsArray.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = itemsArray.reduce((sum, item) => sum + (item.price * item.qty), 0);

  if (!table) {
    widget.innerHTML = `
      <p style="text-align:center; color:var(--text-muted); font-size:0.88rem;">Please click on a table in the seating map above to select your reserved seats.</p>
    `;
    return;
  }

  // Preorder Section HTML
  let preorderHtml = '';
  if (totalQty > 0) {
    preorderHtml = `
      <div class="res-preorder-section">
        <h5 style="font-size:0.8rem; text-transform:uppercase; color:var(--primary);">Pre-ordered Meal:</h5>
        <div style="font-size:0.8rem; color:var(--text-gray);">
          ${itemsArray.map(item => `<div>• ${item.name} <span style="float:right;">x${item.qty} (₹${item.price * item.qty})</span></div>`).join('')}
        </div>
        <div style="border-top:1px dashed var(--border); padding-top:6px; font-weight:700; font-size:0.85rem; display:flex; justify-content:space-between; margin-top:4px;">
          <span>Meal Total:</span>
          <span style="color:var(--accent);">₹${totalPrice}</span>
        </div>
      </div>
    `;
  } else {
    preorderHtml = `
      <div class="res-preorder-section" style="text-align:center; padding:10px 0; background:rgba(255,255,255,0.01); border-radius:8px;">
        <span style="font-size:0.8rem; color:var(--text-muted); display:block; margin-bottom:4px;">No pre-ordered foods yet</span>
        <button class="scan-menu-button" style="margin-top:0; padding:6px 12px; font-size:0.75rem;" onclick="switchTab('menu')">Pre-order Meal to Reserved Table</button>
      </div>
    `;
  }

  widget.innerHTML = `
    <div>
      <h4 style="font-size:1rem; margin-bottom:0.5rem; display:flex; justify-content:space-between;">
        <span>Reservation Details:</span>
        <span style="color:var(--accent); font-weight:700;">${table.name}</span>
      </h4>
      <div style="display:grid; grid-template-columns: repeat(2, 1fr); gap: 6px; font-size:0.82rem; color:var(--text-gray);">
        <div>Layout Section: <strong>${table.type}</strong></div>
        <div>Seats Capacity: <strong>${table.seats} Persons</strong></div>
        <div>Selected Date: <strong><span id="summary-date">${document.getElementById('res-date').value || 'Today'}</span></strong></div>
        <div>Selected Time: <strong><span id="summary-time">${document.getElementById('res-time').value}</span></strong></div>
      </div>
    </div>
    
    ${preorderHtml}
    
    <button class="cart-action-btn" style="margin-top:0.5rem;" onclick="confirmReservation('${table.id}')">
      Confirm Reservation & Dine-in
    </button>
  `;
}

// Open Detail Modal
window.openDetailModal = function(itemId) {
  const item = MENU_DATA.find(i => i.id === itemId);
  if (!item) return;

  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalContainer = document.getElementById('modal-container');

  const vegClass = item.veg ? 'veg' : 'nonveg';
  const vegText = item.veg ? 'Vegetarian' : 'Non-Vegetarian';
  const spicyLevelStr = '🌶️'.repeat(item.spicy) || 'Mild';

  let stockClass = 'in-stock';
  let stockText = `In Stock (${item.stock} Available)`;
  if (item.stock === 0) {
    stockClass = 'out-of-stock';
    stockText = 'SOLD OUT';
  } else if (item.stock <= 5) {
    stockClass = 'low-stock';
    stockText = `Only ${item.stock} Portions Left!`;
  }

  const qty = cart[item.id] || 0;
  let modalFooterBtn = '';
  if (item.stock === 0) {
    modalFooterBtn = `<button class="cart-action-btn" style="background:var(--text-muted); cursor:not-allowed;" disabled>Sold Out</button>`;
  } else if (qty > 0) {
    modalFooterBtn = `
      <div class="qty-adjuster" style="scale:1.1;">
        <button class="qty-btn" onclick="updateQty('${item.id}', -1, event); openDetailModal('${item.id}')">-</button>
        <span class="qty-val">${qty}</span>
        <button class="qty-btn" onclick="updateQty('${item.id}', 1, event); openDetailModal('${item.id}')">+</button>
      </div>
    `;
  } else {
    modalFooterBtn = `
      <button class="cart-action-btn" style="width:auto; padding:10px 24px;" onclick="addToCart('${item.id}'); closeModal();">Add to Cart</button>
    `;
  }

  modalContainer.innerHTML = `
    <div class="modal-content">
      <div style="position:relative; height:220px; overflow:hidden;">
        <button class="modal-close-btn" onclick="closeModal()">&times;</button>
        <img src="${item.image}" alt="${item.name}" style="width:100%; height:100%; object-fit:cover;">
      </div>
      <div style="padding:1.5rem;">
        <div style="display:flex; gap:0.5rem; margin-bottom:0.75rem; flex-wrap:wrap;">
          <span class="tag ${vegClass}" style="font-size: 0.7rem; font-weight:600; padding:2px 8px; border-radius:4px;">${vegText}</span>
          <span class="tag ${stockClass}" style="font-size: 0.7rem; font-weight:600; padding:2px 8px; border-radius:4px; text-transform:uppercase;">${stockText}</span>
        </div>
        
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:1rem; margin-bottom:0.75rem;">
          <h3 style="font-size:1.3rem; font-weight:700;">${item.name}</h3>
          <span style="font-size:1.3rem; font-weight:700; color:var(--accent);">₹${item.price}</span>
        </div>
        
        <p style="font-size:0.88rem; color:var(--text-gray); line-height:1.45; margin-bottom:1.25rem;">${item.desc}</p>
        
        <div style="display:grid; grid-template-columns: repeat(3,1fr); gap: 0.5rem; text-align:center; padding:10px; background:rgba(255,255,255,0.02); border:1px solid var(--border); border-radius:8px; margin-bottom:1.5rem;">
          <div>
            <div style="font-size:0.7rem; color:var(--text-muted); text-transform:uppercase;">Prep Time</div>
            <div style="font-size:0.85rem; font-weight:600;">${item.prepTime}</div>
          </div>
          <div>
            <div style="font-size:0.7rem; color:var(--text-muted); text-transform:uppercase;">Spiciness</div>
            <div style="font-size:0.85rem; font-weight:600; color:var(--nonveg-color);">${spicyLevelStr}</div>
          </div>
          <div>
            <div style="font-size:0.7rem; color:var(--text-muted); text-transform:uppercase;">Rating</div>
            <div style="font-size:0.85rem; font-weight:600; color:var(--accent);">★ ${item.rating}</div>
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span style="font-size:0.9rem; font-weight:600; color:var(--text-gray);">Order Options:</span>
          ${modalFooterBtn}
        </div>
      </div>
    </div>
  `;

  modalBackdrop.classList.add('visible');
};

window.closeModal = function() {
  const modalBackdrop = document.getElementById('modal-backdrop');
  if (modalBackdrop) modalBackdrop.classList.remove('visible');
};

// Event Listeners
function setupEventListeners() {
  // Search
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderMenu();
    });
  }

  // Quick Veg/Nonveg Filter Pills
  document.querySelectorAll('.filter-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const type = pill.dataset.filter;

      if (type === 'veg') {
        currentFilters.veg = !currentFilters.veg;
        currentFilters.nonveg = false;
        document.querySelector('[data-filter="nonveg"]').classList.remove('active');
      } else if (type === 'nonveg') {
        currentFilters.nonveg = !currentFilters.nonveg;
        currentFilters.veg = false;
        document.querySelector('[data-filter="veg"]').classList.remove('active');
      } else if (type === 'special') {
        currentFilters.special = !currentFilters.special;
      } else if (type === 'in-stock') {
        currentFilters.onlyInStock = !currentFilters.onlyInStock;
      }

      pill.classList.toggle('active', !!(type === 'veg' ? currentFilters.veg : type === 'nonveg' ? currentFilters.nonveg : type === 'special' ? currentFilters.special : currentFilters.onlyInStock));
      renderMenu();
    });
  });

  // Table selectors change
  const dateInput = document.getElementById('res-date');
  const timeSelect = document.getElementById('res-time');
  const guestSelect = document.getElementById('res-guests');

  if (dateInput) dateInput.addEventListener('change', updateReservationSummary);
  if (timeSelect) timeSelect.addEventListener('change', updateReservationSummary);
  if (guestSelect) guestSelect.addEventListener('change', updateReservationSummary);

  // Home Delivery Form submission
  const deliveryForm = document.getElementById('delivery-form');
  if (deliveryForm) {
    deliveryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const itemsArray = Object.keys(cart).map(id => {
        const item = MENU_DATA.find(i => i.id === id);
        return { ...item, qty: cart[id] };
      });

      if (itemsArray.length === 0) {
        alert('Your shopping cart is empty! Please add some delicious foods from the Menu tab first.');
        switchTab('menu');
        return;
      }

      deliveryDetails.name = document.getElementById('del-name').value;
      deliveryDetails.phone = document.getElementById('del-phone').value;
      deliveryDetails.address = document.getElementById('del-address').value;
      deliveryDetails.notes = document.getElementById('del-notes').value;

      triggerDeliveryOrder(itemsArray);
    });
  }

  // Header Nav & Mobile Bottom Nav Tab Swapper
  document.querySelectorAll('.tab-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const tabId = link.dataset.tab;
      switchTab(tabId);
    });
  });

  // Collapsing/Expanding bottom cart drawer
  const cartHeader = document.getElementById('cart-drawer-header');
  if (cartHeader) {
    cartHeader.addEventListener('click', (e) => {
      if (e.target.closest('.cart-action-btn')) return;
      document.getElementById('cart-drawer').classList.toggle('collapsed');
    });
  }

  // Close modal click outside
  const backdrop = document.getElementById('modal-backdrop');
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
  }
}

// Global Tab Swapping function
window.switchTab = function(tabId) {
  // Hide active tabs
  document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
  document.querySelectorAll('.tab-link').forEach(tl => tl.classList.remove('active'));

  // Show selected tab
  const targetContent = document.getElementById(`${tabId}-tab`);
  if (targetContent) targetContent.classList.add('active');

  // Highlight all instances of this tab links (mobile bottom & desktop header)
  document.querySelectorAll(`.tab-link[data-tab="${tabId}"]`).forEach(tl => tl.classList.add('active'));

  currentCategory = 'all';
  initCategories();
  renderMenu();
  renderSeatingGrid();

  window.scrollTo(0, 0);
};

// Menu Scan Viewer Overlay
window.openScanViewer = function() {
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalContainer = document.getElementById('modal-container');

  modalContainer.innerHTML = `
    <div class="modal-content" style="max-width: 600px;">
      <div style="padding:1.5rem;">
        <button class="modal-close-btn" onclick="closeModal()">&times;</button>
        <h3 style="margin-bottom:0.5rem; text-align:center;">Sun Empire Printed Menu Card</h3>
        <p style="font-size:0.8rem; color:var(--text-gray); text-align:center; margin-bottom:1.5rem;">Click on any menu page scan to enlarge and view details.</p>
        
        <div class="scan-viewer-grid">
          <div class="scan-thumb-card" onclick="viewSingleScan('assets/images/menu_page1.jpg', 'Drinks & Ice Creams')">
            <img src="assets/images/menu_page1.jpg" alt="Menu 1">
            <div class="scan-thumb-title">Beverages & Shakes</div>
          </div>
          <div class="scan-thumb-card" onclick="viewSingleScan('assets/images/menu_page2.jpg', 'Curries & Gravies')">
            <img src="assets/images/menu_page2.jpg" alt="Menu 2">
            <div class="scan-thumb-title">Curries & Gravies</div>
          </div>
          <div class="scan-thumb-card" onclick="viewSingleScan('assets/images/menu_page3.jpg', 'Soups Menu')">
            <img src="assets/images/menu_page3.jpg" alt="Menu 3">
            <div class="scan-thumb-title">Soups</div>
          </div>
          <div class="scan-thumb-card" onclick="viewSingleScan('assets/images/menu_page4.jpg', 'Seafood & Andhra Starters')">
            <img src="assets/images/menu_page4.jpg" alt="Menu 4">
            <div class="scan-thumb-title">Fish, Prawns & Kebabs</div>
          </div>
          <div class="scan-thumb-card" onclick="viewSingleScan('assets/images/menu_page5.jpg', 'Veg & Chicken Starters')">
            <img src="assets/images/menu_page5.jpg" alt="Menu 5">
            <div class="scan-thumb-title">Chinese Starters</div>
          </div>
        </div>
      </div>
    </div>
  `;
  modalBackdrop.classList.add('visible');
};

window.viewSingleScan = function(scanPath, title) {
  const modalContainer = document.getElementById('modal-container');
  modalContainer.innerHTML = `
    <div class="modal-content" style="max-width: 600px; height: 90vh; display:flex; flex-direction:column;">
      <div style="padding:1rem; border-bottom:1px solid var(--border); display:flex; justify-content:space-between; align-items:center;">
        <h4 style="font-weight:700;">${title}</h4>
        <button onclick="openScanViewer()" style="background:var(--primary); border:none; padding:4px 10px; border-radius:4px; font-weight:600; cursor:pointer;">Back to Scan List</button>
      </div>
      <div style="flex-grow:1; overflow-y:auto; padding:1rem; display:flex; align-items:center; justify-content:center; background:#000;">
        <img src="${scanPath}" alt="${title}" style="max-width:100%; max-height:100%; object-fit:contain;">
      </div>
    </div>
  `;
};

// Confirm Table Reservation Flow (with pre-order validation)
window.confirmReservation = function(tableId) {
  const table = TABLES_DATA.find(t => t.id === tableId);
  if (!table) return;

  const itemsArray = Object.keys(cart).map(id => {
    const item = MENU_DATA.find(i => i.id === id);
    return { ...item, qty: cart[id] };
  });

  const totalPrice = itemsArray.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const bookingId = 'RES' + Math.floor(1000 + Math.random() * 9000);

  // Mark table as booked locally in database
  table.status = 'booked';
  selectedTableId = null;

  // Deduct food stocks
  itemsArray.forEach(item => {
    const target = MENU_DATA.find(i => i.id === item.id);
    if (target) {
      target.stock = Math.max(0, target.stock - item.qty);
    }
  });

  // Open order success confirmation with reserved seats info!
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalContainer = document.getElementById('modal-container');

  const dateVal = document.getElementById('res-date').value;
  const timeVal = document.getElementById('res-time').value;

  const qrData = {
    bookingId,
    table: table.name,
    seats: table.seats,
    date: dateVal,
    time: timeVal,
    preordered: itemsArray.map(i => ({ name: i.name, qty: i.qty })),
    bill: totalPrice
  };

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(JSON.stringify(qrData))}&color=FF5722&bgcolor=ffffff`;

  modalContainer.innerHTML = `
    <div class="modal-content">
      <div style="padding:2rem; text-align:center;">
        <div style="width:60px; height:60px; border-radius:50%; background:rgba(76, 175, 80, 0.15); border:1px solid rgba(76, 175, 80, 0.3); display:flex; align-items:center; justify-content:center; color:var(--veg-color); font-size:1.75rem; margin:0 auto 1rem auto;">✓</div>
        <h3 style="margin-bottom:0.25rem;">Table Reserved Successfully!</h3>
        <p style="font-size:0.85rem; color:var(--text-gray);">Reservation ID: <strong style="color:var(--accent);">${bookingId}</strong></p>
        
        <div style="background:white; width:160px; height:160px; margin: 1.5rem auto; border-radius:8px; padding:10px; display:flex; align-items:center; justify-content:center;">
          <img src="${qrUrl}" alt="Reservation QR">
        </div>

        <div style="background: rgba(255,255,255,0.02); border:1px solid var(--border); padding:12px; border-radius:8px; text-align:left; font-size:0.85rem; margin-bottom:1.5rem;">
          <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
            <span>Reserved Seating:</span>
            <strong>${table.name} (${table.type} - ${table.seats} Seats)</strong>
          </div>
          <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
            <span>Date & Time:</span>
            <strong>${dateVal} at ${timeVal}</strong>
          </div>
          ${itemsArray.length > 0 ? `
          <div style="display:flex; justify-content:space-between; margin-bottom:4px; border-top:1px dashed var(--border); padding-top:4px; margin-top:4px;">
            <span>Pre-ordered Meal:</span>
            <strong>${itemsArray.reduce((acc, i) => acc + i.qty, 0)} Items</strong>
          </div>
          <div style="display:flex; justify-content:space-between; font-weight:700; color:var(--accent);">
            <span>Prepaid Meal Bill:</span>
            <span>₹${totalPrice}</span>
          </div>
          ` : '<div style="color:var(--text-muted); font-size:0.75rem; text-align:center; margin-top:4px;">No meal pre-ordered. Order at the table directly.</div>'}
        </div>

        <p style="font-size:0.78rem; color:var(--text-gray); margin-bottom:1.5rem;">
          Show this QR code at the entrance counter when you arrive. Your table is reserved and your pre-ordered meal will be served immediately!
        </p>

        <button class="cart-action-btn" onclick="clearCartAndResetReservation()">Fabulous, Thank You!</button>
      </div>
    </div>
  `;
  modalBackdrop.classList.add('visible');
};

window.clearCartAndResetReservation = function() {
  cart = {};
  selectedTableId = null;
  updateCartUI();
  renderMenu();
  renderSeatingGrid();
  closeModal();
  switchTab('menu');
};

// Home Delivery Order Simulator Trackers
function triggerDeliveryOrder(itemsArray) {
  const totalPrice = itemsArray.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const deliveryFee = 35;
  const grandTotal = totalPrice + deliveryFee;

  const orderId = 'DEL' + Math.floor(1000 + Math.random() * 9000);

  // Deduct food stocks
  itemsArray.forEach(item => {
    const target = MENU_DATA.find(i => i.id === item.id);
    if (target) {
      target.stock = Math.max(0, target.stock - item.qty);
    }
  });

  // Set active tracker state
  activeTrackerOrder = {
    orderId,
    type: 'Delivery',
    total: grandTotal,
    address: deliveryDetails.address,
    stage: 1, // 1: Confirmed, 2: Preparing, 3: Out for Delivery, 4: Delivered
    timeRemaining: 30 // seconds
  };

  // Clear shopping cart
  cart = {};
  updateCartUI();
  renderMenu();

  // Reset Form
  document.getElementById('delivery-form').reset();

  // Start Tracker Intervals
  startTrackingSimulation();

  // Redirect to Status Tab
  switchTab('status');
}

function startTrackingSimulation() {
  const orderIdText = document.getElementById('tracker-order-id');
  const detailsText = document.getElementById('tracker-details');
  const trackerSection = document.getElementById('tracker-active-view');
  const emptySection = document.getElementById('tracker-empty-view');

  if (!trackerSection || !emptySection) return;

  // Show tracker view
  emptySection.style.display = 'none';
  trackerSection.style.display = 'block';

  orderIdText.innerText = activeTrackerOrder.orderId;
  detailsText.innerHTML = `
    <strong>Delivery Address:</strong> ${activeTrackerOrder.address}<br>
    <strong>Grand Total Bill:</strong> ₹${activeTrackerOrder.total} (Incl. Delivery)
  `;

  // Render tracker nodes
  updateTimelineUI();

  if (trackingTimer) clearInterval(trackingTimer);
  
  trackingTimer = setInterval(() => {
    if (!activeTrackerOrder) {
      clearInterval(trackingTimer);
      return;
    }

    activeTrackerOrder.stage++;
    if (activeTrackerOrder.stage > 4) {
      clearInterval(trackingTimer);
      activeTrackerOrder = null;
      // Show empty view after 5 seconds of delivery success
      setTimeout(() => {
        if (!activeTrackerOrder) {
          trackerSection.style.display = 'none';
          emptySection.style.display = 'block';
        }
      }, 5000);
    } else {
      updateTimelineUI();
    }
  }, 10000); // Progress stage every 10 seconds (Total 30s tracking lifecycle)
}

function updateTimelineUI() {
  const steps = document.querySelectorAll('.tracker-step');
  const fillBar = document.getElementById('tracker-fill-bar');
  if (!activeTrackerOrder) return;

  const stage = activeTrackerOrder.stage;

  steps.forEach((step, idx) => {
    const stepIdx = idx + 1;
    step.classList.remove('active', 'completed');
    
    if (stepIdx === stage) {
      step.classList.add('active');
    } else if (stepIdx < stage) {
      step.classList.add('completed');
    }
  });

  // Update fill bar height percentage
  // Stage 1: 0%, Stage 2: 33%, Stage 3: 66%, Stage 4: 100%
  const percentages = [0, 0, 33, 66, 100];
  if (fillBar) fillBar.style.height = `${percentages[stage]}%`;
}
