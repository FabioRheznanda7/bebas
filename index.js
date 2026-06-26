// Javascript
// Variable & data type

let nama = "Chopa";
let usia = 1;
const kota = "Japan";

console.log(nama, usia, kota);

// Operator
console.log(5 + 3);
console.log(5 == "5");

// Kondisi
document.getElementById("btn-cek").addEventListener("click", function () {

    let nilai = Number(document.getElementById("input-nilai").value);
    let hasil;

    if (nilai >= 80) {
        hasil = "Nilai A";
    } else if (nilai >= 70) {
        hasil = "Nilai B";
    } else {
        hasil = "Tidak Lulus";
    }

    document.getElementById("hasil-kondisi").innerHTML = hasil;
});

// Looping
document.getElementById("btn-loop").addEventListener("click", function () {

    let teks = "";

    for (let i = 1; i <= 5; i++) {
        teks += "Angka " + i + "<br>";
    }

    document.getElementById("hasil-loop").innerHTML = teks;
});

// Fungsi & Output
function sapa(nama) {
    return "Halo, " + nama + "!";
}

document.getElementById("btn-alert").addEventListener("click", function () {
    alert("Lari! Ini Adalah Alert Pravovo Datang");
});

document.getElementById("btn-tulis").addEventListener("click", function () {
    document.getElementById("hasil-output").innerHTML = sapa("Chopa");
});

// DOM & Event
document.getElementById("btn-event").addEventListener("click", function () {

    let nama = document.getElementById("input-username").value;

    document.getElementById("hasil-dom").innerHTML = "Halo, " + nama + "!";
});

// Local Storage
localStorage.setItem("user", "Chopa");

console.log("localStorage:", localStorage.getItem("user"));