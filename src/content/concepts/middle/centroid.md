---
title: 삼각형의 무게중심
level: middle
grade: 중2
category: 닮음의 응용
summary: '삼각형의 한 꼭짓점과 대변의 중점을 이은 선분이 중선이고, 세 중선이 만나는 점이 무게중심입니다. 무게중심은 각 중선을 꼭짓점으로부터 2 : 1로 나눕니다.'
formula: '\begin{aligned}&\overline{AG} : \overline{GD} = \overline{BG} : \overline{GE} \\ &= \overline{CG} : \overline{GF} = 2 : 1\end{aligned}'
formulas:
  - name: 중선은 넓이를 이등분
    tex: '\triangle ABD = \triangle ACD = \tfrac{1}{2}\triangle ABC'
    note: '$\overline{AD}$가 중선일 때'
  - name: '무게중심은 중선을 2 : 1로 나눔'
    tex: '\begin{aligned}&\overline{AG} : \overline{GD} = \overline{BG} : \overline{GE} \\ &= \overline{CG} : \overline{GF} = 2 : 1\end{aligned}'
    note: '$D$, $E$, $F$는 $\overline{BC}$, $\overline{CA}$, $\overline{AB}$의 중점'
  - name: 중선의 길이로 나타내기
    tex: '\overline{AG} = \tfrac{2}{3}\overline{AD}, \quad \overline{GD} = \tfrac{1}{3}\overline{AD}'
points:
  - '**중선**: 삼각형의 한 꼭짓점과 그 대변의 중점을 이은 선분. 한 삼각형에 3개'
  - '한 중선은 삼각형의 넓이를 이등분 (밑변과 높이가 같은 두 삼각형)'
  - '**무게중심** $G$: 세 중선의 교점. 세 중선은 항상 한 점에서 만남'
  - '무게중심은 각 중선을 **꼭짓점으로부터** $2 : 1$로 나눔'
  - '정삼각형: 외심, 내심, 무게중심이 모두 일치'
  - '이등변삼각형: 외심, 내심, 무게중심이 모두 꼭지각의 이등분선 위에 있음'
order: 246
figure: |
  point A 3 6 n
  point B 0 0 sw
  point C 9 0 se
  point D 4.5 0 s
  point E 6 3 ne
  point F 1.5 3 nw
  point G 4 2 se dot
  poly A-B-C
  seg A-D B-E C-F
  ticks 1 B-D D-C
  ticks 2 C-E E-A
  ticks 3 A-F F-B
prerequisites: [middle/midpoint-theorem, middle/triangle-similarity]
---

## 중선

```figure
caption AD는 중선 (BD = DC)
point A 3 6 n
point B 0 0 sw
point C 9 0 se
point D 4.5 0 s
point H 3 0 s
fill A-B-D 1
fill A-D-C 2
poly A-B-C
seg A-D
dash A-H
right A H C
ticks 1 B-D D-C
```

- 삼각형의 한 꼭짓점과 그 대변의 중점을 이은 선분을 **중선**이라고 합니다. 꼭짓점이 3개이므로 한 삼각형에는 중선이 3개 있습니다.
- **중선은 삼각형의 넓이를 이등분합니다.** 위 그림에서 $\triangle ABD$(파랑)와 $\triangle ACD$(주황)는 밑변 $\overline{BD} = \overline{DC}$이고, 높이 $\overline{AH}$가 같으므로 넓이가 같습니다.

$$
\triangle ABD = \triangle ACD = \frac{1}{2}\triangle ABC
$$

## 무게중심

삼각형의 세 중선이 만나는 점을 **무게중심**이라 하고 보통 $G$로 나타냅니다. 삼각형 모양의 얇은 판을 이 점 하나로 받치면 균형을 이루기 때문에 붙은 이름입니다.

$\triangle ABC$의 세 변 $\overline{BC}$, $\overline{CA}$, $\overline{AB}$의 중점을 각각 $D$, $E$, $F$라 하면

1. 세 중선 $\overline{AD}$, $\overline{BE}$, $\overline{CF}$는 한 점 $G$에서 만납니다.
2. 무게중심은 세 중선의 길이를 각 꼭짓점으로부터 각각 $2 : 1$로 나눕니다.

$$
\overline{AG} : \overline{GD} = \overline{BG} : \overline{GE} = \overline{CG} : \overline{GF} = 2 : 1
$$

그래서 $\overline{AG} = \dfrac{2}{3}\overline{AD}$, $\overline{GD} = \dfrac{1}{3}\overline{AD}$입니다.

## 왜 그럴까?

**1단계. 두 중선부터.** 두 중선 $\overline{AD}$와 $\overline{BE}$가 만나는 점을 $G$라 하고, 두 중점 $D$, $E$를 잇습니다.

```figure
caption D, E는 중점 → DE ∥ AB, DE = ½AB
point A 3 6 n
point B 0 0 sw
point C 9 0 se
point D 4.5 0 s
point E 6 3 ne
point G 4 2 w
poly A-B-C
seg A-D B-E
thick D-E A-B
ticks 1 B-D D-C
ticks 2 C-E E-A
para D-E A-B
```

$\triangle ABC$에서 $D$, $E$는 두 변 $\overline{BC}$, $\overline{CA}$의 중점이므로, [삼각형의 두 변의 중점을 연결한 선분](../midpoint-theorem/)의 성질에 따라

$$
\overline{DE} \parallel \overline{AB}, \quad \overline{DE} = \frac{1}{2}\overline{AB}
$$

**2단계. 닮은 두 삼각형.** $\triangle GAB$(파랑)와 $\triangle GDE$(주황)를 비교합니다.

```figure
caption △GAB ∽ △GDE (AA 닮음), 닮음비 2 : 1
point A 3 6 n
point B 0 0 sw
point C 9 0 se
point D 4.5 0 s
point E 6 3 ne
point G 4 2 w
fill G-A-B 1
fill G-D-E 2
poly A-B-C
seg A-D B-E D-E
angle B A G 1
angle E D G 1
angle A B G 2
angle D E G 2
para D-E A-B
```

$\overline{AB} \parallel \overline{DE}$이므로 엇각의 크기가 같습니다.

$$
\angle GAB = \angle GDE, \quad \angle GBA = \angle GED
$$

따라서 $\triangle GAB \backsim \triangle GDE$ (**AA 닮음**)이고, 닮음비는 $\overline{AB} : \overline{DE} = 2 : 1$입니다.

**3단계. 2 : 1.** 대응변의 길이의 비가 닮음비와 같으므로

$$
\overline{AG} : \overline{GD} = 2 : 1, \quad \overline{BG} : \overline{GE} = 2 : 1
$$

**4단계. 다른 두 중선.** 이번에는 중선 $\overline{AD}$와 $\overline{CF}$가 만나는 점을 $G'$이라 하고 $\overline{DF}$를 긋습니다. $D$, $F$는 $\overline{BC}$, $\overline{BA}$의 중점이므로 $\overline{DF} \parallel \overline{AC}$, $\overline{DF} = \dfrac{1}{2}\overline{AC}$입니다.

```figure
caption △G'AC ∽ △G'DF (AA 닮음), 닮음비 2 : 1
point A 3 6 n
point B 0 0 sw
point C 9 0 se
point D 4.5 0 s
point F 1.5 3 nw
point G' 4 2 e
fill G'-A-C 1
fill G'-D-F 2
poly A-B-C
seg A-D C-F D-F
ticks 1 B-D D-C
ticks 3 A-F F-B
angle C A G' 1
angle F D G' 1
angle A C G' 2
angle D F G' 2
para D-F A-C
```

2, 3단계와 똑같이 엇각으로 $\triangle G'AC \backsim \triangle G'DF$ (AA 닮음, 닮음비 $2 : 1$)이므로

$$
\overline{AG'} : \overline{G'D} = 2 : 1, \quad \overline{CG'} : \overline{G'F} = 2 : 1
$$

**5단계. 한 점에서 만남.** $G$와 $G'$은 모두 중선 $\overline{AD}$를 꼭짓점 $A$로부터 $2 : 1$로 나누는 점입니다. 그런 점은 하나뿐이므로 $G = G'$입니다. 따라서 세 중선은 한 점 $G$에서 만나고, 각 중선을 $2 : 1$로 나눕니다.

## 특별한 삼각형에서 무게중심의 위치

**정삼각형.** 정삼각형에서는 꼭짓점에서 대변의 중점에 그은 중선이 그 변의 수직이등분선이자 꼭지각의 이등분선입니다. 그래서 세 중선의 교점(무게중심), 세 변의 수직이등분선의 교점(외심), 세 내각의 이등분선의 교점(내심)이 **모두 같은 점**입니다.

```figure
caption 정삼각형: 외심 = 내심 = 무게중심
point A 0 5.196 n
point B -3 0 sw
point C 3 0 se
point D 0 0 s
point E 1.5 2.598 ne
point F -1.5 2.598 nw
point G 0 1.732 e dot
poly A-B-C
seg A-D B-E C-F
right A D C
right B E C
right C F A
ticks 1 A-B B-C C-A
```

**이등변삼각형.** 꼭지각의 이등분선은 밑변을 수직이등분하므로 밑변에 그은 중선이기도 합니다. 그래서 외심 $O$, 내심 $I$, 무게중심 $G$는 모두 꼭지각의 이등분선 $\overline{AD}$ 위에 있습니다(일반적으로 서로 다른 점).

```figure
size 220 240
caption 이등변삼각형: O, G, I는 모두 AD 위에
point A 0 8 n
point B -3 0 sw
point C 3 0 se
point D 0 0 s
point O 0 3.438 e dot
point G 0 2.667 w dot
point I 0 2.079 e dot
poly A-B-C
seg A-D
ticks 1 A-B A-C
ticks 2 B-D D-C
right A D C
angle B A D 1
angle D A C 1
```
