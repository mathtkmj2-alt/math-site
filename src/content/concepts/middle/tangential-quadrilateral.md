---
title: 원에 외접하는 사각형의 성질
level: middle
grade: 중3
category: 원의 성질
summary: 원에 외접하는 사각형은 두 쌍의 대변의 길이의 합이 서로 같습니다. 거꾸로 두 쌍의 대변의 길이의 합이 같은 사각형은 원에 외접합니다.
formula: '\overline{AB} + \overline{CD} = \overline{AD} + \overline{BC}'
formulas:
  - name: 원에 외접하는 사각형의 성질
    tex: '\overline{AB} + \overline{CD} = \overline{AD} + \overline{BC}'
    note: '사각형 $ABCD$가 원 $O$에 외접할 때 (두 쌍의 대변의 길이의 합이 같음)'
  - name: 원에 외접하는 사각형이 되는 조건
    tex: '\overline{AB} + \overline{CD} = \overline{AD} + \overline{BC} \Rightarrow \text{원에 외접}'
    note: '두 쌍의 대변의 길이의 합이 같은 사각형은 원에 외접함'
points:
  - '**원에 외접하는 사각형**: 네 변이 모두 한 원에 접하는 사각형'
  - '네 접점 $P$, $Q$, $R$, $S$에 대하여 $\overline{AP} = \overline{AS}$, $\overline{BP} = \overline{BQ}$, $\overline{CQ} = \overline{CR}$, $\overline{DR} = \overline{DS}$'
order: 634
figure: |
  size 280 260
  point O 0 0 n dot
  point A -1.0981 4.0981 n
  point B -4.3857 -1.5963 sw
  point C 0.9479 -3.5375 s
  point D 4.5963 0.8104 e
  point P -2.5981 1.5 nw
  point Q -1.0261 -2.8191 sw
  point R 2.2981 -1.9284 se
  point S 1.5 2.5981 ne
  circle O 3
  poly A-B-C-D
  ticks 1 A-P A-S
  ticks 2 B-P B-Q
  ticks 3 C-Q C-R
  ticks 4 D-R D-S
prerequisites: [middle/tangent-properties]
---

## 개념

사각형의 네 변이 모두 한 원에 접할 때, 그 사각형은 원에 **외접한다**고 합니다. 원에 외접하는 사각형은 마주 보는 두 변의 길이의 합이 같습니다.

## 왜 그럴까?

원 $O$에 외접하는 사각형 $ABCD$의 네 변 $AB$, $BC$, $CD$, $DA$ 위의 접점을 $P$, $Q$, $R$, $S$라 합니다. 원 밖의 한 점에서 그 원에 그은 두 접선의 길이는 같으므로(그림의 같은 눈금)

$$
\begin{aligned}
&\overline{AP} = \overline{AS},\ \overline{BP} = \overline{BQ} \\
&\overline{CQ} = \overline{CR},\ \overline{DR} = \overline{DS}
\end{aligned}
$$

입니다. 따라서

$$
\begin{aligned}
\overline{AB} + \overline{CD} &= (\overline{AP} + \overline{BP}) + (\overline{CR} + \overline{DR}) \\
&= (\overline{AS} + \overline{BQ}) + (\overline{CQ} + \overline{DS}) \\
&= (\overline{AS} + \overline{DS}) + (\overline{BQ} + \overline{CQ}) \\
&= \overline{AD} + \overline{BC}
\end{aligned}
$$
