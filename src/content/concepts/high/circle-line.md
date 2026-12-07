---
title: 원과 직선의 위치 관계
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 원과 직선은 서로 다른 두 점에서 만나거나, 접하거나, 만나지 않습니다. 연립한 이차방정식의 판별식 D의 부호나, 원의 중심과 직선 사이의 거리 d와 반지름 r의 대소로 판별합니다.
formula: '\begin{aligned}&D > 0 \iff d < r\ (\text{두 점}) \\ &D = 0 \iff d = r\ (\text{접함}) \\ &D < 0 \iff d > r\ (\text{만나지 않음})\end{aligned}'
formulas:
  - name: 서로 다른 두 점에서 만날 조건
    tex: 'D > 0 \iff d < r'
  - name: 한 점에서 만날 (접할) 조건
    tex: 'D = 0 \iff d = r'
  - name: 만나지 않을 조건
    tex: 'D < 0 \iff d > r'
figure: |
  size 270 200
  point C 0 0 w dot
  circle C 2
  point H 1 0 -
  point A1 1 -2.5 -
  point A2 1 2.5 -
  point B1 2 -2.5 -
  point B2 2 2.5 -
  point E1 3 -2.5 -
  point E2 3 2.5 -
  seg A1-A2 B1-B2 E1-E2
  dash C-H
  right C H A2
  text 1 2.85 "d<r"
  text 2 2.85 "d=r"
  text 3 2.85 "d>r"
  caption 중심과 직선 사이의 거리 d와 반지름 r의 비교
points:
  - '원과 직선의 위치 관계: **서로 다른 두 점에서 만남**, **한 점에서 만남(접함)**, **만나지 않음**'
  - '**방법 1 (판별식)**: $D$는 원의 방정식과 직선의 방정식을 연립하여 얻은 이차방정식의 판별식'
  - '**방법 2 (거리)**: $d$는 원의 중심과 직선 사이의 거리, $r$은 원의 반지름의 길이'
order: 2030
prerequisites: [high/circle-equation, high/point-line-distance, high/discriminant]
---

## 방법 1. 판별식

원 $x^2 + y^2 = r^2$과 직선 $y = mx + n$의 교점은 두 식을 동시에 만족하는 점이므로, 직선의 식을 원의 식에 대입하여 $y$를 없앱니다.

$$
(1 + m^2)x^2 + 2mnx + n^2 - r^2 = 0
$$

이 이차방정식의 실근 하나마다 교점이 하나씩 정해지므로, 서로 다른 실근의 개수가 교점의 개수입니다. 따라서 $D > 0$이면 두 점, $D = 0$이면 한 점(접함), $D < 0$이면 교점이 없습니다.

## 방법 2. 중심과 직선 사이의 거리

원의 중심 C에서 직선에 내린 수선의 발을 H라 하면 $\overline{\text{CH}} = d$이고, 직선 위의 점 P에 대하여 $\overline{\text{CP}}^2 = d^2 + \overline{\text{HP}}^2$입니다. P가 원 위에 있으려면 $\overline{\text{HP}}^2 = r^2 - d^2$이어야 하므로

- $d < r$: H의 양쪽에 점이 하나씩, 두 점에서 만남
- $d = r$: $\text{P} = \text{H}$ 하나뿐이므로 접함
- $d > r$: $\overline{\text{HP}}^2 < 0$이 되어 만나지 않음

**두 방법이 같은 이유.** 위의 원과 직선에서 $\dfrac{D}{4} = r^2(1 + m^2) - n^2$이고 $d = \dfrac{|n|}{\sqrt{m^2 + 1}}$이므로 $D > 0 \iff n^2 < r^2(m^2 + 1) \iff d < r$입니다.
