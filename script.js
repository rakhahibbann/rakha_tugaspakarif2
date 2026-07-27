function tampilJam() {

    let sekarang = new Date();

    let jam = sekarang.getHours();
    let menit = sekarang.getMinutes();
    let detik = sekarang.getSeconds();

    let jamAsli = jam;

    if (jam < 10) jam = "0" + jam;
    if (menit < 10) menit = "0" + menit;
    if (detik < 10) detik = "0" + detik;

    document.getElementById("jam").innerHTML =
        jam + ":" + menit + ":" + detik;

    let salam = "";

    if (jamAsli >= 5 && jamAsli < 11) {
        salam = "Selamat Pagi";
    } else if (jamAsli >= 11 && jamAsli < 15) {
        salam = "Selamat Siang";
    } else if (jamAsli >= 15 && jamAsli < 18) {
        salam = "Selamat Sore";
    } else {
        salam = "Selamat Malam";
    }

    document.getElementById("salam").innerHTML =
        salam + ", Rakha Siswa!";
}

setInterval(tampilJam, 1000);
tampilJam();

function pesan() {
    alert("Anjay");
    document.getElementById("status").innerHTML =
        "Terima kasih sudah mengunjungi halaman ini.";
}

setTimeout(function () {
    alert("Slmt Dtng, Y");
}, 1000);