document.addEventListener("DOMContentLoaded", () => {
    // --- Модальное окно ---
    const modal = document.getElementById("callbackModal");
    const modal__window = document.querySelectorAll(".modal__window");
    const closeBtn = document.querySelector(".modal__close");

    if (modal && modal__window.length && closeBtn) {
        modal__window.forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                modal.style.display = "flex";
            });
        });

        closeBtn.addEventListener("click", () => {
            modal.style.display = "none";
        });

        window.addEventListener("click", (e) => {
            if (e.target === modal) {
                modal.style.display = "none";
            }
        });
    }

    // --- Бургер ---
    const burger = document.querySelector('.header__burger');
    const nav = document.querySelector('.nav');
    if (burger && nav) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
    }

    // --- Список услуг ---
    document.querySelectorAll(".menu-item-open-toggle-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const list = btn.closest("ul");
            const hiddenItems = list.querySelectorAll(".menu-item.hidden");
            const toggleItem = btn.closest(".menu-item-open-toggle");

            if (toggleItem.classList.contains("open")) {
                hiddenItems.forEach(item => {
                    if (!item.classList.contains("always-open")) {
                        item.style.display = "none";
                    }
                });
                toggleItem.classList.remove("open");
            } else {
                hiddenItems.forEach(item => item.style.display = "list-item");
                toggleItem.classList.add("open");
            }
        });
    });

    // -Таблица услуг 
    const btnServices = document.querySelector(".table-toggle-services");
    const hiddenRows = document.querySelectorAll(".price-table .is-hidden");

    if (btnServices && hiddenRows.length) {
    btnServices.addEventListener("click", () => {
        const isHidden = hiddenRows[0].style.display === "" || hiddenRows[0].style.display === "none";

        hiddenRows.forEach(row => {
        row.style.display = isHidden ? "table-row" : "none";
        });

        btnServices.textContent = isHidden ? "Свернуть" : "Показать всё";
        });
    }

    // --- Бургер для списка услуг ---
    const productsBurger = document.querySelector('.products-burger');
    const productsSidebar = document.querySelector('.products-sidebar');

    if (productsBurger && productsSidebar) {
        productsBurger.addEventListener('click', () => {
            productsSidebar.classList.toggle('active');
        });
    }

    // --- Swiper ---
    const wrapper = document.querySelector('.swiper-wrapper');
    const prevBtn = document.querySelector('.swiper-button-prev');
    const nextBtn = document.querySelector('.swiper-button-next');
    const pagination = document.querySelector('.swiper-pagination');

    if (wrapper && prevBtn && nextBtn && pagination) {
        let index = 0;
        let slides, total, slidesToShow, slidesPerGroup, groupCount, dots;

        function getSlidesToShow() {
            if (window.innerWidth <= 576) return 1;
            if (window.innerWidth <= 767) return 2;
            if (window.innerWidth <= 1025) return 3;
            return 5;
        }

        function getSlidesPerGroup() {
            if (window.innerWidth <= 576) return 1;
            if (window.innerWidth <= 767) return 2;
            if (window.innerWidth <= 1025) return 3;
            return 5;
        }

        function initSlider() {
            slides = document.querySelectorAll('.swiper-slide');
            total = slides.length;

            slidesToShow = getSlidesToShow();
            slidesPerGroup = getSlidesPerGroup();

            slides.forEach(slide => {
                slide.style.flex = `0 0 ${100 / slidesToShow}%`;
            });

            groupCount = Math.ceil(total / slidesPerGroup);

            pagination.innerHTML = '';
            for (let i = 0; i < groupCount; i++) {
                const dot = document.createElement('div');
                dot.classList.add('dot');
                if (i === index) dot.classList.add('active');
                dot.addEventListener('click', () => goToSlide(i));
                pagination.appendChild(dot);
            }
            dots = document.querySelectorAll('.dot');

            updateSlide();
        }

        function updateSlide() {
            if (index >= groupCount) index = 0;
            if (index < 0) index = groupCount - 1;

            const offset = index * slidesPerGroup * (100 / slidesToShow);

            wrapper.style.transition = "transform .4s ease";
            wrapper.style.transform = `translateX(-${offset}%)`;

            dots.forEach(dot => dot.classList.remove('active'));
            if (dots[index]) dots[index].classList.add('active');
        }

        function goToSlide(i) { index = i; updateSlide(); }
        function nextSlide() { index++; updateSlide(); }
        function prevSlide() { index--; updateSlide(); }

        nextBtn.addEventListener('click', nextSlide);
        prevBtn.addEventListener('click', prevSlide);
        window.addEventListener('resize', initSlider);

        initSlider();

        let startX = 0;
        let isDragging = false;

        function touchStart(e) {
            startX = e.type.includes('mouse') ? e.pageX : e.touches[0].pageX;
            isDragging = true;
        }

        function touchEnd(e) {
            if (!isDragging) return;
            const endX = e.type.includes('mouse') ? e.pageX : e.changedTouches[0].pageX;
            const diff = startX - endX;

            if (Math.abs(diff) > 50) {
                if (diff > 0) nextSlide();
                else prevSlide();
            }
            isDragging = false;
        }

        wrapper.addEventListener("mousedown", touchStart);
        wrapper.addEventListener("mouseup", touchEnd);
        wrapper.addEventListener("touchstart", touchStart);
        wrapper.addEventListener("touchend", touchEnd);
    }

    document.querySelectorAll(".table-toggle-btn").forEach(btn => {
    const selector = btn.dataset.target;
    const displayType = btn.dataset.display || "block";
    const items = document.querySelectorAll(selector);

    if (!items.length) return;

    btn.addEventListener("click", () => {
        const isHidden = items[0].style.display === "" || items[0].style.display === "none";

        items.forEach(el => {
            el.style.display = isHidden ? displayType : "none";
        });

        btn.textContent = isHidden ? "Свернуть" : "Показать всё";
        });
    });
    
});



