document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');

    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();
        
        if (username === '' || password === '') {
            alert('Please enter both username and password.');
            return;
        }
        
        if (username === 'JosephBettuzzi2026' && password === '1qwA90p_26') {
            // Redirect to dashboard on success
            window.location.href = 'dashboard.html';
        } else {
            alert('Invalid username or password. Access denied.');
        }
    });
});