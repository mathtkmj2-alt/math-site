---
title: 원의 중심과 현의 수직이등분선
level: middle
grade: 중3
category: 원의 성질
summary: 원의 중심에서 현에 내린 수선은 그 현을 이등분하고, 현의 수직이등분선은 원의 중심을 지납니다. 반지름이 같다는 것과 직각삼각형의 RHS 합동으로 설명합니다.
formula: '\overline{AB} \perp \overline{OM} \Rightarrow \overline{AM} = \overline{BM}'
formulas:
  - name: 중심에서 현에 내린 수선은 현을 이등분
    tex: '\overline{AB} \perp \overline{OM} \Rightarrow \overline{AM} = \overline{BM}'
    note: '이때 $\overline{AB} = 2\overline{AM} = 2\overline{BM}$'
  - name: 현의 수직이등분선은 원의 중심을 지남
    tex: '\overline{AB}\text{의 수직이등분선은 중심 } O\text{를 지남}'
points:
  - '**현**: 원 위의 두 점을 이은 선분, **호**: 원 위의 두 점을 양 끝으로 하는 원의 일부분'
  - '$\triangle OAM \equiv \triangle OBM$ (RHS 합동): $\angle OMA = \angle OMB = 90^\circ$, $\overline{OA} = \overline{OB}$ (반지름), $\overline{OM}$은 공통'
  - '원의 중심 $O$는 현의 양 끝 $A$, $B$에서 같은 거리에 있음 (원 $O$는 원 위의 세 점으로 만든 삼각형의 외접원, $O$는 외심)'
order: 630
figure: |
  point O 0 0 ne dot
  point A -4 -3 sw
  point B 4 -3 se
  point M 0 -3 s
  circle O 5
  seg A-B O-M
  right O M B
  ticks 1 A-M M-B
prerequisites: [middle/right-triangle-congruence, middle/circumcenter]
---

## 개념

원 위의 두 점을 이은 선분을 **현**, 원 위의 두 점을 양 끝으로 하는 원의 일부분을 **호**라고 합니다. 원의 중심 $O$와 현 $AB$ 사이에는 다음 성질이 있습니다.

1. 원의 중심에서 현에 내린 수선은 그 현을 **이등분**합니다.
2. 현의 수직이등분선은 원의 **중심을 지납니다**.

## 왜 그럴까? (성질 1)

```figure
caption △OAM ≡ △OBM (RHS 합동)
point O 0 0 n dot
point A -4 -3 sw
point B 4 -3 se
point M 0 -3 s
circle O 5
fill O-A-M 1
fill O-B-M 2
seg A-B O-M O-A O-B
right O M A
right O M B
ticks 2 O-A O-B
```

**1단계.** 중심 $O$에서 현 $AB$에 내린 수선의 발을 $M$이라 하고 반지름 $\overline{OA}$, $\overline{OB}$를 긋습니다.

**2단계.** $\triangle OAM$과 $\triangle OBM$에서

- $\angle OMA = \angle OMB = 90^\circ$
- $\overline{OA} = \overline{OB}$ (반지름, 빗변)
- $\overline{OM}$은 공통

이므로 $\triangle OAM \equiv \triangle OBM$ (**RHS 합동**)입니다.

**3단계.** 대응변의 길이가 같으므로 $\overline{AM} = \overline{BM}$입니다.

## 왜 그럴까? (성질 2)

```figure
caption 원 O는 △ABC의 외접원, O는 외심
point O 0 0 e dot
point A -4 -3 sw
point B 4 -3 se
point C -4.8 1.4 w
point M 0 -3 s
circle O 5
poly A-B-C
dash M-O
right O M B
ticks 1 A-M M-B
```

현 $AB$와 원 위의 다른 한 점 $C$로 $\triangle ABC$를 만들면 원 $O$는 $\triangle ABC$의 외접원이므로 중심 $O$는 $\triangle ABC$의 **외심**입니다. 외심은 세 변의 수직이등분선의 교점이므로 현 $AB$의 수직이등분선은 원의 중심 $O$를 지납니다.
