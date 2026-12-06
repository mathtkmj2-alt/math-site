---
title: 이차함수의 식 구하기 (세 점이나 x절편이 주어질 때)
level: middle
grade: 중3
category: 이차함수
summary: 그래프가 지나는 세 점이 주어지면 y = ax² + bx + c로 놓고, x축과 만나는 두 점 (m, 0), (n, 0)이 주어지면 y = a(x − m)(x − n)으로 놓아 식을 구합니다.
formula: '\begin{aligned}&\text{세 점} \Rightarrow y = ax^2 + bx + c \\ &x\text{절편 } m, n \Rightarrow y = a(x-m)(x-n)\end{aligned}'
formulas:
  - name: '그래프 위의 세 점이 주어질 때'
    tex: 'y = ax^2 + bx + c'
    note: '세 점의 좌표를 대입해 $a$, $b$, $c$에 대한 연립방정식을 풂'
  - name: '$x$축과의 두 교점 $(m, 0)$, $(n, 0)$과 다른 한 점이 주어질 때'
    tex: 'y = a(x-m)(x-n)'
    note: '다른 한 점의 좌표를 대입해 $a$를 구함'
  - name: '$x$절편이 $m$, $n$일 때 축의 방정식'
    tex: 'x = \frac{m + n}{2}'
points:
  - '세 점 중 $(0, c)$꼴($y$축 위의 점)이 있으면 $c$를 먼저 얻어 계산이 쉬워짐'
  - '$x$절편이 $m$, $n$ → $x = m$, $x = n$일 때 $y = 0$이므로 $a(x-m)(x-n)$ 꼴'
  - '**식 놓는 법 정리**: 꼭짓점·축 → $y = a(x-p)^2 + q$ / 세 점 → $y = ax^2 + bx + c$ / $x$절편 → $y = a(x-m)(x-n)$'
order: 398
prerequisites: [middle/quadratic-function-from-vertex, middle/quadratic-graph-intercepts]
figure: |
  size 260 200
  axes -1 7.6 -2.6 2.6
  parabola 0.5 3 -2 0.3 5.7
  point M 1 0 - dot
  point N 5 0 - dot
  point P 5.4 0.88 - dot
  text 2.4 -0.5 "(m, 0)"
  text 5.9 -0.45 "(n, 0)"
  text 6.55 0.88 "(k, l)"
  text 3 2.3 "y=a(x−m)(x−n)"
---

## 개념

**③ 그래프 위의 서로 다른 세 점**

1. $y = ax^2 + bx + c$로 놓습니다. (모르는 수 $a$, $b$, $c$)
2. 세 점의 좌표를 각각 대입해 얻은 세 식을 연립하여 풉니다.

**④ $x$축과 만나는 두 점 $(m, 0)$, $(n, 0)$과 다른 한 점**

1. $y = a(x-m)(x-n)$으로 놓습니다. (모르는 수 $a$)
2. 다른 한 점의 좌표를 대입해 $a$를 구합니다.

## 유도 과정

**③의 예** — 세 점 $(0, 3)$, $(1, 0)$, $(-1, 4)$를 지나는 포물선:

$$
\begin{aligned}
&(0, 3) \text{ 대입: } c = 3 \\
&(1, 0) \text{ 대입: } a + b + 3 = 0 \\
&(-1, 4) \text{ 대입: } a - b + 3 = 4
\end{aligned}
$$

아래 두 식을 더하면 $2a + 6 = 4$이므로 $a = -1$, $b = -2$입니다.

$$
y = -x^2 - 2x + 3
$$

**④의 예** — $x$축과 $(-2, 0)$, $(1, 0)$에서 만나고 점 $(0, 4)$를 지나는 포물선:

$$
\begin{aligned}
&y = a(x + 2)(x - 1) \text{에 } (0, 4) \text{ 대입} \\
&4 = -2a \quad \therefore\ a = -2
\end{aligned}
$$

$$
y = -2(x + 2)(x - 1) = -2x^2 - 2x + 4
$$

**④의 식이 되는 이유**: $x = m$, $x = n$에서 $y = 0$이므로 $ax^2 + bx + c = 0$의 두 해가 $m$, $n$입니다. 따라서 $ax^2 + bx + c = a(x - m)(x - n)$으로 인수분해됩니다.
