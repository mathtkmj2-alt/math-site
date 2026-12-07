---
title: 무리함수 y=√a(x-p)+q의 그래프
level: high
grade: 공통수학2
category: 함수와 그래프
summary: 무리함수 y = √a(x−p) + q의 그래프는 y = √ax의 그래프를 x축의 방향으로 p만큼, y축의 방향으로 q만큼 평행이동한 것으로 점 (p, q)에서 시작합니다. y = √(ax+b) + c는 근호 안을 a로 묶어 이 꼴로 바꿉니다.
formula: '\begin{aligned}&y = \sqrt{a(x - p)} + q\ (a \neq 0) \\ &\sqrt{ax + b} + c = \sqrt{a\left(x + \frac{b}{a}\right)} + c\end{aligned}'
formulas:
  - name: 평행이동한 무리함수
    tex: 'y = \sqrt{a(x - p)} + q'
    note: '$a \neq 0$. $y = \sqrt{ax}$를 $x$축 방향 $p$, $y$축 방향 $q$만큼 평행이동'
  - name: '$a > 0$일 때 정의역과 치역'
    tex: '\{x \mid x \ge p\},\quad \{y \mid y \ge q\}'
  - name: '$a < 0$일 때 정의역과 치역'
    tex: '\{x \mid x \le p\},\quad \{y \mid y \ge q\}'
  - name: '$y = \sqrt{ax + b} + c$의 변형'
    tex: '\sqrt{ax + b} + c = \sqrt{a\left(x + \frac{b}{a}\right)} + c'
    note: '$y = \sqrt{ax}$를 $x$축 방향 $-\frac{b}{a}$, $y$축 방향 $c$만큼 평행이동'
figure: |
  size 260 200
  axes -0.6 5.6 -0.6 3.6
  point q1 1.5 1 -
  point q2 1.633 1.365 -
  point q3 1.767 1.516 -
  point q4 1.9 1.632 -
  point q5 2.033 1.73 -
  point q6 2.167 1.816 -
  point q7 2.3 1.894 -
  point q8 2.433 1.966 -
  point q9 2.567 2.033 -
  point q10 2.7 2.095 -
  point q11 2.833 2.155 -
  point q12 2.967 2.211 -
  point q13 3.1 2.265 -
  point q14 3.233 2.317 -
  point q15 3.367 2.366 -
  point q16 3.5 2.414 -
  point q17 3.633 2.461 -
  point q18 3.767 2.506 -
  point q19 3.9 2.549 -
  point q20 4.033 2.592 -
  point q21 4.167 2.633 -
  point q22 4.3 2.673 -
  point q23 4.433 2.713 -
  point q24 4.567 2.751 -
  point q25 4.7 2.789 -
  point q26 4.833 2.826 -
  point q27 4.967 2.862 -
  point q28 5.1 2.897 -
  point q29 5.233 2.932 -
  point q30 5.367 2.966 -
  point q31 5.5 3 -
  seg q1-q2 q2-q3 q3-q4 q4-q5 q5-q6 q6-q7 q7-q8 q8-q9
  seg q9-q10 q10-q11 q11-q12 q12-q13 q13-q14 q14-q15 q15-q16 q16-q17
  seg q17-q18 q18-q19 q19-q20 q20-q21 q21-q22 q22-q23 q23-q24 q24-q25
  seg q25-q26 q26-q27 q27-q28 q28-q29 q29-q30 q30-q31
  point q32 0 0 -
  point q33 0.1 0.316 -
  point q34 0.4 0.632 -
  point q35 1 1 -
  point q36 2 1.414 -
  point q37 3 1.732 -
  point q38 4 2 -
  dash q32-q33 q33-q34 q34-q35 q35-q36 q36-q37 q37-q38
  point q39 1.5 1 - dot
  point q40 1.5 0 -
  dash q40-q39
  point q41 0 1 -
  dash q41-q39
  text 1.5 -0.3 "p"
  text -0.25 1 "q"
  text 2.15 0.68 "(p, q)"
  text 4.6 3.35 "y=√a(x−p)+q"
  text 4.7 1.7 "y=√ax"
  caption a > 0일 때 시작점 (p, q)에서 오른쪽 위로
points:
  - '점 $(p, q)$가 그래프의 **시작점**'
  - '$y = -\sqrt{a(x - p)} + q$의 치역은 $\{y \mid y \le q\}$ (정의역은 위와 같음)'
  - '$y = \pm\sqrt{ax + b} + c$는 $y = \pm\sqrt{a\left(x + \frac{b}{a}\right)} + c$로 변형한 뒤, 시작점 $\left(-\frac{b}{a}, c\right)$에서 $a$의 부호에 따라 지나는 방향을 찾아 그림'
order: 2440
prerequisites: [high/irrational-functions, high/translation]
---

## 왜 그럴까?

$y = \sqrt{ax}$에서 $x$ 대신 $x - p$, $y$ 대신 $y - q$를 대입하면 $y = \sqrt{a(x - p)} + q$이므로, 이 그래프는 $y = \sqrt{ax}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동한 것입니다. $y = \sqrt{ax}$의 시작점 원점이 점 $(p, q)$로 옮겨집니다.

정의역과 치역은 식에서 직접 확인할 수 있습니다. $a > 0$이면

$$
\begin{aligned}
a(x - p) \ge 0 &\Rightarrow x \ge p \\
\sqrt{a(x - p)} \ge 0 &\Rightarrow y \ge q
\end{aligned}
$$

입니다. $a < 0$이면 $x - p \le 0$이므로 $x \le p$입니다.

$y = \sqrt{ax + b} + c$는 $ax + b = a\left(x + \dfrac{b}{a}\right)$이므로 $p = -\dfrac{b}{a}$, $q = c$인 경우입니다. 예를 들어 $y = \sqrt{3x - 6} + 1 = \sqrt{3(x - 2)} + 1$의 시작점은 $(2, 1)$입니다.
