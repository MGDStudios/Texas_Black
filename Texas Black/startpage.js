document.addEventListener('DOMContentLoaded', () => {

    const logoBox = document.querySelector('.logo-box');
    const brandName = document.querySelector('.brand-name');


    setTimeout(() => {
        logoBox.classList.add('visible-down');
        brandName.classList.add('visible-up');
    }, 100);


    logoBox.style.cursor = 'pointer'; 
    
    logoBox.addEventListener('click', () => {
        
        window.location.href = 'homepage.html';
    });
});
   