---
title: 혼합 계산의 순서
level: middle
grade: 중1
category: 정수와 유리수
summary: 덧셈, 뺄셈, 곱셈, 나눗셈이 섞인 식은 거듭제곱, 괄호 안(소괄호 → 중괄호 → 대괄호), 곱셈과 나눗셈, 덧셈과 뺄셈의 순서로 계산합니다.
formula: '\text{거듭제곱} \to \text{괄호} \to \times, \div \to +, -'
formulas:
  - name: 사칙 혼합 계산의 순서
    tex: '\begin{aligned}&\text{거듭제곱} \to \text{괄호} \\ &\to \times, \div \to +, -\end{aligned}'
  - name: 괄호를 푸는 순서
    tex: '(\ \ ) \to \{\ \ \} \to [\ \ ]'
    note: '소괄호 → 중괄호 → 대괄호'
  - name: 곱셈과 나눗셈의 혼합
    tex: 'a \div b \times c = a \times \dfrac{1}{b} \times c'
    note: '$b \neq 0$. 나눗셈을 역수의 곱셈으로 바꾸어 계산'
points:
  - '**곱셈과 나눗셈의 혼합 계산**: ① 거듭제곱을 먼저 계산 ② 나눗셈을 역수의 곱셈으로 바꿈 ③ 음수의 개수로 부호를 정하고 절댓값끼리 곱함'
  - '**덧셈, 뺄셈, 곱셈, 나눗셈의 혼합 계산**: ① 거듭제곱 ② 괄호 안 (소괄호 → 중괄호 → 대괄호) ③ 곱셈, 나눗셈 ④ 덧셈, 뺄셈'
order: 129
prerequisites: [middle/rational-division, middle/product-sign-powers, middle/addition-subtraction-mixed]
---

## 곱셈과 나눗셈의 혼합 계산

$$
\begin{aligned}
(-9)\div\dfrac{3}{2}\times(-2)^2
&= (-9)\div\dfrac{3}{2}\times4 \\
&= (-9)\times\dfrac{2}{3}\times4 \\
&= -\left(9\times\dfrac{2}{3}\times4\right) = -24
\end{aligned}
$$

나눗셈을 곱셈으로 바꾸면 교환법칙과 결합법칙을 쓸 수 있어서 순서에 상관없이 계산할 수 있습니다.

## 사칙 혼합 계산

$$
\begin{aligned}
&2-\{(-3)^2+(4-10)\div(-2)\} \\
&= 2-\{9+(4-10)\div(-2)\} \\
&= 2-\{9+(-6)\div(-2)\} \\
&= 2-(9+3) \\
&= 2-12 = -10
\end{aligned}
$$
