---
title: 닮은 입체도형의 겉넓이의 비와 부피의 비
level: middle
grade: 중2
category: 닮음의 응용
summary: '닮음비가 m : n인 두 입체도형에서 겉넓이의 비는 닮음비의 제곱인 m² : n², 부피의 비는 닮음비의 세제곱인 m³ : n³입니다.'
formula: '\begin{aligned}&\text{닮음비 } m : n \text{ 이면} \\ &(\text{겉넓이의 비}) = m^2 : n^2 \\ &(\text{부피의 비}) = m^3 : n^3\end{aligned}'
formulas:
  - name: 겉넓이의 비
    tex: '(\text{겉넓이의 비}) = m^2 : n^2'
    note: '닮음비가 $m : n$인 닮은 두 입체도형. 밑넓이의 비, 옆넓이의 비도 $m^2 : n^2$'
  - name: 부피의 비
    tex: '(\text{부피의 비}) = m^3 : n^3'
    note: '닮음비가 $m : n$인 닮은 두 입체도형'
points:
  - '닮음비가 $m : n$이면 대응하는 모서리의 길이의 비 $m : n$, 넓이의 비 $m^2 : n^2$, 부피의 비 $m^3 : n^3$'
  - '밑넓이의 비, 옆넓이의 비, 겉넓이의 비는 모두 $m^2 : n^2$'
  - '거꾸로 부피의 비가 $m^3 : n^3$이면 닮음비는 $m : n$ (겉넓이의 비 $m^2 : n^2$)'
  - '모든 구는 서로 닮은 도형: 반지름의 비가 $m : n$이면 겉넓이의 비 $m^2 : n^2$, 부피의 비 $m^3 : n^3$'
order: 249
figure: |
  size 320 170
  point A0 0 0 -
  point A1 2 0 -
  point A2 2 1.5 -
  point A3 0 1.5 -
  point A4 0.6 0.45 -
  point A5 2.6 0.45 -
  point A6 2.6 1.95 -
  point A7 0.6 1.95 -
  point B0 4 0 -
  point B1 7 0 -
  point B2 7 2.25 -
  point B3 4 2.25 -
  point B4 4.9 0.675 -
  point B5 7.9 0.675 -
  point B6 7.9 2.925 -
  point B7 4.9 2.925 -
  fill A0-A1-A2-A3 1
  fill A3-A2-A6-A7 1
  fill A1-A5-A6-A2 1
  fill B0-B1-B2-B3 2
  fill B3-B2-B6-B7 2
  fill B1-B5-B6-B2 2
  poly A0-A1-A2-A3 A3-A2-A6-A7 A1-A5-A6-A2
  dash A0-A4 A4-A5 A4-A7
  poly B0-B1-B2-B3 B3-B2-B6-B7 B1-B5-B6-B2
  dash B0-B4 B4-B5 B4-B7
  label A0-A1 "m"
  label B0-B1 "n"
prerequisites: [middle/similar-area-ratio, middle/prism-volume]
---

## 개념

닮은 두 입체도형의 닮음비가 $m : n$이면

1. 겉넓이의 비는 $m^2 : n^2$ (밑넓이의 비, 옆넓이의 비도 $m^2 : n^2$)
2. 부피의 비는 $m^3 : n^3$

## 왜 그럴까?

닮음비를 $1 : k$라 하면 ($m : n$이면 $k = \dfrac{n}{m}$) 큰 입체도형의 모든 모서리는 작은 입체도형의 대응하는 모서리의 $k$배입니다.

**1단계. 겉넓이.** 닮은 두 입체도형의 대응하는 면은 닮음비가 $1 : k$인 닮은 평면도형입니다. [닮은 평면도형의 넓이의 비](../similar-area-ratio/)에 따라 면 하나하나의 넓이가 $k^2$배이므로, 그 합인 겉넓이도 $k^2$배입니다. 밑면만 모은 밑넓이, 옆면만 모은 옆넓이도 똑같이 $k^2$배입니다.

```figure
caption 닮음비 1 : k인 두 직육면체 (그림은 k = 1.5)
size 320 170
point A0 0 0 -
point A1 2 0 -
point A2 2 1.5 -
point A3 0 1.5 -
point A4 0.6 0.45 -
point A5 2.6 0.45 -
point A6 2.6 1.95 -
point A7 0.6 1.95 -
point B0 4 0 -
point B1 7 0 -
point B2 7 2.25 -
point B3 4 2.25 -
point B4 4.9 0.675 -
point B5 7.9 0.675 -
point B6 7.9 2.925 -
point B7 4.9 2.925 -
fill A0-A1-A2-A3 1
fill A3-A2-A6-A7 1
fill A1-A5-A6-A2 1
fill B0-B1-B2-B3 2
fill B3-B2-B6-B7 2
fill B1-B5-B6-B2 2
poly A0-A1-A2-A3 A3-A2-A6-A7 A1-A5-A6-A2
dash A0-A4 A4-A5 A4-A7
poly B0-B1-B2-B3 B3-B2-B6-B7 B1-B5-B6-B2
dash B0-B4 B4-B5 B4-B7
label A0-A1 "a"
text 2.85 0.15 "b"
label A0-A3 "c"
label B0-B1 "ka"
label B1-B5 "kb"
label B0-B3 "kc"
```

직육면체로 확인하면, 세 모서리가 $a$, $b$, $c$에서 $ka$, $kb$, $kc$로 바뀌므로

$$
\begin{aligned}
&2(ka \cdot kb + kb \cdot kc + kc \cdot ka) \\
&= k^2 \times 2(ab + bc + ca)
\end{aligned}
$$

**2단계. 부피.** 가로, 세로, 높이가 모두 $k$배가 되므로

$$
(ka)(kb)(kc) = k^3 \times abc
$$

부피는 $k^3$배입니다.

**3단계. 원기둥, 원뿔, 구.** 반지름과 높이가 모두 $k$배가 되면

```figure
size 300 170
caption 닮음비 1 : k인 두 원기둥을 옆에서 본 모습
point A 0 0 -
point B 2 0 -
point C 2 2.5 -
point D 0 2.5 -
point O 1 0 -
point E 4 0 -
point F 7 0 -
point G 7 3.75 -
point H 4 3.75 -
point P 5.5 0 -
fill A-B-C-D 1
fill E-F-G-H 2
poly A-B-C-D E-F-G-H
dash O-B P-F
label O-B "r"
label B-C "h"
label P-F "kr"
label F-G "kh"
```

$$
\begin{aligned}
\pi (kr)^2 (kh) &= k^3 \times \pi r^2 h \\
\tfrac{1}{3}\pi (kr)^2 (kh) &= k^3 \times \tfrac{1}{3}\pi r^2 h \\
\tfrac{4}{3}\pi (kr)^3 &= k^3 \times \tfrac{4}{3}\pi r^3
\end{aligned}
$$

이므로 원기둥, 원뿔, 구도 부피는 $k^3$배입니다.

**4단계. $m : n$으로 바꾸기.** $k = \dfrac{n}{m}$이면 겉넓이의 비는 $1 : k^2 = m^2 : n^2$, 부피의 비는 $1 : k^3 = m^3 : n^3$입니다.

> 참고: 어떤 모양의 입체도형이든 아주 작은 정육면체들로 채운다고 생각하면, 각 정육면체의 부피가 $k^3$배가 되므로 전체 부피도 $k^3$배입니다.
