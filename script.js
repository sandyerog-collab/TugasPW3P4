document.addEventListener('DOMContentLoaded', function() {
    // Ambil elemen tombol
    const scrollButton = document.getElementById('scrollToTopBtn');

    // Ambang batas scroll (scroll down > 500px)
    const scrollThreshold = 500;

    // Fungsi untuk menampilkan/menyembunyikan tombol
    function toggleScrollButton() {
        // Cek posisi scroll vertikal
        // Menggunakan document.documentElement.scrollTop untuk kompatibilitas lintas browser
        if (document.documentElement.scrollTop > scrollThreshold) {
            // Tombol muncul jika scroll melebihi 500px
            scrollButton.classList.remove('hidden');
        } else {
            // Tombol hidden jika scroll kurang dari 500px
            scrollButton.classList.add('hidden');
        }
    }

    // Pasang event listener untuk kejadian scroll
    window.addEventListener('scroll', toggleScrollButton);

    // Fungsi saat tombol diklik
    scrollButton.addEventListener('click', function() {
        // Tombol diklik, halaman kembali ke posisi atas (top page header)
        // window.scrollTo(0, 0) akan langsung membawa ke atas
        // Menggunakan scroll() dengan properti 'behavior: smooth' (jika didukung browser)
        // atau memanfaatkan scroll-behavior: smooth pada CSS 'html'
        window.scrollTo({
            top: 0,
            behavior: 'smooth' 
        });
    });

    // Jalankan sekali saat dimuat untuk mengatur status awal tombol
    toggleScrollButton();
});