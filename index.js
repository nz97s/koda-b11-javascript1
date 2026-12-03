// function pichoice(r) {
//     let pi = 0
//     if (r % 7 == 0) {
//         pi = 22/7
//     } else {
//         pi = 3.14
//     }
//     return pi
// }

// function areaL(r,pi) {

//     let area = (r * r) * pi
//     return "Area of Cricle radius " + r + " = " + area

// }

// function circumL(r,pi) {

//     let circum = 2 * pi * r
//     return "Circumfarance of Circle radius "+ r + " = "  + circum
// }

// console.log(areaL(14,pichoice(14)))
// console.log(circumL(14,pichoice(14)))

// let circle = {
//     circleRad : 14,
//     pi1 : 22/7,
//     pi2 : 3.14,
//     pichoice : function() {
//         if(this.circleRad % 7 == 0) {
//             return this.pi1
//         }else { 
//             return this.pi2
//         }
//     },
//     areaofCirc : function() {
//         let area = (this.circleRad * this.circleRad) * this.pichoice()
//         return area
//     },
//     circumCirc : function() {
//         let circum = 2 * this.circleRad * this.pichoice()
//         return circum
//     },
//     showResult : function() {
//         console.log("Area of Circle Radius " + this.circleRad + " = " + this.areaofCirc() + "\n" + "Circumfarance of Circle Radius " + this.circleRad + " = " + this.circumCirc())
//     }
// }

// circle.circleRad = 7
// circle.showResult()
// circle.circleRad = 10
// circle.showResult()
// circle.circleRad = 9
// circle.showResult()
// circle.circleRad = 17
// circle.showResult()
// circle.circleRad = 42
// circle.showResult()

function main(r,pislc,callback) {
    console.log(callback(r,pislc))
}
function piSelect(r,pislc) {
    if (r % 7 == 0) {
        return pislc(r,22/7)
    } else { return pislc(r,3.14) }
}
function areaCirc(r,pislc) {
    return "Area of Circle Radius " + r  + " = "+ ((r * r) * pislc)
}
function circumCirc(r,pislc) {
    return "Circumfarance of Circle Radius " + r + " = " + (2 * r * pislc)
}

main(14,areaCirc)
main(14,circumCirc)
