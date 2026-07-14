
$(document).ready(function () {

    $('#mobile_btn').on('click', function () {
        $('#mobile_menu').toggleClass('active');
        $('#mobile_btn').find('i').toggleClass('fa-bars fa-x');
    });

    const sections = $('section');
    const navItems = $('#nav_list .nav-item');

    $(window).on('scroll', function () {

        const header = $('header');
        const scrollPosition = $(window).scrollTop();

        // Sombra do header
        if (scrollPosition > 0) {
            header.addClass('scrolled');
        } else {
            header.removeClass('scrolled');
        }

        let activeSection = 0;

        sections.each(function (i) {

            const sectionTop = $(this).offset().top - header.outerHeight() - 50;

            if (scrollPosition >= sectionTop) {
                activeSection = i;
            }

        });

        navItems.removeClass('active');
        $(navItems[activeSection]).addClass('active');

    });

    ScrollReveal().reveal('#cta',{
        origin: 'left',
        duration: 2000,
        distance: '20%'
    })

    ScrollReveal().reveal('#banner',{
        origin: 'right',
        duration: 2000,
        distance: '20%'
    })

    ScrollReveal().reveal('#banner_mobile',{
        origin: 'right',
        duration: 2000,
        distance: '20%'
    })

    ScrollReveal().reveal('.title-menu',{
        duration: 2000,
        scale: 0.8
    })

    ScrollReveal().reveal('.dish',{
        origin: 'interval',
        duration: 2000,
        distance: '20%'
    })

    ScrollReveal().reveal('.testimonial_chef',{
        origin: 'left',
        duration: 2000,
        distance: '20%'
    })


    ScrollReveal().reveal('.testimonial-title',{
        duration: 2000,
        scale: 0.8
    })

    ScrollReveal().reveal('.feedback',{
        origin: 'interval',
        duration: 3000,
        distance: '20%'
    })

    



});

