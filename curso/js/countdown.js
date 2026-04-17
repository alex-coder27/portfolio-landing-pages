(function () {
    const STORAGE_KEY = 'fdz_deadline';
    const ONE_DAY_MS  = 24 * 60 * 60 * 1000;

    function getDeadline() {
        let deadline = sessionStorage.getItem(STORAGE_KEY);
        if (!deadline) {
            deadline = Date.now() + ONE_DAY_MS;
            sessionStorage.setItem(STORAGE_KEY, deadline);
        }
        return Number(deadline);
    }

    function pad(n) {
        return String(n).padStart(2, '0');
    }

    function updateCountdown() {
        const diff = getDeadline() - Date.now();

        if (diff <= 0) {
            ['cd-days', 'cd-hours', 'cd-minutes', 'cd-seconds'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.textContent = '00';
            });
            return;
        }

        const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours   = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        document.getElementById('cd-days').textContent    = pad(days);
        document.getElementById('cd-hours').textContent   = pad(hours);
        document.getElementById('cd-minutes').textContent = pad(minutes);
        document.getElementById('cd-seconds').textContent = pad(seconds);
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
})();