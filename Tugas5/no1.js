// Program untuk mencetak deret Fibonacci
function cetakFibonacci(jumlahDeret) {
    let n1 = 0, n2 = 1, angkaBerikutnya;

    console.log("Deret Fibonacci:");

    for (let i = 1; i <= jumlahDeret; i++) {
        console.log(n1);
        angkaBerikutnya = n1 + n2;
        n1 = n2;
        n2 = angkaBerikutnya;
    }
}

// Memanggil fungsi untuk mencetak 10 angka pertama
cetakFibonacci(10);