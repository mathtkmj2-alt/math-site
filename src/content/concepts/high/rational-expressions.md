---
title: 유리식과 그 계산
level: high
grade: 공통수학2
category: 함수와 그래프
summary: 두 다항식 A, B(B ≠ 0)에 대하여 A/B 꼴로 나타내어지는 식이 유리식입니다. 유리식의 성질과 사칙연산을 정리합니다.
formula: '\begin{aligned}&\frac{A}{B} = \frac{A \times C}{B \times C} = \frac{A \div C}{B \div C} \\ &\frac{A}{C} \pm \frac{B}{C} = \frac{A \pm B}{C},\quad \frac{A}{C} \times \frac{B}{D} = \frac{AB}{CD}\end{aligned}'
formulas:
  - name: 유리식
    tex: '\frac{A}{B}'
    note: '$A$, $B$는 다항식, $B \neq 0$'
  - name: 유리식의 성질 (통분)
    tex: '\frac{A}{B} = \frac{A \times C}{B \times C}'
    note: '$B \neq 0$, $C \neq 0$'
  - name: 유리식의 성질 (약분)
    tex: '\frac{A}{B} = \frac{A \div C}{B \div C}'
    note: '$B \neq 0$, $C \neq 0$'
  - name: 덧셈
    tex: '\frac{A}{C} + \frac{B}{C} = \frac{A + B}{C}'
  - name: 뺄셈
    tex: '\frac{A}{C} - \frac{B}{C} = \frac{A - B}{C}'
  - name: 곱셈
    tex: '\frac{A}{C} \times \frac{B}{D} = \frac{AB}{CD}'
  - name: 나눗셈
    tex: '\frac{A}{C} \div \frac{B}{D} = \frac{A}{C} \times \frac{D}{B} = \frac{AD}{BC}'
    note: '$B \neq 0$'
points:
  - '**유리식**: 두 다항식 $A$, $B$ ($B \neq 0$)에 대하여 $\frac{A}{B}$ 꼴로 나타내어지는 식'
  - '$B$가 상수이면 $\frac{A}{B}$는 다항식이므로 **다항식도 유리식**. 다항식이 아닌 유리식은 **분수식**'
  - '사칙연산에서 $A$, $B$, $C$, $D$는 다항식, $C \neq 0$, $D \neq 0$'
  - '덧셈·뺄셈은 분모를 통분, 곱셈은 분모는 분모끼리 분자는 분자끼리, 나눗셈은 나누는 식의 분자와 분모를 바꾸어 곱함'
  - '유리식의 덧셈과 곱셈에 대하여 교환법칙과 결합법칙이 성립함'
order: 2424
prerequisites: [high/polynomial-arithmetic, high/factoring-formulas]
---

## 개념

두 다항식 $A$, $B$ ($B \neq 0$)에 대하여 $\dfrac{A}{B}$ 꼴로 나타내어지는 식을 **유리식**이라고 합니다. 예를 들어 $\dfrac{x}{x - 2}$, $\dfrac{x^2 + 1}{3}$, $2x - 5$는 모두 유리식이고, 이 중 $\dfrac{x}{x - 2}$는 다항식이 아니므로 분수식입니다.

## 유리식의 계산

유리식의 사칙연산은 유리수(분수)의 사칙연산과 같은 방법으로 합니다.

- 분모와 분자에 0이 아닌 같은 다항식을 곱하거나(통분) 같은 다항식으로 나누어도(약분) 값이 같습니다.
- 분모가 다른 식을 더하거나 뺄 때는 분모를 인수분해하여 최소공배수로 통분합니다.

$$
\begin{aligned}
\frac{1}{x} + \frac{1}{x + 1} &= \frac{x + 1}{x(x + 1)} + \frac{x}{x(x + 1)} \\
&= \frac{2x + 1}{x(x + 1)}
\end{aligned}
$$

- 곱하거나 나눈 뒤에는 분모와 분자를 인수분해하여 약분할 수 있으면 약분합니다.
