---
title: 곱셈 공식의 변형
level: high
grade: 공통수학1
category: 다항식
summary: 두 문자의 합(또는 차)과 곱을 알 때 제곱의 합, 세제곱의 합과 차를 구하는 공식입니다. b 대신 1/x를 넣은 x ± 1/x 꼴도 함께 정리합니다.
formula: '\begin{aligned}&a^2 + b^2 = (a+b)^2 - 2ab \\ &a^3 + b^3 = (a+b)^3 - 3ab(a+b)\end{aligned}'
formulas:
  - name: 제곱의 합
    tex: '\begin{aligned}a^2 + b^2 &= (a+b)^2 - 2ab \\ &= (a-b)^2 + 2ab\end{aligned}'
  - name: 합의 제곱과 차의 제곱
    tex: '\begin{aligned}(a-b)^2 &= (a+b)^2 - 4ab \\ (a+b)^2 &= (a-b)^2 + 4ab\end{aligned}'
  - name: 세제곱의 합
    tex: 'a^3 + b^3 = (a+b)^3 - 3ab(a+b)'
  - name: 세제곱의 차
    tex: 'a^3 - b^3 = (a-b)^3 + 3ab(a-b)'
  - name: '$x \pm \frac{1}{x}$ 꼴 (제곱)'
    tex: '\begin{aligned}x^2 + \frac{1}{x^2} &= \left(x + \frac{1}{x}\right)^2 - 2 \\ &= \left(x - \frac{1}{x}\right)^2 + 2\end{aligned}'
  - name: '$x \pm \frac{1}{x}$ 꼴 (세제곱)'
    tex: '\begin{aligned}&x^3 + \frac{1}{x^3} \\ &= \left(x + \frac{1}{x}\right)^3 - 3\left(x + \frac{1}{x}\right) \\ &x^3 - \frac{1}{x^3} \\ &= \left(x - \frac{1}{x}\right)^3 + 3\left(x - \frac{1}{x}\right)\end{aligned}'
points:
  - '$x \pm \frac{1}{x}$ 꼴은 위 공식의 $a$ 대신 $x$, $b$ 대신 $\frac{1}{x}$를 넣은 것 ($ab = 1$)'
order: 1010
prerequisites: [high/expansion-formulas-cubic, middle/multiplication-formula-variations]
---

## 유도 과정

모두 곱셈 공식에서 필요한 항을 이항한 것입니다.

**제곱의 합.** $(a+b)^2 = a^2 + 2ab + b^2$에서 $2ab$를 이항하면 $a^2 + b^2 = (a+b)^2 - 2ab$입니다. $(a-b)^2 = a^2 - 2ab + b^2$에서는 $a^2 + b^2 = (a-b)^2 + 2ab$입니다.

**합의 제곱과 차의 제곱.** 두 식을 빼면

$$
(a+b)^2 - (a-b)^2 = 4ab
$$

**세제곱의 합과 차.** $(a+b)^3$의 가운데 두 항을 묶으면

$$
\begin{aligned}
(a+b)^3 &= a^3 + b^3 + 3a^2b + 3ab^2 \\
&= a^3 + b^3 + 3ab(a+b)
\end{aligned}
$$

이므로 $a^3 + b^3 = (a+b)^3 - 3ab(a+b)$입니다. 같은 방법으로 $(a-b)^3 = a^3 - b^3 - 3ab(a-b)$에서 세제곱의 차 공식을 얻습니다.

**$x \pm \dfrac{1}{x}$ 꼴.** $a = x$, $b = \dfrac{1}{x}$이면 $ab = 1$이므로, 예를 들어

$$
x^3 + \frac{1}{x^3} = \left(x + \frac{1}{x}\right)^3 - 3\left(x + \frac{1}{x}\right)
$$

가 됩니다.
