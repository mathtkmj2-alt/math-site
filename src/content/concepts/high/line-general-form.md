---
title: 직선의 방정식의 일반형
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 좌표축에 평행한 직선은 x = a, y = b 꼴이고, 모든 직선은 x, y에 대한 일차방정식 ax + by + c = 0으로 나타낼 수 있습니다. 거꾸로 이 일차방정식은 항상 직선을 나타냅니다.
formula: 'ax + by + c = 0\ (a \neq 0 \text{ 또는 } b \neq 0)'
formulas:
  - name: $y$축에 평행한 직선 ($x$축에 수직)
    tex: 'x = a'
    note: '$x$절편이 $a$ ($a \neq 0$)'
  - name: $x$축에 평행한 직선 ($y$축에 수직)
    tex: 'y = b'
    note: '$y$절편이 $b$ ($b \neq 0$)'
  - name: 직선의 방정식의 일반형
    tex: 'ax + by + c = 0'
    note: '$a \neq 0$ 또는 $b \neq 0$'
figure: |
  size 250 200
  axes -0.8 5 -0.8 4
  point P 3 -0.6 -
  point Q 3 3.6 -
  point R -0.6 2 -
  point S 4.6 2 -
  seg P-Q R-S
  point T 3 2 -
  point U 3 0 -
  point V 0 2 -
  right V T U
  text 3.55 3.5 "x = a"
  text 4.6 2.35 "y = b"
  text 3.3 -0.35 "a"
  text -0.35 2.3 "b"
  caption 좌표축에 평행한 직선
points:
  - '직선 $x = 0$은 $y$축, 직선 $y = 0$은 $x$축'
  - '$ax + by + c = 0$ 꼴을 직선의 방정식의 **일반형**이라 함'
  - '모든 직선의 방정식은 $ax + by + c = 0$ 꼴로 나타낼 수 있고, 거꾸로 $ax + by + c = 0$ ($a \neq 0$ 또는 $b \neq 0$)이 나타내는 도형은 항상 직선'
  - '$a \neq 0$, $b \neq 0$: 기울기 $-\frac{a}{b}$, $y$절편 $-\frac{c}{b}$인 직선'
  - '$a \neq 0$, $b = 0$: $x = -\frac{c}{a}$ ($y$축에 평행한 직선)'
  - '$a = 0$, $b \neq 0$: $y = -\frac{c}{b}$ ($x$축에 평행한 직선)'
order: 2010
prerequisites: [high/line-equation]
---

## 왜 그럴까?

**직선 → 일차방정식.** 기울기가 있는 직선 $y - y_1 = m(x - x_1)$을 이항하면 $mx - y + (y_1 - mx_1) = 0$이고, $y$축에 평행한 직선 $x = a$는 $x - a = 0$입니다. 둘 다 $ax + by + c = 0$ 꼴입니다.

**일차방정식 → 직선.** $ax + by + c = 0$ ($a \neq 0$ 또는 $b \neq 0$)을 경우에 따라 정리하면

- $b \neq 0$이면 $y = -\dfrac{a}{b}x - \dfrac{c}{b}$이므로 기울기가 $-\dfrac{a}{b}$, $y$절편이 $-\dfrac{c}{b}$인 직선
- $a \neq 0$, $b = 0$이면 $ax + c = 0$, 즉 $x = -\dfrac{c}{a}$이므로 $y$축에 평행한 직선

이므로 어느 경우든 직선입니다. ($b \neq 0$이고 $a = 0$이면 $y = -\dfrac{c}{b}$로 $x$축에 평행한 직선입니다.)
