const RV_MENU_KEY = 'rv_menu_items_v1';

function getMenu() {
  const raw = localStorage.getItem(RV_MENU_KEY); // true 
  if (!raw) { // false
    const seed = [
      { id: Date.now() + 1, name: 'Roasted Beef Salad', price: 12.5, description: 'Goat cheese, pistachio, balsamic.', category: 'starters', visible: true },
      { id: Date.now() + 2, name: 'Seared Salmon', price: 24, description: 'Citrus glaze, charred greens.', category: 'mains', visible: true },
      { id: Date.now() + 3, name: 'Dark Chocolate Mousse', price: 9, description: 'Sea salt, cherry compote.', category: 'desserts', visible: true },
      { id: Date.now() + 4, name: 'Red Velvet Latte', price: 5.5, description: 'Cocoa, espresso, velvet foam.', category: 'drinks', visible: true },
    ];
    localStorage.setItem(RV_MENU_KEY, JSON.stringify(seed));
    return seed; //array
  }
  else {
    return JSON.parse(raw); //array
  }
   
}

function saveMenu(items) {
  localStorage.setItem(RV_MENU_KEY, JSON.stringify(items));
}


function renderPublicMenu() {
  const container = document.getElementById('menu-container');
  if (!container) return;
  const items = getMenu().filter(i => i.visible !== false);

  const byCategory = items.reduce((acc, item) => {
    (acc[item.category] ||= []).push(item);
    return acc;
  }, {});

  const categoryOrder = ['starters', 'mains', 'desserts', 'drinks'];
  container.innerHTML = '';
  categoryOrder.forEach(cat => {
    const list = byCategory[cat];
    if (!list || list.length === 0) return;
    const section = document.createElement('section');
    section.className = 'menu-section';
    section.innerHTML = `<h2>${titleCase(cat)}</h2>`;
    const grid = document.createElement('div');
    grid.className = 'menu-grid';
    list.forEach(item => {
      const card = document.createElement('div');
      card.className = 'menu-card';
      card.innerHTML = `
        <h4>${item.name} <span class="price">$${Number(item.price).toFixed(2)}</span></h4>
        <p class="muted">${item.description}</p>
      `;
      grid.appendChild(card);
    });
    section.appendChild(grid);
    container.appendChild(section);
  });
}


function titleCase(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

document.addEventListener('DOMContentLoaded', renderPublicMenu);




