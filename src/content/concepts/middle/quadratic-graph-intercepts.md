---
title: 이차함수의 그래프와 x축·y축의 교점
level: middle
grade: 중3
category: 이차함수
summary: y = ax² + bx + c의 그래프가 x축과 만나는 점의 x좌표는 이차방정식 ax² + bx + c = 0의 해이고, y축과 만나는 점은 (0, c)입니다.
formula: '\begin{aligned}&x\text{축과의 교점: } ax^2 + bx + c = 0 \text{의 해} \\ &y\text{축과의 교점: } (0, c)\end{aligned}'
formulas:
  - name: '$x$축과 만나는 점 ($x$절편)'
    tex: 'ax^2 + bx + c = 0 \text{의 해}'
    note: '$y = 0$을 대입. 해가 $x = m$, $x = n$이면 교점은 $(m, 0)$, $(n, 0)$'
  - name: '$y$축과 만나는 점 ($y$절편)'
    tex: '(0, c)'
    note: '$x = 0$을 대입'
  - name: '$x$축과의 두 교점과 축'
    tex: 'x = \frac{m + n}{2}'
    note: '두 교점 $(m, 0)$, $(n, 0)$은 축에 대칭이므로 축은 두 교점의 한가운데'
points:
  - '**$x$절편**: 그래프가 $x$축과 만나는 점의 $x$좌표 / **$y$절편**: $y$축과 만나는 점의 $y$좌표'
  - '$x$축과의 교점의 개수 = 이차방정식 $ax^2 + bx + c = 0$의 서로 다른 해의 개수'
  - '해가 2개 → $x$축과 두 점에서 만남 / 중근 → 한 점에서 만남(꼭짓점이 $x$축 위) / 해 없음 → 만나지 않음'
  - '근의 개수는 $b^2 - 4ac$의 부호로 판단: 양수 2개, 0이면 1개(중근), 음수 0개'
order: 592
prerequisites: [middle/quadratic-general-form-graph, middle/quadratic-factoring-solution, middle/quadratic-formula]
figure: |
  size 260 240
  caption y = x² − 2x − 3
  axes -2.6 5.6 -4.8 4.6
  parabola 1 1 -4 -1.8 3.8
  point A -1 0 - dot
  point B 3 0 - dot
  point C 0 -3 - dot
  text -2.35 0.4 "(−1, 0)"
  text 4.2 -0.45 "(3, 0)"
  text -1.35 -3.25 "(0, −3)"
---

## 개념

이차함수 $y = ax^2 + bx + c$의 그래프에서

- **$x$축과 만나는 점**: $x$축 위의 점은 $y$좌표가 0이므로 $y = 0$을 넣은 이차방정식 $ax^2 + bx + c = 0$의 해가 교점의 $x$좌표입니다.
- **$y$축과 만나는 점**: $y$축 위의 점은 $x$좌표가 0이므로 $x = 0$을 넣으면 $y = c$, 교점은 $(0, c)$입니다.

위 그림은 $y = x^2 - 2x - 3$의 그래프입니다.

$$
\begin{aligned}
&x^2 - 2x - 3 = 0 \\
&(x + 1)(x - 3) = 0 \\
&x = -1 \ \text{또는}\ x = 3
\end{aligned}
$$

이므로 $x$축과 $(-1, 0)$, $(3, 0)$에서 만나고, $y$축과는 $(0, -3)$에서 만납니다. 축은 두 교점의 한가운데인 $x = \frac{-1 + 3}{2} = 1$입니다.

## 왜 그럴까?

**교점의 개수**: 그래프와 $x$축의 교점은 방정식 $ax^2 + bx + c = 0$의 실수인 해와 하나씩 짝을 이루므로, 교점의 개수는 서로 다른 해의 개수와 같습니다. 해가 중근이면 꼭짓점이 $x$축 위에 있어 $x$축에 닿기만 합니다.

**축이 두 교점의 한가운데인 이유**: 포물선은 축에 대칭이므로 $x$축 위의 두 교점도 축에 대칭입니다. 따라서 축은 두 점 $(m, 0)$, $(n, 0)$의 가운데인 $x = \frac{m + n}{2}$입니다.

> 참고: 고등학교에서는 판별식으로 그래프와 $x$축의 위치 관계를 다룹니다. [이차방정식과 이차함수의 관계](../../high/quadratic-equation-function/)
