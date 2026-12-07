---
title: 이차방정식의 근을 이용한 이차식의 인수분해
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 이차방정식 ax²+bx+c=0의 두 근을 α, β라 하면 이차식 ax²+bx+c는 a(x−α)(x−β)로 인수분해됩니다. 그래서 계수가 실수인 이차식은 복소수 범위에서 항상 두 일차식의 곱으로 인수분해할 수 있습니다.
formula: 'ax^2 + bx + c = a(x - \alpha)(x - \beta)'
formulas:
  - name: 근을 이용한 인수분해
    tex: 'ax^2 + bx + c = a(x - \alpha)(x - \beta)'
    note: '$\alpha$, $\beta$는 이차방정식 $ax^2 + bx + c = 0$의 두 근'
points:
  - '쉽게 인수분해되지 않는 이차식은 (이차식)$= 0$의 근을 구하여 인수분해'
  - '계수가 실수인 이차식은 복소수 범위에서 항상 두 일차식의 곱으로 인수분해할 수 있음'
order: 1128
prerequisites: [high/vieta]
---

## 왜 그럴까?

근과 계수의 관계에서 $\alpha + \beta = -\dfrac{b}{a}$, $\alpha\beta = \dfrac{c}{a}$이므로

$$
\begin{aligned}
ax^2 + bx + c &= a\left(x^2 + \frac{b}{a}x + \frac{c}{a}\right) \\
&= a\{x^2 - (\alpha + \beta)x + \alpha\beta\} \\
&= a(x - \alpha)(x - \beta)
\end{aligned}
$$

입니다. 이차방정식은 복소수 범위에서 항상 두 근을 가지므로 이 인수분해는 언제나 가능합니다.
