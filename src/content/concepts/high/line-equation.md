---
title: 직선의 방정식
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 직선은 기울기와 y절편, 한 점과 기울기, 서로 다른 두 점, x절편과 y절편 가운데 하나가 주어지면 정해지고, 그때의 방정식을 정리합니다.
formula: 'y - y_1 = m(x - x_1)'
formulas:
  - name: 기울기와 $y$절편이 주어진 직선
    tex: 'y = mx + n'
    note: '기울기 $m$, $y$절편 $n$'
  - name: 한 점과 기울기가 주어진 직선
    tex: 'y - y_1 = m(x - x_1)'
    note: '점 $(x_1, y_1)$을 지나고 기울기가 $m$'
  - name: 두 점을 지나는 직선
    tex: 'y - y_1 = \frac{y_2 - y_1}{x_2 - x_1}(x - x_1)'
    note: '두 점 $(x_1, y_1)$, $(x_2, y_2)$, $x_1 \neq x_2$'
  - name: 두 점을 지나는 직선 ($x_1 = x_2$)
    tex: 'x = x_1'
  - name: $x$절편과 $y$절편이 주어진 직선
    tex: '\frac{x}{a} + \frac{y}{b} = 1'
    note: '$x$절편 $a$, $y$절편 $b$ ($a \neq 0$, $b \neq 0$)'
  - name: 기울기와 각의 크기
    tex: 'm = \frac{(y\text{의 값의 증가량})}{(x\text{의 값의 증가량})} = \tan\theta'
    note: '$\theta$: 직선이 $x$축의 양의 방향과 이루는 각의 크기'
figure: |
  size 270 210
  axes -1.5 5.5 -0.8 4.5
  point X -0.5 0 - dot
  point E 1 0 -
  point A 1 1 - dot
  point B 4 3 - dot
  point R 4 1 -
  point L 5 3.667 -
  seg X-L
  dash A-R R-B
  angle E X A 1 "θ"
  text 0.85 1.5 "(x₁, y₁)"
  text 3.3 3.5 "(x₂, y₂)"
  text 2.5 0.65 "x₂ − x₁"
  text 4.75 2 "y₂ − y₁"
  caption 기울기 = (y₂ − y₁)/(x₂ − x₁) = tan θ
points:
  - '$y = mx + n$ 꼴을 직선의 방정식의 **표준형**이라 함'
  - '$x_1 = x_2$이면 두 점을 지나는 직선은 $y$축에 평행하여 직선 위 모든 점의 $x$좌표가 $x_1$'
order: 2008
prerequisites: [middle/linear-function-formula, middle/linear-function-slope, high/distance-formula]
---

## 유도 과정

**① 한 점과 기울기.** 구하는 직선을 $y = mx + n$이라 하면, 점 $(x_1, y_1)$을 지나므로 $y_1 = mx_1 + n$, 즉 $n = y_1 - mx_1$입니다. 이것을 대입하면

$$
\begin{aligned}
y &= mx + y_1 - mx_1 \\
y - y_1 &= m(x - x_1)
\end{aligned}
$$

**② 두 점.** $x_1 \neq x_2$이면 두 점을 지나는 직선의 기울기는 $\dfrac{y_2 - y_1}{x_2 - x_1}$이고, 이 직선은 점 $(x_1, y_1)$을 지나므로 ①에 넣으면 됩니다. $x_1 = x_2$이면 직선은 $y$축에 평행하므로 $x = x_1$입니다.

**③ $x$절편과 $y$절편.** 직선이 두 점 $(a, 0)$, $(0, b)$를 지나므로

$$
\begin{aligned}
y - 0 &= \frac{b - 0}{0 - a}(x - a) \\
\frac{b}{a}x + y &= b
\end{aligned}
$$

양변을 $b$로 나누면 $\dfrac{x}{a} + \dfrac{y}{b} = 1$입니다.

**④ 기울기와 $\tan\theta$.** $x$의 값이 1만큼 증가할 때 $y$의 값은 $m$만큼 증가하므로, 가로 1, 세로 $m$인 직각삼각형에서 $\tan\theta = \dfrac{m}{1} = m$입니다.
