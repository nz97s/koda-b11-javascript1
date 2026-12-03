function pichoice(r) {
    let pi = 0
    if (r % 7 == 0) {
        pi = 22/7
    } else {
        pi = 3.14
    }
    return pi
}

function areaL(r,pi) {

    let area = (r * r) * pi
    return "Area of Cricle radius " + r + " = " + area

}

function circumL(r,pi) {

    let circum = 2 * pi * r
    return "Circumfarance of Circle radius "+ r + " = "  + circum
}

console.log(areaL(14,pichoice(14)))
console.log(circumL(14,pichoice(14)))

