---
title: 원의 접선의 길이
level: middle
grade: 중3
category: 원의 성질
summary: 원의 접선은 접점을 지나는 반지름과 수직입니다. 원 밖의 한 점에서 그 원에 그은 두 접선의 길이는 서로 같습니다.
formula: '\overline{PA} = \overline{PB},\quad \overline{OA} \perp \overline{PA}'
formulas:
  - name: 접선과 반지름은 수직
    tex: '\overline{OA} \perp \overline{PA}'
    note: '원 $O$의 접선 $PA$와 접점 $A$를 지나는 반지름 $\overline{OA}$'
  - name: 두 접선의 길이는 같음
    tex: '\overline{PA} = \overline{PB}'
    note: '원 밖의 점 $P$에서 원 $O$에 그은 두 접선의 접점이 $A$, $B$일 때'
  - name: 두 접선이 이루는 각과 중심각
    tex: '\angle APB + \angle AOB = 180^\circ'
    note: '$\angle PAO = \angle PBO = 90^\circ$이므로 $\square APBO$에서'
points:
  - '**접선**: 원과 한 점에서만 만나는 직선, **접점**: 원과 접선이 만나는 점'
  - '원 밖의 한 점에서 그 원에 그을 수 있는 접선은 **2개**'
  - '**접선의 길이**: 원 밖의 점 $P$에서 접점 $A$까지의 선분 $\overline{PA}$의 길이'
  - '$\triangle PAO \equiv \triangle PBO$ (RHS 합동)이므로 $\overline{PO}$는 $\angle APB$를 이등분'
  - '$\overline{PA} = \overline{PB}$이므로 $\triangle PAB$는 이등변삼각형'
order: 632
figure: |
  point O 0 0 w dot
  point P 5 0 e
  point A 1.8 2.4 n
  point B 1.8 -2.4 s
  circle O 3
  seg P-A P-B O-A O-B
  dash O-P
  right O A P
  right O B P
  ticks 1 P-A P-B
  angle A P O 1
  angle O P B 1
prerequisites: [middle/chord-properties, middle/right-triangle-congruence]
---

## 개념

직선 $l$이 원 $O$와 한 점 $A$에서만 만날 때 직선 $l$은 원 $O$에 **접한다**고 하고, $l$을 **접선**, $A$를 **접점**이라고 합니다. 원의 접선은 접점을 지나는 반지름에 수직입니다.

원 밖의 한 점 $P$에서 원 $O$에 그을 수 있는 접선은 2개이고, 그 접점을 $A$, $B$라 할 때 $\overline{PA}$, $\overline{PB}$의 길이를 점 $P$에서 원 $O$에 그은 **접선의 길이**라고 합니다.

## 왜 그럴까? (두 접선의 길이)

```figure
caption △PAO ≡ △PBO (RHS 합동)
point O 0 0 w dot
point P 5 0 e
point A 1.8 2.4 n
point B 1.8 -2.4 s
circle O 3
fill P-A-O 1
fill P-B-O 2
seg P-A P-B O-A O-B O-P
right O A P
right O B P
ticks 2 O-A O-B
```

**1단계.** 접선은 접점을 지나는 반지름에 수직이므로 $\angle PAO = \angle PBO = 90^\circ$입니다.

**2단계.** $\triangle PAO$와 $\triangle PBO$에서 $\overline{OA} = \overline{OB}$ (반지름), $\overline{OP}$는 공통 (빗변)이므로 $\triangle PAO \equiv \triangle PBO$ (**RHS 합동**)입니다.

**3단계.** 대응변의 길이가 같으므로 $\overline{PA} = \overline{PB}$이고, 대응각의 크기가 같으므로 $\angle APO = \angle BPO$입니다.

## 왜 그럴까? (∠APB + ∠AOB = 180°)

사각형 $APBO$의 내각의 크기의 합은 $360^\circ$이고 $\angle PAO = \angle PBO = 90^\circ$이므로

$$
\angle APB + \angle AOB = 360^\circ - 180^\circ = 180^\circ
$$
