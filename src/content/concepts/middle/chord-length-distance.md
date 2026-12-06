---
title: 원의 중심과 현의 길이
level: middle
grade: 중3
category: 원의 성질
summary: 한 원에서 원의 중심으로부터 같은 거리에 있는 두 현의 길이는 같고, 거꾸로 길이가 같은 두 현은 원의 중심으로부터 같은 거리에 있습니다.
formula: '\overline{OM} = \overline{ON} \iff \overline{AB} = \overline{CD}'
formulas:
  - name: 중심에서 같은 거리에 있는 두 현의 길이는 같음
    tex: '\overline{OM} = \overline{ON} \Rightarrow \overline{AB} = \overline{CD}'
  - name: 길이가 같은 두 현은 중심에서 같은 거리에 있음
    tex: '\overline{AB} = \overline{CD} \Rightarrow \overline{OM} = \overline{ON}'
    note: '모두 한 원 $O$에서 $\overline{AB} \perp \overline{OM}$, $\overline{CD} \perp \overline{ON}$일 때'
points:
  - '$M$, $N$은 중심 $O$에서 두 현에 내린 수선의 발이므로 각 현의 중점: $\overline{AM} = \overline{BM}$, $\overline{CN} = \overline{DN}$'
  - '$\overline{OM} = \overline{ON}$이면 $\overline{AM} = \overline{BM} = \overline{CN} = \overline{DN}$'
  - '$\triangle OAM \equiv \triangle OCN$ (RHS 합동)으로 설명'
order: 631
figure: |
  point O 0 0 se dot
  point A -4 -3 sw
  point B 4 -3 se
  point M 0 -3 s
  point C -4.9641 0.5981 w
  point D 1.9641 4.5981 ne
  point N -1.5 2.5981 nw
  circle O 5
  seg A-B C-D O-M O-N
  right O M B
  right O N D
  ticks 1 O-M O-N
  ticks 2 A-M M-B C-N N-D
prerequisites: [middle/chord-properties]
---

## 개념

한 원 $O$에서 두 현 $AB$, $CD$에 중심 $O$로부터 내린 수선의 발을 각각 $M$, $N$이라 하면, $\overline{OM}$, $\overline{ON}$은 중심에서 각 현까지의 거리입니다.

1. 원의 중심으로부터 같은 거리에 있는 두 현의 길이는 서로 같습니다.
2. 길이가 같은 두 현은 원의 중심으로부터 같은 거리에 있습니다.

## 왜 그럴까?

```figure
caption △OAM ≡ △OCN (RHS 합동)
point O 0 0 se dot
point A -4 -3 sw
point B 4 -3 se
point M 0 -3 s
point C -4.9641 0.5981 w
point D 1.9641 4.5981 ne
point N -1.5 2.5981 nw
circle O 5
fill O-A-M 1
fill O-C-N 2
seg A-B C-D O-M O-N O-A O-C
right O M A
right O N C
ticks 2 O-A O-C
```

[원의 중심과 현의 수직이등분선](../chord-properties/)에 의해 $M$, $N$은 각 현의 중점이므로 $\overline{AB} = 2\overline{AM}$, $\overline{CD} = 2\overline{CN}$입니다.

**① $\overline{OM} = \overline{ON}$이면.** $\triangle OAM$과 $\triangle OCN$에서 $\angle OMA = \angle ONC = 90^\circ$, $\overline{OA} = \overline{OC}$ (반지름), $\overline{OM} = \overline{ON}$이므로 **RHS 합동**입니다. 따라서 $\overline{AM} = \overline{CN}$이고, 두 배 하면 $\overline{AB} = \overline{CD}$입니다.

**② $\overline{AB} = \overline{CD}$이면.** 반으로 나누면 $\overline{AM} = \overline{CN}$입니다. $\triangle OAM$과 $\triangle OCN$에서 $\angle OMA = \angle ONC = 90^\circ$, $\overline{OA} = \overline{OC}$ (반지름), $\overline{AM} = \overline{CN}$이므로 **RHS 합동**입니다. 따라서 $\overline{OM} = \overline{ON}$입니다.
