---
title: 단항식과 다항식의 곱셈
level: middle
grade: 중2
category: 수와 식
summary: 단항식과 다항식의 곱셈은 분배법칙을 이용하여 단항식을 다항식의 각 항에 곱합니다. 이렇게 하나의 다항식으로 나타내는 것을 전개, 얻은 다항식을 전개식이라 합니다.
formula: '\begin{aligned}&A(B + C) = AB + AC \\ &(A + B)C = AC + BC\end{aligned}'
figure: |
  size 260 150
  point P 0 0 -
  point Q 6 0 -
  point R 6 3 -
  point S 0 3 -
  point M 3.6 0 -
  point N 3.6 3 -
  fill P-M-N-S 1
  fill M-Q-R-N 2
  poly P-Q-R-S
  seg M-N
  label S-P "A"
  label P-M "B"
  label M-Q "C"
  text 1.8 1.5 "AB"
  text 4.8 1.5 "AC"
formulas:
  - name: 단항식과 다항식의 곱셈 (분배법칙)
    tex: 'A(B + C) = AB + AC'
  - name: 다항식과 단항식의 곱셈 (분배법칙)
    tex: '(A + B)C = AC + BC'
  - name: 예
    tex: '\begin{aligned}-3x(2x - y + 4) &= -6x^2 + 3xy - 12x\end{aligned}'
  - name: 예
    tex: '(a^2 - 5a)\,2a = 2a^3 - 10a^2'
points:
  - '**전개**: 단항식과 다항식의 곱을 분배법칙을 이용하여 하나의 다항식으로 나타내는 것'
  - '**전개식**: 전개하여 얻은 다항식'
  - '단항식을 다항식의 **각 항**에 빠짐없이 곱함. 곱하는 단항식이 음수이면 각 항의 부호에 주의'
order: 330
prerequisites: [middle/monomial-multiplication, middle/distributive-law]
---

## 개념

[분배법칙](../distributive-law/)을 이용하여 단항식을 다항식의 각 항에 곱합니다.

$$
A(B + C) = AB + AC, \qquad (A + B)C = AC + BC
$$

$2x(3y - 1) = 6xy - 2x$처럼 괄호를 풀어 하나의 다항식으로 나타내는 것을 **전개**, 그 결과 $6xy - 2x$를 **전개식**이라고 합니다. 각 항의 곱은 [단항식의 곱셈](../monomial-multiplication/)으로 계산합니다.

## 유도 과정

```figure
size 260 150
caption 큰 직사각형의 넓이 A(B+C) = AB + AC
point P 0 0 -
point Q 6 0 -
point R 6 3 -
point S 0 3 -
point M 3.6 0 -
point N 3.6 3 -
fill P-M-N-S 1
fill M-Q-R-N 2
poly P-Q-R-S
seg M-N
label S-P "A"
label P-M "B"
label M-Q "C"
text 1.8 1.5 "AB"
text 4.8 1.5 "AC"
```

세로가 $A$, 가로가 $B + C$인 직사각형의 넓이는 $A(B + C)$입니다. 이 직사각형을 가로 $B$인 부분(파랑)과 가로 $C$인 부분(주황)으로 나누면 넓이는 각각 $AB$, $AC$이므로

$$
A(B + C) = AB + AC
$$

입니다. 항이 셋 이상이어도 같은 방법으로 각 항에 곱합니다.

$$
\begin{aligned}
&-3x(2x - y + 4) \\
&= (-3x) \times 2x + (-3x) \times (-y) + (-3x) \times 4 \\
&= -6x^2 + 3xy - 12x
\end{aligned}
$$
