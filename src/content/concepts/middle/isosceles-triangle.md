---
title: 이등변삼각형의 성질
level: middle
grade: 중2
category: 삼각형의 성질
summary: 이등변삼각형의 두 밑각의 크기는 같고, 꼭지각의 이등분선은 밑변을 수직이등분합니다. 삼각형의 합동(SAS)으로 정당화합니다.
formula: '\begin{aligned}&\overline{AB} = \overline{AC} \Rightarrow \angle B = \angle C \\ &\overline{AD} \perp \overline{BC},\ \overline{BD} = \overline{CD}\end{aligned}'
formulas:
  - name: 이등변삼각형의 두 밑각
    tex: '\overline{AB} = \overline{AC} \Rightarrow \angle B = \angle C'
    note: '이등변삼각형의 두 밑각의 크기는 같다'
  - name: 꼭지각의 이등분선
    tex: '\overline{AD} \perp \overline{BC},\ \overline{BD} = \overline{CD}'
    note: '$\overline{AB} = \overline{AC}$이고 $\overline{AD}$가 $\angle A$의 이등분선일 때 (꼭지각의 이등분선은 밑변을 수직이등분)'
points:
  - '**이등변삼각형**: 두 변의 길이가 같은 삼각형'
  - '**꼭지각**: 길이가 같은 두 변이 이루는 각, **밑변**: 꼭지각의 대변, **밑각**: 밑변의 양 끝 각'
  - '두 밑각의 크기가 같으므로 밑각 $= \dfrac{180^\circ - (\text{꼭지각})}{2}$'
  - '이등변삼각형에서 **꼭지각의 이등분선**, **밑변의 수직이등분선**, **꼭짓점에서 밑변에 내린 수선**, **꼭짓점과 밑변의 중점을 잇는 선분**은 모두 일치'
  - '정삼각형도 이등변삼각형이므로 세 내각이 모두 $60^\circ$'
order: 416
figure: |
  point A 0 5 n
  point B -3 0 sw
  point C 3 0 se
  point D 0 0 s
  poly A-B-C
  seg A-D
  ticks 1 A-B A-C
  angle B A D 1
  angle D A C 1
  angle A B C 2
  angle B C A 2
  ticks 2 B-D D-C
  right A D C
prerequisites: [middle/triangle-congruence, elementary/triangle-types]
---

## 개념

두 변의 길이가 같은 삼각형을 **이등변삼각형**이라고 합니다. $\triangle ABC$에서 $\overline{AB} = \overline{AC}$일 때 다음 용어를 씁니다.

- **꼭지각**: 길이가 같은 두 변이 이루는 각 $\angle A$
- **밑변**: 꼭지각과 마주 보는 변(대변) $\overline{BC}$
- **밑각**: 밑변의 양 끝 각 $\angle B$, $\angle C$

```figure
caption AB = AC인 이등변삼각형
point A 0 6 n
point B -3 0 sw
point C 3 0 se
poly A-B-C
ticks 1 A-B A-C
angle B A C 1
angle C B A 1
angle A C B 1
text 0 4.3 "꼭지각"
text -1.75 0.45 "밑각"
text 1.75 0.45 "밑각"
text 0 -0.6 "밑변"
```

세 변의 길이가 모두 같은 정삼각형도 두 변의 길이가 같으므로 이등변삼각형입니다.

## 왜 그럴까?

**1단계.** $\overline{AB} = \overline{AC}$인 $\triangle ABC$에서 $\angle A$의 이등분선이 밑변 $\overline{BC}$와 만나는 점을 $D$라고 합니다. 그러면 $\triangle ABC$가 두 삼각형 $\triangle ABD$(파랑)와 $\triangle ACD$(주황)로 나뉩니다.

```figure
caption AB = AC, ∠BAD = ∠CAD
point A 0 5 n
point B -3 0 sw
point C 3 0 se
point D 0 0 s
fill A-B-D 1
fill A-C-D 2
poly A-B-C
seg A-D
ticks 1 A-B A-C
angle B A D 1
angle D A C 1
```

**2단계.** $\triangle ABD$와 $\triangle ACD$에서

- $\overline{AB} = \overline{AC}$ (가정)
- $\angle BAD = \angle CAD$ ($\overline{AD}$는 $\angle A$의 이등분선)
- $\overline{AD}$는 공통

두 변의 길이와 그 끼인각의 크기가 각각 같으므로 **SAS 합동**입니다. $\triangle ABD \equiv \triangle ACD$

**3단계.** 합동인 두 삼각형의 대응각의 크기는 같으므로 $\angle B = \angle C$입니다.

**4단계.** 대응변의 길이도 같으므로 $\overline{BD} = \overline{CD}$입니다. 또 대응각 $\angle ADB = \angle ADC$이고, 두 각은 한 직선 위에서 붙어 있으므로 합이 $180^\circ$입니다.

$$
\angle ADB = \angle ADC = \frac{180^\circ}{2} = 90^\circ
$$

따라서 $\overline{AD}$는 밑변 $\overline{BC}$를 수직이등분합니다. (맨 위 그림)


## 이등변삼각형에서 일치하는 네 선

맨 위 그림의 선분 $\overline{AD}$는 다음 네 가지를 모두 만족합니다.

1. 꼭지각 $\angle A$의 이등분선 ($\angle BAD = \angle CAD$)
2. 밑변 $\overline{BC}$의 수직이등분선 ($\overline{AD} \perp \overline{BC}$, $\overline{BD} = \overline{CD}$)
3. 꼭짓점 $A$에서 밑변에 내린 수선 ($\overline{AD} \perp \overline{BC}$)
4. 꼭짓점 $A$와 밑변의 중점 $D$를 잇는 선분 ($\overline{BD} = \overline{CD}$)

이등변삼각형에서는 이 중 하나이면 나머지 셋도 됩니다.
