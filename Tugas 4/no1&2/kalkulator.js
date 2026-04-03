// arrow function + spread
const ambilAngka = (...angka) => {
    return angka; // mengembalikan semua angka yang dimasukkan dalam bentuk array
}

// pilih operator dulu 
function pilihOperator() {
    let op = prompt("Pilih operator (+ - * / %):"); // input operator dari user
    hitung(op); // kirim operator ke function hitung
}

function hitung(operator) {
    let a = parseFloat(prompt("Masukkan angka pertama:")); // input angka pertama
    let b = parseFloat(prompt("Masukkan angka kedua:")); // input angka kedua

    let data = ambilAngka(a, b); // masukkan angka ke array menggunakan spread

    let hasil; // variabel untuk menyimpan hasil perhitungan

    if (operator === '+') {
        hasil = data[0] + data[1]; // penjumlahan
    } else if (operator === '-') {
        hasil = data[0] - data[1]; // pengurangan
    } else if (operator === '*') {
        hasil = data[0] * data[1]; // perkalian
    } else if (operator === '/') {
        hasil = data[0] / data[1]; // pembagian
    } else if (operator === '%') {
        hasil = data[0] % data[1]; // modulus (sisa bagi)
    } else {
        alert("Operator tidak valid!"); // jika operator salah
        return; // menghentikan function
    }

    alert("Hasil: " + hasil); // menampilkan hasil ke layar
    console.log("Hasil:", hasil); // menampilkan hasil ke console
}