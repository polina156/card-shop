let products = [
    {
        id: 1,
        title: "Кроссовки Adidas Samba OG",
        price: 14500,
        category: "cat1",
        image: "кроссовки.png"
    },
    {
        id: 2,
        title: "Куртка Stone Island",
        price: 32000,
        category: "cat2",
        image: "куртка.jpg"
    },
    {
        id: 3,
        title: "Поло Fred Perry M12",
        price: 8500,
        category: "cat3",
        image: "фред.png"
    },
    {
        id: 4,
        title: "Шарф Burberry Check",
        price: 19000,
        category: "cat2",
        image: "шарф.png"
    },
    {
        id: 5,
        title: "Кепка Polo Ralph Lauren",
        price: 4500,
        category: "cat3",
        image: "кепка.webp"
    },
    {
        id: 6,
        title: "Худи SP Company Oversize",
        price: 5200,
        category: "cat1",
        image: "худи.jpg"
    }
]; 
function renderProducts(productsToRender) {
const grid = document.getElementById('products-grid');
grid.innerHTML = '';

if (productsToRender.length === 0) {
grid.innerHTML = '<p style="color: #a0a0a0; grid-column: 1 / -1;">Ничего не найдено </p>';
return;
}

productsToRender.forEach(product => {
const card = document.createElement('div');
card.classList.add('product-card');
card.innerHTML = `
<img src="${product.image}" alt="${product.title}" class="product-image">
<h3 class="product-title">${product.title}</h3>
<div class="product-price">${product.price.toLocaleString('ru-RU')} ₽</div>
<button class="add-to-cart-btn" data-id="${product.id}">+</button>
`;
grid.appendChild(card);
});
}
function applyFilters() {
const searchQuery = document.getElementById('search-input').value.toLowerCase().trim();
const priceFrom = parseFloat(document.getElementById('price-from').value) || 0;
const priceTo = parseFloat(document.getElementById('price-to').value) || Infinity;

const selectedCategories = Array.from(document.querySelectorAll('.category-filter:checked'))
.map(cb => cb.value);

const filtered = products.filter(product => {
const matchesSearch = product.title.toLowerCase().startsWith(searchQuery);
const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
const matchesPrice = product.price >= priceFrom && product.price <= priceTo;
return matchesSearch && matchesCategory && matchesPrice;
});

renderProducts(filtered);
}