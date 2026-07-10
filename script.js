// 1. Fungsi untuk tombol beli (Menampilkan notifikasi)
const beliButtons = document.querySelectorAll('button');

beliButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Cek apakah tombol yang diklik adalah tombol "Beli"
        if (button.textContent === 'Beli') {
            alert('Produk berhasil ditambahkan ke keranjang!');
        }
    });
});

// 2. Fitur Search Sederhana (Filter produk berdasarkan teks)
const searchInput = document.querySelector('input[type="text"]');

searchInput.addEventListener('keyup', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        // Menampilkan card jika teks ditemukan, menyembunyikan jika tidak
        if (text.includes(searchTerm)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});