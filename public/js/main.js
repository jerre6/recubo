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

    function renderBoxRow(item, hasAnyNote) {
        if (!item.parsed) {
            return '<li class="size-row"><span class="size-dims">' + escapeHtml(item.raw) + '</span></li>';
        }

        var meta = '';
        if (item.wall === 'dg') {
            meta += '<span class="size-badge size-badge-dg">Dubbele golf</span>';
        } else if (item.wall === 'eg') {
            meta += '<span class="size-badge size-badge-eg">Enkele golf</span>';
        }

        if (hasAnyNote) {
            var noteLabel = item.note ? item.note.charAt(0).toUpperCase() + item.note.slice(1) : '';
            meta += '<span class="size-note">' + escapeHtml(noteLabel) + '</span>';
        }

        return '<li class="size-row">' +
            '<span class="size-dims">' + item.l + ' × ' + item.b + ' × ' + item.h + ' <span class="size-cm">cm</span></span>' +
            (meta ? '<span class="size-meta">' + meta + '</span>' : '') +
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

        var hasAnyNote = items.some(function (item) {
            return item.parsed && Boolean(item.note);
        });

        if (items.length <= 4) {
            var singleHtml = '<div class="box-catalogue"><div class="size-columns size-columns--single"><ul class="size-list">';
            for (var s = 0; s < items.length; s++) {
                singleHtml += renderBoxRow(items[s], hasAnyNote);
            }
            singleHtml += '</ul></div></div>';
            el.innerHTML = singleHtml;
            return;
        }

        var mid = Math.ceil(items.length / 2);
        var leftItems = items.slice(0, mid);
        var rightItems = items.slice(mid);

        var html = '<div class="box-catalogue"><div class="size-columns">';
        html += '<ul class="size-list">';
        for (var a = 0; a < leftItems.length; a++) {
            html += renderBoxRow(leftItems[a], hasAnyNote);
        }
        html += '</ul><ul class="size-list">';
        for (var b = 0; b < rightItems.length; b++) {
            html += renderBoxRow(rightItems[b], hasAnyNote);
        }
        html += '</ul></div></div>';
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

        // 3. Sticky header & active nav link scroll-spy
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
