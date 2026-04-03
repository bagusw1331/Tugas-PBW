//fibo: 0 1 1 2 3 5 8 13 ...


function printFibo() {
    let x = 0
    let y = 1 
    let res;
    
    let n = prompt("Silahkan Input n: ");
    
    let i=1;
    while (i <= n) {
        console.log(x); //print angka ke 1 yaitu 0
        res = x + y; //angka ke 1 + angka ke 2
        x = y; //x yang tadinya 0 diubah jadi angka ke 2 atau y
        y = res; // y atau angka ke 2 jadi angka hasil atau result
        i++;
    }

}

