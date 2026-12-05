---
title: 삼각형의 외심
level: middle
grade: 중2
category: 삼각형의 성질
summary: 삼각형의 세 꼭짓점을 지나는 원이 외접원이고, 그 중심이 외심입니다. 외심은 세 변의 수직이등분선의 교점이며, 세 꼭짓점까지의 거리가 모두 같습니다.
formula: '\begin{aligned}&\overline{OA} = \overline{OB} = \overline{OC} \\ &R = \frac{1}{2} \times (\text{빗변의 길이})\end{aligned}'
formulas:
  - name: 외심에서 세 꼭짓점까지의 거리
    tex: '\overline{OA} = \overline{OB} = \overline{OC}'
    note: '점 $O$가 $\triangle ABC$의 외심일 때 (외접원의 반지름)'
  - name: 직각삼각형의 외접원의 반지름
    tex: 'R = \frac{1}{2} \times (\text{빗변의 길이})'
    note: '직각삼각형의 외심은 빗변의 중점'
points:
  - '**외접**: 다각형의 모든 꼭짓점이 한 원 위에 있을 때 원이 다각형에 외접한다고 함'
  - '**외접원**: 삼각형의 세 꼭짓점을 지나는 원, **외심**: 외접원의 중심 $O$'
  - '외심 = 세 변의 **수직이등분선**의 교점 = 세 **꼭짓점**에 이르는 거리가 같은 점'
  - '외심의 위치: 예각삼각형은 **내부**, 직각삼각형은 **빗변의 중점**, 둔각삼각형은 **외부**'
  - '$\triangle OAB$, $\triangle OBC$, $\triangle OCA$는 모두 이등변삼각형이고, $\triangle OAD \equiv \triangle OBD$, $\triangle OBE \equiv \triangle OCE$, $\triangle OCF \equiv \triangle OAF$ (RHS 합동)'
  - '이등변삼각형의 외심은 **꼭지각의 이등분선** 위에 있음'
order: 220
figure: |
  size 300 260
  point A 5 12 n
  point B 0 0 sw
  point C 14 0 se
  point D 2.5 6 nw
  point E 7 0 s
  point F 9.5 6 ne
  point O 7 4.125 w dot
  poly A-B-C
  circle O through A
  dash O-D O-E O-F
  right A D O
  right C E O
  right C F O
  seg O-A O-B O-C
  ticks 1 O-A O-B O-C
prerequisites: [middle/isosceles-triangle-condition, middle/right-triangle-congruence]
---

## 개념

- 다각형의 모든 꼭짓점이 한 원 위에 있을 때, 이 원은 다각형에 **외접**한다고 합니다.
- 삼각형의 세 꼭짓점을 지나는 원을 삼각형의 **외접원**, 그 중심을 **외심**이라 하고 보통 $O$로 나타냅니다.
- 외심은 세 변의 수직이등분선의 교점이고, 세 꼭짓점까지의 거리 $\overline{OA} = \overline{OB} = \overline{OC}$가 외접원의 반지름입니다. 모든 삼각형에는 외접원이 꼭 하나 있습니다.

외심과 각의 크기 사이의 관계는 [삼각형의 외심과 각의 크기](../circumcenter-angles/)에 있습니다.

## 왜 그럴까?

**1단계.** $\triangle ABC$에서 $\overline{AB}$의 수직이등분선과 $\overline{BC}$의 수직이등분선이 만나는 점을 $O$라 하고, 두 변의 중점을 각각 $D$, $E$라고 합니다.

```figure
caption OD, OE는 각각 AB, BC의 수직이등분선
point A 5 12 n
point B 0 0 sw
point C 14 0 se
point D 2.5 6 sw
point E 7 0 se
point O 7 4.125 ne
poly A-B-C
line D-O 0.25
line E-O 0.4
right A D O
right C E O
ticks 1 A-D D-B
ticks 2 B-E E-C
dash O-A O-B O-C
```

**2단계.** [수직이등분선 위의 점은 선분의 양 끝점에서 같은 거리에 있으므로](../isosceles-triangle-condition/)

- 점 $O$는 $\overline{AB}$의 수직이등분선 위에 있으므로 $\overline{OA} = \overline{OB}$
- 점 $O$는 $\overline{BC}$의 수직이등분선 위에 있으므로 $\overline{OB} = \overline{OC}$

따라서 $\overline{OA} = \overline{OB} = \overline{OC}$입니다.

**3단계.** 점 $O$에서 $\overline{AC}$에 내린 수선의 발을 $F$라고 합니다. $\triangle OAF$(파랑)와 $\triangle OCF$(주황)에서 $\angle OFA = \angle OFC = 90^\circ$, $\overline{OA} = \overline{OC}$(빗변), $\overline{OF}$는 공통이므로 **RHS 합동**이고 $\overline{AF} = \overline{CF}$입니다. 즉 $\overline{OF}$는 $\overline{AC}$의 수직이등분선입니다.

```figure
caption OA = OC, OF ⊥ AC이면 AF = CF
point A 5 12 n
point B 0 0 sw
point C 14 0 se
point F 9.5 6 ne
point O 7 4.125 sw
fill O-A-F 1
fill O-C-F 2
poly A-B-C
seg O-A O-C O-F
right O F C
ticks 1 O-A O-C
ticks 2 A-F F-C
```

**4단계.** 그러므로 세 변의 수직이등분선은 한 점 $O$에서 만나고, $O$를 중심으로 반지름이 $\overline{OA}$인 원은 세 꼭짓점을 모두 지납니다. 이 원이 외접원이고 $O$가 외심입니다. (맨 위 그림)

이때 $\overline{OA} = \overline{OB} = \overline{OC}$이므로 $\triangle OAB$, $\triangle OBC$, $\triangle OCA$는 모두 이등변삼각형이고, 수직이등분선이 각각을 RHS 합동인 두 직각삼각형으로 나눕니다.

## 외심의 위치

- **예각삼각형**: 삼각형의 **내부** (맨 위 그림)
- **직각삼각형**: **빗변의 중점**
- **둔각삼각형**: 삼각형의 **외부**

```figure
caption 직각삼각형 (∠B = 90°): 외심은 빗변 AC의 중점
point A 0 6 nw
point B 0 0 sw
point C 8 0 se
point O 4 3 ne dot
poly A-B-C
right A B C
circle O through A dash
ticks 1 A-O O-C O-B
seg O-B
```

```figure
caption 둔각삼각형 (∠A > 90°): 외심은 삼각형의 외부
point A 1.5 2.5 n
point B 0 0 w
point C 8 0 e
point O 4 -0.7 s dot
poly A-B-C
circle O through A dash
dash O-A O-B O-C
```

직각삼각형에서는 외심이 빗변의 중점이므로 빗변의 중점에서 세 꼭짓점까지의 거리가 모두 같고

$$
(\text{외접원의 반지름}) = \frac{1}{2} \times (\text{빗변의 길이})
$$

입니다. 위 그림에서 $\overline{OA} = \overline{OB} = \overline{OC} = \dfrac{1}{2}\overline{AC}$입니다.

## 이등변삼각형의 외심

$\overline{AB} = \overline{AC}$인 이등변삼각형에서 [꼭지각의 이등분선은 밑변을 수직이등분](../isosceles-triangle/)합니다. 즉 꼭지각의 이등분선이 곧 밑변 $\overline{BC}$의 수직이등분선이므로, 외심 $O$는 **꼭지각의 이등분선 위**에 있습니다.

```figure
caption AB = AC이면 외심 O는 꼭지각의 이등분선 AD 위에 있음
point A 0 6 n
point B -3 0 sw
point C 3 0 se
point D 0 0 s
point O 0 2.25 e dot
poly A-B-C
seg A-D
ticks 1 A-B A-C
ticks 2 B-D D-C
right A D C
angle B A D 1
angle D A C 1
dash O-B O-C
```
