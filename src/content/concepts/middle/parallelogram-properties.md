---
title: 평행사변형의 성질
level: middle
grade: 중2
category: 도형의 성질
summary: 평행사변형은 두 쌍의 대변의 길이가 각각 같고, 두 쌍의 대각의 크기가 각각 같으며, 두 대각선이 서로를 이등분합니다. 엇각과 삼각형의 합동으로 정당화합니다.
formula: '\begin{aligned}&\overline{AB} = \overline{DC},\ \overline{AD} = \overline{BC} \\ &\angle A = \angle C,\ \angle B = \angle D \\ &\overline{OA} = \overline{OC},\ \overline{OB} = \overline{OD}\end{aligned}'
formulas:
  - name: 두 쌍의 대변의 길이가 각각 같음
    tex: '\overline{AB} = \overline{DC},\ \overline{AD} = \overline{BC}'
  - name: 두 쌍의 대각의 크기가 각각 같음
    tex: '\angle A = \angle C,\ \angle B = \angle D'
  - name: 두 대각선은 서로를 이등분
    tex: '\overline{OA} = \overline{OC},\ \overline{OB} = \overline{OD}'
    note: '$O$는 두 대각선의 교점'
points:
  - '**평행사변형**: 두 쌍의 대변이 각각 평행한 사각형 (정의)'
  - '**평행사변형이 되는 조건**: 다음 중 하나를 만족하면 평행사변형'
  - '두 쌍의 대변이 각각 평행'
  - '두 쌍의 대변의 길이가 각각 같음'
  - '두 쌍의 대각의 크기가 각각 같음'
  - '두 대각선이 서로 다른 것을 이등분'
  - '한 쌍의 대변이 평행하고 그 길이가 같음'
order: 222
prerequisites: [middle/parallel-lines, middle/triangle-congruence]
---

## 개념

두 쌍의 대변이 각각 평행한 사각형을 **평행사변형**이라고 합니다. 사각형 $ABCD$에서

$$
\overline{AB} \parallel \overline{DC}, \quad \overline{AD} \parallel \overline{BC}
$$

이면 평행사변형이고, 기호로 $\square ABCD$처럼 씁니다. 이것이 **정의**이고, 아래 성질들은 정의에서 이끌어 냅니다.

## 성질

평행사변형 $ABCD$에서

1. 두 쌍의 대변의 길이는 각각 같습니다. $\overline{AB} = \overline{DC}$, $\overline{AD} = \overline{BC}$
2. 두 쌍의 대각의 크기는 각각 같습니다. $\angle A = \angle C$, $\angle B = \angle D$
3. 두 대각선은 서로를 이등분합니다. 대각선의 교점을 $O$라 하면 $\overline{OA} = \overline{OC}$, $\overline{OB} = \overline{OD}$

## 왜 그럴까? (성질 1, 2)

**1단계.** 대각선 $\overline{AC}$를 그어 $\triangle ABC$와 $\triangle CDA$로 나눕니다.

**2단계.** 평행선의 엇각은 크기가 같으므로

- $\overline{AB} \parallel \overline{DC}$에서 $\angle BAC = \angle DCA$ (엇각)
- $\overline{AD} \parallel \overline{BC}$에서 $\angle BCA = \angle DAC$ (엇각)

**3단계.** $\overline{AC}$는 공통이고, 그 양 끝 각이 각각 같으므로 **ASA 합동**입니다. $\triangle ABC \equiv \triangle CDA$

**4단계.** 대응변이 같으므로 $\overline{AB} = \overline{CD}$, $\overline{BC} = \overline{DA}$입니다. (성질 1)

**5단계.** 대응각이 같으므로 $\angle B = \angle D$입니다. 또

$$
\begin{aligned}
\angle A &= \angle BAC + \angle DAC \\
&= \angle DCA + \angle BCA = \angle C
\end{aligned}
$$

입니다. (성질 2)

## 왜 그럴까? (성질 3)

**1단계.** 두 대각선 $\overline{AC}$, $\overline{BD}$의 교점을 $O$라 하고, $\triangle OAB$와 $\triangle OCD$를 비교합니다.

**2단계.**

- $\overline{AB} = \overline{CD}$ (성질 1)
- $\angle OAB = \angle OCD$ ($\overline{AB} \parallel \overline{DC}$, 엇각)
- $\angle OBA = \angle ODC$ ($\overline{AB} \parallel \overline{DC}$, 엇각)

한 변의 길이와 그 양 끝 각이 같으므로 **ASA 합동**입니다.

**3단계.** 따라서 $\overline{OA} = \overline{OC}$, $\overline{OB} = \overline{OD}$입니다.

> 참고: 평행사변형에서 이웃한 두 각의 크기의 합은 $180^\circ$입니다. $\overline{AD} \parallel \overline{BC}$에서 $\angle A$와 $\angle B$는 같은 쪽의 내각(동측내각)이기 때문입니다.

## 평행사변형이 되는 조건

사각형이 다음 중 하나를 만족하면 평행사변형입니다.

1. 두 쌍의 대변이 각각 평행하다. (정의)
2. 두 쌍의 대변의 길이가 각각 같다.
3. 두 쌍의 대각의 크기가 각각 같다.
4. 두 대각선이 서로를 이등분한다.
5. 한 쌍의 대변이 평행하고, 그 길이가 같다.

예를 들어 조건 5는 이렇게 설명합니다. $\overline{AD} \parallel \overline{BC}$, $\overline{AD} = \overline{BC}$인 사각형 $ABCD$에서 대각선 $\overline{AC}$를 그으면 $\angle DAC = \angle BCA$(엇각), $\overline{AC}$는 공통이므로 $\triangle ACD \equiv \triangle CAB$ (**SAS 합동**)입니다. 그러면 $\angle DCA = \angle BAC$이고, 이 두 각은 엇각이므로 $\overline{AB} \parallel \overline{DC}$입니다. 두 쌍의 대변이 평행하므로 평행사변형입니다.

## 예시

평행사변형 $ABCD$에서 $\overline{AB} = 6\,\text{cm}$, $\overline{BC} = 9\,\text{cm}$, $\angle A = 110^\circ$이면

- $\overline{CD} = 6\,\text{cm}$, $\overline{AD} = 9\,\text{cm}$, 둘레는 $2 \times (6 + 9) = 30\,\text{cm}$
- $\angle C = 110^\circ$, $\angle B = \angle D = 180^\circ - 110^\circ = 70^\circ$

대각선 $\overline{AC} = 14\,\text{cm}$이면 $\overline{OA} = \overline{OC} = 7\,\text{cm}$입니다.

## 자주 하는 실수

- 대각선의 길이가 같다고 하기: 그것은 직사각형의 성질이고, 평행사변형의 대각선은 서로를 **이등분**할 뿐 길이는 다를 수 있습니다.
- "한 쌍의 대변이 평행하고, **다른** 한 쌍의 대변의 길이가 같다"는 평행사변형의 조건이 아닙니다. (등변사다리꼴이 반례입니다.)
