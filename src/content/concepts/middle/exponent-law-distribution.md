---
title: 지수법칙 (지수의 분배)
level: middle
grade: 중2
category: 수와 식
summary: 곱의 거듭제곱은 각각을 거듭제곱하여 곱하고((ab)ⁿ=aⁿbⁿ), 분수의 거듭제곱은 분자와 분모를 각각 거듭제곱합니다((a/b)ⁿ=aⁿ/bⁿ).
formula: '(ab)^n = a^n b^n,\quad \left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}'
formulas:
  - name: 지수법칙 ⑷ 곱의 거듭제곱
    tex: '(ab)^n = a^n b^n'
    note: '$n$은 자연수'
  - name: 지수법칙 ⑷ 분수의 거듭제곱
    tex: '\left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}'
    note: '$b \neq 0$, $n$은 자연수'
  - name: 예
    tex: '(-2x^3)^2 = (-2)^2 (x^3)^2 = 4x^6'
  - name: 예
    tex: '\left(\dfrac{y^2}{3x}\right)^3 = \dfrac{(y^2)^3}{3^3 x^3} = \dfrac{y^6}{27x^3}'
points:
  - '괄호 안이 (수)×(문자)이어도 수와 각 문자에 모두 지수를 분배함'
  - '괄호 안에 $-$가 있으면 $(-1)^n$도 함께 계산 (지수가 짝수이면 $+$, 홀수이면 $-$)'
order: 312
prerequisites: [middle/exponent-laws, middle/product-sign-powers]
---

## 개념

$n$이 자연수일 때

- **곱의 거듭제곱**: $(ab)^n = a^n b^n$
- **분수의 거듭제곱**: $\left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}$ (단, $b \neq 0$)

괄호 안의 각 인수에 지수가 나누어 붙으므로 지수의 분배라고 합니다. 괄호 안의 인수에 이미 지수가 있으면 [지수의 곱](../exponent-laws/) $(a^m)^n = a^{mn}$을 함께 씁니다.

## 유도 과정

**1단계. 곱의 거듭제곱.** $(ab)^3$은 $ab$를 3번 곱한 것이고, 곱셈은 순서를 바꾸어도 되므로 $a$끼리, $b$끼리 모읍니다.

$$
\begin{aligned}
(ab)^3 &= ab \times ab \times ab \\
&= (a \times a \times a) \times (b \times b \times b) = a^3b^3
\end{aligned}
$$

**2단계. 분수의 거듭제곱.** 분수의 곱셈은 분자끼리, 분모끼리 곱합니다.

$$
\left(\frac{a}{b}\right)^3 = \frac{a}{b} \times \frac{a}{b} \times \frac{a}{b} = \frac{a \times a \times a}{b \times b \times b} = \frac{a^3}{b^3}
$$
