---
title: 다항식의 혼합 계산
level: middle
grade: 중2
category: 수와 식
summary: 덧셈, 뺄셈, 곱셈, 나눗셈이 섞인 다항식은 거듭제곱 → 괄호 풀기 → 곱셈·나눗셈 → 동류항끼리 덧셈·뺄셈의 순서로 계산합니다.
formula: '\text{거듭제곱} \to \text{괄호} \to \times,\ \div \to +,\ -'
formulas:
  - name: 혼합 계산의 순서
    tex: '\text{거듭제곱} \to \text{괄호} \to \times,\ \div \to +,\ -'
  - name: 예
    tex: '\begin{aligned}&3x(x - 2y) - (2x^2y)^2 \div x^2y \\ &= 3x^2 - 6xy - 4x^4y^2 \div x^2y \\ &= 3x^2 - 6xy - 4x^2y\end{aligned}'
points:
  - '① 지수법칙을 이용하여 **거듭제곱**을 먼저 계산'
  - '② 괄호가 있으면 $(\ )$ → $\{\ \}$ → $[\ ]$의 순서로 풂'
  - '③ **곱셈과 나눗셈**을 먼저 계산하고, 동류항끼리 **덧셈과 뺄셈**을 계산'
order: 332
prerequisites: [middle/polynomial-monomial-division, middle/polynomial-operations]
---

## 개념

여러 연산이 섞인 다항식은 수의 혼합 계산과 같은 순서로 계산합니다.

1. [지수법칙](../exponent-law-distribution/)으로 거듭제곱을 계산합니다.
2. 괄호를 소괄호, 중괄호, 대괄호 순서로 풉니다.
3. 곱셈과 나눗셈을 계산한 뒤, 동류항끼리 덧셈과 뺄셈을 합니다.

## 유도 과정

$3x(x - 2y) - (2x^2y)^2 \div x^2y$를 계산해 봅니다.

**1단계. 거듭제곱:** $(2x^2y)^2 = 4x^4y^2$

**2단계. 곱셈(전개):** $3x(x - 2y) = 3x^2 - 6xy$

**3단계. 나눗셈:** $4x^4y^2 \div x^2y = \dfrac{4x^4y^2}{x^2y} = 4x^2y$

**4단계. 덧셈과 뺄셈:**

$$
3x^2 - 6xy - 4x^2y
$$

세 항은 문자와 차수가 모두 달라 동류항이 아니므로 더 간단히 할 수 없습니다.
