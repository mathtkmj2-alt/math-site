---
title: 크기가 같은 각의 작도
level: middle
grade: 중1
category: 기본 도형
summary: 컴퍼스로 같은 반지름의 원과 같은 길이를 옮기면 ∠XOY와 크기가 같고 반직선 PQ를 한 변으로 하는 각 ∠DPQ를 작도할 수 있습니다.
formula: '\angle XOY = \angle DPQ'
formulas:
  - name: 크기가 같은 각의 작도
    tex: '\angle XOY = \angle DPQ'
  - name: 같은 반지름으로 그린 길이
    tex: '\overline{OA} = \overline{OB} = \overline{PC} = \overline{PD}'
  - name: 컴퍼스로 옮긴 길이
    tex: '\overline{AB} = \overline{CD}'
points:
  - '① 점 O를 중심으로 원을 그려 $\overrightarrow{OX}$, $\overrightarrow{OY}$와 만나는 점을 A, B라 함'
  - '② 점 P를 중심으로 반지름이 $\overline{OB}$인 원을 그려 $\overrightarrow{PQ}$와 만나는 점을 C라 함'
  - '③ 컴퍼스로 $\overline{AB}$의 길이를 잼'
  - '④ 점 C를 중심으로 반지름이 $\overline{AB}$인 원을 그려 ②의 원과 만나는 점을 D라 함'
  - '⑤ 반직선 PD를 그으면 $\angle DPQ$가 구하는 각'
order: 214
figure: |
  caption ∠XOY와 크기가 같은 ∠DPQ
  size 320 160
  point O 0 0 sw
  point Y 4 0 e
  point X 3.064 2.571 ne
  point A 1.915 1.607 nw dot
  point B 2.5 0 s dot
  point P 6 0 sw
  point Q 10 0 e
  point C 8.5 0 s dot
  point D 7.915 1.607 nw dot
  point R 9.064 2.571 -
  seg O-X O-Y P-Q P-R
  dash A-B C-D
  ticks 1 O-A O-B P-C P-D
  ticks 2 A-B C-D
  angle Y O X 1
  angle Q P D 1
prerequisites: [middle/constructions]
---

## 작도 그림

```figure
caption 원(점선)을 그려 길이를 옮긴다
size 320 170
point O 0 0 sw
point Y 4 0 e
point X 3.064 2.571 ne
point A 1.915 1.607 nw dot
point B 2.5 0 s dot
point P 6 0 sw
point Q 10 0 e
point C 8.5 0 s dot
point D 7.915 1.607 nw dot
point R 9.064 2.571 -
seg O-X O-Y P-Q P-R
circle O through B dash
circle P through C dash
circle C through D dash
```

## 왜 그럴까?

```figure
caption △AOB ≡ △DPC (SSS 합동)
size 320 160
point O 0 0 sw
point A 1.915 1.607 nw
point B 2.5 0 s
point P 6 0 sw
point D 7.915 1.607 nw
point C 8.5 0 s
fill O-A-B 1
fill P-D-C 2
poly O-A-B
poly P-D-C
ticks 1 O-A P-D
ticks 2 O-B P-C
ticks 3 A-B D-C
angle B O A 1
angle C P D 1
```

$\triangle AOB$와 $\triangle DPC$에서

- $\overline{OA} = \overline{PD}$, $\overline{OB} = \overline{PC}$ (같은 반지름)
- $\overline{AB} = \overline{DC}$ (컴퍼스로 옮긴 길이)

세 변의 길이가 각각 같으므로 [SSS 합동](../triangle-congruence/)이고, 대응각인 $\angle AOB$와 $\angle DPC$의 크기가 같습니다. 즉 $\angle XOY = \angle DPQ$입니다.
