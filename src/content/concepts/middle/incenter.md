---
title: 삼각형의 내심
level: middle
grade: 중2
category: 도형의 성질
summary: 삼각형의 세 내각의 이등분선은 한 점에서 만나고, 이 점(내심)에서 세 변까지의 거리는 모두 같습니다. 내심은 내접원의 중심입니다.
formula: '\begin{aligned}&\angle BIC = 90^\circ + \dfrac{1}{2}\angle A \\ &\triangle ABC = \dfrac{1}{2}r(a + b + c)\end{aligned}'
formulas:
  - name: 내심과 각의 크기
    tex: '\angle BIC = 90^\circ + \dfrac{1}{2}\angle A'
  - name: 내접원의 반지름과 삼각형의 넓이
    tex: '\triangle ABC = \dfrac{1}{2}r(a + b + c)'
    note: '$r$: 내접원의 반지름, $a$, $b$, $c$: 세 변의 길이'
points:
  - '**내심** $I$: 내접원의 중심 = 세 내각의 이등분선의 교점'
  - '내심에서 세 변까지의 거리는 같음 (내접원의 반지름 $r$)'
  - '내심은 삼각형의 모양과 상관없이 항상 **내부**에 있음'
order: 220
prerequisites: [middle/triangle-congruence, middle/isosceles-triangle, middle/right-triangle-congruence]
---

## 개념

- 원이 다각형의 모든 변에 접할 때, 원이 다각형에 **내접**한다고 하고 이 원을 **내접원**이라고 합니다.
- 삼각형의 내접원의 중심을 **내심**이라 하고, 보통 $I$로 나타냅니다.
- 원의 접선은 접점을 지나는 반지름과 수직이므로, 내심에서 각 변에 내린 수선의 길이가 내접원의 반지름입니다.

## 성질

1. 삼각형의 세 내각의 이등분선은 한 점 $I$에서 만나고, 이 점이 내심입니다.
2. 내심에서 세 변까지의 거리는 같습니다. (내접원의 반지름)
3. 내심은 삼각형의 모양과 상관없이 항상 삼각형의 **내부**에 있습니다.

## 왜 그럴까?

**1단계. 각의 이등분선 위의 점은 두 변까지의 거리가 같습니다.**

$\angle B$의 이등분선 위에 점 $P$를 잡고, $P$에서 두 변 $\overline{BA}$, $\overline{BC}$에 내린 수선의 발을 각각 $E$, $D$라고 합니다. $\triangle PBE$와 $\triangle PBD$에서

- $\angle PEB = \angle PDB = 90^\circ$
- $\overline{PB}$는 공통(빗변)
- $\angle PBE = \angle PBD$ ($\overline{BP}$는 각의 이등분선)

이므로 **RHA 합동**이고, $\overline{PE} = \overline{PD}$입니다.

**2단계.** $\triangle ABC$에서 $\angle A$와 $\angle B$의 이등분선이 만나는 점을 $I$라 하고, $I$에서 $\overline{BC}$, $\overline{CA}$, $\overline{AB}$에 내린 수선의 발을 각각 $D$, $E$, $F$라고 합니다. 1단계에 따라

$$
\overline{IE} = \overline{IF}, \quad \overline{IF} = \overline{ID}
$$

이므로 $\overline{ID} = \overline{IE} = \overline{IF}$입니다.

**3단계. $I$는 $\angle C$의 이등분선 위에도 있습니다.**

$\triangle ICD$와 $\triangle ICE$에서 $\angle IDC = \angle IEC = 90^\circ$, $\overline{IC}$는 공통(빗변), $\overline{ID} = \overline{IE}$이므로 **RHS 합동**입니다. 따라서 $\angle ICD = \angle ICE$, 즉 $\overline{CI}$는 $\angle C$의 이등분선입니다.

**4단계.** 그러므로 세 내각의 이등분선은 한 점 $I$에서 만납니다. $I$를 중심으로 반지름이 $\overline{ID}$인 원을 그리면 세 변에 모두 접하므로, 이 원이 내접원이고 $I$가 내심입니다.

## 내심과 각의 크기

$\angle BIC = 90^\circ + \dfrac{1}{2}\angle A$입니다.

**1단계.** $\overline{BI}$, $\overline{CI}$는 각의 이등분선이므로

$$
\angle IBC + \angle ICB = \frac{1}{2}(\angle B + \angle C)
$$

**2단계.** $\angle B + \angle C = 180^\circ - \angle A$이므로

$$
\angle IBC + \angle ICB = 90^\circ - \frac{1}{2}\angle A
$$

**3단계.** $\triangle IBC$의 내각의 합에서

$$
\begin{aligned}
\angle BIC &= 180^\circ - \left(90^\circ - \frac{1}{2}\angle A\right) \\
&= 90^\circ + \frac{1}{2}\angle A
\end{aligned}
$$

## 내접원의 반지름과 넓이

내접원의 반지름을 $r$, 세 변의 길이를 $a$, $b$, $c$라고 합니다. $\triangle ABC$를 $\triangle IBC$, $\triangle ICA$, $\triangle IAB$로 나누면 세 삼각형의 높이는 모두 $r$이므로

$$
\begin{aligned}
\triangle ABC &= \frac{1}{2}ar + \frac{1}{2}br + \frac{1}{2}cr \\
&= \frac{1}{2}r(a + b + c)
\end{aligned}
$$

## 예시

**예 1.** 세 변의 길이가 $3$, $4$, $5$인 직각삼각형의 넓이는 $\dfrac{1}{2} \times 3 \times 4 = 6$이고 둘레는 $12$입니다. 따라서

$$
6 = \frac{1}{2} \times r \times 12, \quad r = 1
$$

**예 2.** $\angle A = 60^\circ$이면 $\angle BIC = 90^\circ + 30^\circ = 120^\circ$입니다.

## 자주 하는 실수

- 내심에서 세 **꼭짓점**까지의 거리가 같다고 하기: 같은 것은 세 **변**까지의 거리입니다.
- $\angle BIC = 2\angle A$로 쓰기: 이것은 외심의 성질($\angle BOC = 2\angle A$)입니다.
