(function () {
    'use strict';

    // -------------------------------------------------------------------------
    // Helpers
    // -------------------------------------------------------------------------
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

    function renderBoxCard(item) {
        if (!item.parsed) {
            return '<li class="size-card" data-wall=""><span class="size-dims">' + escapeHtml(item.raw) + '</span></li>';
        }

        var meta = '';
        if (item.wall === 'dg') {
            meta += '<span class="size-badge size-badge-dg">Dubbele golf</span>';
        } else if (item.wall === 'eg') {
            meta += '<span class="size-badge size-badge-eg">Enkele golf</span>';
        }

        if (item.note) {
            var noteLabel = item.note.charAt(0).toUpperCase() + item.note.slice(1);
            meta += '<span class="size-note">' + escapeHtml(noteLabel) + '</span>';
        }

        return '<li class="size-card" data-wall="' + item.wall + '">' +
            '<div class="size-card-top">' +
                '<span class="size-dims">' + item.l + ' × ' + item.b + ' × ' + item.h + ' <span class="size-cm">cm</span></span>' +
            '</div>' +
            (meta ? '<div class="size-meta">' + meta + '</div>' : '') +
            '</li>';
    }

    function renderBoxCatalogue(selector, nestedList) {
        var el = document.querySelector(selector);
        if (!el) return;

        var items = [];
        for (var i = 0; i < nestedList.length; i++) {
            for (var j = 0; j < nestedList[i].length; j++) {
                items.push(parseBoxItem(nestedList[i][j]));
            }
        }

        var wallTypes = {};
        for (var k = 0; k < items.length; k++) {
            if (items[k].parsed && (items[k].wall === 'dg' || items[k].wall === 'eg')) {
                wallTypes[items[k].wall] = true;
            }
        }

        var html = '<div class="box-catalogue">';

        var wallKeys = Object.keys(wallTypes);
        if (wallKeys.length > 1) {
            html += '<div class="wall-filter-bar" role="group" aria-label="Filter op kartondikte">' +
                '<button type="button" class="wall-filter-btn active" data-filter="all">Alle</button>';
            if (wallTypes.eg) {
                html += '<button type="button" class="wall-filter-btn" data-filter="eg">Enkele golf</button>';
            }
            if (wallTypes.dg) {
                html += '<button type="button" class="wall-filter-btn" data-filter="dg">Dubbele golf</button>';
            }
            html += '</div>';
        }

        html += '<ul class="size-grid">';
        for (var c = 0; c < items.length; c++) {
            html += renderBoxCard(items[c]);
        }
        html += '</ul></div>';
        el.innerHTML = html;
    }

    // -------------------------------------------------------------------------
    // Init on DOM ready
    // -------------------------------------------------------------------------
    document.addEventListener('DOMContentLoaded', function () {
        // 1. Render catalogues from formaten.js
        renderBoxCatalogue('#recuperatie-dozen-lijst', getRecuperatieFormaten());
        renderBoxCatalogue('#restpartijen-dozen-lijst', getOverstocksFormaten());
        renderBoxCatalogue('#nieuwe-dozen-lijst', getNieuweFormaten());

        // 2. Assortiment tab switching
        var tabButtons = document.querySelectorAll('.tab-btn');
        tabButtons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                var targetId = btn.getAttribute('data-tab');
                tabButtons.forEach(function (b) {
                    var isCurrent = b === btn;
                    b.classList.toggle('active', isCurrent);
                    b.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
                });
                document.querySelectorAll('.tab-pane').forEach(function (pane) {
                    pane.classList.toggle('active', pane.id === targetId);
                });
            });
        });

        // 3. Wall-type filter pills
        document.addEventListener('click', function (e) {
            var btn = e.target.closest('.wall-filter-btn');
            if (!btn) return;
            var filter = btn.getAttribute('data-filter');
            var catalogue = btn.closest('.box-catalogue');
            if (!catalogue) return;

            catalogue.querySelectorAll('.wall-filter-btn').forEach(function (b) {
                b.classList.toggle('active', b === btn);
            });

            catalogue.querySelectorAll('.size-card').forEach(function (card) {
                var wall = card.getAttribute('data-wall');
                var match = filter === 'all' || wall === filter;
                card.hidden = !match;
            });
        });

        // 4. Sticky header & active nav link scroll-spy
        var header = document.getElementById('site-header');
        var sections = ['section-home', 'section-voordelen', 'section-assortiment', 'section-contact']
            .map(function (id) { return document.getElementById(id); })
            .filter(Boolean);
        var navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

        function updateScrollState() {
            var y = window.scrollY || window.pageYOffset;
            if (header) {
                header.classList.toggle('scrolled', y > 40);
            }

            var currentId = 'section-home';
            var offset = y + 140;
            for (var i = 0; i < sections.length; i++) {
                if (sections[i].offsetTop <= offset) {
                    currentId = sections[i].id;
                }
            }
            navLinks.forEach(function (link) {
                link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
            });
        }

        window.addEventListener('scroll', updateScrollState, { passive: true });
        updateScrollState();

        // 5. Mobile navigation drawer
        var toggleBtn = document.querySelector('.menu-toggle');
        var closeBtn = document.querySelector('.menu-close');
        var backdrop = document.querySelector('.mobile-backdrop');

        function setMenuOpen(open) {
            document.body.classList.toggle('menu-open', open);
            if (toggleBtn) toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        }

        if (toggleBtn) toggleBtn.addEventListener('click', function () { setMenuOpen(true); });
        if (closeBtn) closeBtn.addEventListener('click', function () { setMenuOpen(false); });
        if (backdrop) backdrop.addEventListener('click', function () { setMenuOpen(false); });

        document.querySelectorAll('.mobile-nav-link').forEach(function (link) {
            link.addEventListener('click', function () { setMenuOpen(false); });
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
                setMenuOpen(false);
            }
        });

        window.addEventListener('resize', function () {
            if (window.innerWidth >= 768 && document.body.classList.contains('menu-open')) {
                setMenuOpen(false);
            }
        });
    });
})();
