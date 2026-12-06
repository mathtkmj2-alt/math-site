---
title: 확률의 덧셈
level: middle
grade: 중2
category: 확률
summary: '두 사건 A, B가 동시에 일어나지 않을 때, 사건 A가 일어날 확률을 p, 사건 B가 일어날 확률을 q라 하면 사건 A 또는 사건 B가 일어날 확률은 p+q입니다.'
formula: '\begin{aligned}&(\text{사건 A 또는 사건 B가 일어날 확률}) \\ &= p + q\end{aligned}'
formulas:
  - name: 확률의 덧셈
    tex: '\begin{aligned}&(\text{사건 A 또는 사건 B가 일어날 확률}) \\ &= p + q\end{aligned}'
    note: '두 사건 $A$, $B$가 **동시에 일어나지 않을 때**. $p$, $q$는 각각 $A$, $B$가 일어날 확률'
points:
  - '문제에 **"또는", "~이거나"** 가 있고 두 사건이 동시에 일어나지 않으면 확률을 **더함**'
  - '경우의 수의 **합의 법칙**과 같은 원리: 모든 경우의 수가 같으므로 분자끼리 더하는 것과 같음'
  - '세 사건 이상도 서로 동시에 일어나지 않으면 모두 더함'
  - '동시에 일어날 수 있는 사건에는 그대로 쓸 수 없음 (겹친 부분을 두 번 더하게 됨)'
order: 465
prerequisites: [middle/probability-properties, middle/counting-sum-rule]
---

## 공식

두 사건 $A$, $B$가 **동시에 일어나지 않을 때**, 사건 $A$가 일어날 확률을 $p$, 사건 $B$가 일어날 확률을 $q$라 하면

$$
\begin{aligned}
&(\text{사건 A 또는 사건 B가 일어날 확률}) \\
&= p + q
\end{aligned}
$$

## 왜 그럴까?

**1단계.** 모든 경우의 수를 $n$, $A$와 $B$가 일어나는 경우의 수를 각각 $a$, $b$라 하면 $p = \dfrac{a}{n}$, $q = \dfrac{b}{n}$입니다.

**2단계.** 두 사건이 동시에 일어나지 않으므로 [합의 법칙](../counting-sum-rule/)에 따라 "$A$ 또는 $B$"가 일어나는 경우의 수는 $a + b$입니다.

**3단계.** 따라서

$$
\frac{a + b}{n} = \frac{a}{n} + \frac{b}{n} = p + q
$$

> 참고: 두 사건이 동시에 일어날 수 있으면 겹치는 경우를 두 번 더하게 되므로 $p + q$를 그대로 쓸 수 없습니다. 이때는 해당하는 경우를 직접 세어 구합니다.
