---
title: 공통부분이 있는 함수의 최대·최소
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 식에 같은 부분이 되풀이되는 함수는 그 공통부분을 t로 치환하여 t에 대한 이차함수의 최댓값과 최솟값을 구합니다. 이때 t의 값의 범위를 먼저 구해야 합니다.
formula: '\begin{aligned}&y = (\text{공통부분})^2 + \cdots \\ &\Rightarrow\ \text{공통부분} = t \text{로 치환}\end{aligned}'
formulas:
  - name: 치환
    tex: '\begin{aligned}&y = \{g(x)\}^2 + k\,g(x) + l \\ &\Rightarrow\ y = t^2 + kt + l\end{aligned}'
    note: '$g(x) = t$로 치환. $t$의 값의 범위 안에서 최대·최소를 구함'
points:
  - '**순서** (ⅰ) 공통부분을 $t$로 치환 (ⅱ) $x$의 범위에서 $t$의 값의 범위를 구함 (ⅲ) 그 범위에서 $t$에 대한 함수의 최대·최소를 구함'
  - '$t = x^2 + bx + c$ 꼴이면 $t$의 범위도 이차함수의 최대·최소로 구함'
order: 1146
prerequisites: [high/quadratic-extrema-interval]
---

## 왜 $t$의 범위가 필요할까?

$t$는 $x$에 따라 정해지는 값이므로 모든 실수가 될 수는 없습니다. 예를 들어 $t = x^2 + 2x = (x + 1)^2 - 1$이면 $t \ge -1$입니다. $t$에 대한 이차함수의 최대·최소는 반드시 이렇게 구한 $t$의 범위 안에서 찾아야 원래 함수의 최대·최소가 됩니다.
