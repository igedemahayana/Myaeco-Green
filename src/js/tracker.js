// Mengambil EXP global saat halaman dimuat
document.getElementById('nav-exp').innerText = localStorage.getItem('userExp') || 0;

function calculate() {
    const km = document.getElementById('km').value * 0.12;
    const kwh = document.getElementById('kwh').value * 0.85;
    document.getElementById('res').innerText = (km + kwh).toFixed(1);
}