document.addEventListener("DOMContentLoaded", function () {
    const veneerSwiper = new Swiper('.veneer-swiper', {
        loop: true,
        speed: 4000, // BIG number = smooth continuous motion
        slidesPerView: 4.2,
        spaceBetween: 20,
        allowTouchMove: false, // important for smooth auto flow

        autoplay: {
            delay: 0, // KEY: no delay = continuous movement
            disableOnInteraction: false,
            pauseOnMouseEnter: true, // hover pause ✅
        },

        navigation: {
            nextEl: '.veneer-swiper .swiper-button-next',
            prevEl: '.veneer-swiper .swiper-button-prev',
        },

        breakpoints: {
        0: {
            slidesPerView: 1,
            spaceBetween: 16,
        },
        576: {
            slidesPerView: 1.3,
            spaceBetween: 20,
        },
        768: {
            slidesPerView: 2.5,
            spaceBetween: 24,
        },
        1024: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
        1200: {
            slidesPerView: 4,
            spaceBetween: 30,
        }
    }
    });
    const laminatesSwiper = new Swiper('.laminates-swiper', {
        loop: true,
        speed: 4000, // BIG number = smooth continuous motion
        slidesPerView: 3,
        spaceBetween: 20,
        allowTouchMove: false, // important for smooth auto flow

        autoplay: {
            delay: 0, // KEY: no delay = continuous movement
            disableOnInteraction: false,
            pauseOnMouseEnter: true, // hover pause ✅
        },

        navigation: {
            nextEl: '.veneer-swiper .swiper-button-next',
            prevEl: '.veneer-swiper .swiper-button-prev',
        },
        freeMode: true, // 🔥 enables free scrolling
    freeModeMomentum: true,
    freeModeMomentumRatio: 1,
    freeModeMomentumVelocityRatio: 1,

    grabCursor: true, // 🖱 shows grab cursor
        breakpoints: {
        0: {
            slidesPerView: 1,
            spaceBetween: 16,
        },
        576: {
            slidesPerView: 1.3,
            spaceBetween: 20,
        },
        768: {
            slidesPerView: 2.5,
            spaceBetween: 24,
        },
        1024: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
        1200: {
            slidesPerView: 4,
            spaceBetween: 30,
        }
    }
    });
})