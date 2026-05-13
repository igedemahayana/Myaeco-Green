const missions = [
    { task: "Bawa Tumbler Sendiri", exp: 50 },
    { task: "Gunakan Sepeda ke Sekolah", exp: 100 },
    { task: "Donasi Sampah Plastik", exp: 150 },
    { task: "Tanpa Sedotan Plastik", exp: 30 }
];

let globalExp = parseInt(localStorage.getItem('userExp')) || 0;
document.getElementById('exp-display').innerText = globalExp;

const list = document.getElementById('mission-list');
missions.forEach((m, i) => {
    list.innerHTML += `
        <div class="bg-white p-5 rounded-2xl flex justify-between items-center border border-slate-100 hover:border-[#008B3C] transition-all group">
            <span class="font-bold text-slate-700">${m.task}</span>
            <button onclick="claim(${m.exp}, ${i})" id="btn-${i}" class="bg-[#008B3C]/10 text-[#008B3C] px-4 py-2 rounded-xl font-black text-xs hover:bg-[#008B3C] hover:text-white transition-all">+${m.exp} EXP</button>
        </div>
    `;
});

function claim(amount, id) {
    globalExp += amount;
    localStorage.setItem('userExp', globalExp);
    document.getElementById('exp-display').innerText = globalExp;
    document.getElementById(`btn-${id}`).disabled = true;
    document.getElementById(`btn-${id}`).innerText = "CLAIMED ✅";
    document.getElementById(`btn-${id}`).classList.add('opacity-50');
}