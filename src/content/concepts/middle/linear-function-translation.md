---
title: 일차함수의 그래프의 평행이동
level: middle
grade: 중2
category: 일차함수
summary: 일차함수 y = ax + b의 그래프는 y = ax의 그래프를 y축의 방향으로 b만큼 평행이동한 직선입니다.
formula: '\begin{aligned}&y = ax \xrightarrow{\ y\text{축 방향 } b\ } y = ax + b \\ &y = ax + b \xrightarrow{\ y\text{축 방향 } m\ } y = ax + b + m\end{aligned}'
formulas:
  - name: '$y = ax$를 $y$축의 방향으로 $b$만큼 평행이동'
    tex: 'y = ax + b'
  - name: '$y = ax + b$를 $y$축의 방향으로 $m$만큼 평행이동'
    tex: 'y = ax + b + m'
points:
  - '**평행이동**: 한 도형을 일정한 방향으로 일정한 거리만큼 옮기는 것'
  - '$b > 0$이면 $y = ax$의 그래프를 $y$축의 **양의 방향**(위)으로 $b$만큼 평행이동'
  - '$b < 0$이면 $y = ax$의 그래프를 $y$축의 **음의 방향**(아래)으로 $|b|$만큼 평행이동'
  - '**그래프 그리기**: ① $y = ax$의 그래프를 그림 ② 그것을 $y$축의 방향으로 $b$만큼 평행이동'
order: 382
prerequisites: [middle/linear-function]
figure: |
  size 260 250
  axes -3.2 3.8 -3.9 4.4
  point A1 -3.2 -3.2 -
  point A2 3 3 -
  text 3.4 2.45 "y=x"
  dash A1-A2
  point B1 -3.2 -1.2 -
  point B2 2 4 -
  text 2.9 3.75 "y=x+2"
  seg B1-B2
  point C1 -0.9 -3.9 -
  point C2 2.4 -0.6 -
  text 2.5 -1.6 "y=x−3"
  seg C1-C2
  point Q 0 2 nw dot "2"
  point R 0 -3 w dot "−3"
---

## 개념

일차함수 $y = ax + b$의 그래프는 일차함수 $y = ax$의 그래프를 **$y$축의 방향으로 $b$만큼 평행이동**한 직선입니다. 위 그림에서 $y = x + 2$는 $y = x$(점선)를 위로 $2$만큼, $y = x - 3$은 아래로 $3$만큼 옮긴 직선입니다.

## 왜 그럴까?

같은 $x$에서 $y = ax + b$의 값은 $y = ax$의 값보다 항상 $b$만큼 큽니다.

| $x$ | $-1$ | $0$ | $1$ | $2$ |
|---|---|---|---|---|
| $y = x$ | $-1$ | $0$ | $1$ | $2$ |
| $y = x + 2$ | $1$ | $2$ | $3$ | $4$ |

그래서 $y = ax$ 위의 모든 점 $(x, y)$가 $(x, y + b)$로 옮겨집니다. $x$좌표는 그대로이고 $y$좌표만 $b$만큼 바뀌므로 $y$축 방향의 평행이동입니다.

같은 이유로 $y = ax + b$의 그래프를 다시 $y$축의 방향으로 $m$만큼 평행이동하면 $y$의 값이 $m$만큼 더 커지므로 $y = ax + b + m$입니다.
