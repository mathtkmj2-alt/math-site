---
title: 셋 이상의 수의 곱셈과 거듭제곱
level: middle
grade: 중1
category: 정수와 유리수
summary: 셋 이상의 수를 곱할 때는 곱하는 음수가 짝수 개이면 +, 홀수 개이면 −를 절댓값의 곱에 붙입니다. 음수의 거듭제곱은 지수가 짝수이면 양수, 홀수이면 음수입니다.
formula: '\begin{aligned}&(-1)^{\text{짝수}} = 1 \\ &(-1)^{\text{홀수}} = -1\end{aligned}'
formulas:
  - name: 셋 이상의 수의 곱의 부호
    tex: '\begin{aligned}&\text{음수가 짝수 개} \Rightarrow + \\ &\text{음수가 홀수 개} \Rightarrow -\end{aligned}'
    note: '부호를 먼저 정하고, 모든 수의 절댓값의 곱에 그 부호를 붙임'
  - name: 양수의 거듭제곱
    tex: 'a^n > 0'
    note: '$a > 0$. 양수의 거듭제곱은 항상 양수'
  - name: 음수의 거듭제곱
    tex: '(-a)^n = \begin{cases} +a^n & (n\text{이 짝수}) \\ -a^n & (n\text{이 홀수})\end{cases}'
    note: '$a > 0$. 부호는 지수에 따라 정해짐'
  - name: $-1$의 거듭제곱
    tex: '(-1)^{\text{짝수}} = 1,\quad (-1)^{\text{홀수}} = -1'
points:
  - '셋 이상의 유리수의 곱셈: 먼저 부호를 정하고, 절댓값의 곱에 그 부호를 붙임'
  - '곱해진 음수가 **짝수 개이면 $+$**, **홀수 개이면 $-$**'
  - '곱하는 수 중에 0이 있으면 곱은 0'
  - '양수의 거듭제곱은 항상 양수'
  - '음수의 거듭제곱은 지수가 **짝수이면 $+$**, **홀수이면 $-$**'
order: 126
prerequisites: [middle/multiplication-laws]
---

## 개념

$$
\begin{aligned}
(-3)\times(+5)\times(-2) &= +(3\times5\times2) = +30 \\
(-3)\times(-5)\times(-2) &= -(3\times5\times2) = -30
\end{aligned}
$$

$$
\begin{aligned}
(-3)^4 &= (-3)\times(-3)\times(-3)\times(-3) = +81 \\
(-3)^3 &= (-3)\times(-3)\times(-3) = -27
\end{aligned}
$$

## 왜 그럴까?

음수 두 개를 곱하면 양수가 됩니다. 그래서 음수를 둘씩 짝지어 곱하면

- 음수가 짝수 개이면 모두 짝이 지어져 부호가 $+$로 남고,
- 음수가 홀수 개이면 하나가 남아 부호가 $-$가 됩니다.

$(-a)^n$은 음수 $-a$를 $n$개 곱한 것이므로 $n$이 짝수이면 $+$, 홀수이면 $-$입니다.
