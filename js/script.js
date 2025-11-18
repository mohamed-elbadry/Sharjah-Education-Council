/*-----------------start navbar--------------------*/
const navbarToggler = document.querySelector('.navbar-toggler');
const closeIcon = document.getElementById('close-icon');
const togglerIcon = document.querySelector('.navbar-toggler-icon');
const navbarCollapse = document.getElementById('navbarSupportedContent');
navbarCollapse.addEventListener('show.bs.collapse', () => {
  togglerIcon.classList.add('d-none');
  closeIcon.classList.remove('d-none');
});
navbarCollapse.addEventListener('hide.bs.collapse', () => {
  togglerIcon.classList.remove('d-none');
  closeIcon.classList.add('d-none');
});

/*-----------------start navscroll--------------------*/
const mainNavbar = document.getElementById("navgate");
window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {

    mainNavbar.classList.add("mainNavbar");
  } else {

    mainNavbar.classList.remove("mainNavbar");
  }
});
/*-----------------end navscroll--------------------*/
/*-------------first-slider-------------------------*/
$(document).ready(function () {
  $('.landingSlider').owlCarousel({
    loop: true,
    autoplay: true,
    autoplayTimeout: 3000,
    nav: true,
    dots: false,
    navText:[
      "<img src='img/icons/next-slide.svg'/>",
       "<img src='img/icons/prev-slide.svg'/>"
    ],
    responsive: {
      0: { items: 1 },
      600: { items: 1 },
      1000: { items: 1 }
    },
    onInitialized: limitDots,
    onChanged: limitDots
  });
  function limitDots(event) {
    let $dots = $(event.target).find('.owl-dots .owl-dot');
    let maxDots = 3;

    if ($dots.length > maxDots) {
      $dots.slice(maxDots).hide();
    }
  }
});

/*-------------secound-slider-------------------------*/
var $progressBarreserch = $(".progress-bar-reserch");
var $owlreserch = $('#reserch');
$owlreserch.owlCarousel({
    loop:true,
    margin:15,
    dots:false,
    navText:[
       "<img src='img/icons/prev.svg'/>",
      "<img src='img/icons/next.svg'/>"
    ],
    nav:true,
    autoplay: true,
    autoplayTimeout: 4000,
    responsive:{
        0:{
            items:1
        },
        600:{
            items:2
        },
        1000:{
            items:3
        }
    },
})
var totalItemsreserch = $('#reserch .owl-item').length;
var visibleItemsreserch = $owlreserch.data('owl.carousel').options.items;

var stepsreserch = totalItemsreserch - visibleItemsreserch + 1;
var currentStepreserch = 0;

function updateProgressreserch() {
  var wrapperWidthreserch = $('.progress-wrapper-reserch').width();
  var barWidthreserch = $progressBarreserch.width();
  var maxTranslatereserch = wrapperWidthreserch - barWidthreserch;

  var stepSizereserch = maxTranslatereserch / (stepsreserch - 1);

  var translateXreserch = currentStepreserch * stepSizereserch;
  $progressBarreserch.css('transform', 'translateX(' + translateXreserch + 'px)');
}

$owlreserch.on('changed.owl.carousel', function(event) {
  currentStepreserch++;
  if (currentStepreserch >= stepsreserch) {
    currentStepreserch = 0; 
  }
  updateProgressreserch();
});

updateProgressreserch();



/******porder-card**** */
const buttons = document.querySelectorAll('.bg-forth');

buttons.forEach(btn => {
  const card = btn.closest('.bg-white');
  btn.addEventListener('mouseenter', () => {
    btn.style.borderColor = 'red';
    card.style.borderColor = 'red';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.borderColor = '';
    card.style.borderColor = '';
  });
});
/*-----------------partners-------------------*/
 $('.owl-partners').owlCarousel({
        loop:true,
        margin: 20,
        nav:false,
        dots: false,
    autoplay: true,
    autoplayTimeout: 3000,
        responsive:{
            0:{
                items:2
            },
            600:{
                items:2
            },
            1000:{
                items:4
            }
        }
    });
/*----------------- page-------------------*/
 document.addEventListener("DOMContentLoaded", function () {
  const pageLinks = document.querySelectorAll('.custom-pagination .page-link');

  pageLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      pageLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });
});

/*---------------------accorodion----------------*/
document.addEventListener("DOMContentLoaded", function () {
  const accordionButtons = document.querySelectorAll(".accordion-button");

  accordionButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      // أولاً نحط لكل الأزرار اللون الأسود
      accordionButtons.forEach((b) => {
        b.classList.remove("text-serv");
        b.classList.add("text-black");
      });

      // وبعدين ندي الزر المفتوح اللون المميز
      this.classList.remove("text-black");
      this.classList.add("text-serv");
    });
  });
});




/*****************************slide landing *************************/
var $owl = $('#landing-slide');
        $owl.owlCarousel({
            items: 1,
            loop: true,
            margin: 10,
            nav: true,
            dots: false,
            autoplay: true,
            autoplayTimeout: 4000,
            navText: [
                '<img src="img/icons/arrow-left.svg" alt="prev" class="nav-arrow">',
                '<img src="img/icons/arrow-right.svg" alt="next" class="nav-arrow">',
                '<span class="owl-counter">1/5</span>'
            ]
        });

       var $nav = $owl.find('.owl-nav');
$('<span class="owl-counter">1/5</span>').insertAfter($nav.find('.owl-prev'));

// تحديث الرقم أثناء التبديل
$owl.on('changed.owl.carousel', function (event) {
  var index = event.item.index - event.relatedTarget._clones.length / 2;
  var count = event.item.count;
  if (index > count) index = index % count;
  if (index <= 0) index = count;

  $owl.find('.owl-counter').text(index + '/' + count);
});





    