document.addEventListener('DOMContentLoaded', () => {

     const goBackBtn = document.getElementById('goBackBtn');
    if (goBackBtn) {
        goBackBtn.addEventListener('click', () => {
            window.history.back(); 
        });
    }
});


    
    const categoryButtons = document.querySelectorAll('.cat-btn');
    categoryButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const categoryName = button.querySelector('.btn-text').innerText;
            console.log(`Selected category: ${categoryName}`);
            
          
        });
    });

    if (txBtn) {
        txBtn.addEventListener('click', () => {
            console.log('Navigating to Homepage...');
            window.location.href = 'homepage.html';
        });
    }
    
    if (shareablesBtn) {
        shareablesBtn.addEventListener('click', () => {
            console.log('Navigating to Shareables page...');
            window.location.href = 'SS.html';
        });
    }

    if (ftpBtn) {
        ftpBtn.addEventListener('click', () => {
            console.log('Navigating to From the pit...');
            window.location.href = 'FTP.html';
        });
    }

    if (tmiBtn) {
        tmiBtn.addEventListener('click', () => {
            console.log('Navigating to Tex-Mex-Irie...');
            window.location.href = 'TMI.html';
        });
    }
    
     if (tfBtn) {
        tfBtn.addEventListener('click', () => {
            console.log('Navigating to The Fixin...');
            window.location.href = 'TF.html';
        });
    }
 
    if (stBtn) {
        stBtn.addEventListener('click', () => {
            console.log('Navigating to Sweet Treats...');
            window.location.href = 'ST.html';
        });
    }
