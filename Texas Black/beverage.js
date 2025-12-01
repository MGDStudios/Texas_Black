document.addEventListener('DOMContentLoaded', () => {
    
    const goBackBtn = document.getElementById('goBackBtn');
    if (goBackBtn) {
        goBackBtn.addEventListener('click', () => {
            window.history.back();
        });
    }

    const alcoholicBtn = document.getElementById('alcoholicBtn');
    const nonAlcoholicBtn = document.getElementById('nonAlcoholicBtn');

    if (alcoholicBtn) {
        alcoholicBtn.addEventListener('click', () => {
            console.log('Clicked Alcoholic');
            window.location.href ='alcoholic.html'
        });
    }

    if (nonAlcoholicBtn) {
        nonAlcoholicBtn.addEventListener('click', () => {
            console.log('Clicked Non-Alcoholic');
             window.location.href ='non-alcoholic.html'
      
           
        });
    }

     if (txBtn) {
        txBtn.addEventListener('click', () => {
            console.log('Navigating to Homepage...');
            window.location.href = 'homepage.html';
        });
    }
});