```mermaid
flowchart TD

start@{ shape: "circ", label: "Start"}
input@{ shape: "lean-r", label: "r"}
if@{ shape: "diamond", label: "r % 7 == 0"}
pi@{shape: "rect", label: "Pi = 22/7"}
pi2@{shape: "rect", label: "Pi = 3.14"}
luas@{shape: "rect", label: "Luas = r² x Pi"}
keliling@{ shape: "rect", label: "Keliling = 2 x Pi x r"}
output@{ shape: "lean-r", label: "Luas, Keliling"}
stop@{ shape: "dbl-circ", label: "Stop"}

start --> input --> if
if -- true --> pi --> luas --> keliling --> output
if -- false --> pi2 --> luas 
output --> stop
```

---

1. Object circle memiliki key circlerad, pi1, dan pi2 serta method pichoice, areaofCirc, dan circumCirc
1. Ketika areaofCirc di panggil maka pichoice juga di panggil untuk menentukan pi untuk mengitung luas lingkaran
1. Ketika circumCirc di panggil maka pichoice juga di panggil untuk menentukan pi untuk mengitung keliling lingkaran

---
1. Sebuah fungsi main dengan parameter r dan callback, lalu 2 fungsi dengan nama areaCirck dan circumCirc untuk mengitung luas dan kelilung lingkaran
1. Dimana ketika fungsi utama di panggil dengan nilai r yang di berikan dan nama fungsi yang ingin di gunakan
1. maka akan menampilkan hasil dari luas dan keliling lingkaran dari jari jari yang sudah di berikan