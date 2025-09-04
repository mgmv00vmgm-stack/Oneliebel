// ハンバーガーボタンとドロワー
$("#js-button-drawer").on("click", function
(){
  $(this).toggleClass("is-checked");
  $("#js-drawer").slideToggle();
  $("body").toggleClass("is-fixed");
});

const swiper = new Swiper('#js-gallery-swiper',{
  spaceBetween: 18,
  slidesPerView: 'auto',
  // Optional parameters
  loop: true,

  // If we need pagination
  pagination: {
    el: '#js-gallery-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '#js-gallery-next',
    prevEl: '#js-gallery-prev',
  },
});