---
title: 이차함수 y = a(x − p)² + q의 그래프
level: middle
grade: 중3
category: 이차함수
summary: y = a(x − p)² + q의 그래프는 y = ax²의 그래프를 x축의 방향으로 p만큼, y축의 방향으로 q만큼 평행이동한 포물선이고, 꼭짓점은 (p, q), 축의 방정식은 x = p입니다.
formula: '\begin{aligned}&y = a(x-p)^2 + q \\ &\text{꼭짓점 } (p, q),\ \ \text{축 } x = p\end{aligned}'
formulas:
  - name: '$y = ax^2$의 평행이동'
    tex: 'y = ax^2 \ \Rightarrow\ y = a(x-p)^2 + q'
    note: '$x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼'
  - name: 꼭짓점의 좌표
    tex: '(p, q)'
  - name: 축의 방정식
    tex: 'x = p'
  - name: '평행이동한 그래프의 식 (일반 규칙)'
    tex: 'x \to x - p,\ \ y \to y - q'
    note: '$y = ax^2$에서 $x$ 대신 $x - p$, $y$ 대신 $y - q$를 넣으면 $y - q = a(x-p)^2$'
points:
  - '모양(볼록한 방향)과 폭은 $y = ax^2$과 같음 → $a$가 같은 이차함수의 그래프는 평행이동하면 완전히 포개어짐'
  - '꼭짓점·축 정리: $y = ax^2$ → $(0, 0)$, $x = 0$ / $y = ax^2 + q$ → $(0, q)$, $x = 0$'
  - '$y = a(x-p)^2$ → $(p, 0)$, $x = p$ / $y = a(x-p)^2 + q$ → $(p, q)$, $x = p$'
  - '$a > 0$이면 $x < p$에서 감소, $x > p$에서 증가 / $a < 0$이면 $x < p$에서 증가, $x > p$에서 감소'
  - '**그리는 순서**: 꼭짓점 $(p, q)$를 찍고, $a$의 부호로 볼록한 방향을 정한 뒤, $y$축과 만나는 점 $(0,\ ap^2 + q)$를 지나게 그림'
order: 584
prerequisites: [middle/quadratic-graph-x-shift, middle/quadratic-graph-y-shift]
figure: |
  size 280 220
  caption 점선 y = ½x², 실선 y = ½(x − 3)² − 2
  axes -3.3 7.2 -2.9 4.6
  parabola 0.5 0 0 -2.8 2.8 dash
  parabola 0.5 3 -2 -0.2 6.2
  point A 3 4.4 -
  point B 3 -2 -
  dash A-B
  point V 3 -2 s dot "(3, −2)"
  text 3.65 4.4 "x=3"
  text -2.6 4.3 "y=½x²"
---

## 개념

이차함수 $y = a(x-p)^2 + q$의 그래프는 $y = ax^2$의 그래프를

- $x$축의 방향으로 $p$만큼,
- $y$축의 방향으로 $q$만큼

**평행이동**한 포물선입니다.

- 꼭짓점의 좌표: $(p, q)$
- 축의 방정식: $x = p$
- 모양과 폭: $y = ax^2$과 같음

위 그림은 $y = \frac{1}{2}x^2$(점선)을 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 $y = \frac{1}{2}(x-3)^2 - 2$의 그래프입니다. 두 방향의 이동은 어느 것을 먼저 해도 결과가 같습니다.

$$
\begin{aligned}
&y = ax^2 \xrightarrow{\ x\text{축 방향 } p\ } y = a(x-p)^2 \\
&\xrightarrow{\ y\text{축 방향 } q\ } y = a(x-p)^2 + q
\end{aligned}
$$

## 유도 과정

**1단계.** $y = ax^2$을 $x$축의 방향으로 $p$만큼 옮기면 $y = a(x-p)^2$이고, 꼭짓점은 $(p, 0)$입니다. ([이차함수 y = a(x − p)²의 그래프](../quadratic-graph-x-shift/))

**2단계.** 이것을 $y$축의 방향으로 $q$만큼 옮기면 모든 $y$의 값이 $q$만큼 커져 $y = a(x-p)^2 + q$이고, 꼭짓점은 $(p, q)$입니다. ([이차함수 y = ax² + q의 그래프](../quadratic-graph-y-shift/))

**일반 규칙.** 점 $(x, y)$를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 옮긴 점을 $(X, Y)$라 하면 $x = X - p$, $y = Y - q$입니다. 이것을 $y = ax^2$에 넣으면

$$
Y - q = a(X - p)^2
$$

이므로, 식에서 $x$ 대신 $x - p$, $y$ 대신 $y - q$를 넣으면 평행이동한 그래프의 식이 됩니다.

> 참고: $a > 0$이면 $x = p$에서 가장 작은 값 $q$, $a < 0$이면 가장 큰 값 $q$를 가집니다. 최댓값·최솟값은 고등학교에서 [이차함수의 최대·최소](../../high/quadratic-extrema/)로 배웁니다.
