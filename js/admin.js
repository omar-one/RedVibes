(function () {
  const isAuthed = localStorage.getItem('rv_isAuthed') === 'true';
  const guard = document.getElementById('admin-guard');
  const panel = document.getElementById('admin-panel');
  if (!isAuthed) {
    if (guard) guard.hidden = false;
    if (panel) panel.hidden = true;
    return;
  }
  else {
    if (panel) panel.hidden = false;
    if (guard) guard.hidden = true;
  }

  const form = document.getElementById('menu-form');
  const listEl = document.getElementById('admin-menu-list');
  if (!form || !listEl) return;

  function render() {
    const items = getMenu();
    if (items.length === 0) {
      listEl.innerHTML = '<p class="muted">No items yet.</p>';
      return;
    }
    listEl.innerHTML = ''; 
    items.forEach(item => {
      const row = document.createElement('div');
      row.className = 'menu-row';
      const visibleTag = item.visible ? '<span class="tag">Visible</span>' : '<span class="tag red">Hidden</span>';
      row.innerHTML = `
        <div>
          <strong>${item.name}</strong>
          <div class="muted small">${item.description} • ${item.category}</div>
        </div>
        <div>$${Number(item.price).toFixed(2)}</div>
        <div>${visibleTag}</div>
        <div class="row-actions">
          <button class="btn ghost" data-action="toggle" data-id="${item.id}">${item.visible ? 'Hide' : 'Show'}</button>
          <button class="btn ghost" data-action="edit" data-id="${item.id}">Edit</button>
          <button class="btn del" data-action="delete" data-id="${item.id}">Delete</button>
        </div>
      `;
      listEl.appendChild(row);
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const nameEl = document.getElementById('item-name');
    const priceEl = document.getElementById('item-price');
    const descEl = document.getElementById('item-desc');
    const catEl = document.getElementById('item-category');
    const visEl = document.getElementById('item-visible');

    const newItem = {
      id: Date.now(),
      name: nameEl.value.trim(),
      price: Number(priceEl.value),
      description: descEl.value.trim(),
      category: catEl.value,
      visible: visEl.value === 'true'
    };

    if (!newItem.name || !newItem.description || isNaN(newItem.price)) {
      alert('Please complete all fields with valid values.');
      return;
    }

    const items = getMenu();
    items.push(newItem);
    saveMenu(items);
    form.reset();
    render();
  });

  listEl.addEventListener('click', function (e) {
    const target = e.target;
    if (!(target instanceof HTMLElement)) return;
    const action = target.getAttribute('data-action');
    const id = target.getAttribute('data-id');
    if (!action || !id) return;
    const items = getMenu();
    const idx = items.findIndex(i => i.id == id);
    if (idx === -1) return;
    const item = items[idx];

    if (action === 'delete') {
      if (confirm('Delete this item?')) {
        items.splice(idx, 1);
        saveMenu(items);
        render();
      }
    } else if (action === 'toggle') {
      item.visible = !item.visible;
      saveMenu(items);
      render();
    } else if (action === 'edit') {
      const name = prompt('Name', item.name) ?? item.name;
      const price = Number(prompt('Price', String(item.price)) ?? item.price);
      const desc = prompt('Description', item.description) ?? item.description;
      const category = prompt('Category (starters/mains/desserts/drinks)', item.category) ?? item.category;
      if (!name || !desc || !['starters', 'mains', 'desserts', 'drinks'].includes(category) || isNaN(price)) {
        alert('Invalid values.');
        return;
      }
      items[idx] = { ...item, name, price, description: desc, category };
      saveMenu(items);
      render();
    }
  });

  render();
})();



