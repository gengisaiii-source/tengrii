let cart = JSON.parse(localStorage.getItem('cart')) || [];
let total = cart.reduce((sum, item) => sum + item.price, 0);
let selectedSize = null;
let currentLanguage = localStorage.getItem('language') || 'ru';

const translations = {
    ru: {
        title: 'Тенгри Стритвеар',
        shop_now: 'Начать покупки',
        home: 'Главная',
        drops: 'Дропы',
        cart: 'Корзина',
        menu: 'Меню',
        tshirt1_title: 'Классическая футболка Тенгри',
        tshirt1_desc: 'На ней изображены балбалы — древние памятники павшим воинам, в честь которых они были созданы. Они символизируют память о духах предков.',
        tshirt2_title: 'Графическая футболка Тенгри',
        tshirt2_desc: 'Футболка вдохновлена Хан-Тенгри — величественной горой, по легендам являвшейся пристанищем духа неба Тенгри. Говорят, на её вершине, где встречаются небо и земля, восседает великий дух.',
        tshirt3_title: 'Оверсайз футболка Тенгри',
        tshirt3_desc: 'Дизайн основан на трагичной легенде любви: юная дева полюбила юношу, но он погиб на войне. Не выдержав горя, она спрыгнула с горы, и на месте её смерти выросли цветы Айгуль — лунные цветы, символизирующие её вечную любовь.',
        add_to_cart: 'Добавить в корзину',
        sign_up: 'Регистрация / Вход',
        link_card: 'Привязать карту',
        change_language: 'Сменить язык',
        region: 'Регион',
        total: 'Итого',
        proceed_to_payment: 'Перейти к оплате',
        all_things: 'Все товары',
        drop1: 'Дроп 1',
        drop2: 'Дроп 2',
        footer_slogan: 'Будь свободен в каждый момент',
        footer_opened: 'Открылись в 2025 году',
        footer_creators: 'Создатели: Иван, Алексей, Светлана',
        register_title: 'Регистрация / Вход',
        name_label: 'Имя',
        email_label: 'Электронная почта',
        password_label: 'Пароль',
        name_placeholder: 'Введите имя',
        email_placeholder: 'Введите email',
        password_placeholder: 'Введите пароль',
        register_button: 'Регистрация',
        login_button: 'Вход',
        benefit1_title: 'Быстрая доставка',
        benefit1_desc: 'Доставка по всему миру за 3-5 дней.',
        benefit2_title: 'Качественные материалы',
        benefit2_desc: 'Экологичные и прочные ткани для комфорта.',
        benefit3_title: 'Легкий возврат',
        benefit3_desc: '30 дней на возврат без вопросов.',
        select_size: 'Выберите размер',
        product_title: 'Детали товара',
        payment_title: 'Оплата',
        payment_desc: 'Фейковая оплата для тестирования. Нажмите "Перейти к оплате" в корзине.',
        insufficient_funds: 'У вас недостаточно средств',
        empty_cart: 'Корзина пуста',
        payment_success: 'Фейковая оплата успешна!',
        registration_success: 'Регистрация успешна! (Имитация)',
        login_success: 'Вход выполнен! (Имитация)',
        login_error: 'Неверный email или пароль'
    },
    en: {
        title: 'Tengri Streetwear',
        shop_now: 'Shop Now',
        home: 'Home',
        drops: 'Drops',
        cart: 'Cart',
        menu: 'Menu',
        tshirt1_title: 'Classic Tengri Tee',
        tshirt1_desc: 'It features balbals — ancient monuments to fallen warriors, created in their honor. They symbolize the memory of ancestral spirits.',
        tshirt2_title: 'Graphic Tengri Tee',
        tshirt2_desc: 'The tee is inspired by Khan-Tengri, a majestic mountain believed to be the abode of the sky spirit Tengri. Legend says that at its peak, where heaven and earth meet, the great spirit resides.',
        tshirt3_title: 'Oversized Tengri Tee',
        tshirt3_desc: 'The design is based on a tragic love legend: a young maiden loved a youth who died in war. Unable to bear the grief, she leapt from a mountain, and at the place of her death, Aigul flowers — lunar flowers — bloomed, symbolizing her eternal love.',
        add_to_cart: 'Add to Cart',
        sign_up: 'Sign Up / Log In',
        link_card: 'Link Card',
        change_language: 'Change Language',
        region: 'Region',
        total: 'Total',
        proceed_to_payment: 'Proceed to Payment',
        all_things: 'All Items',
        drop1: 'Drop 1',
        drop2: 'Drop 2',
        footer_slogan: 'Be free in every moment',
        footer_opened: 'Opened in 2025',
        footer_creators: 'Creators: Ivan, Alexey, Svetlana',
        register_title: 'Sign Up / Log In',
        name_label: 'Name',
        email_label: 'Email',
        password_label: 'Password',
        name_placeholder: 'Enter name',
        email_placeholder: 'Enter email',
        password_placeholder: 'Enter password',
        register_button: 'Register',
        login_button: 'Log In',
        benefit1_title: 'Fast Delivery',
        benefit1_desc: 'Worldwide delivery in 3-5 days.',
        benefit2_title: 'Quality Materials',
        benefit2_desc: 'Eco-friendly and durable fabrics for comfort.',
        benefit3_title: 'Easy Return',
        benefit3_desc: '30 days return no questions asked.',
        select_size: 'Select size',
        product_title: 'Product Details',
        payment_title: 'Payment',
        payment_desc: 'Fake payment for testing. Click "Proceed to Payment" in the cart.',
        insufficient_funds: 'Insufficient funds',
        empty_cart: 'Cart is empty',
        payment_success: 'Fake payment successful!',
        registration_success: 'Registration successful! (Simulation)',
        login_success: 'Login successful! (Simulation)',
        login_error: 'Incorrect email or password'
    }
};

function getProductData(id, lang) {
    const data = {
        1: {name: translations[lang].tshirt1_title, price: 29.99, description: translations[lang].tshirt1_desc, image: 'tshirt1.jpg'},
        2: {name: translations[lang].tshirt2_title, price: 34.99, description: translations[lang].tshirt2_desc, image: 'tshirt2.jpg'},
        3: {name: translations[lang].tshirt3_title, price: 39.99, description: translations[lang].tshirt3_desc, image: 'tshirt3.jpg'}
    };
    return data[id] || data[1];
}

function openMenu() {
    const sideMenu = document.getElementById('sideMenu');
    if (sideMenu) sideMenu.style.right = '0';
}

function closeMenu() {
    const sideMenu = document.getElementById('sideMenu');
    if (sideMenu) sideMenu.style.right = '-350px';
}

function openCart() {
    updateCart();
    const cartPanel = document.getElementById('cartPanel');
    if (cartPanel) cartPanel.style.right = '0';
}

function closeCart() {
    const cartPanel = document.getElementById('cartPanel');
    if (cartPanel) cartPanel.style.right = '-300px';
}

function openDrops() {
    const dropsPanel = document.getElementById('dropsPanel');
    if (dropsPanel) dropsPanel.style.right = '0';
}

function closeDrops() {
    const dropsPanel = document.getElementById('dropsPanel');
    if (dropsPanel) dropsPanel.style.right = '-350px';
}

function addToCart(name, price, event) {
    if (event) event.stopPropagation();
    cart.push({name, price, size: selectedSize || 'M'});
    total = cart.reduce((sum, item) => sum + item.price, 0);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Товар добавлен в корзину!');
}

function removeFromCart(index) {
    cart.splice(index, 1);
    total = cart.reduce((sum, item) => sum + item.price, 0);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById('cartItems');
    if (!cartItems) return;
    cartItems.innerHTML = '';
    let groupedCart = {};
    cart.forEach((item, index) => {
        const key = item.name + (item.size || 'M');
        if (!groupedCart[key]) groupedCart[key] = {...item, quantity: 0, indices: []};
        groupedCart[key].quantity++;
        groupedCart[key].indices.push(index);
    });
    for (let key in groupedCart) {
        const item = groupedCart[key];
        const li = document.createElement('li');
        li.className = 'cart-item';
        li.innerHTML = `<span>${item.name} (${item.size || 'M'}) x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}</span><button onclick="removeFromCart(${item.indices[0]})">Удалить</button>`;
        cartItems.appendChild(li);
    }
    const cartTotal = document.getElementById('cartTotal');
    if (cartTotal) cartTotal.innerHTML = `<strong>${translations[currentLanguage].total}: $${total.toFixed(2)}</strong>`;
}

function proceedToPayment() {
    if (total > 1000) {
        alert(translations[currentLanguage].insufficient_funds);
    } else if (total === 0) {
        alert(translations[currentLanguage].empty_cart);
    } else {
        alert(translations[currentLanguage].payment_success);
        cart = [];
        total = 0;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCart();
        window.location.href = 'payment.html';
    }
}

function addToCartFromProduct() {
    const id = new URLSearchParams(window.location.search).get('id') || '1';
    const product = getProductData(id, currentLanguage);
    if (selectedSize) {
        cart.push({...product, size: selectedSize});
        total = cart.reduce((sum, item) => sum + item.price, 0);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCart();
        alert('Товар добавлен в корзину!');
    } else {
        alert(translations[currentLanguage].select_size);
    }
}

function selectSize(size, button) {
    selectedSize = size;
    document.querySelectorAll('.size-button').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
}

function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    document.querySelectorAll('[data-lang-key]').forEach(element => {
        const key = element.getAttribute('data-lang-key');
        const text = translations[lang][key];
        if (text) {
            if (element.tagName === 'INPUT' && element.hasAttribute('placeholder')) {
                element.placeholder = text;
            } else {
                element.textContent = text;
            }
        }
    });
    document.title = translations[lang].title || document.title;
    updateCart();
    const languageSelect = document.getElementById('language');
    if (languageSelect) languageSelect.value = lang;
}

function changeRegion(region) {
    console.log(`Region changed to: ${region}`);
}

document.addEventListener('DOMContentLoaded', () => {
    changeLanguage(currentLanguage);

   
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        const header = document.querySelector('.header');
        const navLogo = document.getElementById('navLogo');
        const heroTitle = document.getElementById('heroTitle');
       
        heroTitle.style.position = 'absolute';
        heroTitle.style.top = '50%';
        heroTitle.style.left = '50%';
        heroTitle.style.transform = 'translate(-50%, -50%)';
        heroTitle.style.opacity = '1';
        heroTitle.style.fontSize = '100px';

        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            const maxScroll = 100;
            if (scrollY === 0) {
               
                header.style.top = '-100px';
                navLogo.style.opacity = '0';
                heroTitle.classList.remove('logo-position');
                heroTitle.style.position = 'absolute';
                heroTitle.style.top = '50%';
                heroTitle.style.left = '50%';
                heroTitle.style.transform = 'translate(-50%, -50%)';
                heroTitle.style.opacity = '1';
                heroTitle.style.fontSize = '100px';
            } else {
                
                header.style.top = '0';
                navLogo.style.opacity = '1';
                heroTitle.classList.add('logo-position');
                heroTitle.style.position = 'absolute';
                heroTitle.style.top = '50%';
                heroTitle.style.left = '50%';
                const opacity = Math.max(0, 1 - scrollY / maxScroll);
                const scale = 1 - (scrollY / maxScroll) * 0.76; 
                heroTitle.style.opacity = opacity;
                heroTitle.style.transform = `translate(-50%, calc(-50% - ${scrollY * 2}px)) scale(${scale})`;
                heroTitle.style.fontSize = `${100 * scale}px`;
            }
        });
    } else {

        const header = document.querySelector('.header');
        const logo = document.querySelector('.logo');
        if (header) header.style.top = '0';
        if (logo) logo.style.opacity = '1';
    }

    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            localStorage.setItem('user', JSON.stringify({name, email, password}));
            alert(translations[currentLanguage].registration_success);
        });
    }

    const id = new URLSearchParams(window.location.search).get('id');
    if (id && document.getElementById('productTitle')) {
        const product = getProductData(id, currentLanguage);
        if (product) {
            document.getElementById('productImage').src = product.image;
            document.getElementById('productTitle').textContent = product.name;
            document.getElementById('productDescription').textContent = product.description;
            document.getElementById('productPrice').textContent = `$${product.price.toFixed(2)}`;
        }
    }

  
    const languageSelect = document.getElementById('language');
    if (languageSelect) languageSelect.value = currentLanguage;
});

function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.email === email && user.password === password) {
        alert(translations[currentLanguage].login_success);
    } else {
        alert(translations[currentLanguage].login_error);
    }
}
