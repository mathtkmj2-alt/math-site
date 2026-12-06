---
title: 이등변삼각형이 되는 조건
level: middle
grade: 중2
category: 삼각형의 성질
summary: 두 내각의 크기가 같은 삼각형은 이등변삼각형입니다. 또 선분의 수직이등분선 위의 한 점과 선분의 양 끝점을 이어 만든 삼각형도 이등변삼각형입니다.
formula: '\begin{aligned}&\angle B = \angle C \Rightarrow \overline{AB} = \overline{AC} \\ &\overline{AB} = \overline{AC}\ (A\text{가 수직이등분선 위})\end{aligned}'
formulas:
  - name: 이등변삼각형이 되는 조건
    tex: '\angle B = \angle C \Rightarrow \overline{AB} = \overline{AC}'
    note: '두 내각의 크기가 같은 삼각형은 이등변삼각형 (크기가 같은 두 각의 대변의 길이가 같음)'
  - name: 수직이등분선 위의 점
    tex: '\overline{AB} = \overline{AC}'
    note: '점 $A$가 선분 $BC$의 수직이등분선 $l$ 위에 있을 때 ($\triangle ABC$는 이등변삼각형)'
points:
  - '이등변삼각형의 성질(두 밑각의 크기가 같다)의 **역**'
  - '어떤 삼각형이 이등변삼각형임을 보이려면 **두 변의 길이** 또는 **두 내각의 크기**가 같음을 보이면 됨'
  - '**수직이등분선**: 선분의 중점 $M$을 지나고 그 선분에 수직인 직선 ($\overline{BM} = \overline{CM}$, $\overline{BC} \perp l$)'
  - '선분의 수직이등분선 위의 점에서 선분의 양 끝점까지의 거리는 같음'
order: 417
figure: |
  point A 0 4 ne
  point B -3 0 sw
  point C 3 0 se
  point M 0 0 sw
  point L 0 5.3 e "l"
  point K 0 -0.9 -
  poly A-B-C
  seg K-L
  right A M C
  ticks 1 B-M M-C
  ticks 2 A-B A-C
  angle C B A 1
  angle A C B 1
prerequisites: [middle/isosceles-triangle, middle/triangle-congruence]
---

## 개념

[이등변삼각형의 성질](../isosceles-triangle/) "두 변의 길이가 같으면 두 밑각의 크기가 같다"의 역도 성립합니다. 즉 $\triangle ABC$에서 $\angle B = \angle C$이면 $\overline{AB} = \overline{AC}$입니다. 크기가 같은 두 각 $\angle B$, $\angle C$의 대변 $\overline{AC}$, $\overline{AB}$의 길이가 같습니다.

또 선분 $BC$의 수직이등분선 $l$ 위의 한 점 $A$와 선분의 양 끝점 $B$, $C$를 이어 만든 $\triangle ABC$는 $\overline{AB} = \overline{AC}$인 이등변삼각형입니다.

## 왜 그럴까? (두 내각이 같은 경우)

**1단계.** $\angle B = \angle C$인 $\triangle ABC$에서 $\angle A$의 이등분선이 $\overline{BC}$와 만나는 점을 $D$라고 합니다.

```figure
caption ∠B = ∠C, ∠BAD = ∠CAD
point A 0 5 n
point B -3 0 sw
point C 3 0 se
point D 0 0 s
fill A-B-D 1
fill A-C-D 2
poly A-B-C
seg A-D
angle C B A 2
angle A C B 2
angle B A D 1
angle D A C 1
```

**2단계.** 삼각형의 세 내각의 합은 $180^\circ$이므로

$$
\begin{aligned}
\angle ADB &= 180^\circ - (\angle B + \angle BAD) \\
\angle ADC &= 180^\circ - (\angle C + \angle CAD)
\end{aligned}
$$

$\angle B = \angle C$, $\angle BAD = \angle CAD$이므로 $\angle ADB = \angle ADC$입니다.

**3단계.** $\triangle ABD$(파랑)와 $\triangle ACD$(주황)에서 $\angle BAD = \angle CAD$, $\overline{AD}$는 공통, $\angle ADB = \angle ADC$이므로 **ASA 합동**입니다. 따라서 $\overline{AB} = \overline{AC}$입니다.

## 왜 그럴까? (수직이등분선 위의 점)

선분 $BC$의 중점을 $M$, 수직이등분선을 $l$이라 하고, $l$ 위에 점 $A$를 잡습니다.

```figure
caption l은 BC의 수직이등분선, A는 l 위의 점
point A 0 4 ne
point B -3 0 sw
point C 3 0 se
point M 0 0 sw
point L 0 5.3 e "l"
point K 0 -0.9 -
fill A-B-M 1
fill A-C-M 2
seg B-C K-L A-B A-C
right A M C
ticks 1 B-M M-C
```

$\triangle ABM$(파랑)과 $\triangle ACM$(주황)에서 $\overline{BM} = \overline{CM}$, $\angle AMB = \angle AMC = 90^\circ$, $\overline{AM}$은 공통이므로 **SAS 합동**입니다. 따라서 $\overline{AB} = \overline{AC}$입니다.

이 성질은 [삼각형의 외심](../circumcenter/)에서 외심이 세 꼭짓점에서 같은 거리에 있음을 보일 때 씁니다.
