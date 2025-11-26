$(document).ready(function () {
    // Check if access token exists in localStorage
    if (localStorage.getItem('access')) {
        $('#Login-form').hide();
        $('#Logout-button').show();
    }

    // Login function
    $('#Login-form').on('submit', function (e) {
        e.preventDefault();
        $.ajax({
            type: 'POST',
            url: 'http://127.0.0.1:8000/api/token/',
            data: {
                username: $('#username').val(),
                password: $('#password').val(),
            },
            success: function (response) {
                localStorage.setItem('access', response.access);
                localStorage.setItem('refresh', response.refresh);
                alert('Login successful');
                $('#Login-form').hide();
                $('#Logout-button').show();
            },
            error: function (response) {
                alert('Login failed');
            }
        });
    });
});

// Logout function
function Logout() {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    alert('You have been logged out.');

    $('#Login-form').show();
    $('#Logout-button').hide();
    $('#protected-data').empty();
}