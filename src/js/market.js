// market.js

// 1. Data Produk
const products = [
    { 
        name: "Sedotan Bambu Set", 
        price: 200, 
        category: "Eco-Aksesoris",
        img: "assets/img/Bambu.webp" 
    },
    { 
        name: "Tote Bag Kanvas", 
        price: 500, 
        category: "Lifestyle",
        img: "assets/img/Tote Bag.webp" 
    },
    { 
        name: "Tumbler Myaeco Steel", 
        price: 1200, 
        category: "Lifestyle",
        img: "assets/img/Stainless steel water.webp" 
    },
    { 
        name: "Bibit Pohon Jati", 
        price: 300, 
        category: "Bibit Tanaman",
        img: "assets/img/Small plant.jpeg" 
    }
];

// 2. Inisialisasi Saldo dari LocalStorage
let wallet = parseInt(localStorage.getItem('userExp')) || 1250;

// 3. Fungsi Menampilkan Produk
function renderProducts() {
    const grid = document.getElementById('product-grid');
    const walletDisplay = document.getElementById('wallet');

    if (!grid) return; // Proteksi jika element tidak ketemu

    // Update tampilan saldo pertama kali
    if (walletDisplay) walletDisplay.innerText = wallet.toLocaleString('id-ID');

    grid.innerHTML = ""; // Bersihkan grid

    products.forEach((p, index) => {
        grid.innerHTML += `
            <div class="bg-white p-4 rounded-[32px] border border-slate-100 shadow-sm flex flex-col group hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <!-- Image Container -->
                <div class="relative h-48 w-full bg-slate-50 rounded-[24px] overflow-hidden mb-4">
                    <img src="${p.img}" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-110 group-hover:scale-100" loading="lazy">
                    <span class="absolute top-3 left-3 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-black uppercase text-slate-500 border border-white/50">
                        ${p.category}
                    </span>
                </div>
                
                <!-- Info -->
                <div class="px-2 mb-6 flex-grow">
                    <h3 class="font-bold text-slate-800 text-lg line-clamp-1">${p.name}</h3>
                    <div class="flex items-center gap-1.5 mt-1">
                        <span class="text-[#008B3C] font-black text-xl">${p.price}</span>
                        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">EXP Points</span>
                    </div>
                </div>

                <!-- Action -->
                <button onclick="buyProduct(${p.price}, '${p.name}')" 
                    class="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-xs hover:bg-[#008B3C] active:scale-95 transition-all duration-300 shadow-lg shadow-slate-200">
                    Tukarkan Sekarang
                </button>
            </div>
        `;
    });
}

// 4. Fungsi Transaksi
function buyProduct(price, productName) {
    if (wallet >= price) {
        wallet -= price;
        
        // Simpan ke storage agar saldo tidak reset saat refresh
        localStorage.setItem('userExp', wallet);
        
        // Update UI secara realtime
        document.getElementById('wallet').innerText = wallet.toLocaleString('id-ID');
        
        alert(`Selamat! Kamu berhasil menukarkan ${price} EXP untuk "${productName}". Cek email untuk detail pengiriman! 🌿`);
    } else {
        alert(`Waduh, EXP kamu kurang ${price - wallet} lagi untuk item ini. Semangat kumpulin lagi! 💪`);
    }
}

// 5. Jalankan Fungsi saat halaman siap
window.addEventListener('DOMContentLoaded', renderProducts);