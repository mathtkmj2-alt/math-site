---
title: 평행사변형의 성질
level: middle
grade: 중2
category: 사각형의 성질
summary: 두 쌍의 대변이 각각 평행한 사각형이 평행사변형입니다. 평행사변형은 두 쌍의 대변의 길이와 두 쌍의 대각의 크기가 각각 같고, 두 대각선이 서로 다른 것을 이등분하며, 이웃한 두 각의 크기의 합은 180°입니다.
formula: '\begin{aligned}&\overline{AB} = \overline{DC},\ \overline{AD} = \overline{BC} \\ &\angle A = \angle C,\ \angle B = \angle D \\ &\overline{OA} = \overline{OC},\ \overline{OB} = \overline{OD}\end{aligned}'
formulas:
  - name: 평행사변형의 뜻
    tex: '\overline{AB} \parallel \overline{DC},\ \overline{AD} \parallel \overline{BC}'
    note: '두 쌍의 대변이 각각 평행한 사각형'
  - name: 성질 ① 두 쌍의 대변의 길이가 각각 같다
    tex: '\overline{AB} = \overline{DC},\ \overline{AD} = \overline{BC}'
  - name: 성질 ② 두 쌍의 대각의 크기가 각각 같다
    tex: '\angle A = \angle C,\ \angle B = \angle D'
  - name: 성질 ③ 두 대각선은 서로 다른 것을 이등분한다
    tex: '\overline{OA} = \overline{OC},\ \overline{OB} = \overline{OD}'
    note: '$O$는 두 대각선의 교점'
  - name: 이웃한 두 내각의 크기의 합
    tex: '\angle A + \angle B = \angle B + \angle C = 180^\circ'
    note: '$\angle C + \angle D = \angle D + \angle A = 180^\circ$도 성립 (동측내각)'
points:
  - '**사각형 기호**: 사각형 $ABCD$를 $\square ABCD$로 나타냄 (꼭짓점은 차례대로 읽음)'
  - '**대변**: 사각형에서 마주 보는 변 ($\overline{AB}$와 $\overline{DC}$, $\overline{AD}$와 $\overline{BC}$)'
  - '**대각**: 사각형에서 마주 보는 각 ($\angle A$와 $\angle C$, $\angle B$와 $\angle D$)'
  - '성질 ①, ②는 대각선 하나로 나눈 두 삼각형의 **ASA 합동**, 성질 ③은 대각선으로 나눈 마주 보는 두 삼각형의 **ASA 합동**으로 설명'
  - '평행사변형의 대각선은 서로를 이등분할 뿐, 두 대각선의 **길이가 같지는 않음**'
order: 426
figure: |
  point A 2 4 nw
  point B 0 0 sw
  point C 7 0 se
  point D 9 4 ne
  point O 4.5 2 s
  poly A-B-C-D
  seg A-C B-D
  ticks 1 A-B D-C
  ticks 2 A-D B-C
  ticks 3 O-A O-C
  ticks 4 O-B O-D
  para A-D B-C
  para A-B D-C 3
  angle B A D 1
  angle D C B 1
  angle C B A 2
  angle A D C 2
prerequisites: [middle/parallel-lines, middle/triangle-congruence]
---

## 개념

사각형 $ABCD$는 $\square ABCD$로 씁니다. 마주 보는 변을 **대변**, 마주 보는 각을 **대각**이라 하고, 두 쌍의 대변이 각각 평행한 사각형을 **평행사변형**이라고 합니다. 아래 성질은 모두 이 뜻에서 평행선의 엇각(동측내각)과 삼각형의 합동으로 이끌어 냅니다. 거꾸로 평행사변형인지 판별할 때는 [평행사변형이 되는 조건](../parallelogram-conditions/)을 씁니다.

## 왜 그럴까? (성질 ①, ②)

```figure
caption AB ∥ DC, AD ∥ BC이므로 엇각이 같다
point A 2 4 nw
point B 0 0 sw
point C 7 0 se
point D 9 4 ne
fill A-B-C 1
fill C-D-A 2
poly A-B-C-D
seg A-C
para A-D B-C
para A-B D-C 3
angle C A B 1
angle A C D 1
angle B C A 2
angle D A C 2
```

**1단계.** 대각선 $\overline{AC}$를 그어 평행사변형을 $\triangle ABC$(파랑)와 $\triangle CDA$(주황)로 나눕니다.

**2단계.** 평행선이 만드는 엇각은 크기가 같습니다.

- $\overline{AB} \parallel \overline{DC}$이므로 $\angle BAC = \angle DCA$ (엇각, 호 1개)
- $\overline{AD} \parallel \overline{BC}$이므로 $\angle BCA = \angle DAC$ (엇각, 호 2개)

**3단계.** $\overline{AC}$는 두 삼각형에 공통인 변이고, 그 양 끝 각이 각각 같으므로 **ASA 합동**입니다.

$$
\triangle ABC \equiv \triangle CDA
$$

**4단계.** 합동인 두 삼각형의 대응변의 길이는 같으므로 $\overline{AB} = \overline{CD}$, $\overline{BC} = \overline{DA}$입니다. (성질 ①)

**5단계.** 대응각의 크기도 같으므로 $\angle B = \angle D$입니다. 또 $\angle A$, $\angle C$는 호 1개짜리 각과 호 2개짜리 각을 더한 것이므로

$$
\begin{aligned}
\angle A &= \angle BAC + \angle DAC \\
&= \angle DCA + \angle BCA = \angle C
\end{aligned}
$$

입니다. (성질 ②)

## 왜 그럴까? (성질 ③)

```figure
caption △AOD ≡ △COB (ASA 합동)
point A 2 4 nw
point B 0 0 sw
point C 7 0 se
point D 9 4 ne
point O 4.5 2 s
fill A-O-D 1
fill C-O-B 2
poly A-B-C-D
seg A-C B-D
ticks 2 A-D B-C
para A-D B-C
para A-B D-C 3
angle D A O 1
angle B C O 1
angle A D O 2
angle C B O 2
```

**1단계.** 두 대각선의 교점을 $O$라 하고, 위쪽의 $\triangle AOD$(파랑)와 아래쪽의 $\triangle COB$(주황)를 비교합니다.

**2단계.**

- $\overline{AD} = \overline{CB}$ (성질 ①)
- $\angle OAD = \angle OCB$ ($\overline{AD} \parallel \overline{BC}$, 엇각)
- $\angle ODA = \angle OBC$ ($\overline{AD} \parallel \overline{BC}$, 엇각)

한 변의 길이가 같고 그 양 끝 각의 크기가 각각 같으므로 **ASA 합동**입니다. $\triangle AOD \equiv \triangle COB$

**3단계.** 대응변의 길이가 같으므로 $\overline{OA} = \overline{OC}$, $\overline{OD} = \overline{OB}$입니다. 즉 두 대각선은 교점 $O$에서 각각 반으로 나뉩니다.

## 왜 그럴까? (이웃한 두 각의 합)

```figure
caption AD ∥ BC이므로 ∠A + ∠B = 180°
point A 2 4 nw
point B 0 0 sw
point C 7 0 se
point D 9 4 ne
poly A-B-C-D
para A-D B-C
para A-B D-C 3
angle B A D 1 "●"
angle C B A 2 "×"
```

$\overline{AD} \parallel \overline{BC}$이고 $\overline{AB}$가 두 평행선과 만나므로 $\angle A$와 $\angle B$는 같은 쪽에 있는 두 내각(동측내각)입니다. 평행선에서 동측내각의 크기의 합은 $180^\circ$이므로 $\angle A + \angle B = 180^\circ$입니다. 다른 이웃한 두 각도 같은 방법으로 합이 $180^\circ$입니다.

그래서 평행사변형은 한 각의 크기만 알면 네 각을 모두 알 수 있습니다. 한 각이 $x^\circ$이면 그 대각도 $x^\circ$, 나머지 두 각은 $(180 - x)^\circ$입니다.
