---
title: 단항식의 곱셈과 나눗셈의 혼합 계산
level: middle
grade: 중2
category: 수와 식
summary: 단항식의 곱셈과 나눗셈이 섞인 식은 거듭제곱을 먼저 계산하고, 나눗셈을 역수의 곱셈으로 바꾼 뒤, 앞에서부터 계수는 계수끼리 문자는 문자끼리 계산합니다.
formula: 'A \div B \times C = A \times \dfrac{1}{B} \times C = \dfrac{AC}{B}'
formulas:
  - name: 곱셈과 나눗셈의 혼합 계산
    tex: 'A \div B \times C = A \times \dfrac{1}{B} \times C = \dfrac{AC}{B}'
    note: '앞에서부터 차례로 계산. $A \div B \times C \neq \dfrac{A}{BC}$'
  - name: 예
    tex: '\begin{aligned}&6x^2y \div (-3xy^2)^2 \times x \\ &= 6x^2y \div 9x^2y^4 \times x \\ &= 6x^2y \times \dfrac{1}{9x^2y^4} \times x \\ &= \dfrac{2x}{3y^3}\end{aligned}'
points:
  - '**순서**: ① 지수법칙으로 거듭제곱 계산 → ② 나눗셈을 분수 또는 역수의 곱셈으로 바꾸기 → ③ 계수는 계수끼리, 문자는 문자끼리 계산'
  - '계수의 부호는 음수가 짝수 개이면 $+$, 홀수 개이면 $-$로 먼저 정하면 편리'
order: 316
prerequisites: [middle/monomial-division, middle/exponent-law-distribution]
---

## 개념

곱셈과 나눗셈이 섞인 단항식의 계산은 다음 순서로 합니다.

1. 괄호의 거듭제곱을 [지수법칙](../exponent-law-distribution/)으로 계산합니다.
2. 나눗셈을 분수 꼴 또는 역수의 곱셈으로 바꿉니다.
3. 계수는 계수끼리, 문자는 문자끼리 계산합니다.

곱셈과 나눗셈은 **앞에서부터 차례로** 계산하므로 $A \div B \times C$에서 $C$는 분자로 갑니다.

## 유도 과정

$6x^2y \div (-3xy^2)^2 \times x$를 계산해 봅니다.

**1단계.** 거듭제곱: $(-3xy^2)^2 = 9x^2y^4$

**2단계.** 나눗셈을 역수의 곱셈으로 바꿉니다.

$$
6x^2y \times \frac{1}{9x^2y^4} \times x
$$

**3단계.** 계수끼리, 문자끼리 계산합니다.

$$
\frac{6}{9} \times \frac{x^2 \times x}{x^2} \times \frac{y}{y^4} = \frac{2x}{3y^3}
$$
