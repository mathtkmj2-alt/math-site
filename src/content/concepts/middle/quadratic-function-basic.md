---
title: 이차함수 y = ax²의 그래프
level: middle
grade: 중3
category: 이차함수
summary: y = ax²의 그래프는 원점을 꼭짓점으로 하고 y축을 축으로 하는 포물선입니다. a의 부호가 볼록한 방향을, a의 절댓값이 그래프의 폭을 정합니다.
formula: '\begin{aligned}&y = ax^2 \quad (a \ne 0) \\ &\text{꼭짓점 } (0, 0),\quad \text{축 } x = 0\end{aligned}'
formulas:
  - name: '이차함수 $y = ax^2$'
    tex: 'y = ax^2'
    note: '$a \ne 0$'
  - name: 꼭짓점의 좌표
    tex: '(0, 0)'
  - name: 축의 방정식
    tex: 'x = 0 \ \ (y\text{축})'
  - name: '$x$축에 대칭인 그래프'
    tex: 'y = ax^2 \ \leftrightarrow\ y = -ax^2'
points:
  - '원점을 꼭짓점으로 하고 $y$축을 축으로 하는 포물선'
  - '$y = ax^2$과 $y = -ax^2$의 그래프는 $x$축에 서로 대칭'
  - '$a > 0$: $x < 0$에서 감소, $x > 0$에서 증가 / $a < 0$: $x < 0$에서 증가, $x > 0$에서 감소'
  - '그래프가 점 $(m, n)$을 지나면 $n = am^2$ (식에 $x = m$, $y = n$을 대입)'
order: 378
prerequisites: [middle/parabola-y-x-squared]
figure: |
  size 260 230
  axes -3.4 4.2 -3.9 4.3
  parabola 2 0 0 -1.2 1.2
  parabola 0.5 0 0 -2.6 2.6
  parabola -2 0 0 -1.3 1.3 dash
  text -1.25 3.35 "y=2x²"
  text 3.1 3.85 "y=½x²"
  text 2.1 -3.2 "y=−2x²"
---

## 개념

이차함수 $y = ax^2$ ($a \ne 0$)의 그래프는 $y = x^2$의 각 점의 $y$좌표를 $a$배 한 점들로 이루어진 포물선입니다.

1. 꼭짓점은 원점 $(0, 0)$, 축은 $y$축(축의 방정식 $x = 0$)입니다.
2. $a > 0$이면 아래로 볼록, $a < 0$이면 위로 볼록합니다.
3. $|a|$가 클수록 그래프의 폭이 좁아집니다($y$축에 가까워짐).
4. $y = ax^2$과 $y = -ax^2$의 그래프는 $x$축에 서로 대칭입니다.

```figure
size 260 210
caption 아래로 볼록(a > 0)과 위로 볼록(a < 0)
axes -3.6 3.6 -3.4 3.4
parabola 0.8 0 0 -2 2
parabola -0.8 0 0 -2 2
text 2.75 3 "a>0"
text 2.75 -3 "a<0"
```

## 왜 그럴까?

- **볼록한 방향**: 모든 $x$에 대해 $x^2 \ge 0$이므로 $a > 0$이면 $ax^2 \ge 0$, $a < 0$이면 $ax^2 \le 0$입니다. 그래서 $a > 0$이면 그래프가 $x$축 위쪽, $a < 0$이면 아래쪽에 놓입니다.
- **폭**: 같은 $x$에서 $|a|$가 클수록 $|y| = |a|x^2$이 커서 $y$축 가까이에서 빠르게 올라가므로 폭이 좁아집니다. 예를 들어 $x = 1$일 때 $y = 2x^2$은 2, $y = \frac{1}{2}x^2$은 $\frac{1}{2}$입니다.
- **$x$축 대칭**: 같은 $x$에서 $ax^2$과 $-ax^2$은 부호만 반대이므로 점 $(x, y)$와 $(x, -y)$가 짝을 이룹니다.
