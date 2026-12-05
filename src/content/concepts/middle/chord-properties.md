---
title: 원의 현에 대한 성질
level: middle
grade: 중3
category: 원의 성질
summary: 원의 중심에서 현에 내린 수선은 그 현을 이등분하고, 중심에서 같은 거리에 있는 두 현의 길이는 같습니다. 모두 반지름이 같다는 사실과 RHS 합동으로 설명됩니다.
formula: '\begin{aligned}&\overline{\text{OM}} \perp \overline{\text{AB}} \Rightarrow \overline{\text{AM}} = \overline{\text{BM}} \\ &\overline{\text{OM}} = \overline{\text{ON}} \iff \overline{\text{AB}} = \overline{\text{CD}}\end{aligned}'
formulas:
  - name: 현의 수직이등분
    tex: '\overline{\text{OM}} \perp \overline{\text{AB}} \Rightarrow \overline{\text{AM}} = \overline{\text{BM}}'
  - name: 현의 길이와 중심까지의 거리
    tex: '\overline{\text{OM}} = \overline{\text{ON}} \iff \overline{\text{AB}} = \overline{\text{CD}}'
points:
  - '**현**: 원 위의 두 점을 이은 선분'
  - '원의 중심에서 현에 내린 수선은 그 현을 **이등분**'
  - '현의 수직이등분선은 원의 **중심을 지남**'
  - '중심에서 같은 거리에 있는 두 현의 길이는 같고, 길이가 같은 두 현은 중심에서 같은 거리'
order: 324
prerequisites: [middle/triangle-congruence, middle/isosceles-triangle, middle/pythagorean-theorem, middle/right-triangle-congruence]
---

## 개념

원 위의 두 점을 이은 선분을 **현**이라고 합니다. 원의 중심 O에 대하여 다음 성질이 성립합니다.

1. 원의 중심에서 현에 내린 수선은 그 현을 **이등분**합니다.
2. 현의 수직이등분선은 원의 **중심을 지납니다**.
3. 원의 중심에서 같은 거리에 있는 두 현의 길이는 **같습니다**.
4. 길이가 같은 두 현은 원의 중심에서 같은 거리에 있습니다.

## 왜 그럴까? 성질 1

**1단계. 그림 그리기.** 중심이 O인 원에 현 AB가 있습니다(AB는 지름이 아니라고 합니다). 점 O에서 현 AB에 수선을 내리고, 그 발을 M이라고 합니다. 그리고 반지름 OA, OB를 긋습니다.

**2단계. 두 직각삼각형을 비교합니다.** 삼각형 OAM과 OBM에서

- $\angle\text{OMA} = \angle\text{OMB} = 90^\circ$ (수선이므로)
- $\overline{\text{OA}} = \overline{\text{OB}}$ (반지름, 두 삼각형의 빗변)
- $\overline{\text{OM}}$은 공통

입니다. 빗변과 다른 한 변의 길이가 각각 같으므로 $\triangle\text{OAM} \equiv \triangle\text{OBM}$ (**RHS 합동**)입니다.

**3단계. 결론.** 합동인 삼각형의 대응변이므로 $\overline{\text{AM}} = \overline{\text{BM}}$, 즉 점 M은 현 AB의 중점입니다.

> AB가 지름이면 중심 O가 이미 AB의 중점이므로 성질이 바로 성립합니다.

## 왜 그럴까? 성질 2

현 AB의 양 끝점에서 같은 거리에 있는 점들은 모두 AB의 수직이등분선 위에 있습니다. 원의 중심 O는 $\overline{\text{OA}} = \overline{\text{OB}}$ (반지름)이므로 A, B에서 같은 거리에 있고, 따라서 AB의 수직이등분선 위에 있습니다.

이 성질을 쓰면 원의 일부(호)만 남아 있어도 중심을 찾을 수 있습니다. 호 위에 현을 두 개 긋고 각각의 수직이등분선을 그리면, 두 직선의 교점이 원의 중심입니다.

## 왜 그럴까? 성질 3, 4

**1단계. 그림 그리기.** 중심이 O인 원에 두 현 AB, CD가 있고, O에서 각 현에 내린 수선의 발을 M, N이라고 합니다. 성질 1에 의해 M, N은 각 현의 중점이므로

$$
\overline{\text{AB}} = 2\overline{\text{AM}}, \quad \overline{\text{CD}} = 2\overline{\text{CN}}
$$

**2단계. 성질 3.** $\overline{\text{OM}} = \overline{\text{ON}}$이라고 합시다. 직각삼각형 OAM과 OCN에서

- $\angle\text{OMA} = \angle\text{ONC} = 90^\circ$
- $\overline{\text{OA}} = \overline{\text{OC}}$ (반지름, 빗변)
- $\overline{\text{OM}} = \overline{\text{ON}}$

이므로 **RHS 합동**입니다. 따라서 $\overline{\text{AM}} = \overline{\text{CN}}$이고, 두 배를 하면 $\overline{\text{AB}} = \overline{\text{CD}}$입니다.

**3단계. 성질 4.** 거꾸로 $\overline{\text{AB}} = \overline{\text{CD}}$이면 $\overline{\text{AM}} = \overline{\text{CN}}$입니다. 위의 두 직각삼각형은 빗변($\overline{\text{OA}} = \overline{\text{OC}}$)과 다른 한 변($\overline{\text{AM}} = \overline{\text{CN}}$)이 같아 역시 RHS 합동이므로 $\overline{\text{OM}} = \overline{\text{ON}}$입니다.

## 예시

**예 1.** 반지름이 5 cm인 원의 중심 O에서 현 AB까지의 거리가 3 cm일 때 현의 길이를 구합니다. 수선의 발을 M이라 하면 직각삼각형 OAM에서

$$
\overline{\text{AM}} = \sqrt{5^2 - 3^2} = \sqrt{16} = 4
$$

성질 1에 의해 $\overline{\text{AB}} = 2 \times 4 = 8\ (\text{cm})$입니다.

**예 2.** 길이가 $12$인 현이 중심에서 $\sqrt{13}$만큼 떨어져 있을 때 반지름 $r$은

$$
r = \sqrt{6^2 + (\sqrt{13})^2} = \sqrt{49} = 7
$$

## 자주 하는 실수

- 현의 길이 전체를 직각삼각형의 한 변으로 쓰는 실수: 직각삼각형의 변은 현의 **절반**입니다.
- "중심에서 현까지의 거리"를 아무 선분이나 재는 실수: 거리는 중심에서 현에 내린 **수선**의 길이입니다.
