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