---
title: 단항식의 곱셈
level: middle
grade: 중2
category: 수와 식
summary: 단항식끼리 곱할 때는 계수는 계수끼리, 문자는 문자끼리 곱하고, 같은 문자끼리의 곱은 지수법칙으로 간단히 합니다.
formula: '(-4x^2y) \times 3xy^3 = -12x^3y^4'
formulas:
  - name: 단항식의 곱셈
    tex: '(\text{계수}) \times (\text{계수}),\ \ (\text{문자}) \times (\text{문자})'
    note: '같은 문자끼리의 곱은 지수법칙 $a^m \times a^n = a^{m+n}$'
  - name: 예
    tex: '\begin{aligned}&(-4x^2y) \times 3xy^3 \\ &= (-4 \times 3) \times x^{2+1}y^{1+3} \\ &= -12x^3y^4\end{aligned}'
  - name: 예 (거듭제곱이 있을 때)
    tex: '\begin{aligned}(2a)^3 \times (-a^2b) &= 8a^3 \times (-a^2b) \\ &= -8a^5b\end{aligned}'
points:
  - '**단항식**: 수 또는 수와 문자의 곱으로 이루어진 식 (항이 하나인 식)'
  - '**계수**: 수와 문자의 곱으로 이루어진 항에서 문자 앞에 곱해진 수'
  - '거듭제곱이 있으면 지수법칙으로 먼저 계산'
  - '부호는 곱하는 음수의 개수가 짝수이면 $+$, 홀수이면 $-$'
order: 314
prerequisites: [middle/exponent-laws, middle/monomial-number-operations]
---

## 개념

단항식끼리의 곱셈은 다음 순서로 계산합니다.

1. 계수는 계수끼리, 문자는 문자끼리 곱합니다.
2. 같은 문자끼리의 곱은 [지수법칙](../exponent-laws/)으로 간단히 합니다.

## 유도 과정

곱셈은 교환법칙과 결합법칙이 성립하므로 곱하는 순서를 마음대로 바꿀 수 있습니다. 그래서 수는 수끼리, 같은 문자는 같은 문자끼리 모아 곱합니다.

$$
\begin{aligned}
&(-4x^2y) \times 3xy^3 \\
&= (-4) \times x^2 \times y \times 3 \times x \times y^3 \\
&= (-4 \times 3) \times (x^2 \times x) \times (y \times y^3) \\
&= -12x^3y^4
\end{aligned}
$$
