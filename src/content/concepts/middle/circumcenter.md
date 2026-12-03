---
title: 삼각형의 외심
level: middle
grade: 중2
category: 도형의 성질
summary: 삼각형의 세 변의 수직이등분선은 한 점에서 만나고, 이 점(외심)에서 세 꼭짓점까지의 거리는 모두 같습니다. 외심은 외접원의 중심입니다.
formula: '\begin{aligned}&\overline{OA} = \overline{OB} = \overline{OC} \\ &\angle BOC = 2\angle A\end{aligned}'
formulas:
  - name: 외심에서 세 꼭짓점까지의 거리
    tex: '\overline{OA} = \overline{OB} = \overline{OC}'
  - name: 외심과 중심각
    tex: '\angle BOC = 2\angle A'
    note: '외심이 삼각형의 내부에 있을 때'
points:
  - '**외심** $O$: 외접원의 중심 = 세 변의 수직이등분선의 교점'
  - '외심에서 세 꼭짓점까지의 거리는 같음 (외접원의 반지름)'
  - '위치: 예각삼각형은 **내부**, 직각삼각형은 **빗변의 중점**, 둔각삼각형은 **외부**'
  - '직각삼각형의 외접원의 반지름은 빗변의 길이의 절반'
order: 218
prerequisites: [middle/triangle-congruence, middle/isosceles-triangle]
---

## 개념

- 원이 다각형의 모든 꼭짓점을 지날 때, 원이 다각형에 **외접**한다고 하고 이 원을 **외접원**이라고 합니다.
- 삼각형의 외접원의 중심을 **외심**이라 하고, 보통 $O$로 나타냅니다.

## 성질

1. 삼각형의 세 변의 수직이등분선은 한 점 $O$에서 만나고, 이 점이 외심입니다.
2. 외심에서 세 꼭짓점까지의 거리는 같습니다. $\overline{OA} = \overline{OB} = \overline{OC}$ (외접원의 반지름)

## 왜 그럴까?

**1단계. 수직이등분선 위의 점은 양 끝점에서 거리가 같습니다.**

$\overline{AB}$의 중점을 $M$이라 하고, $M$을 지나고 $\overline{AB}$에 수직인 직선 위에 점 $O$를 잡습니다. $\triangle OAM$과 $\triangle OBM$에서

- $\overline{AM} = \overline{BM}$ ($M$은 중점)
- $\angle OMA = \angle OMB = 90^\circ$
- $\overline{OM}$은 공통

이므로 **SAS 합동**이고, $\overline{OA} = \overline{OB}$입니다.

**2단계.** $\triangle ABC$에서 $\overline{AB}$의 수직이등분선과 $\overline{BC}$의 수직이등분선이 만나는 점을 $O$라고 합니다. 1단계에 따라

$$
\overline{OA} = \overline{OB}, \quad \overline{OB} = \overline{OC}
$$

이므로 $\overline{OA} = \overline{OB} = \overline{OC}$입니다.

**3단계. $O$는 $\overline{AC}$의 수직이등분선 위에도 있습니다.**

$\overline{AC}$의 중점을 $N$이라 하면, $\triangle OAN$과 $\triangle OCN$에서 $\overline{OA} = \overline{OC}$(2단계), $\overline{AN} = \overline{CN}$, $\overline{ON}$은 공통이므로 **SSS 합동**입니다. 따라서 $\angle ONA = \angle ONC$이고, 두 각의 합이 $180^\circ$이므로 둘 다 $90^\circ$입니다. 즉 $\overline{ON}$은 $\overline{AC}$의 수직이등분선입니다.

**4단계.** 그러므로 세 변의 수직이등분선은 한 점 $O$에서 만납니다. $O$를 중심으로 반지름이 $\overline{OA}$인 원을 그리면 세 꼭짓점 $A$, $B$, $C$를 모두 지나므로, 이 원이 외접원이고 $O$가 외심입니다.

## 외심의 위치

- **예각삼각형**: 삼각형의 내부
- **직각삼각형**: 빗변의 중점
- **둔각삼각형**: 삼각형의 외부

직각삼각형에서 외심이 빗변의 중점이므로, **빗변의 중점에서 세 꼭짓점까지의 거리가 같습니다**. 즉 외접원의 반지름은 빗변의 길이의 절반입니다.

## 외심과 각의 크기

외심 $O$가 $\triangle ABC$의 내부에 있을 때 $\angle BOC = 2\angle A$입니다.

**1단계.** $\overline{OA} = \overline{OB}$이므로 $\triangle OAB$는 이등변삼각형이고 $\angle OAB = \angle OBA$입니다. 같은 이유로 $\angle OAC = \angle OCA$입니다.

**2단계.** 반직선 $AO$를 그어 $\overline{BC}$와 만나는 점을 $D$라 합니다. 삼각형의 한 외각의 크기는 이웃하지 않은 두 내각의 합과 같으므로 $\triangle OAB$에서

$$
\angle BOD = \angle OAB + \angle OBA = 2\angle OAB
$$

같은 방법으로 $\angle COD = 2\angle OAC$입니다.

**3단계.** 두 식을 더하면

$$
\angle BOC = 2(\angle OAB + \angle OAC) = 2\angle A
$$

## 예시

**예 1.** 빗변의 길이가 $10\,\text{cm}$인 직각삼각형의 외접원의 반지름은 $5\,\text{cm}$입니다.

**예 2.** 외심 $O$가 내부에 있는 $\triangle ABC$에서 $\angle A = 50^\circ$이면 $\angle BOC = 100^\circ$입니다. 이때 $\triangle OBC$는 이등변삼각형이므로

$$
\angle OBC = \frac{180^\circ - 100^\circ}{2} = 40^\circ
$$

> 참고: 외심이 내부에 있을 때 $\angle OAB + \angle OBC + \angle OCA = 90^\circ$도 성립합니다. 세 쌍의 같은 각을 모두 더하면 삼각형의 내각의 합 $180^\circ$가 되기 때문입니다.

## 자주 하는 실수

- 외심과 내심 혼동: 외심은 **변의 수직이등분선**, 내심은 **각의 이등분선**의 교점입니다.
- 외심에서 세 **변**까지의 거리가 같다고 하기: 같은 것은 세 **꼭짓점**까지의 거리입니다.
