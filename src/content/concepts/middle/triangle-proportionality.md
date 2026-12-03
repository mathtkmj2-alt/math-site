---
title: 삼각형과 평행선
level: middle
grade: 중2
category: 도형의 닮음
summary: 삼각형의 한 변에 평행한 직선은 나머지 두 변을 같은 비로 나눕니다. 닮은 삼각형과 평행사변형을 이용해 정당화합니다.
formula: '\begin{aligned}&\overline{BC} \parallel \overline{DE}\ \Rightarrow \\ &\overline{AD} : \overline{AB} = \overline{AE} : \overline{AC} = \overline{DE} : \overline{BC} \\ &\overline{AD} : \overline{DB} = \overline{AE} : \overline{EC}\end{aligned}'
formulas:
  - name: 삼각형과 평행선 (1)
    tex: '\overline{AD} : \overline{AB} = \overline{AE} : \overline{AC} = \overline{DE} : \overline{BC}'
    note: '$\overline{BC} \parallel \overline{DE}$일 때'
  - name: 삼각형과 평행선 (2)
    tex: '\overline{AD} : \overline{DB} = \overline{AE} : \overline{EC}'
    note: '$\overline{BC} \parallel \overline{DE}$일 때'
  - name: 평행선 사이의 선분의 길이의 비
    tex: '\overline{AB} : \overline{BC} = \overline{A''B''} : \overline{B''C''}'
    note: '세 평행선이 두 직선과 $A$, $B$, $C$와 $A''$, $B''$, $C''$에서 만날 때'
points:
  - '$D$, $E$는 각각 $\overline{AB}$, $\overline{AC}$ 위의 점'
  - '**역**: $\overline{AD} : \overline{DB} = \overline{AE} : \overline{EC}$이면 $\overline{BC} \parallel \overline{DE}$'
order: 230
prerequisites: [middle/triangle-similarity, middle/parallel-lines, middle/parallelogram-properties]
---

## 성질

$\triangle ABC$에서 변 $\overline{AB}$, $\overline{AC}$ 위의 점을 각각 $D$, $E$라고 할 때, $\overline{BC} \parallel \overline{DE}$이면

1. $\overline{AD} : \overline{AB} = \overline{AE} : \overline{AC} = \overline{DE} : \overline{BC}$
2. $\overline{AD} : \overline{DB} = \overline{AE} : \overline{EC}$

또 **역**도 성립합니다. $\overline{AD} : \overline{DB} = \overline{AE} : \overline{EC}$이면 $\overline{BC} \parallel \overline{DE}$입니다.

## 왜 그럴까? (성질 1)

**1단계.** $\triangle ADE$와 $\triangle ABC$를 비교합니다. $\overline{DE} \parallel \overline{BC}$이므로 평행선의 동위각은 같습니다.

$$
\angle ADE = \angle ABC, \quad \angle AED = \angle ACB
$$

**2단계.** 두 쌍의 대응각이 같으므로 $\triangle ADE \backsim \triangle ABC$ (**AA 닮음**)입니다. ($\angle A$가 공통이라는 것과 동위각 하나만 써도 됩니다.)

**3단계.** 닮은 삼각형의 대응변의 비는 같으므로

$$
\overline{AD} : \overline{AB} = \overline{AE} : \overline{AC} = \overline{DE} : \overline{BC}
$$

## 왜 그럴까? (성질 2)

성질 2는 $\overline{DE}$가 아니라 잘린 두 부분 $\overline{AD}$와 $\overline{DB}$의 비이므로, 다른 닮은 삼각형을 만듭니다.

**1단계.** 점 $E$를 지나 $\overline{AB}$에 평행한 직선을 긋고, $\overline{BC}$와 만나는 점을 $F$라고 합니다.

**2단계.** 사각형 $DBFE$는 $\overline{DB} \parallel \overline{EF}$, $\overline{DE} \parallel \overline{BF}$이므로 평행사변형입니다. 따라서 $\overline{DB} = \overline{EF}$입니다.

**3단계.** $\triangle ADE$와 $\triangle EFC$를 비교합니다.

- $\overline{AB} \parallel \overline{EF}$이므로 $\angle DAE = \angle FEC$ (동위각)
- $\overline{DE} \parallel \overline{BC}$이므로 $\angle AED = \angle ECF$ (동위각)

따라서 $\triangle ADE \backsim \triangle EFC$ (**AA 닮음**)입니다.

**4단계.** 대응변의 비에서 $\overline{AD} : \overline{EF} = \overline{AE} : \overline{EC}$이고, 2단계에서 $\overline{EF} = \overline{DB}$이므로

$$
\overline{AD} : \overline{DB} = \overline{AE} : \overline{EC}
$$

> 참고: $D$, $E$가 변 $\overline{AB}$, $\overline{AC}$의 연장선 위에 있을 때도 $\overline{BC} \parallel \overline{DE}$이면 같은 비례 관계가 성립합니다.

## 평행선 사이의 선분의 길이의 비

세 평행선 $l$, $m$, $n$이 두 직선과 각각 $A$, $B$, $C$와 $A'$, $B'$, $C'$에서 만나면

$$
\overline{AB} : \overline{BC} = \overline{A'B'} : \overline{B'C'}
$$

**이유.** 점 $A$를 지나 직선 $A'C'$에 평행한 직선을 긋고, $m$, $n$과 만나는 점을 $P$, $Q$라 하면 $\overline{AP} = \overline{A'B'}$, $\overline{PQ} = \overline{B'C'}$입니다(평행사변형의 대변). $\triangle ACQ$에서 $\overline{BP} \parallel \overline{CQ}$이므로 성질 2에 따라 $\overline{AB} : \overline{BC} = \overline{AP} : \overline{PQ}$입니다.

## 예시

$\triangle ABC$에서 $\overline{DE} \parallel \overline{BC}$, $\overline{AD} = 4$, $\overline{DB} = 2$, $\overline{AE} = 6$, $\overline{BC} = 9$일 때

**$\overline{EC}$ 구하기.** 성질 2에서

$$
4 : 2 = 6 : \overline{EC}, \quad \overline{EC} = 3
$$

**$\overline{DE}$ 구하기.** 성질 1에서 $\overline{AB} = 4 + 2 = 6$이므로

$$
4 : 6 = \overline{DE} : 9, \quad \overline{DE} = 6
$$

## 자주 하는 실수

- $\overline{DE}$의 길이를 구할 때 성질 2를 쓰기: $\overline{AD} : \overline{DB} = \overline{DE} : \overline{BC}$ (×). $\overline{DE}$와 비교할 때는 전체 $\overline{AB}$를 씁니다.
- $\overline{DE}$와 $\overline{BC}$가 평행한지 확인하지 않고 비례식을 쓰기.
