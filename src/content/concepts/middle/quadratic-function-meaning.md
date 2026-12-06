---
title: 이차함수의 뜻
level: middle
grade: 중3
category: 이차함수
summary: 함수 y = f(x)에서 y가 x에 대한 이차식 y = ax² + bx + c (a ≠ 0)로 나타내어질 때, 이 함수를 x에 대한 이차함수라고 합니다.
formula: '\begin{aligned}&y = ax^2 + bx + c \\ &(a, b, c\text{는 상수}, \ a \ne 0)\end{aligned}'
formulas:
  - name: 이차함수
    tex: 'y = ax^2 + bx + c'
    note: '$a, b, c$는 상수, $a \ne 0$'
  - name: 이차함수의 함숫값
    tex: 'f(k) = ak^2 + bk + c'
    note: '$f(x) = ax^2 + bx + c$에 $x = k$를 대입한 값'
points:
  - '**이차함수**: $y$가 $x$에 대한 **이차식**으로 나타내어지는 함수 (일차식이면 일차함수)'
  - '$a = 0$이면 이차함수가 아님 → $x^2$의 계수가 0이 아니어야 함'
  - '식을 전개·정리한 뒤 판단: 정리하면 $x^2$ 항이 없어지는 식은 이차함수가 아님'
  - '분모에 $x^2$이 있는 식(예: $y = \dfrac{1}{x^2}$)은 이차식이 아니므로 이차함수가 아님'
  - '$x$의 값의 범위가 따로 주어지지 않으면 $x$의 값은 **실수 전체**로 생각함'
order: 374
prerequisites: [middle/linear-function, middle/polynomial-operations]
---

## 개념

함수 $y = f(x)$에서 $y$가 $x$에 대한 이차식

$$
y = ax^2 + bx + c \quad (a, b, c\text{는 상수}, \ a \ne 0)
$$

로 나타내어질 때, 이 함수를 $x$에 대한 **이차함수**라고 합니다.

- $y = 3x^2$, $y = -x^2 + 5$, $y = \frac{1}{2}x^2 - x + 4$는 모두 이차함수입니다. ($b$나 $c$는 0이어도 됩니다.)
- $y = 2x - 7$은 일차식이므로 일차함수입니다.
- $y = \dfrac{5}{x^2}$은 분모에 $x$가 있어 이차식이 아니므로 이차함수가 아닙니다.

**함숫값**: 이차함수 $f(x) = ax^2 + bx + c$에서 $x = k$일 때의 함숫값은 $x$ 자리에 $k$를 넣은 $f(k) = ak^2 + bk + c$입니다.

## 왜 그럴까?

**$a \ne 0$이 필요한 이유**: $a = 0$이면 $y = bx + c$가 되어 일차함수($b \ne 0$) 또는 상수함수($b = 0$)가 됩니다.

**정리한 뒤 판단하는 이유**: 겉보기에 $x^2$이 있어도 정리하면 사라질 수 있습니다.

$$
\begin{aligned}
y &= (x+3)^2 - x^2 \\
&= x^2 + 6x + 9 - x^2 \\
&= 6x + 9
\end{aligned}
$$

이므로 이 함수는 일차함수입니다.
