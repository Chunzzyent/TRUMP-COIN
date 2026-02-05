document.addEventListener('DOMContentLoaded', function() {
    const loginBtn = document.getElementById('login-btn');
    const loader = document.getElementById('loader');
    const landingContainer = document.getElementById('landing-container');

    loginBtn.addEventListener('click', function() {
        // Hide landing page
        landingContainer.style.display = 'none';
        
        // Show loader with fade-in
        loader.classList.add('show');
        
        // After 2 seconds, fade out loader and redirect to login.html
        setTimeout(function() {
            loader.classList.remove('show');
            setTimeout(function() {
                window.location.href = 'login.html'; // Automatic redirect
            }, 500); // Wait for fade-out
        }, 2000);
    });
});