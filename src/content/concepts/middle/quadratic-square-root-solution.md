---
title: 제곱근을 이용한 이차방정식의 풀이
level: middle
grade: 중3
category: 이차방정식
summary: x²=q 또는 (x−p)²=q 꼴의 이차방정식은 제곱근을 이용해 x=±√q, x=p±√q로 풉니다. q의 부호에 따라 근이 2개, 1개(중근), 없음으로 나뉩니다.
formula: '\begin{aligned}&x^2 = q \Rightarrow x = \pm\sqrt{q} \\ &(x-p)^2 = q \Rightarrow x = p \pm \sqrt{q} \\ &(q \ge 0)\end{aligned}'
formulas:
  - name: x²=q의 해
    tex: 'x^2 = q \Rightarrow x = \pm\sqrt{q}'
    note: '$q \ge 0$'
  - name: (x−p)²=q의 해
    tex: '(x-p)^2 = q \Rightarrow x = p \pm \sqrt{q}'
    note: '$q \ge 0$'
  - name: 근을 가질 조건
    tex: '(x-p)^2 = q \text{가 근을 가짐} \iff q \ge 0'
points:
  - '$x^2 = q$이면 $x$는 $q$의 제곱근, $(x-p)^2 = q$이면 $x - p$는 $q$의 제곱근'
  - '$ax^2 = q$ 꼴은 먼저 $x^2 = \dfrac{q}{a}$로 고침'
  - '$(x-p)^2 = q$에서 $q > 0$이면 **서로 다른 두 근** $x = p \pm \sqrt{q}$'
  - '$q = 0$이면 **중근** $x = p$ (근 1개)'
  - '$q < 0$이면 **근이 없음** (제곱해서 음수가 되는 실수는 없음)'
order: 356
prerequisites: [middle/quadratic-equation, middle/square-roots]
---

## 개념

$x^2 = q$ ($q \ge 0$)이면 $x$는 $q$의 제곱근이므로 $x = \pm\sqrt{q}$입니다.

$$
3x^2 - 15 = 0 \Rightarrow x^2 = 5 \Rightarrow x = \pm\sqrt{5}
$$

## 유도 과정 ((x−p)²=q의 해)

$x - p$를 한 문자로 보면 $x - p$는 $q$의 제곱근입니다.

$$
\begin{aligned}
(x - p)^2 &= q \\
x - p &= \pm\sqrt{q} \\
x &= p \pm \sqrt{q}
\end{aligned}
$$

예를 들어 $(x + 1)^2 = 12$이면 $x + 1 = \pm 2\sqrt{3}$이므로 $x = -1 \pm 2\sqrt{3}$입니다.

## 근의 개수

$(x - p)^2 = q$에서 좌변은 항상 0 이상입니다.

- $q > 0$: $x - p = \sqrt{q}$ 또는 $-\sqrt{q}$이므로 서로 다른 두 근
- $q = 0$: $x - p = 0$이므로 중근 $x = p$
- $q < 0$: 제곱해서 음수가 되는 실수가 없으므로 근이 없음

따라서 $(x-p)^2 = q$가 근을 가질 조건은 $q \ge 0$입니다.
