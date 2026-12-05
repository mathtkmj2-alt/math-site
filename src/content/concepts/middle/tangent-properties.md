---
title: 원의 접선의 성질
level: middle
grade: 중3
category: 원의 성질
summary: 원의 접선은 접점을 지나는 반지름과 수직이고, 원 밖의 한 점에서 그은 두 접선의 길이는 같습니다.
formula: '\begin{aligned}&\overline{\text{OA}} \perp (\text{접선}),\quad \overline{\text{PA}} = \overline{\text{PB}} \\ &\overline{\text{AB}} + \overline{\text{CD}} = \overline{\text{AD}} + \overline{\text{BC}}\end{aligned}'
formulas:
  - name: 접선과 반지름은 수직
    tex: '\overline{\text{OA}} \perp (\text{접선})'
    note: '접점 A를 지나는 반지름 OA'
  - name: 두 접선의 길이는 같음
    tex: '\overline{\text{PA}} = \overline{\text{PB}}'
    note: '원 밖의 점 P에서 그은 두 접선의 접점이 A, B일 때'
  - name: 원에 외접하는 사각형
    tex: '\overline{\text{AB}} + \overline{\text{CD}} = \overline{\text{AD}} + \overline{\text{BC}}'
    note: '사각형 ABCD가 원에 외접할 때 (대변의 길이의 합이 같음)'
points:
  - '**접선**: 원과 한 점에서만 만나는 직선. 만나는 점이 **접점**'
  - '**접선의 길이**: 원 밖의 점 P에서 접점 A까지의 선분 PA의 길이'
order: 326
prerequisites: [middle/chord-properties, middle/triangle-congruence, middle/pythagorean-theorem, middle/right-triangle-congruence]
---

## 개념

직선이 원과 한 점에서만 만날 때, 이 직선을 원의 **접선**, 만나는 점을 **접점**이라고 합니다. 원 밖의 점 P에서 원에 그은 접선의 접점을 A라 할 때, 선분 PA의 길이를 점 P에서 원에 그은 **접선의 길이**라고 합니다.

1. 원의 접선은 그 접점을 지나는 반지름과 **수직**입니다.
2. 원 밖의 한 점 P에서 그 원에 그은 두 접선의 길이는 **같습니다**.

## 왜 그럴까? 성질 1

중심이 O, 반지름이 $r$인 원과 점 T에서 접하는 직선 $l$이 있습니다.

**1단계.** 직선 $l$ 위의 점 중 T가 아닌 점 Q를 아무거나 잡습니다. Q는 원 위에 있지 않습니다(접점은 T 하나뿐). 또 Q가 원 안에 있다면 직선이 원의 내부를 지나가므로 원과 두 점에서 만나게 되어 접선이라는 조건에 어긋납니다. 그러므로 Q는 원 밖에 있고, 따라서 $\overline{\text{OQ}} > r = \overline{\text{OT}}$입니다.

**2단계.** 즉 직선 $l$ 위의 점 중에서 중심 O에 **가장 가까운 점이 T**입니다.

**3단계.** 한 점에서 직선까지 가장 가까운 점은 그 점에서 직선에 내린 수선의 발입니다. (수선의 발이 아닌 점까지의 선분은 직각삼각형의 빗변이 되어 수선보다 깁니다.) 따라서 T는 O에서 $l$에 내린 수선의 발이고, $\overline{\text{OT}} \perp l$입니다.

## 왜 그럴까? 성질 2

**1단계. 그림 그리기.** 중심이 O인 원 밖의 점 P에서 원에 두 접선을 긋고, 접점을 각각 A, B라고 합니다. 선분 OA, OB, OP를 긋습니다.

**2단계. 직각 확인.** 성질 1에 의해 $\angle\text{PAO} = \angle\text{PBO} = 90^\circ$입니다.

**3단계. 합동 조건.** 두 직각삼각형 PAO와 PBO에서

- $\overline{\text{OP}}$는 공통 (빗변)
- $\overline{\text{OA}} = \overline{\text{OB}}$ (반지름)

이므로 $\triangle\text{PAO} \equiv \triangle\text{PBO}$ (**RHS 합동**)입니다.

**4단계. 결론.** 대응변이므로 $\overline{\text{PA}} = \overline{\text{PB}}$입니다. 또 대응각이므로 $\angle\text{APO} = \angle\text{BPO}$, 즉 선분 PO는 두 접선이 이루는 각을 이등분합니다.

## 활용: 원에 외접하는 사각형

사각형 ABCD의 네 변이 모두 한 원에 접할 때, 각 변 AB, BC, CD, DA 위의 접점을 P, Q, R, S라고 합니다. 각 꼭짓점에서 그은 두 접선의 길이가 같으므로

$$
\begin{aligned}
\overline{\text{AP}} &= \overline{\text{AS}}, \quad \overline{\text{BP}} = \overline{\text{BQ}} \\
\overline{\text{CR}} &= \overline{\text{CQ}}, \quad \overline{\text{DR}} = \overline{\text{DS}}
\end{aligned}
$$

입니다. 이것을 더해 정리하면

$$
\overline{\text{AB}} + \overline{\text{CD}} = \overline{\text{AD}} + \overline{\text{BC}}
$$

즉 **마주 보는 두 변의 길이의 합이 같습니다**.

## 예시

**예 1.** 반지름이 5인 원의 중심 O에서 13만큼 떨어진 점 P에서 그은 접선의 길이는, 직각삼각형 PAO에서

$$
\overline{\text{PA}} = \sqrt{13^2 - 5^2} = \sqrt{144} = 12
$$

**예 2.** 삼각형 ABC의 내접원이 변 BC, CA, AB와 각각 D, E, F에서 접하고, $\overline{\text{AB}} = 7$, $\overline{\text{BC}} = 8$, $\overline{\text{CA}} = 9$일 때 $\overline{\text{AF}} = x$라 하면 접선의 길이가 같으므로

$$
\overline{\text{AE}} = x,\ \ \overline{\text{BD}} = \overline{\text{BF}} = 7 - x
$$

$$
\overline{\text{CD}} = \overline{\text{CE}} = 9 - x
$$

$\overline{\text{BC}} = (7 - x) + (9 - x) = 8$에서 $16 - 2x = 8$, $x = 4$입니다.

## 자주 하는 실수

- 접선의 길이를 점 P에서 원의 중심까지의 거리로 착각하는 실수: 접선의 길이는 P에서 **접점**까지입니다.
- 직각이 어디에 있는지 헷갈리는 실수: 직각은 **접점**에 있고, 빗변은 $\overline{\text{OP}}$입니다.
