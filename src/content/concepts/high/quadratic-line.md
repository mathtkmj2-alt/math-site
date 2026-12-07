---
title: 이차함수의 그래프와 직선의 위치 관계
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 이차함수 y=ax²+bx+c의 그래프와 직선 y=mx+n의 교점의 x좌표는 두 식을 같게 놓은 이차방정식 ax²+(b−m)x+c−n=0의 실근입니다. 이 방정식의 판별식으로 두 점에서 만나는지, 접하는지, 만나지 않는지 판단합니다.
formula: '\begin{aligned}&ax^2 + bx + c = mx + n \\ &\Rightarrow ax^2 + (b-m)x + c - n = 0\end{aligned}'
formulas:
  - name: 교점의 x좌표를 구하는 이차방정식
    tex: 'ax^2 + (b-m)x + c - n = 0'
    note: '이 방정식의 실근이 교점의 $x$좌표'
figure: |
  size 260 230
  axes -2.8 5 -2.2 4.4
  parabola 0.5 0 0 -2.4 2.6
  point A -2 -1.5 -
  point B 3 3.5 -
  seg A-B
  point C -1.5 -2 -
  point D 3.5 3 -
  seg C-D
  point E 0.5 -2 -
  point F 4 1.5 -
  seg E-F
  point T 1 0.5 - dot
  text 3.6 3.8 "D > 0"
  text 4.2 2.85 "D = 0"
  text 4.6 1.75 "D < 0"
  caption 기울기가 같은 세 직선과 포물선의 위치 관계
points:
  - '$D > 0$: 서로 다른 두 점에서 만남 (교점 2개)'
  - '$D = 0$: 한 점에서 만남, 즉 접함 (교점 1개). 이 직선을 **접선**, 만나는 점을 **접점**이라 함'
  - '$D < 0$: 만나지 않음 (교점 0개)'
  - '교점의 개수 = 위 이차방정식의 서로 다른 실근의 개수'
order: 1140
prerequisites: [high/quadratic-equation-function]
---

## 개념

두 그래프의 교점은 두 식을 동시에 만족하므로 그 $x$좌표는

$$
ax^2 + bx + c = mx + n
$$

$$
ax^2 + (b - m)x + c - n = 0
$$

의 실근입니다. 이 방정식의 판별식을 $D$라 하면 위치 관계가 정해집니다.

## 왜 그럴까?

**1단계.** 점 $(p, q)$가 교점이면 $q = ap^2 + bp + c$, $q = mp + n$이므로 $ap^2 + bp + c = mp + n$, 즉 $p$는 위 이차방정식의 실근입니다.

**2단계.** 거꾸로 실근 $p$가 있으면 $q = mp + n$으로 정한 점 $(p, q)$는 직선 위에 있고 $ap^2 + bp + c = q$이므로 포물선 위에도 있습니다.

**3단계.** 서로 다른 실근 하나마다 교점이 하나씩 대응하므로 교점의 개수는 서로 다른 실근의 개수와 같고, 이는 $D$의 부호로 정해집니다.
