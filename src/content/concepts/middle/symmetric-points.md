---
title: 대칭인 점의 좌표
level: middle
grade: 중1
category: 좌표평면과 그래프
summary: 점 (a, b)와 x축에 대칭인 점은 (a, −b), y축에 대칭인 점은 (−a, b), 원점에 대칭인 점은 (−a, −b)입니다. 대칭의 기준에 따라 좌표의 부호가 바뀝니다.
formula: '\begin{aligned}&x\text{축 대칭}: (a, -b) \\ &y\text{축 대칭}: (-a, b) \\ &\text{원점 대칭}: (-a, -b)\end{aligned}'
formulas:
  - name: '$x$축에 대칭인 점'
    tex: '\mathrm{P}(a,\ b) \to \mathrm{Q}(a,\ -b)'
    note: '$y$좌표의 부호만 반대'
  - name: '$y$축에 대칭인 점'
    tex: '\mathrm{P}(a,\ b) \to \mathrm{R}(-a,\ b)'
    note: '$x$좌표의 부호만 반대'
  - name: 원점에 대칭인 점
    tex: '\mathrm{P}(a,\ b) \to \mathrm{S}(-a,\ -b)'
    note: '$x$좌표, $y$좌표의 부호가 모두 반대'
points:
  - '**대칭인 두 점**: 기준(축 또는 원점)으로부터 서로 반대 방향으로 같은 거리에 있는 두 점'
  - '$x$축 또는 $y$축을 접는 선으로 하여 접었을 때 완전히 겹쳐지는 두 점은 그 축에 대칭'
  - '원점에 대칭인 점은 처음 점을 $x$축에 대칭이동한 뒤 다시 $y$축에 대칭이동한 점과 같음'
order: 149
prerequisites: [middle/coordinate-plane, middle/quadrants]
figure: |
  size 280 230
  axes -4.5 4.5 -3.4 3.4
  point P 2.5 1.8 n dot "P(a, b)"
  point Q 2.5 -1.8 s dot "Q(a, −b)"
  point R -2.5 1.8 n dot "R(−a, b)"
  point S -2.5 -1.8 s dot "S(−a, −b)"
  dash P-Q P-R P-S
---

## 개념

두 점이 어떤 직선이나 점을 기준으로 서로 반대 방향으로 같은 거리에 있을 때 그 기준에 **대칭**이라고 합니다. 점 $\mathrm{P}(a, b)$에 대하여

- $x$축에 대칭인 점: $\mathrm{Q}(a, -b)$
- $y$축에 대칭인 점: $\mathrm{R}(-a, b)$
- 원점에 대칭인 점: $\mathrm{S}(-a, -b)$

## 왜 그럴까?

**1단계. $x$축 대칭.** $x$축을 접는 선으로 하여 접으면 점은 $x$축에 수직인 방향으로만 옮겨지므로 $x$좌표는 그대로입니다. $x$축으로부터 거리는 같고 방향만 반대이므로 $y$좌표는 $b$에서 $-b$가 됩니다.

**2단계. $y$축 대칭.** 같은 방법으로 $y$좌표는 그대로이고 $x$좌표만 $a$에서 $-a$가 됩니다.

**3단계. 원점 대칭.** $\mathrm{P}(a, b)$를 $x$축에 대칭이동하면 $(a, -b)$, 이것을 다시 $y$축에 대칭이동하면 $(-a, -b)$입니다. 이 점은 원점 O를 사이에 두고 P와 반대 방향으로 같은 거리에 있으므로 원점에 대칭인 점입니다.

```figure
size 260 220
caption 원점에 대칭: x축 대칭 → y축 대칭
axes -4.5 4.5 -3.4 3.4
point P 2.5 1.8 n dot "P(a, b)"
point Q 2.5 -1.8 s dot "(a, −b)"
point S -2.5 -1.8 s dot "S(−a, −b)"
dash P-Q Q-S P-S
```
