function showPage(page){

    // sembunyikan semua halaman
    document.getElementById("pasien").style.display = "none";
    document.getElementById("display").style.display = "none";
    document.getElementById("admin").style.display = "none";

    // tampilkan halaman dipilih
    document.getElementById(page).style.display = "block";
}


// FORM ANTRIAN
document.getElementById("antrianForm").addEventListener("submit", function(e){

    e.preventDefault();

    const nama = document.getElementById("nama").value;
    const poli = document.getElementById("poli").value;

    if(nama === ""){
        alert("Nama harus diisi!");
        return;
    }

    let nomor = Math.floor(Math.random() * 100) + 1;

    alert(
        "Nomor antrian berhasil diambil!\n\n" +
        "Nama : " + nama +
        "\nPoli : " + poli +
        "\nNomor Antrian : A-" + nomor
    );

});