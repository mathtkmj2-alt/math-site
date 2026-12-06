---
title: 각의 이등분선의 성질
level: middle
grade: 중2
category: 삼각형의 성질
summary: 각의 이등분선 위의 한 점에서 각의 두 변까지의 거리는 같고, 거꾸로 두 변에서 같은 거리에 있는 점은 각의 이등분선 위에 있습니다. 직각삼각형의 합동(RHA, RHS)으로 확인합니다.
formula: '\begin{aligned}&\angle XOP = \angle YOP \Rightarrow \overline{PA} = \overline{PB} \\ &\overline{PA} = \overline{PB} \Rightarrow \angle XOP = \angle YOP\end{aligned}'
formulas:
  - name: 각의 이등분선 위의 점
    tex: '\angle XOP = \angle YOP \Rightarrow \overline{PA} = \overline{PB}'
    note: '각의 이등분선 위의 한 점에서 각의 두 변까지의 거리는 같다 (RHA 합동)'
  - name: 두 변에서 같은 거리에 있는 점
    tex: '\overline{PA} = \overline{PB} \Rightarrow \angle XOP = \angle YOP'
    note: '각의 두 변에서 같은 거리에 있는 점은 그 각의 이등분선 위에 있다 (RHS 합동)'
points:
  - '두 식 모두 점 $P$에서 $\angle XOY$의 두 변 $\overrightarrow{OX}$, $\overrightarrow{OY}$에 내린 수선의 발을 각각 $A$, $B$라 할 때 성립'
  - '점과 직선 사이의 **거리**는 그 점에서 직선에 내린 **수선의 길이**'
  - '두 성질은 서로 **역**의 관계'
  - '삼각형의 **내심**이 세 변에서 같은 거리에 있는 이유가 됨'
order: 419
figure: |
  point O 0 0 sw
  point X 3.5 6.062 n
  point Y 7 0 e
  point Q 6.062 3.5 -
  point P 4.330 2.5 e
  point A 2.165 3.75 nw
  point B 4.330 0 s
  seg O-X O-Y O-Q
  seg P-A P-B
  right O A P
  right O B P
  angle Y O P 1
  angle P O X 1
  ticks 1 P-A P-B
prerequisites: [middle/right-triangle-congruence]
---

## 개념

점 $P$에서 직선에 수선을 내렸을 때, 그 **수선의 길이**를 점 $P$와 직선 사이의 거리라고 합니다. $\angle XOY$와 점 $P$가 있을 때, $P$에서 두 변 $\overrightarrow{OX}$, $\overrightarrow{OY}$에 내린 수선의 발을 각각 $A$, $B$라고 하면 다음이 성립합니다.

1. 각의 이등분선 위의 한 점에서 그 각을 이루는 두 변까지의 거리는 같습니다.
   $\angle XOP = \angle YOP$이면 $\overline{PA} = \overline{PB}$
2. (역) 각을 이루는 두 변에서 같은 거리에 있는 점은 그 각의 이등분선 위에 있습니다.
   $\overline{PA} = \overline{PB}$이면 $\angle XOP = \angle YOP$

## 왜 그럴까? (각의 이등분선 위의 점)

**1단계.** $\angle XOY$의 이등분선 위의 한 점 $P$에서 $\overrightarrow{OX}$, $\overrightarrow{OY}$에 내린 수선의 발이 $A$, $B$이므로 $\triangle AOP$(파랑)와 $\triangle BOP$(주황)는 모두 직각삼각형이고, 두 삼각형의 빗변은 $\overline{OP}$입니다.

```figure
caption ∠POA = ∠POB, OP는 공통인 빗변
point O 0 0 sw
point X 3.5 6.062 n
point Y 7 0 e
point Q 6.062 3.5 -
point P 4.330 2.5 e
point A 2.165 3.75 nw
point B 4.330 0 s
fill O-A-P 1
fill O-B-P 2
seg O-X O-Y O-Q
seg P-A P-B
right O A P
right O B P
angle Y O P 1
angle P O X 1
```

**2단계.** $\triangle AOP$와 $\triangle BOP$에서

- $\angle PAO = \angle PBO = 90^\circ$
- $\overline{OP}$는 공통 (빗변)
- $\angle POA = \angle POB$ ($\overline{OP}$는 각의 이등분선)

빗변의 길이와 한 예각의 크기가 각각 같으므로 **RHA 합동**입니다. $\triangle AOP \equiv \triangle BOP$

**3단계.** 대응변의 길이가 같으므로 $\overline{PA} = \overline{PB}$입니다. 즉 점 $P$에서 두 변까지의 거리가 같습니다.

## 왜 그럴까? (두 변에서 같은 거리에 있는 점)

**1단계.** $\angle XOY$의 내부의 점 $P$가 두 변에서 같은 거리에 있다고 합니다. 즉 수선의 발 $A$, $B$에 대해 $\overline{PA} = \overline{PB}$입니다.

```figure
caption PA = PB, OP는 공통인 빗변
point O 0 0 sw
point X 3.5 6.062 n
point Y 7 0 e
point P 4.330 2.5 e
point A 2.165 3.75 nw
point B 4.330 0 s
fill O-A-P 1
fill O-B-P 2
seg O-X O-Y O-P
seg P-A P-B
right O A P
right O B P
ticks 1 P-A P-B
```

**2단계.** $\triangle AOP$와 $\triangle BOP$에서

- $\angle PAO = \angle PBO = 90^\circ$
- $\overline{OP}$는 공통 (빗변)
- $\overline{PA} = \overline{PB}$

빗변의 길이와 다른 한 변의 길이가 각각 같으므로 **RHS 합동**입니다. $\triangle AOP \equiv \triangle BOP$

**3단계.** 대응각의 크기가 같으므로 $\angle AOP = \angle BOP$, 즉 $\angle XOP = \angle YOP$입니다. 따라서 $\overline{OP}$는 $\angle XOY$의 이등분선이고, 점 $P$는 이등분선 위에 있습니다.
