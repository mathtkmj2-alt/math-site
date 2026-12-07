---
title: 원 밖의 점에서 그은 접선의 방정식
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 원 밖의 한 점에서 원에 그은 접선은 두 개입니다. 접점의 좌표를 미지수로 놓거나, 접선의 기울기를 미지수로 놓고 거리 조건 또는 판별식을 써서 구합니다.
formula: '\begin{aligned}&\text{접점 } (x_1, y_1)\text{: } x_1x + y_1y = r^2 \\ &\text{기울기 } m\text{: } d = r \text{ 또는 } D = 0\end{aligned}'
formulas:
  - name: 방법 1 (원 위의 점에서의 접선 이용)
    tex: 'x_1x + y_1y = r^2'
    note: '접점을 $(x_1, y_1)$로 놓고, 이 접선이 점 P를 지나는 조건과 $x_1^2 + y_1^2 = r^2$을 연립'
  - name: 방법 2 (중심과 접선 사이의 거리 이용)
    tex: 'd = r'
    note: '기울기를 $m$으로 놓고 점 P를 지나는 직선과 원의 중심 사이의 거리가 반지름의 길이와 같음'
  - name: 방법 3 (판별식 이용)
    tex: 'D = 0'
    note: '기울기를 $m$으로 놓고 점 P를 지나는 직선과 원의 방정식을 연립한 이차방정식의 판별식'
figure: |
  size 260 220
  axes -2.8 5 -2.8 3.2
  point O0 0 0 -
  circle O0 2
  point P 4 2 ne dot
  point T1 0 2 nw dot
  point T2 1.6 -1.2 w dot
  point E1 -1.4 2 -
  point E2 0.88 -2.16 -
  seg P-E1 P-E2
  dash O0-T1 O0-T2
  right O0 T1 P
  right O0 T2 P
  caption 원 밖의 점 P에서 그은 접선은 두 개
points:
  - '원 밖의 한 점에서 원에 그은 접선은 두 개'
order: 2038
prerequisites: [high/circle-tangent-point, high/circle-tangent-slope]
---

## 왜 그럴까?

**방법 1.** 접점을 $(x_1, y_1)$이라 하면 접선은 $x_1x + y_1y = r^2$입니다. 이 직선이 원 밖의 점 $\text{P}(p, q)$를 지나므로 $px_1 + qy_1 = r^2$이고, 접점은 원 위의 점이므로 $x_1^2 + y_1^2 = r^2$입니다. 두 식을 연립하면 접점이 두 개 나옵니다.

**방법 2.** 기울기를 $m$이라 하면 접선은 $y - q = m(x - p)$입니다. 원의 중심과 이 직선 사이의 거리가 반지름의 길이와 같다는 식을 세워 $m$을 구합니다.

**방법 3.** 같은 직선의 식을 원의 방정식에 대입하여 얻은 이차방정식이 중근을 가져야 하므로 $D = 0$에서 $m$을 구합니다.

