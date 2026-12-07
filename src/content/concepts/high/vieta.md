---
title: 근과 계수의 관계
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 이차방정식 ax²+bx+c=0의 두 근의 합은 −b/a, 곱은 c/a입니다. 근을 직접 구하지 않고 계수만으로 두 근의 합, 곱, 차를 알 수 있습니다.
formula: '\begin{aligned}&\alpha + \beta = -\frac{b}{a}, \quad \alpha\beta = \frac{c}{a} \\ &|\alpha - \beta| = \frac{\sqrt{b^2 - 4ac}}{|a|}\end{aligned}'
formulas:
  - name: 두 근의 합
    tex: '\alpha + \beta = -\frac{b}{a}'
  - name: 두 근의 곱
    tex: '\alpha\beta = \frac{c}{a}'
  - name: 두 근의 차
    tex: '|\alpha - \beta| = \frac{\sqrt{b^2 - 4ac}}{|a|}'
    note: '$a$, $\alpha$, $\beta$는 실수'
points:
  - '이차방정식 $ax^2 + bx + c = 0$ ($a \neq 0$)의 두 근을 $\alpha$, $\beta$라 할 때'
  - '두 근의 합과 곱은 두 근이 실근이든 허근이든 성립하고, 두 근의 차는 두 근이 실근일 때만 성립'
order: 1124
prerequisites: [high/discriminant]
---

## 유도 과정

$D = b^2 - 4ac$라 하면 근의 공식에서 두 근은

$$
\alpha = \frac{-b + \sqrt{D}}{2a}, \quad \beta = \frac{-b - \sqrt{D}}{2a}
$$

$D < 0$일 때는 $\sqrt{D} = \sqrt{-D}\,i$이고, 이때도 $(\sqrt{D})^2 = D$입니다.

**1단계. 두 근의 합.** $\sqrt{D}$끼리 지워집니다.

$$
\alpha + \beta = \frac{-2b}{2a} = -\frac{b}{a}
$$

**2단계. 두 근의 곱.** 분자는 합차 공식 꼴입니다.

$$
\begin{aligned}
\alpha\beta &= \frac{(-b)^2 - (\sqrt{D})^2}{4a^2} \\
&= \frac{b^2 - (b^2 - 4ac)}{4a^2} = \frac{c}{a}
\end{aligned}
$$

**3단계. 두 근의 차.** 두 근이 실근이면

$$
|\alpha - \beta| = \left|\frac{2\sqrt{D}}{2a}\right| = \frac{\sqrt{b^2 - 4ac}}{|a|}
$$

두 근이 허근이면 $\alpha - \beta$가 허수라서 절댓값을 이렇게 쓸 수 없으므로 실근일 때만 씁니다.
