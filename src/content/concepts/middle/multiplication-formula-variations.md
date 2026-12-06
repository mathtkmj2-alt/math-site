---
title: 곱셈 공식의 변형
level: middle
grade: 중3
category: 다항식의 곱셈과 인수분해
summary: 두 수의 합(또는 차)과 곱을 알면 곱셈 공식을 변형해 제곱의 합 a²+b²과 (a−b)², (a+b)²의 값을 구할 수 있습니다. x+1/x의 값으로 x²+1/x²을 구할 때도 같은 방법을 씁니다.
formula: '\begin{aligned}&a^2 + b^2 = (a+b)^2 - 2ab \\ &(a-b)^2 = (a+b)^2 - 4ab \\ &x^2 + \tfrac{1}{x^2} = \left(x + \tfrac{1}{x}\right)^2 - 2\end{aligned}'
formulas:
  - name: 합과 곱을 알 때 제곱의 합
    tex: 'a^2 + b^2 = (a+b)^2 - 2ab'
  - name: 차와 곱을 알 때 제곱의 합
    tex: 'a^2 + b^2 = (a-b)^2 + 2ab'
  - name: 합과 곱을 알 때 차의 제곱
    tex: '(a-b)^2 = (a+b)^2 - 4ab'
  - name: 차와 곱을 알 때 합의 제곱
    tex: '(a+b)^2 = (a-b)^2 + 4ab'
  - name: x와 1/x의 제곱의 합
    tex: '\begin{aligned}x^2 + \frac{1}{x^2} &= \left(x + \frac{1}{x}\right)^2 - 2 \\ &= \left(x - \frac{1}{x}\right)^2 + 2\end{aligned}'
    note: '$x \neq 0$'
  - name: x와 1/x의 합과 차의 제곱
    tex: '\begin{aligned}\left(x - \frac{1}{x}\right)^2 &= \left(x + \frac{1}{x}\right)^2 - 4 \\ \left(x + \frac{1}{x}\right)^2 &= \left(x - \frac{1}{x}\right)^2 + 4\end{aligned}'
    note: '$x \cdot \frac{1}{x} = 1$이므로 위 공식에서 $ab$ 자리에 $1$이 들어감'
points:
  - '모두 $(a \pm b)^2 = a^2 \pm 2ab + b^2$에서 항을 이항해 얻은 식'
  - '$x^2 + ax + 1 = 0$이면 $x \neq 0$이므로 양변을 $x$로 나누어 $x + \frac{1}{x} = -a$'
  - '$x = p + \sqrt{q}$일 때 식의 값: $x - p = \sqrt{q}$의 양변을 제곱하면 $x^2 - 2px + p^2 = q$ → 이 관계로 식을 간단히 함'
  - '$x$, $y$의 값이 두 항의 무리수로 주어지면 $x+y$, $xy$를 먼저 구해 대입하면 편리함'
order: 338
figure: |
  caption (a+b)² = (a−b)² + 4ab
  point P 0 0 -
  point Q 5.5 0 -
  point R 5.5 5.5 -
  point S 0 5.5 -
  point A 4 0 -
  point B 5.5 4 -
  point C 1.5 5.5 -
  point D 0 1.5 -
  point E 1.5 1.5 -
  point F 4 1.5 -
  point G 4 4 -
  point H 1.5 4 -
  fill E-F-G-H 1
  fill P-A-F-D 2
  fill A-Q-B-G 3
  fill H-B-R-C 2
  fill D-E-C-S 3
  poly P-Q-R-S
  seg A-G D-F H-B E-C
  text 2 -0.6 "a"
  text 4.75 -0.6 "b"
  text 6.1 2 "a"
  text 6.1 4.75 "b"
  text 2.75 2.75 "(a−b)²"
  text 2 0.75 "ab"
  text 4.75 2 "ab"
  text 3.5 4.75 "ab"
  text 0.75 3.5 "ab"
prerequisites: [middle/multiplication-formulas]
---

## 개념

$a+b$(또는 $a-b$)와 $ab$의 값만 알아도 $a$, $b$를 각각 구하지 않고 $a^2 + b^2$, $(a-b)^2$, $(a+b)^2$의 값을 구할 수 있습니다. $x$와 $\frac{1}{x}$은 곱이 $1$인 두 수이므로 같은 공식에 $ab = 1$을 넣은 꼴이 됩니다.

## 유도 과정

**제곱의 합.** 곱셈 공식 $(a \pm b)^2 = a^2 \pm 2ab + b^2$에서 $\pm 2ab$를 좌변으로 이항합니다.

$$
\begin{aligned}
a^2 + b^2 &= (a+b)^2 - 2ab \\
a^2 + b^2 &= (a-b)^2 + 2ab
\end{aligned}
$$

**합의 제곱과 차의 제곱.** 위 두 식의 우변이 같으므로

$$
(a+b)^2 - 2ab = (a-b)^2 + 2ab
$$

$$
\begin{aligned}
(a-b)^2 &= (a+b)^2 - 4ab \\
(a+b)^2 &= (a-b)^2 + 4ab
\end{aligned}
$$

위 그림처럼 한 변이 $a+b$인 정사각형은 넓이 $ab$인 직사각형 4개와 가운데 한 변이 $a-b$인 정사각형으로 나뉩니다.

**$x$와 $\frac{1}{x}$.** $a = x$, $b = \frac{1}{x}$을 넣으면 $ab = 1$이므로

$$
\begin{aligned}
x^2 + \frac{1}{x^2} &= \left(x + \frac{1}{x}\right)^2 - 2 \\
\left(x - \frac{1}{x}\right)^2 &= \left(x + \frac{1}{x}\right)^2 - 4
\end{aligned}
$$

**$x = p + \sqrt{q}$일 때.** $x = 3 + \sqrt{2}$이면 $x - 3 = \sqrt{2}$이고, 양변을 제곱하면 $x^2 - 6x + 9 = 2$, 즉 $x^2 - 6x = -7$입니다. 이 관계를 이용하면 $x^2 - 6x + 4 = -7 + 4 = -3$처럼 무리수를 직접 넣지 않고 식의 값을 구할 수 있습니다.
