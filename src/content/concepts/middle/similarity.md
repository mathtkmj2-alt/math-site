---
title: 도형의 닮음과 닮음비
level: middle
grade: 중2
category: 도형의 닮음
summary: 한 도형을 일정한 비율로 확대하거나 축소한 도형은 처음 도형과 닮음입니다. 닮은 도형은 대응변의 길이의 비가 일정하고 대응각의 크기가 같습니다.
formula: '\begin{aligned}&\triangle ABC \backsim \triangle DEF \\ &\overline{AB} : \overline{DE} = \overline{BC} : \overline{EF} = \overline{CA} : \overline{FD} \\ &\angle A = \angle D,\ \angle B = \angle E,\ \angle C = \angle F\end{aligned}'
formulas:
  - name: 닮음의 기호
    tex: '\triangle ABC \backsim \triangle DEF'
  - name: 대응변의 길이의 비는 일정
    tex: '\overline{AB} : \overline{DE} = \overline{BC} : \overline{EF} = \overline{CA} : \overline{FD}'
  - name: 대응각의 크기는 같음
    tex: '\angle A = \angle D,\ \angle B = \angle E,\ \angle C = \angle F'
points:
  - '**닮음**: 한 도형을 일정한 비율로 확대·축소한 것이 다른 도형과 합동인 관계 (기호 $\backsim$)'
  - '대응하는 꼭짓점의 순서대로 씀. **닮음비**: 대응변의 길이의 비'
  - '변의 수가 같은 정다각형끼리, 두 원, 두 구는 항상 닮은 도형'
  - '닮은 입체도형: 대응하는 모서리의 길이의 비가 일정하고, 대응하는 면은 닮은 도형'
order: 226
prerequisites: [elementary/congruence-symmetry, elementary/proportion]
---

## 개념

- 한 도형을 일정한 비율로 확대하거나 축소한 것이 다른 도형과 합동일 때, 두 도형은 서로 **닮음**인 관계에 있다고 하고, 닮음인 두 도형을 **닮은 도형**이라고 합니다.
- $\triangle ABC$와 $\triangle DEF$가 닮은 도형이면 기호 $\backsim$를 써서 $\triangle ABC \backsim \triangle DEF$로 나타냅니다. 이때 **대응하는 꼭짓점의 순서대로** 씁니다. ($A \leftrightarrow D$, $B \leftrightarrow E$, $C \leftrightarrow F$)
- 닮은 두 도형에서 대응변의 길이의 비를 **닮음비**라고 합니다.

## 닮은 평면도형의 성질

$\triangle ABC \backsim \triangle DEF$이고 닮음비가 $m : n$이면

1. 대응변의 길이의 비는 일정합니다.

$$
\overline{AB} : \overline{DE} = \overline{BC} : \overline{EF} = \overline{CA} : \overline{FD} = m : n
$$

2. 대응각의 크기는 각각 같습니다. $\angle A = \angle D$, $\angle B = \angle E$, $\angle C = \angle F$

## 왜 그럴까?

**1단계.** $\triangle ABC$를 $k$배 확대(또는 축소)한 도형을 $\triangle A'B'C'$이라고 합니다. 확대·축소는 모든 길이를 똑같이 $k$배 하는 것이므로

$$
\begin{aligned}
\overline{A'B'} &= k\overline{AB} \\
\overline{B'C'} &= k\overline{BC} \\
\overline{C'A'} &= k\overline{CA}
\end{aligned}
$$

이고, 모양은 바뀌지 않으므로 각의 크기는 그대로입니다.

**2단계.** 닮음의 뜻에 따라 $\triangle A'B'C' \equiv \triangle DEF$입니다. 합동인 도형은 대응변의 길이와 대응각의 크기가 같으므로 $\overline{DE} = k\overline{AB}$, $\overline{EF} = k\overline{BC}$, $\overline{FD} = k\overline{CA}$이고 대응각도 같습니다.

**3단계.** 따라서 $\overline{AB} : \overline{DE} = 1 : k$이고 나머지 대응변의 비도 모두 $1 : k$로 같습니다. 이 일정한 비가 닮음비입니다.

**4단계. 둘레의 비.** 세 변이 모두 $k$배가 되므로 둘레도

$$
k\overline{AB} + k\overline{BC} + k\overline{CA} = k(\overline{AB} + \overline{BC} + \overline{CA})
$$

로 $k$배입니다. 즉 닮은 도형의 **둘레의 비는 닮음비와 같습니다**.

## 항상 닮은 도형

변의 수가 같은 정다각형끼리, 두 원, 두 구는 크기와 상관없이 항상 닮은 도형입니다. 예를 들어 모든 정사각형은 네 각이 $90^\circ$로 같고 네 변의 비가 일정하므로 서로 닮음입니다. 반면 두 직사각형이나 두 마름모는 닮음이 아닐 수도 있습니다.

## 닮은 입체도형

입체도형도 같은 방법으로 닮음을 정의합니다. 닮은 두 입체도형에서 대응하는 모서리의 길이의 비는 일정하고(닮음비), 대응하는 면은 서로 닮은 도형입니다.

## 예시

**예 1.** $\triangle ABC \backsim \triangle DEF$이고 $\overline{AB} = 4$, $\overline{BC} = 6$, $\overline{DE} = 6$일 때 닮음비는 $4 : 6 = 2 : 3$입니다. 따라서

$$
6 : \overline{EF} = 2 : 3, \quad \overline{EF} = 9
$$

**예 2.** 닮음비가 $2 : 3$인 두 삼각형에서 작은 삼각형의 둘레가 $12\,\text{cm}$이면 큰 삼각형의 둘레는 $12 \times \dfrac{3}{2} = 18\,\text{cm}$입니다.

> 참고: 닮음비가 $m : n$이면 넓이의 비는 $m^2 : n^2$, 입체도형의 부피의 비는 $m^3 : n^3$입니다. 가로와 세로(와 높이)가 모두 $\dfrac{n}{m}$배가 되기 때문입니다.

## 자주 하는 실수

- 대응하는 꼭짓점의 순서를 맞추지 않고 쓰기: $\triangle ABC \backsim \triangle DEF$와 $\triangle ABC \backsim \triangle EDF$는 다른 뜻입니다.
- 닮음비를 대응하지 않는 변으로 구하기: 반드시 대응변끼리 비교합니다.
- 둘레의 비가 닮음비와 같다고 해서 넓이의 비도 같다고 생각하기.
