const params = new URLSearchParams(window.location.search);
document.getElementById('name').textContent = params.get('name');
document.getElementById('phone').textContent = params.get('phone');