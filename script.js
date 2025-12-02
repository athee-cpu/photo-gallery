// عند تحميل الصفحة
window.onload = function() {
    addTabIndex();
    console.log("Page loaded and tab indexes added");
    setupListeners();
};

// إضافة tabindex لكل الصور عبر جافاسكريبت
function addTabIndex() {
    const figures = document.querySelectorAll('.thumb');
    for (let i = 0; i < figures.length; i++) {
        figures[i].setAttribute('tabindex', '0');
    }
}

// إعداد جميع المستمعين للأحداث
function setupListeners() {
    const figures = document.querySelectorAll('.thumb');
    const mainDisplay = document.getElementById('main-display');
    const imageText = document.getElementById('image-text');

    figures.forEach(figure => {
        const img = figure.querySelector('img');

        // عند مرور الماوس
        figure.onmouseover = () => {
            mainDisplay.style.backgroundImage = `url(${img.src})`;
            imageText.textContent = img.alt;
        };

        // عند خروج الماوس
        figure.onmouseleave = () => {
            mainDisplay.style.backgroundImage = '';
            imageText.textContent = 'Hover or focus on an image to see it here';
        };

        // عند التركيز بالكيبورد
        figure.onfocus = () => {
            mainDisplay.style.backgroundImage = `url(${img.src})`;
            imageText.textContent = img.alt;
        };

        // عند فقدان التركيز بالكيبورد
        figure.onblur = () => {
            mainDisplay.style.backgroundImage = '';
            imageText.textContent = 'Hover or focus on an image to see it here';
        };
    });
}
