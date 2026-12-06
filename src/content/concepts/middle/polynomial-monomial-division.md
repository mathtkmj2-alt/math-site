---
title: 다항식과 단항식의 나눗셈
level: middle
grade: 중2
category: 수와 식
summary: 다항식을 단항식으로 나눌 때는 분수 꼴로 바꾸어 분자의 각 항을 분모로 나누거나, 나누는 단항식의 역수를 곱하고 분배법칙을 이용합니다.
formula: '\begin{aligned}&(A + B) \div C = \dfrac{A}{C} + \dfrac{B}{C} \\ &(A + B) \div C = A \times \dfrac{1}{C} + B \times \dfrac{1}{C}\end{aligned}'
formulas:
  - name: 방법 1 분수로 바꾸기
    tex: '(A + B) \div C = \dfrac{A + B}{C} = \dfrac{A}{C} + \dfrac{B}{C}'
  - name: 방법 2 역수의 곱셈으로 바꾸기
    tex: '\begin{aligned}(A + B) \div C &= (A + B) \times \dfrac{1}{C} \\ &= A \times \dfrac{1}{C} + B \times \dfrac{1}{C}\end{aligned}'
  - name: 예 (분수로)
    tex: '(12x^2 - 8x) \div 4x = \dfrac{12x^2}{4x} - \dfrac{8x}{4x} = 3x - 2'
  - name: 예 (역수의 곱셈으로)
    tex: '\begin{aligned}&(6a^2b - 4ab^2) \div \dfrac{2}{5}ab \\ &= (6a^2b - 4ab^2) \times \dfrac{5}{2ab} = 15a - 10b\end{aligned}'
points:
  - '분모의 단항식으로 분자의 **모든 항**을 나눔'
  - '나누는 식이 분수 꼴이면 방법 2(역수의 곱셈)가 편리'
order: 331
prerequisites: [middle/monomial-polynomial-multiplication, middle/monomial-division]
---

## 개념

다항식을 단항식으로 나누는 방법은 두 가지입니다.

- **방법 1**: 분수 꼴로 바꾸고, 분자의 각 항을 분모의 단항식으로 나눕니다.
- **방법 2**: 나누는 단항식의 역수를 곱하는 곱셈으로 바꾸고, [단항식과 다항식의 곱셈](../monomial-polynomial-multiplication/)처럼 분배법칙으로 전개합니다.

## 유도 과정

**방법 1.** 분모가 같은 분수의 덧셈 $\dfrac{A}{C} + \dfrac{B}{C} = \dfrac{A + B}{C}$을 거꾸로 쓰면 분자의 각 항을 따로 나눌 수 있습니다.

$$
\begin{aligned}
(12x^2 - 8x) \div 4x &= \frac{12x^2 - 8x}{4x} \\
&= \frac{12x^2}{4x} - \frac{8x}{4x} = 3x - 2
\end{aligned}
$$

**방법 2.** $\dfrac{2}{5}ab = \dfrac{2ab}{5}$의 역수는 $\dfrac{5}{2ab}$이므로

$$
\begin{aligned}
&(6a^2b - 4ab^2) \div \frac{2}{5}ab \\
&= 6a^2b \times \frac{5}{2ab} - 4ab^2 \times \frac{5}{2ab} \\
&= 15a - 10b
\end{aligned}
$$
