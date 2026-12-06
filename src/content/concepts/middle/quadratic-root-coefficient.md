---
title: 이차방정식의 근과 계수의 관계
level: middle
grade: 중3
category: 이차방정식
summary: 이차방정식 ax²+bx+c=0의 두 근을 α, β라 하면 두 근의 합은 −b/a, 두 근의 곱은 c/a입니다.
formula: '\alpha + \beta = -\frac{b}{a}, \quad \alpha\beta = \frac{c}{a}'
formulas:
  - name: 두 근의 합
    tex: '\alpha + \beta = -\frac{b}{a}'
    note: '$ax^2 + bx + c = 0$ ($a \ne 0$)의 두 근이 $\alpha$, $\beta$'
  - name: 두 근의 곱
    tex: '\alpha\beta = \frac{c}{a}'
points:
  - '두 근을 직접 구하지 않고도 계수만으로 두 근의 합과 곱을 구할 수 있음'
  - '$x^2$의 계수가 1이면 $x^2 + bx + c = 0$에서 합 $= -b$, 곱 $= c$'
  - '계수가 분수·소수이면 먼저 정수 계수로 정리한 뒤 적용해도 결과가 같음'
order: 568
prerequisites: [middle/quadratic-formula]
---

## 개념

이차방정식 $ax^2 + bx + c = 0$ ($a \ne 0$)의 두 근을 $\alpha$, $\beta$라 하면

$$
\alpha + \beta = -\frac{b}{a}, \quad \alpha\beta = \frac{c}{a}
$$

예를 들어 $2x^2 - 6x - 5 = 0$의 두 근의 합은 $-\dfrac{-6}{2} = 3$, 곱은 $\dfrac{-5}{2}$입니다.

## 유도 과정

근의 공식에서 두 근을 다음과 같이 놓습니다.

$$
\begin{aligned}
\alpha &= \frac{-b + \sqrt{b^2 - 4ac}}{2a} \\
\beta &= \frac{-b - \sqrt{b^2 - 4ac}}{2a}
\end{aligned}
$$

**두 근의 합.** 근호 부분이 지워집니다.

$$
\alpha + \beta = \frac{-2b}{2a} = -\frac{b}{a}
$$

**두 근의 곱.** 합과 차의 곱 공식을 씁니다.

$$
\begin{aligned}
\alpha\beta &= \frac{(-b)^2 - (b^2 - 4ac)}{4a^2} \\
&= \frac{4ac}{4a^2} = \frac{c}{a}
\end{aligned}
$$

> 참고: 고등학교에서 복소수 범위까지 넓혀 다시 다룹니다. [근과 계수의 관계](../../high/vieta/)
