---
title: 절댓값 기호를 포함한 일차부등식
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 절댓값 기호를 포함한 일차부등식은 |x|<a ⇔ −a<x<a, |x|>a ⇔ x<−a 또는 x>a 같은 절댓값의 성질을 이용하거나, 절댓값 기호 안의 식의 값이 0이 되는 x를 기준으로 범위를 나누어 풉니다.
formula: '\begin{aligned}&|x| < a \iff -a < x < a \\ &|x| > a \iff x < -a\text{ 또는 }x > a \\ &a < |x| < b \iff -b < x < -a\text{ 또는 }a < x < b\end{aligned}'
formulas:
  - name: '$|x| < a$'
    tex: '|x| < a \iff -a < x < a'
    note: '$a > 0$'
  - name: '$|x| > a$'
    tex: '|x| > a \iff x < -a\text{ 또는 }x > a'
    note: '$a > 0$'
  - name: '$a < |x| < b$'
    tex: '\begin{aligned}&a < |x| < b \\ &\iff -b < x < -a\text{ 또는 }a < x < b\end{aligned}'
    note: '$0 < a < b$'
  - name: 절댓값의 정의 (구간 나누기)
    tex: '|x - a| = \begin{cases} x - a & (x \ge a) \\ -(x - a) & (x < a) \end{cases}'
  - name: '$|x - a| + |x - b| < c$ 꼴'
    tex: 'x < a,\quad a \le x < b,\quad x \ge b'
    note: '$a < b$, $c > 0$. 이 세 범위로 나누어 풂'
figure: |
  size 300 190
  point Z -6 0 -
  point A1 -3 0 -
  point A2 -1.13 0 -
  point A3 -0.87 0 -
  point A4 0.87 0 -
  point A5 1.13 0 -
  point A6 3 0 -
  seg A1-A2 A3-A4 A5-A6
  thick A3-A4
  point Ma -1 0 s "−a"
  circle Ma 0.13
  point Mb 1 0 s "a"
  circle Mb 0.13
  text -4.5 0 "|x| < a"
  point B1 -3 -1.4 -
  point B2 -1.13 -1.4 -
  point B3 -0.87 -1.4 -
  point B4 0.87 -1.4 -
  point B5 1.13 -1.4 -
  point B6 3 -1.4 -
  seg B1-B2 B3-B4 B5-B6
  thick B1-B2 B5-B6
  point Mc -1 -1.4 s "−a"
  circle Mc 0.13
  point Md 1 -1.4 s "a"
  circle Md 0.13
  text -4.5 -1.4 "|x| > a"
  point C1 -3 -2.8 -
  point C2 -2.33 -2.8 -
  point C3 -2.07 -2.8 -
  point C4 -1.13 -2.8 -
  point C5 -0.87 -2.8 -
  point C6 0.87 -2.8 -
  point C7 1.13 -2.8 -
  point C8 2.07 -2.8 -
  point C9 2.33 -2.8 -
  point C10 3 -2.8 -
  seg C1-C2 C3-C4 C5-C6 C7-C8 C9-C10
  thick C3-C4 C7-C8
  point Me -2.2 -2.8 s "−b"
  circle Me 0.13
  point Mf -1 -2.8 s "−a"
  circle Mf 0.13
  point Mg 1 -2.8 s "a"
  circle Mg 0.13
  point Mh 2.2 -2.8 s "b"
  circle Mh 0.13
  text -4.5 -2.8 "a < |x| < b"
  caption 절댓값의 성질 (0 < a < b)
points:
  - '**방법 1. 절댓값의 성질**: $|x|$는 원점으로부터의 거리. 위 세 성질에서 $x$ 대신 일차식을 넣어 풂. 예) $|x - 1| < 2 \iff -2 < x - 1 < 2$'
  - '**방법 2. 구간 나누기**: (i) 절댓값 기호 안의 식의 값이 $0$이 되는 $x$의 값을 기준으로 범위를 나눔 (ii) 각 범위에서 절댓값 기호를 없앤 뒤 해를 구함 (iii) (ii)에서 구한 해를 합침'
  - '각 범위에서 구한 해는 **그 범위에 속하는 것만** 택함'
  - '절댓값 기호가 2개인 $|x - a| + |x - b| < c$ ($a < b$)는 $x = a$, $x = b$를 기준으로 세 범위로 나눔'
order: 1224
prerequisites: [high/linear-inequality-systems, middle/absolute-value]
---

## 개념

절댓값 기호가 있으면 식의 부호에 따라 모양이 달라집니다. 그래서 거리의 뜻을 이용해 바로 풀거나, 절댓값 기호 안의 식이 $0$ 이상인 범위와 음수인 범위로 나누어 풉니다.

## 왜 그럴까?

$|x|$는 수직선에서 원점과 $x$ 사이의 거리입니다.

- $|x| < a$: 원점으로부터의 거리가 $a$보다 작은 점이므로 $-a$와 $a$ 사이, 즉 $-a < x < a$
- $|x| > a$: 거리가 $a$보다 큰 점이므로 $-a$의 왼쪽 또는 $a$의 오른쪽, 즉 $x < -a$ 또는 $x > a$
- $a < |x| < b$: 거리가 $a$보다 크고 $b$보다 작으므로 $-b < x < -a$ 또는 $a < x < b$

**구간 나누기.** $x \ge a$이면 $x - a \ge 0$이므로 $|x - a| = x - a$, $x < a$이면 $|x - a| = -(x - a)$입니다. 각 범위 안에서는 절댓값 기호가 없는 일차부등식이 되므로 풀 수 있지만, 그 범위를 가정하고 푼 것이므로 범위와의 공통부분만 답이 됩니다.
