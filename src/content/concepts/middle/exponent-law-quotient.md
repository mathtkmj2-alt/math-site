---
title: 지수법칙 (지수의 차)
level: middle
grade: 중2
category: 수와 식
summary: 밑이 같은 거듭제곱끼리 나누면 지수끼리 뺍니다. 분자의 지수가 크면 aᵐ⁻ⁿ, 같으면 1, 분모의 지수가 크면 1/aⁿ⁻ᵐ입니다.
formula: 'a^m \div a^n = \begin{cases} a^{m-n} & (m > n) \\ 1 & (m = n) \\ \dfrac{1}{a^{n-m}} & (m < n) \end{cases}'
formulas:
  - name: 지수법칙 ⑶ 지수의 차
    tex: 'a^m \div a^n = \begin{cases} a^{m-n} & (m > n) \\ 1 & (m = n) \\ \dfrac{1}{a^{n-m}} & (m < n) \end{cases}'
    note: '$a \neq 0$, $m$, $n$은 자연수'
  - name: 예
    tex: 'x^7 \div x^3 = x^{7-3} = x^4'
  - name: 예
    tex: 'x^5 \div x^5 = 1'
  - name: 예
    tex: 'x^2 \div x^6 = \dfrac{1}{x^{6-2}} = \dfrac{1}{x^4}'
points:
  - '지수의 차는 **큰 지수에서 작은 지수**를 뺌'
  - '지수가 같으면 자기 자신으로 나누는 것이므로 $1$'
  - '$0$으로는 나눌 수 없으므로 $a \neq 0$'
order: 311
prerequisites: [middle/exponent-laws]
---

## 개념

$a \neq 0$이고 $m$, $n$이 자연수일 때, 밑이 같은 거듭제곱의 나눗셈은 두 지수의 크기에 따라 세 가지로 나뉩니다.

- $m > n$이면 $a^m \div a^n = a^{m-n}$
- $m = n$이면 $a^m \div a^n = 1$
- $m < n$이면 $a^m \div a^n = \dfrac{1}{a^{n-m}}$

## 유도 과정

$a^m \div a^n = \dfrac{a^m}{a^n}$이고 분자에 $a$가 $m$개, 분모에 $a$가 $n$개 있습니다. $a \neq 0$이므로 분자와 분모의 $a$를 하나씩 짝지어 약분합니다.

**1단계. $m > n$** — 분자에 $a$가 $m-n$개 남습니다.

$$
a^6 \div a^4 = \frac{a \times a \times a \times a \times a \times a}{a \times a \times a \times a} = a^2
$$

**2단계. $m = n$** — 모두 약분되어 $1$이 남습니다.

$$
a^3 \div a^3 = \frac{a \times a \times a}{a \times a \times a} = 1
$$

**3단계. $m < n$** — 분모에 $a$가 $n-m$개 남습니다.

$$
a^2 \div a^5 = \frac{a \times a}{a \times a \times a \times a \times a} = \frac{1}{a^3}
$$
