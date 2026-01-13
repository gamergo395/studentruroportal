function checkAccess() {
    const code = document.getElementById('accessCode').value;
    if (code.toUpperCase() === 'F0REVERB0RED') {
        window.location.href = 'games.html';
    } else if (code.toUpperCase() === 'TRUR0') {
        window.location.href = 'mainpage.html';            
    } else {
        alert('access denied: invalid code');
    }
    return false; // Prevent form submission
    }