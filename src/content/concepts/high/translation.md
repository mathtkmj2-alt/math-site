---
title: 점의 평행이동
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 점 (x, y)를 x축의 방향으로 a만큼, y축의 방향으로 b만큼 평행이동하면 (x + a, y + b)가 됩니다.
formula: '(x, y) \longrightarrow (x + a,\ y + b)'
formulas:
  - name: 점의 평행이동
    tex: '(x, y) \longrightarrow (x + a,\ y + b)'
    note: '$x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼'
figure: |
  size 250 200
  axes -0.6 5.2 -0.6 4
  point P 1 1 sw dot "P(x, y)"
  point Q 4.2 3.2 ne dot "P′(x+a, y+b)"
  point R 4.2 1 -
  thick P-Q
  dash P-R R-Q
  label P-R "a"
  label R-Q "b"
  caption 점 P를 P′으로 옮기는 평행이동
points:
  - '**평행이동**: 도형을 모양과 크기를 바꾸지 않고 일정한 방향으로 일정한 거리만큼 이동하는 것'
  - '이 평행이동을 $(x, y) \longrightarrow (x + a,\ y + b)$로 나타냄'
  - '$x$축의 방향으로 $a$만큼 평행이동: $a > 0$이면 양의 방향으로, $a < 0$이면 음의 방향으로 $|a|$만큼 이동 ($y$축 방향도 같음)'
order: 2042
prerequisites: [middle/coordinate-plane]
---

## 왜 그럴까?

점 $\text{P}(x, y)$를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동한 점을 $\text{P}'(x', y')$이라 하면, $x$좌표는 $a$만큼, $y$좌표는 $b$만큼 늘어나므로

$$
x' = x + a, \quad y' = y + b
$$

입니다.
