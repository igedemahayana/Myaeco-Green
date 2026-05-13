// Navbar
const buttonToogle = document.querySelector('.buttonToogle');
const mobileMenu = document.querySelector('.mobileMenu');

buttonToogle.addEventListener('click', function () {
mobileMenu.classList.toggle('hidden');
})

// About Section
  const contents = {
    about:
      "Myaeco Green hadir sebagai platform digital ramah lingkungan yang membantu masyarakat memahami dan mengurangi dampak karbon dari aktivitas sehari-hari. Melalui teknologi interaktif, sistem gamifikasi EXP, serta edukasi yang mudah dipahami, kami ingin menciptakan pengalaman menjaga lingkungan yang terasa lebih menyenangkan, modern, dan relevan bagi generasi masa kini..",

    mission:
      "Mendorong perubahan gaya hidup berkelanjutan melalui teknologi digital yang inovatif, edukasi lingkungan yang inklusif, serta fitur interaktif yang membantu pengguna membangun kebiasaan kecil dengan dampak besar bagi bumi. Kami percaya bahwa setiap langkah sederhana dapat menjadi kontribusi nyata untuk masa depan yang lebih hijau.",

    vision:
      "Menjadi ekosistem digital hijau terdepan yang menghubungkan teknologi, komunitas, dan aksi lingkungan dalam satu platform modern untuk menciptakan generasi yang lebih peduli, aktif, dan berkontribusi terhadap keberlanjutan bumi."
  };

  function showContent(type) {
    document.getElementById("contentText").innerText =
      contents[type];
  }

// Testimonial
document.addEventListener("DOMContentLoaded", () => {
    const scrollTracks = [
        { id: 'track-left' },
        { id: 'track-right' }
    ];

    scrollTracks.forEach(track => {
        const container = document.getElementById(track.id);
        if (container) {
            // Kita clone isi aslinya (3 card) dan tempel di belakangnya
            // Supaya saat animasi jalan 50%, transisinya mulus (seamless)
            const content = container.innerHTML;
            container.innerHTML = content + content;
        }
    });
});