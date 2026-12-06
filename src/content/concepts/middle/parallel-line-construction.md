---
title: 평행선의 작도
level: middle
grade: 중1
category: 기본 도형
summary: 직선 l 밖의 한 점 P를 지나는 직선을 긋고, 크기가 같은 각의 작도로 동위각(또는 엇각)을 옮겨 그리면 점 P를 지나고 직선 l에 평행한 직선을 작도할 수 있습니다.
formula: '\angle AQB = \angle CPD \Rightarrow l \parallel \overleftrightarrow{PD}'
formulas:
  - name: 평행선의 작도 (동위각 이용)
    tex: '\angle AQB = \angle CPD \Rightarrow l \parallel \overleftrightarrow{PD}'
  - name: 같은 반지름으로 그린 길이
    tex: '\overline{QA} = \overline{QB} = \overline{PC} = \overline{PD}'
  - name: 컴퍼스로 옮긴 길이
    tex: '\overline{AB} = \overline{CD}'
points:
  - '① 점 P를 지나는 직선을 그어 직선 $l$과의 교점을 Q라 함'
  - '② 점 Q를 중심으로 원을 그려 $\overleftrightarrow{PQ}$, 직선 $l$과의 교점을 A, B라 함'
  - '③ 점 P를 중심으로 반지름이 $\overline{QA}$인 원을 그려 $\overleftrightarrow{PQ}$와의 교점을 C라 함'
  - '④ 컴퍼스로 $\overline{AB}$의 길이를 잼'
  - '⑤ 점 C를 중심으로 반지름이 $\overline{AB}$인 원을 그려 ③의 원과의 교점을 D라 함'
  - '⑥ 직선 PD를 그으면 $l \parallel \overleftrightarrow{PD}$'
  - '이용한 것: 크기가 같은 각의 작도, 동위각의 크기가 같으면 두 직선은 평행'
  - '엇각의 크기가 같도록 작도해도 평행선을 그릴 수 있음'
order: 215
figure: |
  caption 동위각 ∠AQB = ∠CPD이므로 l ∥ PD
  size 340 300
  point L1 0 0 -
  point L2 10 0 -
  point K1 0 4.5 -
  point K2 10 4.5 -
  point Q 2 0 se
  point P 5 4.5 nw
  point A 2.998 1.498 nw dot
  point B 3.8 0 s dot
  point C 5.998 5.998 nw dot
  point D 6.8 4.5 s dot
  point U1 1.5 -0.75 -
  point U2 6.6 6.9 -
  point R1 8.5 0 -
  point R2 9.5 0 -
  point S1 8.5 4.5 -
  point S2 9.5 4.5 -
  seg L1-L2 K1-K2 U1-U2
  dash A-B C-D
  ticks 1 Q-A Q-B P-C P-D
  ticks 2 A-B C-D
  angle B Q A 1
  angle D P C 1
  para R1-R2 S1-S2
  text 10.3 0 "l"
prerequisites: [middle/angle-copy-construction, middle/parallel-conditions]
---

## 엇각을 이용하는 방법

```figure
caption 엇각 ∠AQB = ∠DPC이므로 l ∥ DP
size 340 280
point L1 0 0 -
point L2 10 0 -
point K1 0 4.5 -
point K2 10 4.5 -
point Q 2 0 se
point P 5 4.5 ne
point A 2.998 1.498 e dot
point B 3.8 0 s dot
point C 4.002 3.002 nw dot
point D 3.2 4.5 n dot
point U1 1.5 -0.75 -
point U2 5.8 5.7 -
point R1 8.5 0 -
point R2 9.5 0 -
point S1 8.5 4.5 -
point S2 9.5 4.5 -
seg L1-L2 K1-K2 U1-U2
dash A-B C-D
ticks 1 Q-A Q-B P-C P-D
ticks 2 A-B C-D
angle B Q A 1
angle D P C 1
para R1-R2 S1-S2
text 10.3 0 "l"
```

③에서 점 C를 $\overleftrightarrow{PQ}$ 위의 Q 쪽에 잡고, ⑤에서 점 D를 P의 왼쪽에 잡으면 $\angle AQB$와 $\angle DPC$는 엇각 자리에 놓입니다. 두 각의 크기가 같으므로 $l \parallel \overleftrightarrow{DP}$입니다.

## 왜 그럴까?

②~⑤는 [크기가 같은 각의 작도](../angle-copy-construction/)이므로 점 P에서 만든 각의 크기는 $\angle AQB$와 같습니다. 이 두 각이 동위각(또는 엇각)이고 크기가 같으므로 [두 직선이 평행하기 위한 조건](../parallel-conditions/)에 의해 두 직선은 평행합니다.
