document.addEventListener("DOMContentLoaded", function() {
    
    // Tampilkan Modal Berurutan
    const modalWelcome = new bootstrap.Modal(document.getElementById('modalWelcome'));
    const modalInstruction = new bootstrap.Modal(document.getElementById('modalInstruction'));
    
    function showErrorToast(pesan) {

        document.querySelector("#errorToast .toast-body").textContent = pesan;

        const toast = new bootstrap.Toast(
            document.getElementById('errorToast')
        );

        toast.show();
    }
    
    modalWelcome.show();
    
    document.getElementById('btnOk').addEventListener('click', () => {
        modalWelcome.hide();
        modalInstruction.show();
    });

    // Logika Step Form
    const steps = document.querySelectorAll(".form-step");
    const indicators = document.querySelectorAll(".step");
    const progressLine = document.getElementById("line-progress"); // TAMBAHKAN INI
    let currentStep = 0;

    // FUNGSI UPDATE GARIS (TAMBAHKAN INI)
    function updateProgressLine() {
        const percent = (currentStep / (steps.length - 1)) * 100;
        if (progressLine) {
            progressLine.style.width = percent + "%";
        }
    }

    document.querySelectorAll(".next-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            if (currentStep < steps.length - 1) {
                steps[currentStep].classList.add("d-none");
                indicators[currentStep].classList.add("finish");
                currentStep++;
                steps[currentStep].classList.remove("d-none");
                indicators[currentStep].classList.add("active");
                updateProgressLine(); // TAMBAHKAN INI
            }
        });
    });

    document.querySelectorAll(".prev-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            if (currentStep > 0) {
                steps[currentStep].classList.add("d-none");
                indicators[currentStep].classList.remove("active");
                // Opsional: hapus status finish saat kembali
                indicators[currentStep - 1].classList.remove("finish"); 
                currentStep--;
                steps[currentStep].classList.remove("d-none");
                updateProgressLine(); // TAMBAHKAN INI
            }
        });
    });

    //format tanggal DD-MM-YYYY
    function formatTanggal(tgl) {
    if (!tgl || tgl === "-") return "-";

    const date = new Date(tgl + "T00:00:00");

    const options = {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric"
    };

    return date.toLocaleDateString("id-ID", options);
}

    // Kirim Ke WhatsApp (Gunakan fungsi val agar aman jika kosong)
    document.getElementById('submitWA').addEventListener('click', function() {
        const wajib = [
        'panggilan_wanita',
        'lengkap_wanita',
        'putri_ke',
        'ayah_wanita',
        'ibu_wanita',
        'alamat_wanita',
        'panggilan_pria',
        'lengkap_pria',
        'putra_ke',
        'ayah_pria',
        'ibu_pria',
        'alamat_pria',
        'tgl_akad',
        'jam_akad',
        'tempat_akad',
        'alamat_akad',
        'tgl_resepsi',
        'jam_resepsi',
        'tempat_resepsi',
        'alamat_resepsi',
        'maps_resepsi'

    ];

    for (let id of wajib) {

        const el = document.getElementById(id);

        if (!el.value.trim()) {

            showErrorToast(el.placeholder + " masih kosong!");

            el.classList.add("is-invalid");
            el.focus();
            return;

        } else {
            el.classList.remove("is-invalid");
        }
    }
        const noWA = "6285602531776"; 
        
        // Fungsi pembantu untuk menangani field kosong otomatis jadi (-)
        const val = (id) => {
            const el = document.getElementById(id);
            return el && el.value.trim() !== "" ? el.value : "-";
        };

        // Mengambil nilai radio button dengan aman
        const getRadio = (name) => {
            const el = document.querySelector(`input[name="${name}"]:checked`);
            return el ? el.value : "-";
        };

        let message = "*DATA FORMULIR UNDANGAN DIGITAL - KREATIP.PKL*\n\n";
        message += "Urutan: " + val('urutan_nama') + "\n\n";

        message += "*MEMPELAI WANITA*\n";
        message += "Nama Panggilan: " + val('panggilan_wanita') + "\n";
        message += "Nama Lengkap: " + val('lengkap_wanita') + "\n";
        message += "Putri Ke: " + val('putri_ke') + "\n";
        message += "Ayah: " + val('ayah_wanita') + "\n";
        message += "Ibu: " + val('ibu_wanita') + "\n";
        message += "Alamat Wanita: " + val('alamat_wanita') + "\n\n";

        message += "*MEMPELAI PRIA*\n";
        message += "Nama Panggilan: " + val('panggilan_pria') + "\n";
        message += "Nama Lengkap: " + val('lengkap_pria') + "\n";
        message += "Putra Ke: " + val('putra_ke') + "\n";
        message += "Ayah: " + val('ayah_pria') + "\n";
        message += "Ibu: " + val('ibu_pria') + "\n\n";
        message += "Alamat Pria: " + val('alamat_wanita') + "\n";

        message += "*ACARA UTAMA*\n";
        message += "Acara : " + getRadio('acara1') + "\n";
        message += "Tgl : " + formatTanggal(val('tgl_akad')) + "\n";
        message += "Jam : " + val('jam_akad') + "\n";
        message += "Tempat : " + val('tempat_akad') + "\n";
        message += "Alamat : " + val('alamat_akad') + "\n\n";

        message += "*ACARA KEDUA*\n";
        message += "Acara : " + getRadio('acara2') + "\n";
        message += "Tgl : " + formatTanggal(val('tgl_resepsi')) + "\n";
        message += "Jam : " + val('jam_resepsi') + "\n";
        message += "Tempat : " + val('tempat_resepsi') + "\n";
        message += "Alamat : " + val('alamat_resepsi') + "\n\n";
        
        message += "*Link Maps dan catatan*\n";
        message += "Maps : " + val('maps_resepsi') + "\n ";
        message += "Catatan : " + val('catatan') + "\n\n";

        const encodeMsg = encodeURIComponent(message);
        window.open(`https://wa.me/${noWA}?text=${encodeMsg}`, '_blank');
    });
});