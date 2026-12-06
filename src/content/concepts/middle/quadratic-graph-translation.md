---
title: 이차함수의 그래프의 평행이동
level: middle
grade: 중3
category: 이차함수
summary: y = a(x − p)² + q의 그래프를 x축의 방향으로 m만큼, y축의 방향으로 n만큼 평행이동하면 y = a(x − p − m)² + q + n이 되고, 꼭짓점은 (p + m, q + n)으로 옮겨집니다.
formula: '\begin{aligned}&y = a(x-p)^2 + q \\ &\Rightarrow\ y = a(x-p-m)^2 + q + n\end{aligned}'
formulas:
  - name: '평행이동한 그래프의 식'
    tex: 'y = a(x-p-m)^2 + q + n'
    note: '$y = a(x-p)^2 + q$를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동'
  - name: 꼭짓점의 이동
    tex: '(p, q) \ \Rightarrow\ (p + m,\ q + n)'
  - name: 식 바꾸는 규칙
    tex: 'x \to x - m,\ \ y \to y - n'
points:
  - '평행이동해도 $x^2$의 계수 $a$는 그대로 → 그래프의 모양과 폭이 같음'
  - '**꼭짓점만 옮겨서** 식을 세우면 편함: 새 꼭짓점 $(p + m,\ q + n)$으로 $y = a\{x - (p+m)\}^2 + (q + n)$'
  - '$y = ax^2 + bx + c$ 꼴이면 먼저 $y = a(x-p)^2 + q$ 꼴로 바꾼 뒤 평행이동'
order: 388
prerequisites: [middle/quadratic-function-vertex]
figure: |
  size 280 230
  axes -3.8 6.6 -4.6 3.6
  parabola -1 -1 2 -3 1 dash
  parabola -1 2 -1 0.2 3.8
  point P -1 2 n dot "(p, q)"
  point Q 2 -1 - dot
  point S -1 -1 -
  dash P-S S-Q
  text 4.15 -0.4 "(p+m, q+n)"
  text 0.5 -1.4 "m"
  text -1.4 0.5 "n"
---

## 개념

$y = a(x-p)^2 + q$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동한 그래프의 식은

$$
y = a(x - p - m)^2 + q + n
$$

이고, 꼭짓점은 $(p, q)$에서 $(p + m,\ q + n)$으로 옮겨집니다. $a$는 바뀌지 않습니다.

위 그림은 꼭짓점이 $(-1, 2)$인 $y = -(x+1)^2 + 2$(점선)를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 것입니다. 꼭짓점은 $(2, -1)$이 되고 식은 $y = -(x-2)^2 - 1$입니다.

## 유도 과정

점 $(x, y)$를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 옮긴 점을 $(X, Y)$라 하면

$$
X = x + m,\quad Y = y + n
$$

즉 $x = X - m$, $y = Y - n$입니다. 이것을 $y = a(x-p)^2 + q$에 넣으면

$$
\begin{aligned}
Y - n &= a(X - m - p)^2 + q \\
Y &= a(X - p - m)^2 + q + n
\end{aligned}
$$

이므로, 원래 식에서 $x$ 대신 $x - m$, $y$ 대신 $y - n$을 넣으면 됩니다.

꼭짓점으로 확인하면, 꼭짓점 $(p, q)$는 $(p + m,\ q + n)$으로 옮겨지고 $a$는 그대로이므로 새 그래프의 식은 $y = a\{x - (p + m)\}^2 + q + n$으로 같습니다.

> 참고: 고등학교에서는 다른 도형의 평행이동도 같은 규칙으로 다룹니다. [평행이동](../../high/translation/)
