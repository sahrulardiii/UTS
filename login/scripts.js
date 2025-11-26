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
                $('#Data-produk').show();
                $('#Data-order').show();
                $('#Data-pelanggan').show();
                $('#Data-order-item').show();
            },
            error: function (response) {
                alert('Login failed');
            }
        });
    });
});

// request produk
    $('#Data-produk').on('click', function () {
    $.ajax({
        type: 'GET',
        url: 'http://127.0.0.1:8000/api/produk/', // Ganti dengan endpoint API data Anda
        headers: {
            'Authorization': 'Bearer ' + localStorage.getItem('access')
        },
        success: function (data) {
            // Format JSON dengan indentasi
            const formattedData = JSON.stringify(data, null, 2);
            $('#protected-data-produk').html('<pre>' + formattedData + '</pre>');
        },
        error: function () {
            alert('Failed to fetch data');
        }
    });
});

// request order
    $('#Data-order').on('click', function () {
    $.ajax({
        type: 'GET',
        url: 'http://127.0.0.1:8000/api/order/', // Ganti dengan endpoint API data Anda
        headers: {
            'Authorization': 'Bearer ' + localStorage.getItem('access')
        },
        success: function (data) {
            // Format JSON dengan indentasi
            const formattedData = JSON.stringify(data, null, 2);
            $('#protected-data-order').html('<pre>' + formattedData + '</pre>');
        },
        error: function () {
            alert('Failed to fetch data');
        }
    });
});

// request pelanggan
    $('#Data-pelanggan').on('click', function () {
    $.ajax({
        type: 'GET',
        url: 'http://127.0.0.1:8000/api/pelanggan/', // Ganti dengan endpoint API data Anda
        headers: {
            'Authorization': 'Bearer ' + localStorage.getItem('access')
        },
        success: function (data) {
            // Format JSON dengan indentasi
            const formattedData = JSON.stringify(data, null, 2);
            $('#protected-data-pelanggan').html('<pre>' + formattedData + '</pre>');
        },
        error: function () {
            alert('Failed to fetch data');
        }
    });
});

// request pelanggan
    $('#Data-order-item').on('click', function () {
    $.ajax({
        type: 'GET',
        url: 'http://127.0.0.1:8000/api/orderitem/', // Ganti dengan endpoint API data Anda
        headers: {
            'Authorization': 'Bearer ' + localStorage.getItem('access')
        },
        success: function (data) {
            // Format JSON dengan indentasi
            const formattedData = JSON.stringify(data, null, 2);
            $('#protected-data-order-item').html('<pre>' + formattedData + '</pre>');
        },
        error: function () {
            alert('Failed to fetch data');
        }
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