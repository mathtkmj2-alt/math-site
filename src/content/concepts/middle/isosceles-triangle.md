---
title: 이등변삼각형의 성질
level: middle
grade: 중2
category: 도형의 성질
summary: 이등변삼각형의 두 밑각의 크기는 같고, 꼭지각의 이등분선은 밑변을 수직이등분합니다. 삼각형의 합동으로 정당화할 수 있습니다.
formula: '\overline{AB} = \overline{AC} \iff \angle B = \angle C'
formulas:
  - name: 이등변삼각형의 두 밑각
    tex: '\overline{AB} = \overline{AC} \iff \angle B = \angle C'
points:
  - '**꼭지각**: 길이가 같은 두 변이 만드는 각'
  - '**밑변**: 꼭지각의 대변'
  - '**밑각**: 밑변의 양 끝 각'
  - '두 밑각의 크기는 같고, 역으로 두 내각의 크기가 같으면 이등변삼각형'
  - '꼭지각의 이등분선은 밑변을 **수직이등분**'
order: 216
prerequisites: [middle/triangle-congruence, elementary/triangle-types]
---

## 개념

두 변의 길이가 같은 삼각형을 **이등변삼각형**이라고 합니다. $\triangle ABC$에서 $\overline{AB} = \overline{AC}$일 때

- **꼭지각**: 길이가 같은 두 변이 만드는 각 $\angle A$
- **밑변**: 꼭지각과 마주 보는 변 $\overline{BC}$
- **밑각**: 밑변의 양 끝 각 $\angle B$, $\angle C$

## 성질

1. 이등변삼각형의 두 밑각의 크기는 같습니다. $\angle B = \angle C$
2. 이등변삼각형의 꼭지각의 이등분선은 밑변을 수직이등분합니다.
3. (역) 두 내각의 크기가 같은 삼각형은 이등변삼각형입니다.

## 왜 그럴까? (성질 1, 2)

**1단계.** $\overline{AB} = \overline{AC}$인 $\triangle ABC$에서 $\angle A$의 이등분선을 긋고, 이 선이 밑변 $\overline{BC}$와 만나는 점을 $D$라고 합니다.

**2단계.** $\triangle ABD$와 $\triangle ACD$를 비교합니다.

- $\overline{AB} = \overline{AC}$ (가정)
- $\angle BAD = \angle CAD$ ($\overline{AD}$는 $\angle A$의 이등분선)
- $\overline{AD}$는 공통

두 변의 길이와 그 끼인각의 크기가 각각 같으므로 **SAS 합동**입니다. $\triangle ABD \equiv \triangle ACD$

**3단계.** 합동인 삼각형의 대응각은 같으므로 $\angle B = \angle C$입니다. (성질 1)

**4단계.** 대응변도 같으므로 $\overline{BD} = \overline{CD}$입니다. 또 $\angle ADB = \angle ADC$이고 두 각의 합은 $180^\circ$이므로

$$
\angle ADB = \angle ADC = 90^\circ
$$

따라서 $\overline{AD}$는 $\overline{BC}$를 수직이등분합니다. (성질 2)

## 왜 그럴까? (성질 3)

**1단계.** $\triangle ABC$에서 $\angle B = \angle C$라고 합니다. $\angle A$의 이등분선과 $\overline{BC}$의 교점을 $D$라고 합니다.

**2단계.** 삼각형의 세 내각의 합은 $180^\circ$이므로

$$
\begin{aligned}
\angle ADB &= 180^\circ - \angle B - \angle BAD \\
\angle ADC &= 180^\circ - \angle C - \angle CAD
\end{aligned}
$$

$\angle B = \angle C$, $\angle BAD = \angle CAD$이므로 $\angle ADB = \angle ADC$입니다.

**3단계.** $\triangle ABD$와 $\triangle ACD$에서 $\overline{AD}$는 공통이고, 그 양 끝 각이 $\angle BAD = \angle CAD$, $\angle ADB = \angle ADC$로 같으므로 **ASA 합동**입니다. 따라서 $\overline{AB} = \overline{AC}$입니다.

## 이어서

이등변삼각형의 성질을 이용하면 직각삼각형에만 쓰는 합동 조건(RHA, RHS)을 얻습니다. [직각삼각형의 합동 조건](../right-triangle-congruence/)에서 이어집니다.

## 예시

$\overline{AB} = \overline{AC}$이고 $\angle A = 40^\circ$인 이등변삼각형의 밑각은

$$
\angle B = \angle C = \frac{180^\circ - 40^\circ}{2} = 70^\circ
$$

또 이 삼각형에서 $\overline{BC} = 10\,\text{cm}$이면, 꼭지각의 이등분선이 밑변을 이등분하므로 $\overline{BD} = 5\,\text{cm}$입니다.

> 참고: 정삼각형은 어느 두 변을 골라도 이등변삼각형이므로 세 내각이 모두 같고, 한 내각은 $60^\circ$입니다.

## 자주 하는 실수

- 같은 두 변이 아닌 각을 밑각으로 착각하기: 밑각은 **밑변**의 양 끝 각입니다.
- 꼭지각의 이등분선 대신 아무 꼭짓점에서 그은 선에 성질 2를 쓰기.
