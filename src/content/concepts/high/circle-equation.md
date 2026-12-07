---
title: 원의 방정식
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 원은 한 점에서 일정한 거리에 있는 점들의 모임이므로, 두 점 사이의 거리 공식으로 중심이 (a, b)이고 반지름의 길이가 r인 원의 방정식을 세웁니다.
formula: '(x - a)^2 + (y - b)^2 = r^2'
formulas:
  - name: 원의 방정식 (표준형)
    tex: '(x - a)^2 + (y - b)^2 = r^2'
    note: '중심 $(a, b)$, 반지름의 길이 $r$ ($r > 0$)'
  - name: 중심이 원점인 원의 방정식
    tex: 'x^2 + y^2 = r^2'
    note: '중심 $(0, 0)$, 반지름의 길이 $r$'
figure: |
  size 250 210
  axes -0.6 5.6 -0.6 4.8
  point C 3 2.5 s dot "C(a, b)"
  point P 4.273 3.773 ne dot "P(x, y)"
  circle C 1.8
  seg C-P
  label C-P "r"
  caption 중심 C에서 거리가 r인 점 P의 모임
points:
  - '**원**: 평면 위의 한 점 O에서 일정한 거리에 있는 모든 점으로 이루어진 도형'
  - '점 O를 **원의 중심**, 중심에서 원 위의 한 점을 이은 선분을 **원의 반지름**이라 함'
  - '$(x - a)^2 + (y - b)^2 = r^2$ 꼴을 원의 방정식의 **표준형**이라 함'
order: 2024
prerequisites: [high/distance-formula, middle/circle-sector-terms]
---

## 유도 과정

**1단계.** 중심이 $\text{C}(a, b)$이고 반지름의 길이가 $r$인 원 위의 임의의 점을 $\text{P}(x, y)$라 하면 $\overline{\text{CP}} = r$이므로

$$
\sqrt{(x - a)^2 + (y - b)^2} = r
$$

**2단계.** 양변이 모두 양수이므로 제곱하면

$$
(x - a)^2 + (y - b)^2 = r^2
$$

**3단계.** 거꾸로 이 방정식을 만족하는 점 $\text{P}(x, y)$는 $\overline{\text{CP}} = r$이므로 중심이 C이고 반지름의 길이가 $r$인 원 위의 점입니다.

중심이 원점이면 $a = b = 0$이므로 $x^2 + y^2 = r^2$입니다.
