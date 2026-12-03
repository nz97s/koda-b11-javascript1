let pi = 0
let luas = 0, keliling = 0

function lingkaran(r) {
    if (r % 7 == 0) {
        pi = 22/7
    } else {
        pi = 3.14
    }
    luas = (r * r) * pi
    keliling = 2 * pi * r

    return "Luas Lingkaran = " + luas + " Keliling Lingkaran = " + keliling
}

console.log(lingkaran(14))

