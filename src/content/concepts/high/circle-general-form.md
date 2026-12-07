---
title: 원의 방정식의 일반형
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 이차방정식 x² + y² + Ax + By + C = 0은 A² + B² − 4C > 0일 때 원을 나타내며, 완전제곱식으로 고쳐 중심과 반지름의 길이를 구합니다.
formula: 'x^2 + y^2 + Ax + By + C = 0'
formulas:
  - name: 원의 방정식 (일반형)
    tex: 'x^2 + y^2 + Ax + By + C = 0'
    note: '$A^2 + B^2 - 4C > 0$일 때 원'
  - name: 일반형의 중심
    tex: '\left(-\frac{A}{2},\ -\frac{B}{2}\right)'
  - name: 일반형의 반지름의 길이
    tex: '\frac{\sqrt{A^2 + B^2 - 4C}}{2}'
  - name: 표준형으로 바꾼 꼴
    tex: '\begin{aligned}&\left(x + \frac{A}{2}\right)^2 + \left(y + \frac{B}{2}\right)^2 \\ &= \frac{A^2 + B^2 - 4C}{4}\end{aligned}'
figure: |
  size 250 210
  axes -0.6 5.2 -0.6 4.6
  point C 2.6 2.2 - dot
  point P 3.95 3.55 -
  circle C 1.9
  seg C-P
  text 2.6 1.8 "(−A/2, −B/2)"
  text 3.05 3.15 "r"
  caption r = √(A² + B² − 4C) / 2
points:
  - '$x^2 + y^2 + Ax + By + C = 0$ 꼴을 원의 방정식의 **일반형**이라 함'
  - '원의 방정식은 $x^2$의 계수와 $y^2$의 계수가 같고 $xy$항이 없는 $x$, $y$에 대한 이차방정식'
  - '$A^2 + B^2 - 4C = 0$이면 점 $\left(-\frac{A}{2}, -\frac{B}{2}\right)$ 하나를 나타냄'
  - '$A^2 + B^2 - 4C < 0$이면 방정식을 만족하는 실수 $x$, $y$가 없음'
order: 2026
prerequisites: [high/circle-equation, middle/quadratic-completing-square]
---

## 표준형 ↔ 일반형

**표준형 → 일반형.** $(x - a)^2 + (y - b)^2 = r^2$을 전개하면

$$
x^2 + y^2 - 2ax - 2by + a^2 + b^2 - r^2 = 0
$$

이므로 $-2a = A$, $-2b = B$, $a^2 + b^2 - r^2 = C$로 놓으면 일반형이 됩니다.

**일반형 → 표준형.** $x$항끼리, $y$항끼리 묶어 완전제곱식을 만들면

$$
\begin{aligned}
&\left(x + \frac{A}{2}\right)^2 + \left(y + \frac{B}{2}\right)^2 \\
&= \frac{A^2 + B^2 - 4C}{4}
\end{aligned}
$$

좌변은 점 $\left(-\dfrac{A}{2}, -\dfrac{B}{2}\right)$까지의 거리의 제곱이므로 0 이상입니다.

- 우변 $> 0$: 중심이 $\left(-\dfrac{A}{2}, -\dfrac{B}{2}\right)$, 반지름의 길이가 $\dfrac{\sqrt{A^2 + B^2 - 4C}}{2}$인 원
- 우변 $= 0$: 점 $\left(-\dfrac{A}{2}, -\dfrac{B}{2}\right)$ 하나
- 우변 $< 0$: 만족하는 점이 없음
