document.addEventListener('DOMContentLoaded', function() {
    // Loader and dashboard elements
    const loader = document.getElementById('loader');
    const dashboardContainer = document.getElementById('dashboard-container');

    const eyeBtn = document.getElementById('eye-btn');
    const usdBalance = document.querySelector('.usd-balance');
    const btcBalance = document.querySelector('.btc-balance');
    const eyeIcon = eyeBtn.querySelector('i');

    // Popup elements
    const withdrawBtn = document.getElementById('withdraw-btn');
    const popupOverlay = document.getElementById('popup-overlay');
    const okBtn = document.getElementById('ok-btn');

    // Store original balances
    const originalUSD = '$60,000,000,000.00';
    const originalBTC = '≈ 801,612 BTC';

    // Initially hide the dashboard container to prevent showing during loader
    dashboardContainer.style.display = 'none';

    // Show loader for 2 seconds, then hide and show dashboard
    setTimeout(function () {
        loader.classList.add('hide');

        setTimeout(function () {
            dashboardContainer.style.display = 'block';
            // If you have a 'show' class in CSS, you can add it here instead: dashboardContainer.classList.add('show');
        }, 500);

    }, 2000);

    // Toggle balance visibility with eye icon (show/hide as asterisks)
    let hidden = false;

    eyeBtn.addEventListener('click', function () {
        hidden = !hidden;

        if (hidden) {
            usdBalance.style.display = 'none';
            btcBalance.style.display = 'none';
            eyeIcon.className = 'fas fa-eye-slash';
        } else {
            usdBalance.style.display = 'block';
            btcBalance.style.display = 'block';
            eyeIcon.className = 'fas fa-eye';
        }
    });

    // Show popup on withdraw button click
    withdrawBtn.addEventListener('click', () => {
        popupOverlay.style.display = 'flex';
    });

    // Fade out and hide popup on OK button click
    okBtn.addEventListener('click', () => {
        popupOverlay.classList.add('fade-out'); // Start fade-out animation
        setTimeout(() => {
            popupOverlay.style.display = 'none'; // Hide after animation
            popupOverlay.classList.remove('fade-out'); // Reset for next use
        }, 250); // Match the transition duration (0.25s)
    });
});