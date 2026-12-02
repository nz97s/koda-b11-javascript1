let pi = 0
let r = 14, luas = 0, keliling = 0

if (r % 7 == 0) {
    pi = 22/7
}
else {
    pi = 3.14
}

luas = (r * r) * pi
keliling = 2 * pi * r

console.log(luas,keliling)