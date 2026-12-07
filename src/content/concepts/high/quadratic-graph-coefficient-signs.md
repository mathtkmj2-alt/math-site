---
title: 이차함수의 그래프와 계수의 부호
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 이차함수 y=ax²+bx+c의 그래프에서 a의 부호는 볼록한 방향, b의 부호는 축의 위치, c의 부호는 y축과의 교점의 위치로 정해집니다.
formula: '\begin{aligned}&a: \text{그래프의 모양},\ \ c: y\text{축과의 교점} \\ &b: \text{축 } x = -\tfrac{b}{2a} \text{의 위치}\end{aligned}'
formulas:
  - name: '$a$의 부호'
    tex: '\begin{aligned}&\text{아래로 볼록} \Rightarrow a > 0, \\ &\text{위로 볼록} \Rightarrow a < 0\end{aligned}'
  - name: '$b$의 부호 (축이 $y$축의 왼쪽)'
    tex: '-\frac{b}{2a} < 0 \Rightarrow ab > 0'
    note: '$a$, $b$는 서로 같은 부호'
  - name: '$b$의 부호 (축이 $y$축의 오른쪽)'
    tex: '-\frac{b}{2a} > 0 \Rightarrow ab < 0'
    note: '$a$, $b$는 서로 다른 부호'
  - name: '$c$의 부호'
    tex: '\begin{aligned}&(0, c)\text{가 } x\text{축 위쪽} \Rightarrow c > 0 \\ &(0, c)\text{가 } x\text{축 아래쪽} \Rightarrow c < 0\end{aligned}'
figure: |
  size 260 230
  axes -1.8 3.8 -2.6 3.4 noO
  text 0.3 -0.32 "O"
  parabola 1 1 -2 -1.2 3.2
  point P 1 -2.4 -
  point Q 1 3.2 -
  dash P-Q
  text 1.45 3.2 "축"
  point C 0 -1 - dot
  text -0.75 -1.2 "(0, c)"
  caption a > 0, b < 0, c < 0인 그래프
points:
  - '축이 $y$축과 일치하면 $b = 0$'
  - '$y$축과의 교점이 원점이면 $c = 0$'
  - '$a + b + c$, $4a + 2b + c$ 등의 부호는 $x = 1$, $x = 2$ 등에서의 함숫값의 부호로 알 수 있음'
order: 1136
prerequisites: [high/quadratic-function-graph, middle/quadratic-coefficient-signs]
---

## 왜 그럴까?

**$a$.** $a > 0$이면 아래로 볼록, $a < 0$이면 위로 볼록입니다.

**$b$.** 축의 방정식은 $x = -\dfrac{b}{2a}$입니다. 축이 $y$축의 왼쪽이면 $-\dfrac{b}{2a} < 0$, 즉 $\dfrac{b}{a} > 0$이므로 $a$와 $b$의 부호가 같습니다. 오른쪽이면 $\dfrac{b}{a} < 0$이므로 부호가 다릅니다.

**$c$.** $x = 0$일 때 $y = c$이므로 $y$축과의 교점은 $(0, c)$입니다.

**함숫값.** $f(x) = ax^2 + bx + c$라 하면 $f(1) = a + b + c$, $f(2) = 4a + 2b + c$이므로 그래프에서 그 점이 $x$축의 위쪽인지 아래쪽인지로 부호를 압니다.
