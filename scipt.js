const swiper = new Swiper('.swiper', {
           
    loop: true,
     autoplay: {
      delay: 3000,
     },
    slidesPerView: 1,
    spaceBetween: 10,
    breakpoints: {

     565: {
         slidesPerView: 2,
          spaceBetween: 20
},
// when window width is >= 1024px
     1024: {
         slidesPerView: 3,
         spaceBetween: 30
}
},

    // If we need pagination
    pagination: {
        el: '.swiper-pagination',
    },

    // Navigation arrows
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

  
});