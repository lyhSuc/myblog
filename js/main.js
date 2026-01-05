document.addEventListener('DOMContentLoaded', () => {
    // --------------------------------------------------
    // 1. Mobile Menu Toggle
    // --------------------------------------------------
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const header = document.querySelector('.content-header');

    // We'll create a mobile overlay logic or just toggle columns
    // For this simple replica, we can toggle a class on the body or app-container
    mobileMenuBtn.addEventListener('click', () => {
        document.body.classList.toggle('mobile-menu-open');
        // Simple alert for now as we haven't styled the mobile drawer yet
        console.log('Mobile menu toggled');
    });

    // --------------------------------------------------
    // 2. Music Player Logic
    // --------------------------------------------------
    const playBtn = document.querySelector('.music-btn.play');
    const cover = document.querySelector('.music-cover');
    const playIcon = playBtn.querySelector('i');

    let isPlaying = true; // Simulating auto-play state visually

    playBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;

        if (isPlaying) {
            cover.classList.add('spin');
            cover.style.animationPlayState = 'running';
            playIcon.setAttribute('data-feather', 'pause');
        } else {
            // Pause animation (don't remove class so it pauses in place if supported, 
            // but for simple CSS 'spin', pausing state is better)
            cover.style.animationPlayState = 'paused';
            playIcon.setAttribute('data-feather', 'play');
        }

        // Re-render Feather icons after attribute change
        feather.replace();
    });

    // --------------------------------------------------
    // 3. Search Interaction
    // --------------------------------------------------
    const searchTrigger = document.querySelector('.search-trigger');
    searchTrigger.addEventListener('click', () => {
        const query = prompt("请输入搜索关键词 (Demo Mode):");
        if (query) {
            alert(`正在搜索: ${query}`);
        }
    });

    // --------------------------------------------------
    // 4. Sidebar Navigation Active State
    // --------------------------------------------------
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Remove active class from all parents
            document.querySelectorAll('.nav-menu li').forEach(li => li.classList.remove('active'));
            // Add to current
            e.currentTarget.parentElement.classList.add('active');
        });
    });
});
