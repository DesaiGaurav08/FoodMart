window.addEventListener('load', function () {
    var drawer = document.getElementById('kfm2Drawer');
    var overlay = document.getElementById('kfm2Overlay');
    var openBtn = document.getElementById('kfm2OpenBtn');
    var closeBtn = document.getElementById('kfm2CloseBtn');

    function openDrawer() {
        drawer.style.left = '0px';
        overlay.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
        drawer.style.left = '-290px';
        overlay.style.display = 'none';
        document.body.style.overflow = '';
    }

    if (openBtn) openBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (overlay) overlay.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeDrawer();
    });
});