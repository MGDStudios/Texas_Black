
    document.addEventListener('DOMContentLoaded', () => {
    const goBackBtn = document.getElementById('goBackBtn');
    if (goBackBtn) {
        goBackBtn.addEventListener('click', () => {
            window.history.back(); 
        });
    }
});
    

    const navButtons = document.querySelectorAll('.nav-icon-btn');

    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetFile = button.getAttribute('data-link');
            if (targetFile) {
                window.location.href = targetFile;
            }
        });
    });
    
    if (txBtn) {
        txBtn.addEventListener('click', () => {
            console.log('Navigating to Homepage...');
            window.location.href = 'homepage.html';
        });
    }
