---
title: 유리수의 곱셈
level: middle
grade: 중1
category: 정수와 유리수
summary: 부호가 같은 두 수의 곱은 절댓값의 곱에 +를, 부호가 다른 두 수의 곱은 절댓값의 곱에 −를 붙입니다. 어떤 수와 0의 곱은 0입니다.
formula: '\begin{aligned}&(-a)\times(-b) = +ab \\ &(+a)\times(-b) = -ab\end{aligned}'
formulas:
  - name: 부호가 같은 두 수의 곱셈
    tex: '\begin{aligned}&(+a)\times(+b) = +ab \\ &(-a)\times(-b) = +ab\end{aligned}'
    note: '$a > 0$, $b > 0$. 절댓값의 곱에 $+$'
  - name: 부호가 다른 두 수의 곱셈
    tex: '\begin{aligned}&(+a)\times(-b) = -ab \\ &(-a)\times(+b) = -ab\end{aligned}'
    note: '$a > 0$, $b > 0$. 절댓값의 곱에 $-$'
  - name: 0과의 곱
    tex: 'a \times 0 = 0 \times a = 0'
points:
  - '**부호가 같은 두 수**: 절댓값의 곱에 양의 부호 $+$ ($+\times+$, $-\times-$ 는 $+$)'
  - '**부호가 다른 두 수**: 절댓값의 곱에 음의 부호 $-$ ($+\times-$, $-\times+$ 는 $-$)'
  - '어떤 수와 0의 곱은 항상 0'
order: 124
prerequisites: [middle/rational-addition]
---

## 개념

$$
\begin{aligned}
(-4)\times(-6) &= +(4\times6) = +24 \\
(+4)\times(-6) &= -(4\times6) = -24 \\
\left(-\dfrac{2}{3}\right)\times(+9) &= -\left(\dfrac{2}{3}\times9\right) = -6
\end{aligned}
$$

## 왜 음수 × 음수는 양수일까?

**1단계. 양수 × 음수.** 곱셈은 같은 수를 거듭 더하는 것이므로

$$
3 \times (-2) = (-2)+(-2)+(-2) = -6
$$

**2단계. 음수 × 양수.** 순서를 바꿔도 곱이 같아야 하므로 $(-2)\times3 = -6$입니다.

**3단계. 음수 × 음수.** $3+(-3)=0$이므로 $(-2)\times\{3+(-3)\} = 0$입니다. [분배법칙](../distributive-law/)이 성립하려면

$$
(-2)\times3 + (-2)\times(-3) = 0
$$

이어야 하고, $(-2)\times3 = -6$이므로

$$
-6 + (-2)\times(-3) = 0
$$

입니다. $-6$에 더해서 0이 되는 수는 $+6$뿐이므로 $(-2)\times(-3) = +6$입니다.

곱셈의 교환·결합법칙과 여러 수의 곱셈은 [곱셈의 계산 법칙](../multiplication-laws/)과 [셋 이상의 수의 곱셈과 거듭제곱](../product-sign-powers/)에 있습니다.
