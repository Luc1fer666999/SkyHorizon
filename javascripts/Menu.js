document.addEventListener('DOMContentLoaded', function () {

    // ── Мегаменю ──────────────────────────────────────────────
    const megaTriggers = document.querySelectorAll('[data-mega]');
    const simpleTriggers = document.querySelectorAll('[data-simple]');
    const overlay = document.getElementById('menuOverlay');

    function closeAll() {
        document.querySelectorAll('.mega-panel.is-open').forEach(p => p.classList.remove('is-open'));
        document.querySelectorAll('.simple-dropdown.is-open').forEach(p => p.classList.remove('is-open'));
        document.querySelectorAll('.menu-open').forEach(li => li.classList.remove('menu-open'));
        overlay.classList.remove('is-active');
    }

    megaTriggers.forEach(function (trigger) {
        trigger.addEventListener('click', function (e) {
            e.stopPropagation();
            const panelId = this.getAttribute('data-mega');
            const panel = document.getElementById(panelId);
            const li = this.closest('li');
            const isOpen = panel.classList.contains('is-open');
            closeAll();
            if (!isOpen) {
                panel.classList.add('is-open');
                li.classList.add('menu-open');
                overlay.classList.add('is-active');
            }
        });
    });

    simpleTriggers.forEach(function (trigger) {
        trigger.addEventListener('click', function (e) {
            e.stopPropagation();
            const panelId = this.getAttribute('data-simple');
            const panel = document.getElementById(panelId);
            const li = this.closest('li');
            const isOpen = panel.classList.contains('is-open');
            closeAll();
            if (!isOpen) {
                panel.classList.add('is-open');
                li.classList.add('menu-open');
                overlay.classList.add('is-active');
            }
        });
    });

    overlay.addEventListener('click', closeAll);
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeAll();
    });

    // ── Подпункты в мегаменю ──────────────────────────────────
    document.querySelectorAll('.mega-item').forEach(function (item) {
        item.addEventListener('mouseenter', activateSub);
        item.addEventListener('click', function (e) {
            // На мобильном клик активирует подпункты
            if (window.innerWidth < 768) {
                e.preventDefault();
                activateSub.call(this);
            }
        });

        function activateSub() {
            const panel = this.closest('.mega-panel');
            const subId = this.getAttribute('data-sub');

            // Снять активность со всех items
            panel.querySelectorAll('.mega-item').forEach(i => i.classList.remove('sub-active'));
            // Скрыть все правые колонки
            panel.querySelectorAll('.mega-col-sub').forEach(c => c.classList.remove('sub-visible'));
            panel.querySelectorAll('.mega-col-sub2').forEach(c => c.classList.remove('sub2-visible'));

            this.classList.add('sub-active');
            if (subId) {
                const subCol = document.getElementById(subId);
                if (subCol) subCol.classList.add('sub-visible');
            }
        }
    });

    // ── Подподпункты (третий уровень) ─────────────────────────
    document.querySelectorAll('.sub2-item').forEach(function (item) {
        item.addEventListener('mouseenter', function () {
            const sub2Id = this.getAttribute('data-sub2');
            const panel = this.closest('.mega-panel');
            panel.querySelectorAll('.mega-col-sub2').forEach(c => c.classList.remove('sub2-visible'));
            panel.querySelectorAll('.sub2-item').forEach(i => i.classList.remove('sub-active'));
            this.classList.add('sub-active');
            if (sub2Id) {
                const sub2Col = document.getElementById(sub2Id);
                if (sub2Col) sub2Col.classList.add('sub2-visible');
            }
        });
    });

    // ── Переключение контента ─────────────────────────────────
    document.querySelectorAll('[data-section]').forEach(function (link) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            showSection(sectionId);
            closeAll();
            // Обновить хлебные крошки
            const label = this.textContent.trim();
            updateBreadcrumb(sectionId, label);
        });
    });

    function showSection(id) {
        document.querySelectorAll('.content-section').forEach(s => s.classList.remove('section-active'));
        const target = document.getElementById('sec-' + id);
        if (target) {
            target.classList.add('section-active');
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    function updateBreadcrumb(id, label) {
        const bc = document.getElementById('breadcrumb');
        if (!bc) return;
        bc.innerHTML = '<a href="#" data-section="home">Главное</a>'
            + '<span>›</span>'
            + '<span>' + label + '</span>';
        bc.querySelectorAll('[data-section]').forEach(function (link) {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                showSection(this.getAttribute('data-section'));
            });
        });
    }

    // Показать главную секцию при загрузке
    showSection('home');
});