---
title: 유리수의 덧셈
level: middle
grade: 중1
category: 정수와 유리수
summary: 부호가 같은 두 수의 합은 절댓값의 합에 공통인 부호를, 부호가 다른 두 수의 합은 절댓값의 차에 절댓값이 큰 수의 부호를 붙입니다.
formula: '\begin{aligned}&(+a)+(+b) = +(a+b) \\ &(-a)+(-b) = -(a+b)\end{aligned}'
formulas:
  - name: 부호가 같은 두 수의 덧셈
    tex: '\begin{aligned}&(+a)+(+b) = +(a+b) \\ &(-a)+(-b) = -(a+b)\end{aligned}'
    note: '$a > 0$, $b > 0$. 절댓값의 합에 공통인 부호'
  - name: 부호가 다른 두 수의 덧셈
    tex: '(+a)+(-b) = \begin{cases}+(a-b) & (a > b) \\ -(b-a) & (a < b)\end{cases}'
    note: '$a > 0$, $b > 0$. 절댓값의 차에 절댓값이 큰 수의 부호'
  - name: 절댓값이 같고 부호가 다른 두 수의 합
    tex: '(+a)+(-a) = 0'
  - name: 0과 어떤 수의 합
    tex: 'a + 0 = 0 + a = a'
points:
  - '**부호가 같은 두 수**: 절댓값의 합에 공통인 부호를 붙임'
  - '**부호가 다른 두 수**: 절댓값의 차에 절댓값이 큰 수의 부호를 붙임'
  - '절댓값이 같고 부호가 다른 두 수의 합은 0'
  - '0과 어떤 수의 합은 그 수 자신'
  - '분모가 다른 분수는 분모의 최소공배수로 **통분**하여 더함'
  - '소수와 분수의 덧셈은 소수를 **분수로 바꾸어** 더함'
order: 120
prerequisites: [middle/absolute-value]
---

## 개념

먼저 부호를 정하고, 절댓값끼리 더하거나 뺍니다.

$$
\begin{aligned}
(-4)+(-7) &= -(4+7) = -11 \\
(+4)+(-7) &= -(7-4) = -3 \\
(-4)+(+7) &= +(7-4) = +3
\end{aligned}
$$

분수는 통분한 뒤 같은 규칙을 씁니다.

$$
\begin{aligned}
\left(-\dfrac{3}{4}\right)+\left(+\dfrac{1}{6}\right)
&= \left(-\dfrac{9}{12}\right)+\left(+\dfrac{2}{12}\right) \\
&= -\left(\dfrac{9}{12}-\dfrac{2}{12}\right) = -\dfrac{7}{12}
\end{aligned}
$$

세 개 이상의 수를 더할 때는 [덧셈의 계산 법칙](../addition-laws/)을 씁니다.
