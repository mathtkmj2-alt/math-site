---
title: 삼차방정식의 근과 계수의 관계
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 삼차방정식 ax³+bx²+cx+d=0의 세 근을 α, β, γ라 하면 α+β+γ=−b/a, αβ+βγ+γα=c/a, αβγ=−d/a입니다. 세 수를 근으로 하는 삼차방정식도 이 관계로 만듭니다.
formula: '\begin{aligned}&\alpha + \beta + \gamma = -\frac{b}{a} \\ &\alpha\beta + \beta\gamma + \gamma\alpha = \frac{c}{a} \\ &\alpha\beta\gamma = -\frac{d}{a}\end{aligned}'
formulas:
  - name: 삼차방정식의 근과 계수의 관계
    tex: '\begin{aligned}&\alpha + \beta + \gamma = -\frac{b}{a} \\ &\alpha\beta + \beta\gamma + \gamma\alpha = \frac{c}{a} \\ &\alpha\beta\gamma = -\frac{d}{a}\end{aligned}'
    note: '$ax^3 + bx^2 + cx + d = 0$ ($a \neq 0$)의 세 근이 $\alpha$, $\beta$, $\gamma$'
  - name: 세 수를 근으로 하는 삼차방정식
    tex: '\begin{aligned}&x^3 - (\alpha + \beta + \gamma)x^2 \\ &+ (\alpha\beta + \beta\gamma + \gamma\alpha)x - \alpha\beta\gamma = 0\end{aligned}'
    note: '세 수 $\alpha$, $\beta$, $\gamma$를 근으로 하고 $x^3$의 계수가 $1$인 삼차방정식. $(x - \alpha)(x - \beta)(x - \gamma) = 0$을 전개한 것'
  - name: 세 근의 제곱의 합
    tex: '\begin{aligned}&\alpha^2 + \beta^2 + \gamma^2 \\ &= (\alpha + \beta + \gamma)^2 - 2(\alpha\beta + \beta\gamma + \gamma\alpha)\end{aligned}'
points:
  - '세 근이 실근이든 허근이든 성립'
  - '$(\text{세 근의 합})$, $(\text{두 근끼리의 곱의 합})$, $(\text{세 근의 곱})$을 알면 $x^3$의 계수가 $1$인 삼차방정식이 정해짐'
order: 1206
prerequisites: [high/vieta, high/cubic-quartic-equations]
---

## 유도 과정

삼차방정식 $ax^3 + bx^2 + cx + d = 0$의 세 근이 $\alpha$, $\beta$, $\gamma$이면 삼차식 $ax^3 + bx^2 + cx + d$는 $x - \alpha$, $x - \beta$, $x - \gamma$를 인수로 가지므로

$$
\begin{aligned}
&ax^3 + bx^2 + cx + d \\
&= a(x - \alpha)(x - \beta)(x - \gamma) \\
&= a\{x^3 - (\alpha + \beta + \gamma)x^2 \\
&\quad + (\alpha\beta + \beta\gamma + \gamma\alpha)x - \alpha\beta\gamma\}
\end{aligned}
$$

양변을 $a$로 나누면

$$
\begin{aligned}
&x^3 + \frac{b}{a}x^2 + \frac{c}{a}x + \frac{d}{a} \\
&= x^3 - (\alpha + \beta + \gamma)x^2 \\
&\quad + (\alpha\beta + \beta\gamma + \gamma\alpha)x - \alpha\beta\gamma
\end{aligned}
$$

이 등식은 $x$에 대한 항등식이므로 양변의 동류항의 계수를 비교하면 근과 계수의 관계를 얻습니다.

## 세 근의 제곱의 합

$(\alpha + \beta + \gamma)^2 = \alpha^2 + \beta^2 + \gamma^2 + 2(\alpha\beta + \beta\gamma + \gamma\alpha)$에서 이항하면 됩니다.
