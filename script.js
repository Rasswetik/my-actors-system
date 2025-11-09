// Глобальные переменные
let userData = null;
let tg = null;

// Инициализация Telegram Web App
function initTelegramApp() {
    tg = Telegram.WebApp;
    tg.ready();
    tg.expand();
    
    // Получаем данные пользователя из Telegram
    const tgUser = tg.initDataUnsafe.user;
    
    if (tgUser) {
        userData = {
            id: tgUser.id,
            first_name: tgUser.first_name,
            last_name: tgUser.last_name || '',
            username: tgUser.username || 'пользователь',
            photo_url: tgUser.photo_url,
            stars: 150, // Mock данные
            role: 'actor' // Mock данные
        };
        
        updateUI(userData);
    } else {
        console.error("Не удалось получить данные пользователя");
        // Mock данные для теста
        userData = {
            id: 123456789,
            first_name: 'Пользователь',
            stars: 150,
            role: 'actor'
        };
        updateUI(userData);
    }
}

// Обновление интерфейса
function updateUI(data) {
    // Обновляем баланс
    document.getElementById('userBalance').textContent = data.stars;
    
    // Обновляем аватар если есть
    const avatarElement = document.getElementById('userAvatar');
    if (data.photo_url) {
        avatarElement.src = data.photo_url;
    }
}

// Функция для получения данных пользователя
function getUserData() {
    return userData;
}

// Функция для загрузки товаров магазина
async function loadShopItems() {
    try {
        // Mock данные товаров (в реальном приложении загружаем с API)
        const shopItems = [
            {
                type: 'bear',
                name: 'Bear',
                price: 15,
                stock: 10,
                gif_url: 'static/gifs/gifts/bear.gif',
                rarity: 'common'
            },
            {
                type: 'heart',
                name: 'Heart',
                price: 15,
                stock: 8,
                gif_url: 'static/gifs/gifts/heart.gif',
                rarity: 'common'
            },
            {
                type: 'rose',
                name: 'Rose',
                price: 25,
                stock: 5,
                gif_url: 'static/gifs/gifts/rose.gif',
                rarity: 'rare'
            },
            {
                type: 'gift',
                name: 'Gift',
                price: 25,
                stock: 7,
                gif_url: 'static/gifs/gifts/gift.gif',
                rarity: 'rare'
            },
            {
                type: 'cake',
                name: 'Cake',
                price: 50,
                stock: 3,
                gif_url: 'static/gifs/gifts/cake.gif',
                rarity: 'epic'
            },
            {
                type: 'ring',
                name: 'Ring',
                price: 100,
                stock: 2,
                gif_url: 'static/gifs/gifts/ring.gif',
                rarity: 'legendary'
            },
            {
                type: 'cup',
                name: 'Cup',
                price: 100,
                stock: 1,
                gif_url: 'static/gifs/gifts/cup.gif',
                rarity: 'legendary'
            },
            {
                type: 'diamond',
                name: 'Diamond',
                price: 100,
                stock: 0,
                gif_url: 'static/gifs/gifts/diamond.gif',
                rarity: 'legendary'
            }
        ];

        displayShopItems(shopItems);
    } catch (error) {
        console.error('Ошибка загрузки магазина:', error);
    }
}

// Функция для отображения товаров
function displayShopItems(items) {
    const container = document.getElementById('shopItems');
    container.innerHTML = '';

    items.forEach(item => {
        const isOutOfStock = item.stock <= 0;
        const canAfford = userData && userData.stars >= item.price;
        
        const itemElement = document.createElement('div');
        itemElement.className = `shop-item ${item.rarity} ${isOutOfStock ? 'out-of-stock' : ''}`;
        itemElement.innerHTML = `
            <img src="${item.gif_url}" alt="${item.name}" class="item-gif">
            <div class="item-info">
                <div class="item-name">${item.name}</div>
                <div class="item-price">💫 ${item.price}</div>
                <div class="item-stock">${isOutOfStock ? '❌ Нет в наличии' : `📦 ${item.stock} шт.`}</div>
                <button class="buy-btn" 
                    onclick="buyItem('${item.type}', '${item.name}', ${item.price})"
                    ${isOutOfStock || !canAfford ? 'disabled' : ''}>
                    ${isOutOfStock ? 'Распродано' : 'Купить'}
                </button>
            </div>
        `;
        container.appendChild(itemElement);
    });
}