AOS.init({
    duration: 800,
    easing: 'slide',
    once: true
});

jQuery(document).ready(function ($) {

    "use strict";


    var siteMenuClone = function () {

        $('.js-clone-nav').each(function () {
            var $this = $(this);
            $this.clone().attr('class', 'site-nav-wrap').appendTo('.site-mobile-menu-body');
        });


        setTimeout(function () {

            var counter = 0;
            $('.site-mobile-menu .has-children').each(function () {
                var $this = $(this);

                $this.prepend('<span class="arrow-collapse collapsed">');

                $this.find('.arrow-collapse').attr({
                    'data-toggle': 'collapse',
                    'data-target': '#collapseItem' + counter,
                });

                $this.find('> ul').attr({
                    'class': 'collapse',
                    'id': 'collapseItem' + counter,
                });

                counter++;

            });

        }, 1000);

        $('body').on('click', '.arrow-collapse', function (e) {
            var $this = $(this);
            if ($this.closest('li').find('.collapse').hasClass('show')) {
                $this.removeClass('active');
            } else {
                $this.addClass('active');
            }
            e.preventDefault();

        });

        $(window).resize(function () {
            var $this = $(this),
                w = $this.width();

            if (w > 768) {
                if ($('body').hasClass('offcanvas-menu')) {
                    $('body').removeClass('offcanvas-menu');
                }
            }
        })

        $('body').on('click', '.js-menu-toggle', function (e) {
            var $this = $(this);
            e.preventDefault();

            if ($('body').hasClass('offcanvas-menu')) {
                $('body').removeClass('offcanvas-menu');
                $this.removeClass('active');
            } else {
                $('body').addClass('offcanvas-menu');
                $this.addClass('active');
            }
        })

        // click outisde offcanvas
        $(document).mouseup(function (e) {
            var container = $(".site-mobile-menu");
            if (!container.is(e.target) && container.has(e.target).length === 0) {
                if ($('body').hasClass('offcanvas-menu')) {
                    $('body').removeClass('offcanvas-menu');
                }
            }
        });
    };
    siteMenuClone();


    var sitePlusMinus = function () {
        $('.js-btn-minus').on('click', function (e) {
            e.preventDefault();
            if ($(this).closest('.input-group').find('.form-control').val() != 0) {
                $(this).closest('.input-group').find('.form-control').val(parseInt($(this).closest('.input-group').find('.form-control').val()) - 1);
            } else {
                $(this).closest('.input-group').find('.form-control').val(parseInt(0));
            }
        });
        $('.js-btn-plus').on('click', function (e) {
            e.preventDefault();
            $(this).closest('.input-group').find('.form-control').val(parseInt($(this).closest('.input-group').find('.form-control').val()) + 1);
        });
    };
    // sitePlusMinus();


    var siteSliderRange = function () {
        $("#slider-range").slider({
            range: true,
            min: 0,
            max: 500,
            values: [75, 300],
            slide: function (event, ui) {
                $("#amount").val("$" + ui.values[0] + " - $" + ui.values[1]);
            }
        });
        $("#amount").val("$" + $("#slider-range").slider("values", 0) +
            " - $" + $("#slider-range").slider("values", 1));
    };
    // siteSliderRange();


    var siteMagnificPopup = function () {
        $('.image-popup').magnificPopup({
            type: 'image',
            closeOnContentClick: true,
            closeBtnInside: false,
            fixedContentPos: true,
            mainClass: 'mfp-no-margins mfp-with-zoom', // class to remove default margin from left and right side
            gallery: {
                enabled: true,
                navigateByImgClick: true,
                preload: [0, 1] // Will preload 0 - before current, and 1 after the current image
            },
            image: {
                verticalFit: true
            },
            zoom: {
                enabled: true,
                duration: 300 // don't foget to change the duration also in CSS
            }
        });

        $('.popup-youtube, .popup-vimeo, .popup-gmaps').magnificPopup({
            disableOn: 700,
            type: 'iframe',
            mainClass: 'mfp-fade',
            removalDelay: 160,
            preloader: false,

            fixedContentPos: false
        });
    };
    siteMagnificPopup();


    var siteCarousel = function () {
        if ($('.nonloop-block-13').length > 0) {
            $('.nonloop-block-13').owlCarousel({
                center: false,
                items: 1,
                loop: true,
                stagePadding: 0,
                margin: 0,
                autoplay: true,
                nav: true,
                navText: ['<span class="icon-arrow_back">', '<span class="icon-arrow_forward">'],
                responsive: {
                    600: {
                        margin: 0,
                        nav: true,
                        items: 2
                    },
                    1000: {
                        margin: 0,
                        stagePadding: 0,
                        nav: true,
                        items: 3
                    },
                    1200: {
                        margin: 0,
                        stagePadding: 0,
                        nav: true,
                        items: 4
                    }
                }
            });
        }

        $('.slide-one-item').owlCarousel({
            center: false,
            items: 1,
            loop: true,
            stagePadding: 0,
            margin: 0,
            autoplay: true,
            pauseOnHover: false,
            nav: true,
            navText: ['<span class="icon-keyboard_arrow_left">', '<span class="icon-keyboard_arrow_right">']
        });
    };
    siteCarousel();

    var siteStellar = function () {
        $(window).stellar({
            responsive: false,
            parallaxBackgrounds: true,
            parallaxElements: true,
            horizontalScrolling: false,
            hideDistantElements: false,
            scrollProperty: 'scroll'
        });
    };
    siteStellar();

    // var windowScroll = function() {

    //    $(window).scroll(function(){
    //      var $win = $(window);
    //      if ($win.scrollTop() > 200) {
    //        $('.js-site-header').addClass('scrolled');
    //      } else {
    //        $('.js-site-header').removeClass('scrolled');
    //      }

    //    });

    //  };
    //  windowScroll();

    var siteCountDown = function () {

        $('#date-countdown').countdown('2020/10/10', function (event) {
            var $this = $(this).html(event.strftime(''
                + '<span class="countdown-block"><span class="label">%w</span> weeks </span>'
                + '<span class="countdown-block"><span class="label">%d</span> days </span>'
                + '<span class="countdown-block"><span class="label">%H</span> hr </span>'
                + '<span class="countdown-block"><span class="label">%M</span> min </span>'
                + '<span class="countdown-block"><span class="label">%S</span> sec</span>'));
        });

    };
    siteCountDown();

    var siteDatePicker = function () {

        if ($('.datepicker').length > 0) {
            $('.datepicker').datepicker();
        }

    };
    siteDatePicker();

    // scroll
    var scrollWindow = function () {
        $(window).scroll(function () {
            var $w = $(this),
                st = $w.scrollTop(),
                navbar = $('.js-site-navbar'),
                sd = $('.js-scroll-wrap'),
                toggle = $('.site-menu-toggle');

            if (toggle.hasClass('open')) {
                $('.site-menu-toggle').trigger('click');
            }


            if (st > 150) {
                if (!navbar.hasClass('scrolled')) {
                    navbar.addClass('scrolled');
                }
            }
            if (st < 150) {
                if (navbar.hasClass('scrolled')) {
                    navbar.removeClass('scrolled sleep');
                }
            }
            if (st > 350) {
                if (!navbar.hasClass('awake')) {
                    navbar.addClass('awake');
                }

                if (sd.length > 0) {
                    sd.addClass('sleep');
                }
            }
            if (st < 350) {
                if (navbar.hasClass('awake')) {
                    navbar.removeClass('awake');
                    navbar.addClass('sleep');
                }
                if (sd.length > 0) {
                    sd.removeClass('sleep');
                }
            }
        });
    };
    scrollWindow();


    // navigation
    var OnePageNavigation = function () {
        var navToggler = $('.site-menu-toggle');
        var scroll = function (e) {
            e.preventDefault();
            var hash = this.hash;
            if ($('body').hasClass('offcanvas-menu')) {
                $('body').removeClass('offcanvas-menu');
            }

            $('html, body').animate({

                scrollTop: $(hash).offset().top
            }, 400, 'easeInOutExpo', function () {
                window.location.hash = hash;
            });
        };
        $("body").on("click", "#site-navbar .site-menu li a[href^='#'], .smoothscroll[href^='#'], .site-mobile-menu .site-nav-wrap li a", scroll);

        $("body").on("click", "#assortiment-button", scroll);
        $("body").on("click", ".assortiment-cta-link", scroll);
        $("body").on("click", ".a-nav-link", scroll);

        // $("#menu li a[href^='#']").on('click', function(e){
        //   e.preventDefault();
        //   navToggler.trigger('click');
        // });

        $('body').on('activate.bs.scrollspy', function () {
            // console.log('nice');
            // alert('yay');
        })
    };
    OnePageNavigation();

});

$('body').ready(function (e) {
    renderBoxCatalogue('#recuperatie-dozen-lijst', getRecuperatieFormaten());
    renderBoxCatalogue('#restpartijen-dozen-lijst', getOverstocksFormaten());
    renderBoxCatalogue('#nieuwe-dozen-lijst', getNieuweFormaten());

    $('body').on('click', '.wall-filter-btn', function () {
        var $btn = $(this);
        var filter = $btn.data('filter');
        var $container = $btn.closest('.box-catalogue');

        $btn.siblings().removeClass('active');
        $btn.addClass('active');

        $container.find('.size-tier').each(function () {
            var $tier = $(this);
            var visibleCount = 0;
            $tier.find('.size-card').each(function () {
                var $card = $(this);
                var wall = $card.data('wall');
                var match = filter === 'all' || wall === filter;
                $card.toggle(match);
                if (match) visibleCount++;
            });
            $tier.toggle(visibleCount > 0);
        });
    });
});

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function parseBoxItem(raw) {
    var trimmed = String(raw).trim();
    var match = trimmed.match(/^(\d+)\s*x\s*(\d+)\s*x\s*(\d+)\s*(dg|eg|BE)?(?:\s+(.*))?$/i);
    if (!match) {
        return { raw: trimmed, parsed: false };
    }
    var l = parseInt(match[1], 10);
    var b = parseInt(match[2], 10);
    var h = parseInt(match[3], 10);
    var wall = match[4] ? match[4].toLowerCase() : '';
    var note = match[5] ? match[5].trim() : '';
    return {
        parsed: true,
        raw: trimmed,
        l: l,
        b: b,
        h: h,
        maxDim: Math.max(l, b, h),
        wall: wall,
        note: note
    };
}

function renderBoxCard(item, maxRef) {
    if (!item.parsed) {
        return '<li class="size-card" data-wall=""><span class="size-dims">' + escapeHtml(item.raw) + '</span></li>';
    }

    var pct = Math.max(16, Math.min(100, Math.round((item.maxDim / maxRef) * 100)));
    var meta = '';
    if (item.wall === 'dg') {
        meta += '<span class="size-badge size-badge-dg">Dubbelgolf</span>';
    } else if (item.wall === 'eg') {
        meta += '<span class="size-badge size-badge-eg">Enkelgolf</span>';
    } else if (item.wall === 'be') {
        meta += '<span class="size-badge size-badge-be">BE-golf</span>';
    }

    if (item.note) {
        var noteLabel = item.note.charAt(0).toUpperCase() + item.note.slice(1);
        meta += '<span class="size-note">' + escapeHtml(noteLabel) + '</span>';
    }

    return '<li class="size-card" data-wall="' + item.wall + '">' +
        '<div class="size-card-top">' +
            '<span class="size-dims">' + item.l + ' × ' + item.b + ' × ' + item.h + ' <span class="size-cm">cm</span></span>' +
        '</div>' +
        '<div class="size-bar-track" aria-hidden="true"><div class="size-bar-fill" style="width:' + pct + '%"></div></div>' +
        (meta ? '<div class="size-meta">' + meta + '</div>' : '') +
        '</li>';
}

function renderBoxCatalogue(selector, nestedList) {
    var items = [];
    for (var i = 0; i < nestedList.length; i++) {
        for (var j = 0; j < nestedList[i].length; j++) {
            items.push(parseBoxItem(nestedList[i][j]));
        }
    }

    var maxRef = 80;
    var wallTypes = {};
    for (var k = 0; k < items.length; k++) {
        if (items[k].parsed) {
            if (items[k].maxDim > maxRef) maxRef = items[k].maxDim;
            if (items[k].wall) wallTypes[items[k].wall] = true;
        }
    }

    var tiers = [
        { key: 'groot', label: 'Groot', range: 'vanaf 55 cm', items: [] },
        { key: 'middel', label: 'Middel', range: '30 – 54 cm', items: [] },
        { key: 'klein', label: 'Klein', range: 'tot 29 cm', items: [] }
    ];

    for (var m = 0; m < items.length; m++) {
        var it = items[m];
        if (!it.parsed || it.l >= 55) {
            tiers[0].items.push(it);
        } else if (it.l >= 30) {
            tiers[1].items.push(it);
        } else {
            tiers[2].items.push(it);
        }
    }

    var activeTiers = [];
    for (var t = 0; t < tiers.length; t++) {
        if (tiers[t].items.length > 0) activeTiers.push(tiers[t]);
    }

    var html = '<div class="box-catalogue">';

    // Show subtle wall-type filter only when multiple wall types are present
    var wallKeys = Object.keys(wallTypes);
    if (wallKeys.length > 1) {
        html += '<div class="wall-filter-bar" role="group" aria-label="Filter op kartondikte">' +
            '<button type="button" class="wall-filter-btn active" data-filter="all">Alle</button>';
        if (wallTypes.dg) {
            html += '<button type="button" class="wall-filter-btn" data-filter="dg">Dubbelgolf</button>';
        }
        if (wallTypes.eg) {
            html += '<button type="button" class="wall-filter-btn" data-filter="eg">Enkelgolf</button>';
        }
        if (wallTypes.be) {
            html += '<button type="button" class="wall-filter-btn" data-filter="be">BE-golf</button>';
        }
        html += '</div>';
    }

    var showTierHeader = activeTiers.length > 1;
    for (var a = 0; a < activeTiers.length; a++) {
        var tier = activeTiers[a];
        html += '<div class="size-tier">';
        if (showTierHeader) {
            html += '<div class="size-tier-header">' +
                '<span class="size-tier-title">' + tier.label + '</span>' +
                '<span class="size-tier-range">' + tier.range + '</span>' +
                '</div>';
        }
        html += '<ul class="size-grid">';
        for (var c = 0; c < tier.items.length; c++) {
            html += renderBoxCard(tier.items[c], maxRef);
        }
        html += '</ul></div>';
    }

    html += '</div>';
    $(selector).html(html);
}


