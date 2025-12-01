document.addEventListener('DOMContentLoaded', () => {
    const foodBtn = document.getElementById('foodBtn');
    const beverageBtn = document.getElementById('beverageBtn');


    foodBtn.addEventListener('click', () => {
        console.log('Food button clicked! Navigating to Food Menu...');

        window.location.href ='foodpage.html'
    });


    beverageBtn.addEventListener('click', () => {
        console.log('Beverage button clicked! Navigating to Beverage Menu...');

       window.location.href ='beverages.html'
    });
});