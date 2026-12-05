---
title: 삼각형의 내접원과 접선의 길이
level: middle
grade: 중2
category: 삼각형의 성질
summary: 삼각형의 내접원이 세 변과 만나는 접점을 D, E, F라 하면, 한 꼭짓점에서 두 접점까지의 길이는 같습니다. AD = AF, BD = BE, CE = CF
formula: '\overline{AD} = \overline{AF},\ \overline{BD} = \overline{BE},\ \overline{CE} = \overline{CF}'
formulas:
  - name: 꼭짓점에서 두 접점까지의 길이
    tex: '\begin{aligned}&\overline{AD} = \overline{AF},\ \overline{BD} = \overline{BE} \\ &\overline{CE} = \overline{CF}\end{aligned}'
    note: '원 $I$가 $\triangle ABC$의 내접원이고 $D$, $E$, $F$가 $\overline{AB}$, $\overline{BC}$, $\overline{CA}$ 위의 접점일 때'
  - name: 세 변의 길이로 나타낸 접선의 길이
    tex: '\overline{AD} = \overline{AF} = \frac{b + c - a}{2}'
    note: '$a = \overline{BC}$, $b = \overline{CA}$, $c = \overline{AB}$. 같은 방법으로 $\overline{BD} = \frac{c + a - b}{2}$, $\overline{CE} = \frac{a + b - c}{2}$'
points:
  - '각 변은 두 조각으로 나뉨: $\overline{AB} = \overline{AD} + \overline{BD}$, $\overline{BC} = \overline{BE} + \overline{CE}$, $\overline{CA} = \overline{CF} + \overline{AF}$'
  - '$\triangle IAD \equiv \triangle IAF$, $\triangle IBD \equiv \triangle IBE$, $\triangle ICE \equiv \triangle ICF$ (RHA 합동)'
  - '둘레 $= 2(\overline{AD} + \overline{BE} + \overline{CF})$'
order: 224
figure: |
  size 300 260
  point A 5 12 n
  point B 0 0 sw
  point C 14 0 se
  point I 6 4 n dot
  point D 2.3077 5.5385 nw
  point E 6 0 s
  point F 9.2 6.4 ne
  poly A-B-C
  circle I 4
  ticks 1 A-D A-F
  ticks 2 B-D B-E
  ticks 3 C-E C-F
prerequisites: [middle/incenter]
---

## 개념

삼각형의 내접원은 세 변에 한 번씩 접하므로 각 변은 접점에 의해 두 조각으로 나뉩니다. 이때 한 꼭짓점에서 그 꼭짓점을 끼고 있는 두 변 위의 접점까지의 길이는 같습니다. 꼭짓점 $A$에서는 $\overline{AD} = \overline{AF}$, $B$에서는 $\overline{BD} = \overline{BE}$, $C$에서는 $\overline{CE} = \overline{CF}$입니다.

## 왜 그럴까?

**1단계.** 내심 $I$와 꼭짓점 $A$, 접점 $D$, $F$를 잇습니다. 원의 접선은 접점을 지나는 반지름과 수직이므로 $\angle IDA = \angle IFA = 90^\circ$입니다.

```figure
caption △IAD(파랑)와 △IAF(주황)
point A 5 12 n
point B 0 0 sw
point C 14 0 se
point I 6 4 s
point D 2.3077 5.5385 nw
point E 6 0 s
point F 9.2 6.4 ne
fill I-A-D 1
fill I-A-F 2
poly A-B-C
circle I 4 dash
seg I-A I-D I-F
right A D I
right A F I
angle D A I 1
angle I A F 1
ticks 1 A-D A-F
```

**2단계.** $\triangle IAD$와 $\triangle IAF$에서

- $\angle IDA = \angle IFA = 90^\circ$
- $\overline{AI}$는 공통 (빗변)
- $\angle IAD = \angle IAF$ ($\overline{AI}$는 $\angle A$의 이등분선)

이므로 **RHA 합동**이고, $\overline{AD} = \overline{AF}$입니다. ($\overline{ID} = \overline{IF}$인 반지름을 써서 RHS 합동으로 보아도 됩니다.)

**3단계.** 같은 방법으로 $\triangle IBD \equiv \triangle IBE$, $\triangle ICE \equiv \triangle ICF$ (RHA 합동)이므로 $\overline{BD} = \overline{BE}$, $\overline{CE} = \overline{CF}$입니다.

## 세 변의 길이로 나타내기

$\overline{AD} = \overline{AF} = p$, $\overline{BD} = \overline{BE} = q$, $\overline{CE} = \overline{CF} = s$라 하고 $a = \overline{BC}$, $b = \overline{CA}$, $c = \overline{AB}$라고 하면

$$
p + q = c, \quad q + s = a, \quad p + s = b
$$

세 식을 모두 더하면 $2(p + q + s) = a + b + c$이고, 여기서 $q + s = a$를 빼면

$$
p = \frac{a + b + c}{2} - a = \frac{b + c - a}{2}
$$

입니다. $q$, $s$도 같은 방법으로 구합니다.
