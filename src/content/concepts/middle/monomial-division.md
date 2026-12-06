---
title: 단항식의 나눗셈
level: middle
grade: 중2
category: 수와 식
summary: 단항식을 단항식으로 나눌 때는 분수 꼴로 바꾸어 약분하거나, 나누는 식의 역수를 곱하는 곱셈으로 바꾸어 계산합니다.
formula: '\begin{aligned}&A \div B = \dfrac{A}{B} \\ &A \div B = A \times \dfrac{1}{B}\end{aligned}'
formulas:
  - name: 방법 1 분수로 바꾸기
    tex: 'A \div B = \dfrac{A}{B}'
  - name: 방법 2 역수의 곱셈으로 바꾸기
    tex: 'A \div B = A \times \dfrac{1}{B}'
  - name: 예 (분수로)
    tex: '10x^3y \div 5xy = \dfrac{10x^3y}{5xy} = 2x^2'
  - name: 예 (역수의 곱셈으로)
    tex: '\begin{aligned}4a^2b \div \dfrac{2a}{3} &= 4a^2b \times \dfrac{3}{2a} \\ &= 6ab\end{aligned}'
points:
  - '**역수**: 두 수의 곱이 $1$일 때 한 수를 다른 수의 역수라 함 (예: $\dfrac{2a}{3}$의 역수는 $\dfrac{3}{2a}$)'
  - '역수를 구할 때 **부호는 바뀌지 않음** (예: $-\dfrac{b}{4}$의 역수는 $-\dfrac{4}{b}$)'
  - '나누는 식이 분수 꼴이면 방법 2(역수의 곱셈)가 편리'
order: 315
prerequisites: [middle/monomial-multiplication, middle/exponent-law-quotient]
---

## 개념

단항식의 나눗셈은 두 가지 방법으로 계산합니다.

- **방법 1**: 분수 꼴 $A \div B = \dfrac{A}{B}$로 바꾸어 계수끼리, 문자끼리 약분합니다.
- **방법 2**: 나누는 식의 역수를 곱하는 $A \div B = A \times \dfrac{1}{B}$로 바꾸어 [단항식의 곱셈](../monomial-multiplication/)처럼 계산합니다.

## 유도 과정

**방법 1.** $10x^3y \div 5xy$를 분수로 쓰고 계수와 문자를 따로 약분합니다. 같은 문자의 약분은 [지수의 차](../exponent-law-quotient/)를 씁니다.

$$
\frac{10x^3y}{5xy} = \frac{10}{5} \times \frac{x^3}{x} \times \frac{y}{y} = 2x^2
$$

**방법 2.** 어떤 수로 나누는 것은 그 수의 역수를 곱하는 것과 같습니다. $\dfrac{2a}{3}$의 역수는 $\dfrac{3}{2a}$이므로

$$
\begin{aligned}
4a^2b \div \frac{2a}{3} &= 4a^2b \times \frac{3}{2a} \\
&= \frac{4 \times 3}{2} \times \frac{a^2}{a} \times b = 6ab
\end{aligned}
$$
