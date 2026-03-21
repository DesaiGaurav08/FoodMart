document.addEventListener('DOMContentLoaded', function () {

    // ── Hamburger 3 lines ──
    document.querySelectorAll('.navbar-toggler').forEach(function (btn) {
        btn.innerHTML = `
            <span style="display:block;width:24px;height:2px;background:#888888;border-radius:2px;margin-bottom:6px;"></span>
            <span style="display:block;width:24px;height:2px;background:#888888;border-radius:2px;margin-bottom:6px;"></span>
            <span style="display:block;width:24px;height:2px;background:#888888;border-radius:2px;"></span>
        `;
    });

    // ── Prevent menu closing when clicking Shop dropdown ──
    var dropdowns = document.querySelectorAll('.ftco_navbar .dropdown');
    dropdowns.forEach(function (dropdown) {
        dropdown.addEventListener('click', function (e) {
            e.stopPropagation();
        });
    });

    // ── Close menu when clicking outside navbar ──
    document.addEventListener('click', function (e) {
        var navbar = document.getElementById('ftco-navbar');
        var navCollapse = document.getElementById('ftco-nav');
        if (!navbar.contains(e.target)) {
            if (navCollapse.classList.contains('show')) {
                navCollapse.classList.remove('show');
            }
        }
    });

});