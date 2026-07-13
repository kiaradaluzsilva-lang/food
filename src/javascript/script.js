$(document).ready(function() {
    $('#mobile_btn').on('click',function(){
        $('#mobile_menu').toggleClass('active');
        $('#mobile_btn').find('i').toggleClass('fa-x');
    })

    const sections = $('section');
    const navItems = $('.nav-item');

    $(window).on('scroll', function() {
        const header = $('header');
        const position = $(window).scrollTop() - header.outerHeight();  
        /* 
        ESTE CÓDIGO PRECISA SER REVISADO, POIS NÃO ESTÁ FUNCIONANDO CORRETAMENTE.
        */

        if (scrollPosition) {
            header.addClass('scrolled');
        }

    })
})