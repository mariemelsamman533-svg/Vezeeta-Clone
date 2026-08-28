(function () {
    if (localStorage.getItem('darkMode') === 'true') {
        document.documentElement.classList.add('dark-mode');
           document.body.classList.add('dark-mode');
    }

    document.addEventListener('DOMContentLoaded', function () {
        const toggles = document.querySelectorAll('.dark-toggle');

        toggles.forEach(toggle => {
            toggle.checked = localStorage.getItem('darkMode') === 'true';
            toggle.addEventListener('change', function () {
                setDark(this.checked);
            });
        });
    });

    function setDark(val) {
        document.documentElement.classList.toggle('dark-mode', val);
        document.body.classList.toggle('dark-mode', val);
        localStorage.setItem('darkMode', val);

        document.querySelectorAll('.dark-toggle').forEach(t => t.checked = val);
    }

    window.setDark = setDark;
})();