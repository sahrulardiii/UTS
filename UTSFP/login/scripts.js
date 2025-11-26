$(document).ready(function() {
    if (localStorage.getItem('access')) {
        $('#login-form').hide();
        $('#button-container').show();
    }
});

// Login Function
$('#login-form').on('submit', function(e) {
    e.preventDefault();
    $.ajax({
        type: 'POST',
        url: 'http://127.0.0.1:8000/api/token/',
        data: {
            'username': $('#username').val(),
            'password': $('#password').val()
        },
        success: function(response) {
            localStorage.setItem('access', response.access);
            localStorage.setItem('refresh', response.refresh);
            alert('Login successful!');
            $('#login-form').hide();
            $('#button-container').show();
            $('#Data-User').show();
            $('#Data-Product').show();
            $('#Data-Order').show();
            $('#Data-Order-Item').show();
        },
        error: function(response) {
            alert('Login failed!');
        }
    });
});

// Fetch User Data
$('#Data-User').on('click', function() {
    $.ajax({
        type: 'GET',
        url: 'http://127.0.0.1:8000/api/produk/', // Replace with your API endpoint
        headers: {
            'Authorization': 'Bearer ' + localStorage.getItem('access')
        },
        success: function(data) {
            // Generate Table from JSON data
            let tableHTML = '<table class="table table-bordered">';
            tableHTML += '<thead><tr>';
            // Table Headers
            if (data.length > 0) {
                Object.keys(data[0]).forEach(function(key) {
                    tableHTML += `<th>${key}</th>`;
                });
                tableHTML += '</tr></thead><tbody>';
                // Table Rows
                data.forEach(function(item) {
                    tableHTML += '<tr>';
                    Object.values(item).forEach(function(value) {
                        tableHTML += `<td>${value}</td>`;
                    });
                    tableHTML += '</tr>';
                });
                tableHTML += '</tbody></table>';
            } else {
                tableHTML += '<tr><td colspan="100%">No data available</td></tr>';
                tableHTML += '</tbody></table>';
            }
            $('#protected-data').html(tableHTML);
        },
        error: function() {
            alert('Failed to fetch data');
        }
    });
});

// Fetch Customer Data
$('#Data-Product').on('click', function() {
$.ajax({
type: 'GET',
url: 'http://127.0.0.1:8000/api/order/', // Replace with the actual customer API endpoint
headers: {
    'Authorization': 'Bearer ' + localStorage.getItem('access')
},
success: function(data) {
    // Generate Table from JSON data
    let tableHTML = '<table class="table table-bordered">';
    tableHTML += '<thead><tr>';
    // Table Headers
    if (data.length > 0) {
        Object.keys(data[0]).forEach(function(key) {
            tableHTML += `<th>${key}</th>`;
        });
        tableHTML += '</tr></thead><tbody>';
        // Table Rows
        data.forEach(function(item) {
            tableHTML += '<tr>';
            Object.values(item).forEach(function(value) {
                tableHTML += `<td>${value}</td>`;
            });
            tableHTML += '</tr>';
        });
        tableHTML += '</tbody></table>';
    } else {
        tableHTML += '<tr><td colspan="100%">No data available</td></tr>';
        tableHTML += '</tbody></table>';
    }
    $('#protected-data').html(tableHTML);
},
error: function() {
    alert('Failed to fetch product data');
}
});
});

// Fetch Order Data
$('#Data-Order').on('click', function() {
$.ajax({
type: 'GET',
url: 'http://127.0.0.1:8000/api/pelanggan/', // Replace with the actual booking API endpoint
headers: {
    'Authorization': 'Bearer ' + localStorage.getItem('access')
},
success: function(data) {
    // Generate Table from JSON data
    let tableHTML = '<table class="table table-bordered">';
    tableHTML += '<thead><tr>';
    // Table Headers
    if (data.length > 0) {
        Object.keys(data[0]).forEach(function(key) {
            tableHTML += `<th>${key}</th>`;
        });
        tableHTML += '</tr></thead><tbody>';
        // Table Rows
        data.forEach(function(item) {
            tableHTML += '<tr>';
            Object.values(item).forEach(function(value) {
                tableHTML += `<td>${value}</td>`;
            });
            tableHTML += '</tr>';
        });
        tableHTML += '</tbody></table>';
    } else {
        tableHTML += '<tr><td colspan="100%">No data available</td></tr>';
        tableHTML += '</tbody></table>';
    }
    $('#protected-data').html(tableHTML);
},
error: function() {
    alert('Failed to fetch booking data');
}
});
});

// Fetch Orderitem
$('#Data-Order').on('click', function() {
$.ajax({
type: 'GET',
url: 'http://127.0.0.1:8000/api/order/', // Replace with the actual booking API endpoint
headers: {
    'Authorization': 'Bearer ' + localStorage.getItem('access')
},
success: function(data) {
    // Generate Table from JSON data
    let tableHTML = '<table class="table table-bordered">';
    tableHTML += '<thead><tr>';
    // Table Headers
    if (data.length > 0) {
        Object.keys(data[0]).forEach(function(key) {
            tableHTML += `<th>${key}</th>`;
        });
        tableHTML += '</tr></thead><tbody>';
        // Table Rows
        data.forEach(function(item) {
            tableHTML += '<tr>';
            Object.values(item).forEach(function(value) {
                tableHTML += `<td>${value}</td>`;
            });
            tableHTML += '</tr>';
        });
        tableHTML += '</tbody></table>';
    } else {
        tableHTML += '<tr><td colspan="100%">No data available</td></tr>';
        tableHTML += '</tbody></table>';
    }
    $('#protected-data').html(tableHTML);
},
error: function() {
    alert('Failed to fetch booking data');
}
});
});

// Fetch Orderitem
$('#Data-Order-Item').on('click', function() {
$.ajax({
type: 'GET',
url: 'http://127.0.0.1:8000/api/orderitem/', // Replace with the actual booking API endpoint
headers: {
    'Authorization': 'Bearer ' + localStorage.getItem('access')
},
success: function(data) {
    // Generate Table from JSON data
    let tableHTML = '<table class="table table-bordered">';
    tableHTML += '<thead><tr>';
    // Table Headers
    if (data.length > 0) {
        Object.keys(data[0]).forEach(function(key) {
            tableHTML += `<th>${key}</th>`;
        });
        tableHTML += '</tr></thead><tbody>';
        // Table Rows
        data.forEach(function(item) {
            tableHTML += '<tr>';
            Object.values(item).forEach(function(value) {
                tableHTML += `<td>${value}</td>`;
            });
            tableHTML += '</tr>';
        });
        tableHTML += '</tbody></table>';
    } else {
        tableHTML += '<tr><td colspan="100%">No data available</td></tr>';
        tableHTML += '</tbody></table>';
    }
    $('#protected-data').html(tableHTML);
},
error: function() {
    alert('Failed to fetch booking data');
}
});
});

// Logout Function
function logout() {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    alert('You have been logged out.');
    $('#login-form').show();
    $('#button-container').hide();
    $('#protected-data').empty();
}