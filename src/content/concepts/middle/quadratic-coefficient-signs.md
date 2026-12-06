---
title: y = ax² + bx + c의 그래프와 a, b, c의 부호
level: middle
grade: 중3
category: 이차함수
summary: y = ax² + bx + c의 그래프에서 a의 부호는 볼록한 방향, b의 부호는 축의 위치(a와 같은 부호인지), c의 부호는 y축과 만나는 점의 위치로 알 수 있습니다.
formula: '\begin{aligned}&a: \text{볼록한 방향},\ \ c: y\text{절편} \\ &b: \text{축 } x = -\tfrac{b}{2a} \text{의 위치}\end{aligned}'
formulas:
  - name: '$a$의 부호'
    tex: 'a > 0 \ \text{아래로 볼록},\ \ a < 0 \ \text{위로 볼록}'
  - name: '축이 $y$축의 왼쪽'
    tex: 'ab > 0'
    note: '$a$, $b$는 같은 부호'
  - name: '축이 $y$축'
    tex: 'b = 0'
  - name: '축이 $y$축의 오른쪽'
    tex: 'ab < 0'
    note: '$a$, $b$는 다른 부호'
  - name: '$c$의 부호'
    tex: 'c = (y\text{절편})'
    note: '$y$축과 만나는 점이 원점보다 위쪽이면 $c > 0$, 원점이면 $c = 0$, 아래쪽이면 $c < 0$'
points:
  - '$a$의 부호 → 그래프의 **모양**(볼록한 방향)'
  - '$b$의 부호 → **축의 위치**와 $a$의 부호로 판단: 축 $x = -\dfrac{b}{2a}$'
  - '외우기: 축이 **왼쪽이면 같은 부호, 오른쪽이면 다른 부호** ("왼같오다")'
  - '$c$의 부호 → **$y$축과 만나는 점** $(0, c)$의 위치'
order: 594
prerequisites: [middle/quadratic-general-form-graph]
figure: |
  size 260 240
  caption a < 0, b > 0, c > 0인 그래프
  axes -2.6 4.6 -2.5 5.3
  parabola -1 1 4 -1.6 3.6
  point A 1 5 -
  point B 1 -2.2 -
  dash A-B
  point C 0 3 - dot
  text -1.2 2.7 "(0, c)"
  text 1.5 -2 "축"
---

## 개념

$y = ax^2 + bx + c$의 그래프를 보고 계수의 부호를 다음 순서로 판단합니다.

1. **$a$**: 아래로 볼록하면 $a > 0$, 위로 볼록하면 $a < 0$
2. **$b$**: 축이 $y$축의 왼쪽이면 $a$와 $b$는 같은 부호($ab > 0$), $y$축이면 $b = 0$, 오른쪽이면 다른 부호($ab < 0$)
3. **$c$**: $y$축과 만나는 점이 원점보다 위쪽이면 $c > 0$, 원점이면 $c = 0$, 아래쪽이면 $c < 0$

위 그림은 위로 볼록하므로 $a < 0$, 축이 $y$축의 오른쪽이므로 $b$는 $a$와 다른 부호인 $b > 0$, $y$축과 원점보다 위쪽에서 만나므로 $c > 0$입니다.

## 왜 그럴까?

**$b$의 부호**: 표준형으로 고치면 축의 방정식은 $x = -\dfrac{b}{2a}$입니다.

- 축이 $y$축의 왼쪽: $-\dfrac{b}{2a} < 0$, 즉 $\dfrac{b}{a} > 0$이므로 $a$, $b$는 같은 부호
- 축이 $y$축: $-\dfrac{b}{2a} = 0$이므로 $b = 0$
- 축이 $y$축의 오른쪽: $-\dfrac{b}{2a} > 0$, 즉 $\dfrac{b}{a} < 0$이므로 $a$, $b$는 다른 부호

**$c$의 부호**: $x = 0$을 넣으면 $y = c$이므로 그래프는 $y$축과 점 $(0, c)$에서 만납니다.
