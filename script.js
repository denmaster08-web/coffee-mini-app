// Инициализируем Telegram Web App
const tg = window.Telegram.WebApp;
tg.ready();
tg.expand(); // Разворачиваем приложение на весь экран

// Наши товары
const products = [
    { id: 1, name: "Капучино", price: 250 },
    { id: 2, name: "Латте", price: 280 },
    { id: 3, name: "Круассан", price: 150 }
];

let cart = [];

// Рендерим товары
const container = document.getElementById('items-container');
products.forEach(product => {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'item';
    itemDiv.innerHTML = `
        <div class="item-info">
            <h3>${product.name}</h3>
            <p>${product.price} ₽</p>
        </div>
        <button class="add-btn" onclick="addToCart(${product.id})">В корзину</button>
    `;
    container.appendChild(itemDiv);
});

// Функция добавления в корзину
function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateMainButton();
    tg.HapticFeedback.impactOccurred('light'); // Виброотклик при добавлении!
}

// Обновляем главную кнопку внизу экрана Telegram
function updateMainButton() {
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const btn = tg.MainButton;
    
    if (cart.length === 0) {
        btn.hide();
    } else {
        btn.setText(`Оформить заказ (${cart.length} шт. | ${total} ₽)`);
        btn.show();
        btn.onClick(sendOrderToBot);
    }
}

// Отправка данных в бота
function sendOrderToBot() {
    const orderData = {
        items: cart,
        total: cart.reduce((sum, item) => sum + item.price, 0)
    };
    // Отправляем JSON строку в бота
    tg.sendData(JSON.stringify(orderData));
    tg.close(); // Закрываем мини-приложение
}