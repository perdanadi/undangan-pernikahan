function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

document.getElementById("rsvpForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const nama = document.getElementById("nama").value;
    const kehadiran = document.getElementById("kehadiran").value;
    document.getElementById("rsvpMessage").innerText =
        `Terima kasih, ${nama}. Konfirmasi kehadiran: ${kehadiran}.`;
    this.reset();
});

document.getElementById("downloadPDF").addEventListener("click", function () {
    const element = document.getElementById("undangan");
    const opt = {
        margin: 0,
        filename: 'Undangan_Gani_Indah.pdf',
        image: { type: 'jpeg', quality: 1 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'px', format: [794, 1123], orientation: 'portrait' } // A4 dalam px
    };
    html2pdf().set(opt).from(element).save();
});
