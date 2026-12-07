---
title: 네 점이 한 원 위에 있을 조건
level: middle
grade: 중3
category: 원의 성질
summary: 선분 AB에 대하여 두 점 C, D가 같은 쪽에 있을 때 ∠ACB = ∠ADB이면 네 점 A, B, C, D는 한 원 위에 있습니다. 원주각의 성질의 역입니다.
formula: '\angle\text{ACB} = \angle\text{ADB} \Rightarrow \text{A, B, C, D는 한 원 위에 있음}'
formulas:
  - name: 네 점이 한 원 위에 있을 조건
    tex: '\angle\text{ACB} = \angle\text{ADB}'
    note: '두 점 C, D가 직선 AB에 대하여 같은 쪽에 있을 때'
figure: |
  size 230 230
  point O 0 0 -
  circle O 2 dash
  point A -1.732 -1.000 sw
  point B 1.732 -1.000 se
  point C -0.684 1.879 n
  point D 0.684 1.879 n
  seg A-B A-C B-C A-D B-D
  angle A C B 1
  angle A D B 1
  caption ∠ACB = ∠ADB이면 네 점은 한 원 위에 있다
points:
  - '네 점 A, B, C, D가 한 원 위에 있으면 $\angle\text{ACB} = \angle\text{ADB}$ (원주각의 성질)'
  - '거꾸로 $\angle\text{ACB} = \angle\text{ADB}$이면 네 점은 한 원 위에 있음'
order: 663
prerequisites: [middle/inscribed-angle-properties]
---

## 왜 그럴까?

세 점 A, B, C를 지나는 원을 그리고, 점 D가 직선 AB에 대하여 C와 같은 쪽에 있다고 합니다. D의 위치를 세 경우로 나누어 봅니다.

**D가 원의 내부에 있을 때.** 반직선 AD가 원과 만나는 점을 E라 하면, $\angle\text{ADB}$는 $\triangle\text{DEB}$의 외각이므로

$$
\begin{aligned}
\angle\text{ADB} &= \angle\text{DEB} + \angle\text{EBD} \\
&= \angle\text{ACB} + \angle\text{EBD} > \angle\text{ACB}
\end{aligned}
$$

**D가 원 위에 있을 때.** 같은 호 AB에 대한 원주각이므로 $\angle\text{ADB} = \angle\text{ACB}$입니다.

**D가 원의 외부에 있을 때.** 선분 AD가 원과 만나는 점을 E라 하면, $\angle\text{AEB}$는 $\triangle\text{EDB}$의 외각이므로

$$
\begin{aligned}
\angle\text{ADB} &= \angle\text{AEB} - \angle\text{DBE} \\
&= \angle\text{ACB} - \angle\text{DBE} < \angle\text{ACB}
\end{aligned}
$$

따라서 $\angle\text{ACB} = \angle\text{ADB}$가 되는 것은 D가 원 위에 있을 때뿐입니다.
