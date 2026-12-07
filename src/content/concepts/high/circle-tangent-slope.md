---
title: 기울기가 주어진 원의 접선의 방정식
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 원 x² + y² = r²에 접하고 기울기가 m인 접선은 y = mx ± r√(m² + 1)로 두 개입니다. 판별식 또는 중심과 직선 사이의 거리로 유도합니다.
formula: 'y = mx \pm r\sqrt{m^2 + 1}'
formulas:
  - name: 기울기가 주어진 원의 접선의 방정식
    tex: 'y = mx \pm r\sqrt{m^2 + 1}'
    note: '원 $x^2 + y^2 = r^2$ ($r > 0$)에 접하고 기울기가 $m$'
figure: |
  size 250 240
  axes -3.4 3.4 -3.4 3.4
  point O0 0 0 -
  circle O0 2
  point T1 -1.414 1.414 - dot
  point T2 1.414 -1.414 - dot
  point A1 -3.2 -0.372 -
  point A2 0.6 3.428 -
  point B1 -0.6 -3.428 -
  point B2 3.2 0.372 -
  seg A1-A2 B1-B2
  dash O0-T1 O0-T2
  right O0 T1 A2
  right O0 T2 B2
  text 0.75 2.05 "r"
  caption 기울기가 m인 두 접선 y = mx ± r√(m²+1)
points:
  - '한 원에서 기울기가 같은 접선은 두 개'
order: 2034
prerequisites: [high/circle-line]
---

## 유도 과정

구하는 접선을 $y = mx + n$이라 합니다.

**방법 1. 판별식.** $x^2 + y^2 = r^2$에 $y = mx + n$을 대입하면

$$
(m^2 + 1)x^2 + 2mnx + n^2 - r^2 = 0
$$

원과 직선이 접하려면 이 이차방정식이 중근을 가져야 하므로

$$
\begin{aligned}
&\frac{D}{4} \\
&= (mn)^2 - (m^2 + 1)(n^2 - r^2) \\
&= 0 \\
&m^2r^2 - n^2 + r^2 = 0 \\
&n^2 = r^2(m^2 + 1)
\end{aligned}
$$

따라서 $n = \pm r\sqrt{m^2 + 1}$입니다.

**방법 2. 거리.** 원의 중심 $(0, 0)$과 직선 $mx - y + n = 0$ 사이의 거리가 반지름의 길이 $r$과 같아야 하므로

$$
\frac{|n|}{\sqrt{m^2 + (-1)^2}} = r, \quad n = \pm r\sqrt{m^2 + 1}
$$
