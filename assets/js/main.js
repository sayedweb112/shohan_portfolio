$(document).ready(function(){

    // Preloader
    setTimeout(function(){
        $('#preloader').fadeOut(600);
    }, 1200);

    // Slick Testimonial Slider
    if($('.d2c_testimonial_slider').length){
        $('.d2c_testimonial_slider').slick({
            dots: true,
            infinite: true,
            speed: 800,
            slidesToShow: 1,
            arrows: false,
            autoplay: true,
            autoplaySpeed: 4000
        });
    }

    // Slick Logo Slider
    if($('.d2c_logo_slider').length){
        $('.d2c_logo_slider').slick({
            slidesToShow: 5,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 2000,
            arrows: false,
            responsive: [
                { breakpoint: 992, settings: { slidesToShow: 4 } },
                { breakpoint: 768,  settings: { slidesToShow: 3 } },
                { breakpoint: 480,  settings: { slidesToShow: 2 } }
            ]
        });
    }

    // Counter Animation
    $('.count').each(function(){
        $(this).prop('Counter', 0).animate({
            Counter: $(this).attr('data-targetnum')
        }, {
            duration: 2500,
            easing: 'swing',
            step: function(now){ $(this).text(Math.ceil(now)); }
        });
    });

    // Scroll to top
    $(window).scroll(function(){
        if($(this).scrollTop() > 300){
            $('#scrollToTopBtn').fadeIn();
        } else {
            $('#scrollToTopBtn').fadeOut();
        }
    });
});