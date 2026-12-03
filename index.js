function lingkaran(r) {
    let pi = 0
    if (r % 7 == 0) {
        pi = 22/7
    } else {
        pi = 3.14
    }
    let luas = (r * r) * pi
    let keliling = 2 * pi * r

    return "Luas Lingkaran = " + luas + " Keliling Lingkaran = " + keliling
}

console.log(lingkaran(14))

