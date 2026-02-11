function showPage(pageId) {
    // 1. Find all sections with class 'page'
    const pages = document.querySelectorAll('.page');
    
    // 2. Hide all pages
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // 3. Show the requested page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // 4. Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Logic to highlight active button (optional)
document.querySelectorAll('.nav-links button').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.nav-links button').forEach(b => b.style.color = 'var(--text)');
        this.style.color = 'var(--accent)';
    });
});