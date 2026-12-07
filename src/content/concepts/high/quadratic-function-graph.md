---
title: 이차함수의 그래프
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 이차함수 y=a(x−p)²+q의 그래프는 y=ax²의 그래프를 x축 방향으로 p만큼, y축 방향으로 q만큼 평행이동한 포물선으로, 꼭짓점은 (p, q), 축은 x=p입니다. y=ax²+bx+c는 이 꼴로 바꾸어 꼭짓점과 축을 구합니다.
formula: '\begin{aligned}&y = ax^2 + bx + c \\ &= a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a}\end{aligned}'
formulas:
  - name: '$y = ax^2$의 그래프'
    tex: '\text{꼭짓점 } (0, 0),\ \ \text{축 } x = 0'
  - name: '표준형 $y = a(x-p)^2 + q$의 그래프'
    tex: '\text{꼭짓점 } (p, q),\ \ \text{축 } x = p'
  - name: '일반형 $y = ax^2 + bx + c$의 꼭짓점'
    tex: '\left(-\frac{b}{2a},\ -\frac{b^2 - 4ac}{4a}\right)'
  - name: 일반형의 축의 방정식
    tex: 'x = -\frac{b}{2a}'
  - name: '일반형의 $y$축과의 교점'
    tex: '(0, c)'
figure: |
  size 260 230
  axes -2.8 5 -1.8 5
  parabola 1 0 0 -2.1 2.1 dash
  parabola 1 2 -1 -0.2 4.2
  point V 2 -1 - dot
  text 2.75 -1.25 "(p, q)"
  point P 2 -1.6 -
  point Q 2 4.6 -
  dash P-Q
  text 3.15 4.4 "x = p"
  caption 점선 y = ax²을 평행이동한 y = a(x − p)² + q
points:
  - '모든 이차함수는 $a \neq 0$'
  - '$a > 0$이면 아래로 볼록, $a < 0$이면 위로 볼록'
  - '$|a|$의 값이 클수록 그래프의 폭이 좁아짐($y$축에 가까워짐)'
  - '$y = ax^2$과 $y = -ax^2$의 그래프는 $x$축에 대하여 대칭'
  - '$y = a(x-p)^2 + q$의 그래프는 $y = ax^2$의 그래프를 $x$축 방향으로 $p$만큼, $y$축 방향으로 $q$만큼 평행이동한 것'
order: 1132
prerequisites: [middle/quadratic-general-form-graph]
---

## 일반형을 표준형으로

$y = ax^2 + bx + c$에서 $x$항까지 $a$로 묶고 완전제곱식을 만듭니다.

$$
\begin{aligned}
y &= a\left(x^2 + \frac{b}{a}x\right) + c \\
&= a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a} + c \\
&= a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a}
\end{aligned}
$$

따라서 $y = ax^2 + bx + c$의 그래프는 $y = ax^2$의 그래프를 $x$축 방향으로 $-\dfrac{b}{2a}$만큼, $y$축 방향으로 $-\dfrac{b^2 - 4ac}{4a}$만큼 평행이동한 것입니다. $x = 0$을 넣으면 $y = c$이므로 $y$축과 점 $(0, c)$에서 만납니다.
