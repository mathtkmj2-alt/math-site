---
title: 공통접선의 길이
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 두 원에 동시에 접하는 직선을 공통접선이라 하고, 두 접점 사이의 거리를 공통접선의 길이라 합니다. 중심 사이의 거리와 반지름의 길이의 차 또는 합으로 직각삼각형을 만들어 구합니다.
formula: '\begin{aligned}&\text{같은 쪽: } \sqrt{d^2 - (r - r'')^2} \\ &\text{다른 쪽: } \sqrt{d^2 - (r + r'')^2}\end{aligned}'
formulas:
  - name: 두 원이 공통접선에 대하여 같은 쪽에 있을 때
    tex: '\overline{\text{PQ}} = \sqrt{d^2 - (r - r'')^2}'
    note: '$d$: 두 원의 중심 사이의 거리, $r$, $r''$: 두 원의 반지름의 길이'
  - name: 두 원이 공통접선에 대하여 다른 쪽에 있을 때
    tex: '\overline{\text{PQ}} = \sqrt{d^2 - (r + r'')^2}'
    note: '$d$: 두 원의 중심 사이의 거리, $r$, $r''$: 두 원의 반지름의 길이'
figure: |
  size 280 200
  point C 0 0 s dot
  point C' 4.5 1 se dot
  point P 0 2 n
  point Q 4.5 2 n
  point H 0 1 w
  point L1 -1.4 2 -
  point L2 6 2 -
  circle C 2
  circle C' 1
  seg L1-L2 C-P C'-Q
  dash C'-H C-C'
  right C P Q
  right C' H P
  fill H-C-C' 2
  text 6.1 2.35 "l"
  caption 같은 쪽: PQ = C′H = √(CC′² − CH²)
points:
  - '**공통접선**: 한 직선이 두 원에 동시에 접할 때 이 직선'
  - '**공통접선의 길이**: 공통접선과 두 원의 두 접점 P, Q 사이의 거리'
  - '같은 쪽: 점 C′에서 반지름 CP에 내린 수선의 발 H에 대하여 $\overline{\text{CH}} = r - r''$'
  - '다른 쪽: 점 C′에서 반지름 CP의 연장선에 내린 수선의 발 H′에 대하여 $\overline{\text{CH}''} = r + r''$'
order: 2032
prerequisites: [high/circle-line, middle/pythagorean-theorem, middle/tangent-properties]
---

## 유도 과정

두 원 C, C′의 반지름의 길이를 $r$, $r'$ $(r \ge r')$, 중심 사이의 거리를 $d = \overline{\text{CC}'}$이라 하고, 공통접선 $l$의 접점을 P, Q라 합니다. 접선은 접점을 지나는 반지름과 수직이므로 $\text{CP} \perp l$, $\text{C}'\text{Q} \perp l$입니다.

**① 두 원이 같은 쪽에 있을 때.** C′에서 CP에 내린 수선의 발을 H라 하면 사각형 $\text{HPQC}'$은 직사각형이므로 $\overline{\text{PQ}} = \overline{\text{C}'\text{H}}$, $\overline{\text{CH}} = r - r'$입니다. 직각삼각형 $\text{CHC}'$에서

$$
\overline{\text{PQ}} = \sqrt{\overline{\text{CC}'}^2 - \overline{\text{CH}}^2} = \sqrt{d^2 - (r - r')^2}
$$

**② 두 원이 다른 쪽에 있을 때.** C′에서 CP의 연장선에 내린 수선의 발을 H′이라 하면 사각형 $\text{H}'\text{PQC}'$은 직사각형이므로 $\overline{\text{PQ}} = \overline{\text{C}'\text{H}'}$, $\overline{\text{CH}'} = r + r'$입니다.

```figure
size 270 210
point C 0 0 s dot
point C' 4.5 3 e dot
point P 0 2 sw
point Q 4.5 2 se
point H' 0 3 nw
point L1 -1.4 2 -
point L2 6 2 -
circle C 2
circle C' 1
seg L1-L2 C-P C'-Q
dash C'-H' C-C' P-H'
right C P Q
right C' H' C
fill H'-C-C' 2
caption 다른 쪽: PQ = C′H′ = √(CC′² − CH′²)
```

$$
\overline{\text{PQ}} = \sqrt{\overline{\text{CC}'}^2 - \overline{\text{CH}'}^2} = \sqrt{d^2 - (r + r')^2}
$$
