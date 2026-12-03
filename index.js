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

let circle = {
    circleRad : 14,
    pi1 : 22/7,
    pi2 : 3.14,
    pichoice : function() {
        if(this.circleRad % 7 == 0) {
            return this.pi1
        }else { 
            return this.pi2
        }
    },
    areaofCirc : function() {
        let area = (this.circleRad * this.circleRad) * this.pichoice()
        return "Area of Circle Radius " + this.circumRad + " = " + area
    },
    circumCirc : function() {
        let circum = 2 * this.circleRad * this.pichoice()
        return "Circumfarance of Circle Radius " + this.circumRad + " = " + circum
    }
}
console.log(circle.areaofCirc())
console.log(circle.circumCirc())