---
title: 각과 각의 분류
level: middle
grade: 중1
category: 기본 도형
summary: 한 점 O에서 시작하는 두 반직선 OA, OB로 이루어진 도형이 각 AOB입니다. 각은 크기에 따라 평각(180°), 직각(90°), 예각(0°와 90° 사이), 둔각(90°와 180° 사이)으로 나눕니다.
formula: '\begin{aligned}&\text{평각} = 180^\circ,\ \ \text{직각} = 90^\circ \\ &0^\circ < \text{예각} < 90^\circ < \text{둔각} < 180^\circ\end{aligned}'
formulas:
  - name: 평각
    tex: '\angle AOB = 180^\circ'
    note: '두 변이 꼭짓점을 사이에 두고 반대쪽에 있어 한 직선을 이루는 각'
  - name: 직각
    tex: '\angle AOB = 90^\circ'
    note: '평각의 크기의 $\frac{1}{2}$인 각'
  - name: 예각
    tex: '0^\circ < \angle AOB < 90^\circ'
  - name: 둔각
    tex: '90^\circ < \angle AOB < 180^\circ'
points:
  - '**각 AOB**: 한 점 O에서 시작하는 두 반직선 OA, OB로 이루어진 도형. 기호 $\angle AOB$ 또는 $\angle BOA$'
  - '점 O를 **각의 꼭짓점**, 반직선 OA, OB를 **각의 변**이라 함. 기호로 쓸 때 꼭짓점은 반드시 가운데'
  - '$\angle O$, $\angle a$처럼 간단히 나타내기도 함'
  - '**각의 크기**: 꼭짓점 O를 중심으로 반직선 OB가 반직선 OA까지 회전한 양. 보통 작은 쪽의 각을 말함'
  - '$\angle AOB$는 도형으로서 각을 나타내기도 하고, 그 각의 크기를 나타내기도 함'
order: 203
figure: |
  caption 각 AOB (꼭짓점 O, 변 OA와 OB)
  size 260 170
  point O 0 0 sw
  point B 4 0 e
  point A 2.571 3.064 n
  seg O-A O-B
  angle B O A 1 "a"
prerequisites: [middle/lines-rays-segments, elementary/angle-measure]
---

## 개념

```figure
caption 각의 크기에 따른 분류
size 340 120
point O1 1 0 -
point A1 -0.2 0 -
point B1 2.2 0 -
point O2 3.2 0 -
point A2 3.2 1.4 -
point B2 4.6 0 -
point O3 5.6 0 -
point A3 6.5 1.072 -
point B3 7 0 -
point O4 9 0 -
point A4 8.1 1.072 -
point B4 10.4 0 -
seg A1-B1 O2-A2 O2-B2 O3-A3 O3-B3 O4-A4 O4-B4
angle A1 O1 B1 1
right B2 O2 A2
angle B3 O3 A3 1
angle B4 O4 A4 1
text 1 -0.6 "평각"
text 3.9 -0.6 "직각"
text 6.3 -0.6 "예각"
text 9.3 -0.6 "둔각"
```

- **평각**: 두 변이 한 직선을 이루는 각으로 크기는 $180^\circ$입니다.
- **직각**: 평각의 절반으로 크기는 $90^\circ$입니다. 그림에서는 작은 네모로 표시합니다.
- **예각**은 직각보다 작은 각, **둔각**은 직각보다 크고 평각보다 작은 각입니다.

두 반직선 OA, OB는 각을 두 개(작은 쪽과 큰 쪽) 만들지만, 특별한 말이 없으면 $\angle AOB$는 작은 쪽 각의 크기를 뜻합니다. 예를 들어 작은 쪽이 $130^\circ$이면 큰 쪽은 $360^\circ - 130^\circ = 230^\circ$이고, $\angle AOB = 130^\circ$로 씁니다.
