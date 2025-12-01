document.addEventListener('DOMContentLoaded', () => {
    const goBackBtn = document.getElementById('goBackBtn');
    
    if (goBackBtn) {
        goBackBtn.addEventListener('click', () => {
            window.history.back();
        });
    }

    if (txBtn) {
        txBtn.addEventListener('click', () => {
            console.log('Navigating to Homepage...');
            window.location.href = 'homepage.html';
        });
    }
});
