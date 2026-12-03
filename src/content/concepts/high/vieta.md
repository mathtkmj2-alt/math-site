---
title: 근과 계수의 관계
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 이차방정식 ax²+bx+c=0의 두 근의 합은 −b/a, 곱은 c/a입니다. 근을 직접 구하지 않고도 두 근의 합과 곱, 그리고 이를 이용한 식의 값을 알 수 있습니다.
formula: '\begin{aligned}&\alpha + \beta = -\frac{b}{a}, \quad \alpha\beta = \frac{c}{a} \\ &x^2 - (\alpha + \beta)x + \alpha\beta = 0\end{aligned}'
formulas:
  - name: 근과 계수의 관계
    tex: '\alpha + \beta = -\frac{b}{a}, \quad \alpha\beta = \frac{c}{a}'
  - name: 두 수를 근으로 하는 이차방정식
    tex: 'x^2 - (\alpha + \beta)x + \alpha\beta = 0'
points:
  - '이차방정식 $ax^2 + bx + c = 0$ ($a \neq 0$)의 두 근 $\alpha$, $\beta$. 실근이든 허근이든 성립'
  - '두 수를 근으로 하는 이차방정식은 $\alpha$, $\beta$를 근으로 하고 $x^2$의 계수가 $1$인 이차방정식'
order: 1014
prerequisites: [high/discriminant, middle/quadratic-formula]
---

## 공식

이차방정식 $ax^2 + bx + c = 0$ ($a \neq 0$)의 두 근을 $\alpha$, $\beta$라 하면

$$
\alpha + \beta = -\frac{b}{a}, \qquad \alpha\beta = \frac{c}{a}
$$

두 근이 실근이든 허근이든 항상 성립합니다.

## 유도 과정 1 (근의 공식에서)

**1단계.** $D = b^2 - 4ac$라 하면 근의 공식에서 두 근은

$$
\alpha = \frac{-b + \sqrt{D}}{2a}, \quad \beta = \frac{-b - \sqrt{D}}{2a}
$$

$D < 0$일 때는 $\sqrt{D} = \sqrt{-D}\,i$이고, 이때도 $(\sqrt{D})^2 = D$입니다.

**2단계. 두 근을 더합니다.** $\sqrt{D}$끼리 지워집니다.

$$
\alpha + \beta = \frac{-2b}{2a} = -\frac{b}{a}
$$

**3단계. 두 근을 곱합니다.** 분자는 합차 공식 $(p+q)(p-q) = p^2 - q^2$ 꼴입니다.

$$
\begin{aligned}
\alpha\beta &= \frac{(-b)^2 - (\sqrt{D})^2}{4a^2} \\
&= \frac{b^2 - (b^2 - 4ac)}{4a^2} \\
&= \frac{4ac}{4a^2} = \frac{c}{a}
\end{aligned}
$$

## 유도 과정 2 (인수분해된 꼴에서)

**1단계. 인수분해된 꼴을 얻습니다.** 근의 공식을 만들 때처럼 완전제곱식을 만들면

$$
\begin{aligned}
&ax^2 + bx + c \\
&= a\left\{\left(x + \frac{b}{2a}\right)^2 - \frac{D}{4a^2}\right\}
\end{aligned}
$$

중괄호 안은 $\left(\dfrac{\sqrt{D}}{2a}\right)^2 = \dfrac{D}{4a^2}$이므로 제곱의 차입니다. 인수분해하면 두 괄호가 각각 $x - \alpha$, $x - \beta$가 되어

$$
ax^2 + bx + c = a(x - \alpha)(x - \beta)
$$

이 등식은 모든 $x$에 대하여 성립하는 항등식입니다.

**2단계. 우변을 전개합니다.**

$$
\begin{aligned}
&a(x - \alpha)(x - \beta) \\
&= ax^2 - a(\alpha + \beta)x + a\alpha\beta
\end{aligned}
$$

**3단계. 계수를 비교합니다.**

$$
b = -a(\alpha + \beta), \quad c = a\alpha\beta
$$

양변을 $a$로 나누면 $\alpha + \beta = -\dfrac{b}{a}$, $\alpha\beta = \dfrac{c}{a}$입니다.

## 두 수를 근으로 하는 이차방정식

유도 과정 2를 거꾸로 쓰면, 두 수 $\alpha, \beta$를 근으로 하고 $x^2$의 계수가 $1$인 이차방정식은

$$
x^2 - (\alpha + \beta)x + \alpha\beta = 0
$$

입니다. 즉 **합**과 **곱**만 알면 방정식을 만들 수 있습니다.

## 예시

**예 1.** $2x^2 - 6x + 3 = 0$의 두 근을 $\alpha, \beta$라 하면

$$
\alpha + \beta = 3, \quad \alpha\beta = \frac{3}{2}
$$

이를 이용하면

$$
\begin{aligned}
\alpha^2 + \beta^2 &= (\alpha + \beta)^2 - 2\alpha\beta \\
&= 9 - 3 = 6
\end{aligned}
$$

$$
\frac{1}{\alpha} + \frac{1}{\beta} = \frac{\alpha + \beta}{\alpha\beta} = \frac{3}{3/2} = 2
$$

검산: 실제 근은 $\dfrac{3 \pm \sqrt{3}}{2}$이고, 합은 $3$, 곱은 $\dfrac{9 - 3}{4} = \dfrac{3}{2}$입니다.

**예 2.** $2 + i$, $2 - i$를 두 근으로 하는 이차방정식: 합은 $4$, 곱은 $(2+i)(2-i) = 4 + 1 = 5$이므로

$$
x^2 - 4x + 5 = 0
$$

## 자주 하는 실수

- 두 근의 합은 $\dfrac{b}{a}$가 아니라 $-\dfrac{b}{a}$입니다. 부호를 빠뜨리지 않습니다.
- $x^2$의 계수 $a$로 나누는 것을 잊기 쉽습니다. $a = 1$일 때만 합이 $-b$, 곱이 $c$입니다.
- $\alpha^2 + \beta^2 = (\alpha + \beta)^2$이 아닙니다. $-2\alpha\beta$를 빼야 합니다.
