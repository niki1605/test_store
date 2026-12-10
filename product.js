import { getStock, setStock, canEditProduct, initSellerUI, initDatabase } from "./seller.js";

// Данные о товарах (должны совпадать с данными в script.js)
const products = [
    /*{
        id: 1,
        title: "Деревянная разделочная доска",
        description: "Экологичная разделочная доска из массива дуба с удобной ручкой. Идеально подходит для ежедневного использования на кухне. Изготовлена вручную с тщательной шлифовкой и обработкой пищевым маслом.",
        price: 500,
        image: "images/product2.jpeg",
        category: "Для кухни",
        masterPhone: "Товар на изготовлении",
       // whatsapp: true,
        telegram: true,
        max: true,
        details: {
            material: "Массив дуба",
            dimensions: "30×20×2 см",
            color: "Натуральное дерево",
            weight: "0.8 кг",
            features: ["Антибактериальная пропитка", "Удобная ручка", "Подходит для всех типов ножей", "Ручная работа", "Экологичный материал"]
        }
    },
    {
        id: 2,
        title: "Разноцветная плетеная мочалка из капрона",
        description: "Мочалка ручной работы. Отлично подходит для очищения кожи",
        price: 200,
        image: "images/mohalka1.jpeg",
        category: "Для ванной",
        masterPhone: "+7 918 074-41-97",
      // whatsapp: true,
        telegram: true,
        max: true,
        details: {
            //material: "Натуральная люфа",
            dimensions: "23×9 см",
            color: "Разноцветная",
            weight: "0.1 кг",
            features: ["Хороший пилинг","Отшелушивание омертвевших клеток"]
        }
    },*/
    {
        id: 3,
        title: "Деревянная ложка для кухни",
        description: "(На фото изображен б/у товар в реальности он будет новый)Ручная работа из бука, идеально отполированная и безопасная для посуды. Не повреждает антипригарное покрытие и не впитывает запахи. Удобно лежит в руке.",
        price: 300,
        image: "https://forstore.hb.ru-msk.vkcloud-storage.ru/%D0%B4%D0%B8%D0%BC%D1%8B/product3.jpg",
        category: "Для кухни",
        masterPhone: "+7 918 688-42-86",
       // whatsapp: true,
        telegram: true,
        details: {
            material: "Массив бука",
            dimensions: "28×5×3 см",
            color: "Светлое дерево",
            weight: "0.2 кг",
            features: ["Ручная шлифовка", "Безопасна для антипригарного покрытия", "Удобная ручка", "Не впитывает запахи", "Долговечная"]
        }
    } /*,
    {
        id: 4,
        title: "Сине-красная плетеная мочалка из капрона",
        description: "Мочалка Сине-красная с желтыми ручками ручной работы. Отлично подходит для очищения кожи",
        price: 200,
        image: "images/mohalka2.jpeg",
        category: "Для ванной",
        masterPhone: "+7 918 074-41-97",
      // whatsapp: true,
        telegram: true,
        max: true,
        details: {
            //material: "Капрон",
            dimensions: "23×7 см",
            color: "Сине-красная с желтыми ручками",
            weight: "0.1 кг",
            features: ["Хороший пилинг","Отшелушивание омертвевших клеток"]
        }
    },
    {
        id: 5,
        title: "Зеленая плетеная мочалка из капрона",
        description: "Мочалка зеленая с желтыми ручками ручной работы. Отлично подходит для очищения и пилинга кожи",
        price: 200,
        image: "images/mohalka3.jpeg",
        category: "Для ванной",
        masterPhone: "+7 918 074-41-97",
     // whatsapp: true,
        telegram: true,
        max: true,
        details: {
           // material: "Натуральная люфа",
            dimensions: "23×7 см",
            color: "Зеленая с желтыми ручками",
            weight: "0.1 кг",
            features: ["Хороший пилинг","Отшелушивание омертвевших клеток"]
        }
    },
    {
        id: 6,
        title: "Сине-Желто-розовая плетеная мочалка из капрона",
        description: "Мочалка Сине-Желто-розовая ручной работы. Отлично подходит для очищения и пилинга кожи",
        price: 200,
        image: "images/mohalka4.jpeg",
        category: "Для ванной",
        masterPhone: "+7 918 074-41-97",
      // whatsapp: true,
        telegram: true,
        max: true,
        details: {
           // material: "Натуральная люфа",
            dimensions: "23×7 см",
            color: "Сине-Желто-розовая",
            weight: "0.1 кг",
            features: ["Хороший пилинг","Отшелушивание омертвевших клеток"]
        }
    }*/
   ,
    {
        id: 7,
        title: "Кашпо из искуственного ротанга",
        description: `Уют» — кашпо ручной работы, которые хочется трогать

Авторские узоры, только натуральные материалы, никакого пластика.
Каждое кашпо создаётся с душой — медленно, аккуратно, с любовью к деталям.

Сделано в России. Семейное производство.`,
        price: 2000,
        image: "https://forstore.hb.ru-msk.vkcloud-storage.ru/%D0%BC%D0%BE%D0%B8/%D0%BA%D0%B0%D1%88%D0%BF%D0%BE1%D0%BA%D0%B0%D1%80%D1%82%D0%BE%D1%87%D0%BA%D0%B0.jfif",
         images: ["https://forstore.hb.ru-msk.vkcloud-storage.ru/%D0%BC%D0%BE%D0%B8/%D0%BA%D0%B0%D1%88%D0%BF%D0%BE1%D0%BA%D0%B0%D1%80%D1%82%D0%BE%D1%87%D0%BA%D0%B0.jfif", "https://forstore.hb.ru-msk.vkcloud-storage.ru/%D0%BC%D0%BE%D0%B8/%D0%BA%D0%B0%D1%88%D0%BF%D0%BE2%D0%B2%D0%B8%D0%B4.jfif", "https://forstore.hb.ru-msk.vkcloud-storage.ru/%D0%BC%D0%BE%D0%B8/%D0%BA%D0%B0%D1%88%D0%BF%D0%BE3%D0%B2%D0%B8%D0%B4.jfif","https://forstore.hb.ru-msk.vkcloud-storage.ru/%D0%BC%D0%BE%D0%B8/%D0%BA%D0%B0%D1%88%D0%BF%D0%BE4%D0%B2%D0%B8%D0%B4.jfif"], // несколько изображений
        category: "Интерьер",
        masterPhone: "+7 918 695 40 61",
        //whatsapp: true,
        telegram: true,
        max: true,
        details: {
           material: "Искуственный ротанг",
            dimensions: "27×37×37 см",
            color: "Разные",
            weight: "800 г",
            features: ["Ручная работа", "Красивый узор"]
        }
    },
    {
        id: 8,
        title: "Брелки",
        description: `Яркий аксессуар для твоего стиля: Коллекционный брелок (1 шт.)
                                           Добавь красок своим будням!
 Наши стильные брелки — это идеальный способ выразить свою индивидуальность, украсить рюкзак, ключи или чехол телефона. Каждый брелок выполнен с вниманием к деталям и любовью к качеству.

ВНИМАНИЕ: Брелки продаются поштучно. Выбирай именно тот дизайн, который откликается тебе, или собери всю коллекцию!
                                           Почему стоит выбрать наши брелки?
🔗 Надежное крепление: Прочное металлическое кольцо (или карабин) гарантирует, что ваш любимый герой не потеряется.
🎁 Идеальный подарок: Маленький, но приятный сюрприз для друга, коллеги или самого себя. Подходит для любого повода!`,
        price: 250,
        image: "https://forstore.hb.ru-msk.vkcloud-storage.ru/%D1%81%D0%B5%D1%80%D0%B5%D0%B6%D0%B8/%D0%B1%D1%80%D0%B5%D0%BB%D0%BA%D0%B8.jpg",
         //images: ["images/кашпо1карточка.png", "images/кашпо_1_карточка_вид2.png", "images/кашпо1_вид_3.png"], // несколько изображений
        category: "Аксессуары",
        masterPhone: "+7 918 074-41-97",
        //whatsapp: true,
        telegram: true,
        max: true,
        details: {
           material: "Ткань",
            dimensions: "небольшие",
            color: "Разные",
            weight: "легкие",
            features: ["Ручная работа", "Надежное крепление"]
        }
    }
];

// Глобальная переменная для текущего товара и индекса изображения
let currentProduct = null;
let currentImageIndex = 0;

// Загрузка информации о товаре при загрузке страницы
document.addEventListener('DOMContentLoaded', async function() {

  // 1. Получаем все ID товаров из нашего массива
    const allProductIds = products.map(p => p.id);
    
    // 2. Автоматически создаем структуру в базе (если чего-то нет)
    await initDatabase(allProductIds);

    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === productId);

    if (product) {
        currentProduct = product;
        displayProductDetails(product);
        setupEventListeners(product);
        setupGallery(product);

        await updateStockUI(product);

        // Логин продавца — перерисовать статус
        initSellerUI(async () => {
            await updateStockUI(product);
        });
    } else {
        document.querySelector('main').innerHTML = `
            <div class="error-message">
                <h2>Товар не найден</h2>
                <p>Запрошенный товар не существует или был удален.</p>
                <a href="index.html" class="back-btn">Вернуться в каталог</a>
            </div>
        `;
    }
});

// ===== Отображение статуса наличия на странице товара =====
async function updateStockUI(product) {
   const stock = await getStock(product.id);
    const canEdit = canEditProduct(stock.ownerEmail);

    document.querySelectorAll('.stock-badge, .seller-stock-toggle').forEach(el => el.remove());

    const infoBlock = document.querySelector('.product-info');
    const orderBtn = document.getElementById('order-btn');

    const badge = document.createElement('span');
    badge.className = `stock-badge ${stock.inStock ? 'in-stock' : 'out-of-stock'}`;
    badge.textContent = stock.inStock ? 'В наличии' : 'Нет в наличии';
    infoBlock.insertBefore(badge, orderBtn);

    if (!stock.inStock) {
        orderBtn.disabled = true;
        orderBtn.textContent = 'Нет в наличии';
        orderBtn.style.opacity = '0.5';
        orderBtn.style.cursor = 'not-allowed';
    } else {
        orderBtn.disabled = false;
        orderBtn.textContent = 'Заказать';
        orderBtn.style.opacity = '';
        orderBtn.style.cursor = '';
    }

    if (canEdit) {
        const toggle = document.createElement('label');
        toggle.className = 'seller-stock-toggle stock-toggle';
        toggle.style.marginTop = '10px';
        toggle.innerHTML = `
            <input type="checkbox" id="seller-stock-check" ${stock.inStock ? 'checked' : ''}>
            Товар в наличии (изменить)
        `;
        infoBlock.insertBefore(toggle, orderBtn);

        document.getElementById('seller-stock-check').addEventListener('change', async function() {
            try {
                await setStock(product.id, this.checked);
                await updateStockUI(product);
            } catch (e) {
                alert('Ошибка сохранения: ' + e.message);
                this.checked = !this.checked;
            }
        });
    }
}

// Функция отображения детальной информации о товаре
function displayProductDetails(product) {
    document.title = `${product.title} - Ручная работа`;
    
    document.getElementById('category-link').textContent = product.category;
    document.getElementById('category-link').href = `index.html?category=${encodeURIComponent(product.category)}`;
    document.getElementById('product-name').textContent = product.title;
    
    const images = product.images || [product.image];
    document.getElementById('product-image').src = images[0];
    document.getElementById('product-image').alt = product.title;
    
    document.getElementById('product-title').textContent = product.title;
    document.getElementById('product-price').textContent = `${product.price} руб.`;
    document.getElementById('product-description').textContent = product.description;
    
    document.getElementById('spec-material').textContent = product.details.material || '-';
    document.getElementById('spec-dimensions').textContent = product.details.dimensions || '-';
    document.getElementById('spec-color').textContent = product.details.color || '-';
    document.getElementById('spec-weight').textContent = product.details.weight || '-';
    
    const featuresList = document.getElementById('features-list');
    featuresList.innerHTML = '';
    
    if (product.details.features && product.details.features.length) {
        product.details.features.forEach(feature => {
            const li = document.createElement('li');
            li.textContent = feature;
            featuresList.appendChild(li);
        });
    } else {
        featuresList.innerHTML = '<li>Информация отсутствует</li>';
    }
}

// Настройка галереи изображений
function setupGallery(product) {
    const images = product.images || [product.image];
    if (!images.length) return;
    
    currentImageIndex = 0;
    
    let thumbnailsContainer = document.querySelector('.thumbnails-container');
    if (!thumbnailsContainer) {
        const galleryDiv = document.querySelector('.product-gallery');
        thumbnailsContainer = document.createElement('div');
        thumbnailsContainer.className = 'thumbnails-container';
        galleryDiv.appendChild(thumbnailsContainer);
    }
    
    thumbnailsContainer.innerHTML = '';
    images.forEach((imgSrc, idx) => {
        const thumb = document.createElement('div');
        thumb.className = 'thumbnail';
        if (idx === currentImageIndex) thumb.classList.add('active');
        
        const img = document.createElement('img');
        img.src = imgSrc;
        img.alt = `${product.title} - фото ${idx + 1}`;
        
        thumb.appendChild(img);
        thumb.addEventListener('click', () => {
            currentImageIndex = idx;
            updateMainImage(images[currentImageIndex]);
            updateActiveThumbnail();
        });
        
        thumbnailsContainer.appendChild(thumb);
    });
    
    updateMainImage(images[currentImageIndex]);
    
    const prevBtn = document.getElementById('prev-image');
    const nextBtn = document.getElementById('next-image');
    
    if (prevBtn && nextBtn) {
        prevBtn.style.display = images.length > 1 ? 'flex' : 'none';
        nextBtn.style.display = images.length > 1 ? 'flex' : 'none';
        
        const newPrevBtn = prevBtn.cloneNode(true);
        const newNextBtn = nextBtn.cloneNode(true);
        prevBtn.parentNode.replaceChild(newPrevBtn, prevBtn);
        nextBtn.parentNode.replaceChild(newNextBtn, nextBtn);
        
        newPrevBtn.addEventListener('click', () => {
            if (images.length === 0) return;
            currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
            updateMainImage(images[currentImageIndex]);
            updateActiveThumbnail();
        });
        
        newNextBtn.addEventListener('click', () => {
            if (images.length === 0) return;
            currentImageIndex = (currentImageIndex + 1) % images.length;
            updateMainImage(images[currentImageIndex]);
            updateActiveThumbnail();
        });
    }
}

function updateMainImage(src) {
    const mainImg = document.getElementById('product-image');
    if (mainImg) {
        mainImg.src = src;
    }
}

function updateActiveThumbnail() {
    const thumbs = document.querySelectorAll('.thumbnail');
    thumbs.forEach((thumb, idx) => {
        if (idx === currentImageIndex) {
            thumb.classList.add('active');
        } else {
            thumb.classList.remove('active');
        }
    });
}

// Настройка обработчиков событий
function setupEventListeners(product) {
    const orderModal = document.getElementById('order-modal');
    const closeOrderBtn = document.querySelector('#order-modal .close');
    const orderBtn = document.getElementById('order-btn');
    
    if (closeOrderBtn) {
        closeOrderBtn.addEventListener('click', function() {
            orderModal.style.display = 'none';
        });
    }
    
    window.addEventListener('click', function(e) {
        if (e.target === orderModal) {
            orderModal.style.display = 'none';
        }
    });
    
    if (orderBtn) {
        orderBtn.addEventListener('click', function() {
            openOrderModal(product);
        });
    }
    
    const imageModal = document.getElementById('image-modal');
    const closeImageBtn = document.querySelector('#image-modal .close-image');
    const zoomBtn = document.getElementById('zoom-btn');
    const productImage = document.getElementById('product-image');
    
    if (zoomBtn) {
        zoomBtn.addEventListener('click', function() {
            openImageModal(productImage.src, product.title);
        });
    }
    
    if (productImage) {
        productImage.addEventListener('click', function() {
            openImageModal(productImage.src, product.title);
        });
    }
    
    if (closeImageBtn) {
        closeImageBtn.addEventListener('click', function() {
            imageModal.style.display = 'none';
        });
    }
    
    window.addEventListener('click', function(e) {
        if (e.target === imageModal) {
            imageModal.style.display = 'none';
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            orderModal.style.display = 'none';
            imageModal.style.display = 'none';
        }
        if (imageModal.style.display === 'block' && currentProduct) {
            const images = currentProduct.images || [currentProduct.image];
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
                const newSrc = images[currentImageIndex];
                document.getElementById('fullscreen-image').src = newSrc;
                updateMainImage(newSrc);
                updateActiveThumbnail();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                currentImageIndex = (currentImageIndex + 1) % images.length;
                const newSrc = images[currentImageIndex];
                document.getElementById('fullscreen-image').src = newSrc;
                updateMainImage(newSrc);
                updateActiveThumbnail();
            }
        }
    });
}

function openOrderModal(product) {
    const modal = document.getElementById('order-modal');
    const modalProductInfo = document.getElementById('modal-product-info');
    
    modalProductInfo.innerHTML = `
        <h3>${product.title}</h3>
        <p>Цена: ${product.price} руб.</p>
    `;
    
    document.getElementById('master-phone').textContent = product.masterPhone;
    
    const whatsappOption = document.getElementById('whatsapp-available');
    const telegramOption = document.getElementById('telegram-available');
    const maxOption = document.getElementById('max-available');
    
    if (whatsappOption) {
        if (product.whatsapp) {
            whatsappOption.classList.add('available');
            whatsappOption.style.display = 'inline-block';
        } else {
            whatsappOption.classList.remove('available');
            whatsappOption.style.display = 'none';
        }
    }
    
    if (telegramOption) {
        if (product.telegram) {
            telegramOption.classList.add('available');
            telegramOption.style.display = 'inline-block';
        } else {
            telegramOption.classList.remove('available');
            telegramOption.style.display = 'none';
        }
    }
    
    if (maxOption) {
        if (product.max) {
            maxOption.classList.add('available');
            maxOption.style.display = 'inline-block';
        } else {
            maxOption.classList.remove('available');
            maxOption.style.display = 'none';
        }
    }
    
    modal.style.display = 'block';
}

function openImageModal(imageSrc, imageAlt) {
    const modal = document.getElementById('image-modal');
    const fullscreenImage = document.getElementById('fullscreen-image');
    
    fullscreenImage.src = imageSrc;
    fullscreenImage.alt = imageAlt;
    
    modal.style.display = 'block';
}