---
title: 유리함수 y=k/(x-p)+q의 그래프
level: high
grade: 공통수학2
category: 함수와 그래프
summary: 유리함수 y = k/(x−p) + q의 그래프는 y = k/x의 그래프를 x축의 방향으로 p만큼, y축의 방향으로 q만큼 평행이동한 것으로 점근선은 x = p, y = q입니다.
formula: '\begin{aligned}&y = \frac{k}{x - p} + q\ (k \neq 0) \\ &\text{점근선: } x = p,\ y = q\end{aligned}'
formulas:
  - name: 평행이동한 유리함수
    tex: 'y = \frac{k}{x - p} + q'
    note: '$k \neq 0$. $y = \frac{k}{x}$를 $x$축 방향 $p$, $y$축 방향 $q$만큼 평행이동'
  - name: 정의역과 치역
    tex: '\{x \mid x \neq p\},\quad \{y \mid y \neq q\}'
  - name: 점근선
    tex: 'x = p,\quad y = q'
  - name: 대칭인 두 직선
    tex: 'y = (x - p) + q,\quad y = -(x - p) + q'
    note: '두 점근선의 교점 $(p, q)$를 지나고 기울기가 $\pm 1$인 직선'
figure: |
  size 260 230
  axes -1 5 -2 5
  point q1 2.3 4.833 -
  point q2 2.404 3.974 -
  point q3 2.508 3.467 -
  point q4 2.612 3.133 -
  point q5 2.717 2.895 -
  point q6 2.821 2.718 -
  point q7 2.925 2.581 -
  point q8 3.029 2.472 -
  point q9 3.133 2.382 -
  point q10 3.237 2.308 -
  point q11 3.342 2.245 -
  point q12 3.446 2.192 -
  point q13 3.55 2.145 -
  point q14 3.654 2.105 -
  point q15 3.758 2.069 -
  point q16 3.862 2.037 -
  point q17 3.967 2.008 -
  point q18 4.071 1.983 -
  point q19 4.175 1.96 -
  point q20 4.279 1.939 -
  point q21 4.383 1.92 -
  point q22 4.487 1.902 -
  point q23 4.592 1.886 -
  point q24 4.696 1.871 -
  point q25 4.8 1.857 -
  seg q1-q2 q2-q3 q3-q4 q4-q5 q5-q6 q6-q7 q7-q8 q8-q9
  seg q9-q10 q10-q11 q11-q12 q12-q13 q13-q14 q14-q15 q15-q16 q16-q17
  seg q17-q18 q18-q19 q19-q20 q20-q21 q21-q22 q22-q23 q23-q24 q24-q25
  point q26 -0.8 1.143 -
  point q27 -0.696 1.129 -
  point q28 -0.592 1.114 -
  point q29 -0.488 1.098 -
  point q30 -0.383 1.08 -
  point q31 -0.279 1.061 -
  point q32 -0.175 1.04 -
  point q33 -0.071 1.017 -
  point q34 0.033 0.992 -
  point q35 0.137 0.963 -
  point q36 0.242 0.931 -
  point q37 0.346 0.895 -
  point q38 0.45 0.855 -
  point q39 0.554 0.808 -
  point q40 0.658 0.755 -
  point q41 0.762 0.692 -
  point q42 0.867 0.618 -
  point q43 0.971 0.528 -
  point q44 1.075 0.419 -
  point q45 1.179 0.282 -
  point q46 1.283 0.105 -
  point q47 1.387 -0.133 -
  point q48 1.492 -0.467 -
  point q49 1.596 -0.974 -
  point q50 1.7 -1.833 -
  seg q26-q27 q27-q28 q28-q29 q29-q30 q30-q31 q31-q32 q32-q33 q33-q34
  seg q34-q35 q35-q36 q36-q37 q37-q38 q38-q39 q39-q40 q40-q41 q41-q42
  seg q42-q43 q43-q44 q44-q45 q45-q46 q46-q47 q47-q48 q48-q49 q49-q50
  point q51 2 -1.9 -
  point q52 2 4.9 -
  dash q51-q52
  point q53 -0.9 1.5 -
  point q54 4.9 1.5 -
  dash q53-q54
  point q55 2 1.5 - dot
  text 2.85 1.1 "(p, q)"
  text 2.75 -1.7 "x = p"
  text 4.6 1.1 "y = q"
  caption 점근선 x = p, y = q (k > 0)
points:
  - '그래프는 두 점근선의 교점 $(p, q)$에 대하여 대칭'
  - '그래프는 점 $(p, q)$를 지나고 기울기가 $\pm 1$인 두 직선에 대하여 대칭'
  - '$|k|$의 값이 서로 같은 유리함수의 그래프는 $p$, $q$의 값에 관계없이 평행이동이나 대칭이동으로 서로 겹쳐질 수 있음'
order: 2432
prerequisites: [high/rational-functions, high/translation]
---

## 왜 그럴까?

$y = \dfrac{k}{x}$에서 $x$ 대신 $x - p$, $y$ 대신 $y - q$를 대입하면 $y - q = \dfrac{k}{x - p}$, 즉 $y = \dfrac{k}{x - p} + q$입니다. 따라서 이 그래프는 $y = \dfrac{k}{x}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동한 것입니다.

평행이동하면 그래프의 모양은 그대로이고 모든 점과 직선이 함께 옮겨집니다.

- 점근선 $x = 0$, $y = 0$ → $x = p$, $y = q$
- 정의역 $x \neq 0$, 치역 $y \neq 0$ → $x \neq p$, $y \neq q$
- 대칭의 중심 원점 → 점 $(p, q)$
- 대칭인 직선 $y = x$, $y = -x$ → $y - q = x - p$, $y - q = -(x - p)$
