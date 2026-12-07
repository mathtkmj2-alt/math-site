---
title: 제한된 범위에서 이차함수의 최대·최소
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: x의 값의 범위가 α ≤ x ≤ β로 제한된 이차함수의 최댓값과 최솟값은 꼭짓점과 양 끝점에서의 함숫값 중에서 나옵니다. 꼭짓점의 x좌표가 범위 안에 있는지 먼저 확인합니다.
formula: '\begin{aligned}&\alpha \le p \le \beta:\ f(\alpha),\ f(p),\ f(\beta) \\ &p < \alpha \text{ 또는 } p > \beta:\ f(\alpha),\ f(\beta)\end{aligned}'
formulas:
  - name: '꼭짓점의 $x$좌표가 범위에 포함될 때'
    tex: 'f(\alpha),\ f(p),\ f(\beta)'
    note: '$\alpha \le p \le \beta$. 가장 큰 값이 최댓값, 가장 작은 값이 최솟값'
  - name: '꼭짓점의 $x$좌표가 범위에 포함되지 않을 때'
    tex: 'f(\alpha),\ f(\beta)'
    note: '$p < \alpha$ 또는 $p > \beta$. 큰 값이 최댓값, 작은 값이 최솟값'
figure: |
  size 250 230
  axes -1 5.2 -0.8 6.6
  parabola 1 2 1 -0.3 4.3 dash
  parabola 1 2 1 1 4
  point A 1 2 - dot
  point B 4 5 - dot
  point V 2 1 - dot
  point A0 1 0 -
  point B0 4 0 -
  point V0 2 0 -
  dash A0-A B0-B V0-V
  text 1 -0.45 "α"
  text 2 -0.45 "p"
  text 4 -0.45 "β"
  caption α ≤ x ≤ β에서 f(x) = a(x − p)² + q
points:
  - '$f(x) = a(x-p)^2 + q$, $\alpha \le x \le \beta$'
order: 1144
prerequisites: [high/quadratic-extrema]
---

## 왜 그럴까?

$a > 0$인 경우를 생각합니다.

**1단계.** $f(x) = a(x - p)^2 + q$에서 $|x - p|$, 즉 축 $x = p$까지의 거리가 클수록 $f(x)$가 큽니다.

**2단계. 최솟값.** 범위 안에서 축에 **가장 가까운** $x$에서 최솟값을 가집니다. $p$가 범위 안에 있으면 $x = p$이고, 범위 밖에 있으면 $p$에 가까운 쪽 끝점입니다.

**3단계. 최댓값.** 범위 안에서 축에서 **가장 먼** $x$는 항상 양 끝점 $\alpha$, $\beta$ 중 하나입니다.

**4단계. $a < 0$인 경우.** 축에서 멀수록 $f(x)$가 작아지므로 최대와 최소가 서로 바뀝니다.

따라서 최댓값과 최솟값은 $f(\alpha)$, $f(\beta)$, 그리고 ($p$가 범위 안에 있을 때) $f(p)$ 중에서 나옵니다.
