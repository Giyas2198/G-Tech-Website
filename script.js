document.addEventListener('DOMContentLoaded', function() {
    // 1. Interaktivitas Tombol CTA (Scroll ke Layanan)
    const ctaButton = document.getElementById('cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            // Gulir (scroll) ke bagian Layanan (#services)
            document.getElementById('services').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }

    // 2. Interaktivitas Formulir Kontak (Mengganti alert() dengan DOM Manipulation)
    const contactForm = document.getElementById('contact-form');
    const feedbackArea = document.getElementById('form-feedback');

    if (contactForm && feedbackArea) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Mencegah form dari refresh halaman
            
            // Hapus pesan feedback sebelumnya jika ada
            feedbackArea.innerHTML = ''; 

            // 1. Buat elemen pesan sukses
            const successMessage = document.createElement('p');
            successMessage.className = 'form-success-message'; // Menggunakan class CSS baru
            successMessage.textContent = '✅ Sukses! Pesan Anda telah dikirim ke G-Tech. Kami akan segera menghubungi Anda.';
            
            // 2. Masukkan pesan ke dalam form-feedback area
            feedbackArea.appendChild(successMessage);
            
            // 3. Reset formulir setelah dikirim
            contactForm.reset();
            
            // 4. Atur agar pesan hilang setelah 7 detik
            setTimeout(() => {
                successMessage.remove();
            }, 7000);
        });
    }
});