---
title: 각기둥, 각뿔, 각뿔대
level: middle
grade: 중1
category: 입체도형의 성질
summary: 각기둥은 두 밑면이 평행하고 합동인 다각형이며 옆면이 직사각형인 다면체, 각뿔은 밑면이 다각형이고 옆면이 삼각형인 다면체입니다. 각뿔을 밑면에 평행한 평면으로 잘랐을 때 각뿔이 아닌 쪽이 각뿔대이고, 그 옆면은 사다리꼴입니다.
formula: '\begin{aligned}&n\text{각기둥, } n\text{각뿔, } n\text{각뿔대} \\ &(\text{밑면이 } n\text{각형})\end{aligned}'
formulas:
  - name: 이름 붙이는 방법
    tex: 'n\text{각기둥},\ n\text{각뿔},\ n\text{각뿔대}'
    note: '밑면의 모양이 $n$각형일 때 (삼각기둥, 사각뿔, 오각뿔대, …)'
  - name: 각뿔대의 옆면
    tex: '\text{옆면} = \text{사다리꼴}'
points:
  - '**각기둥**: 두 밑면이 서로 평행하고 합동인 다각형이고, 옆면이 모두 **직사각형**인 다면체'
  - '**각뿔**: 밑면이 다각형이고, 옆면이 모두 **삼각형**인 다면체'
  - '**각뿔대**: 각뿔을 밑면에 평행한 평면으로 자를 때 생기는 두 입체도형 중에서 각뿔이 아닌 쪽의 다면체'
  - '각뿔대의 **밑면**은 2개: 서로 평행하고 모양은 같지만 크기가 다름'
  - '각뿔대의 **옆면**은 모두 **사다리꼴**'
  - '각뿔대의 **높이**: 두 밑면에 수직인 선분의 길이'
order: 241
figure: |
  size 340 160
  caption 각기둥, 각뿔, 각뿔대 (밑면이 사각형인 경우)
  point q1 0 0 -
  point q2 3 0 -
  point q3 4.5 1.05 -
  point q4 1.5 1.05 -
  point q5 0 3 -
  point q6 3 3 -
  point q7 4.5 4.05 -
  point q8 1.5 4.05 -
  seg q1-q2
  dash q1-q4
  seg q1-q5
  seg q2-q3
  seg q2-q6
  dash q3-q4
  seg q3-q7
  dash q4-q8
  seg q5-q6
  seg q5-q8
  seg q6-q7
  seg q7-q8
  point q9 5.5 0 -
  point q10 8.5 0 -
  point q11 10 1.05 -
  point q12 7 1.05 -
  point q13 7.75 3.925 -
  seg q9-q10
  dash q9-q12
  seg q9-q13
  seg q10-q11
  seg q10-q13
  dash q11-q12
  seg q11-q13
  dash q12-q13
  point q14 11 0 -
  point q15 14 0 -
  point q16 15.5 1.05 -
  point q17 12.5 1.05 -
  point q18 12.125 1.962 -
  point q19 13.625 1.962 -
  point q20 14.375 2.487 -
  point q21 12.875 2.487 -
  seg q14-q15
  dash q14-q17
  seg q14-q18
  seg q15-q16
  seg q15-q19
  dash q16-q17
  seg q16-q20
  dash q17-q21
  seg q18-q19
  seg q18-q21
  seg q19-q20
  seg q20-q21
  text 2.2 -0.8 "사각기둥"
  text 7.7 -0.8 "사각뿔"
  text 13.2 -0.8 "사각뿔대"
prerequisites: [middle/polyhedra-solids-of-revolution]
---

## 개념

각기둥과 각뿔은 초등학교에서 배운 다면체입니다. 각기둥은 위아래 두 밑면이 평행하고 합동이며 옆면이 직사각형이고, 각뿔은 밑면이 하나이고 옆면이 한 점(각뿔의 꼭짓점)에 모이는 삼각형입니다.

각뿔을 밑면에 평행한 평면으로 자르면 위쪽에는 작은 각뿔이, 아래쪽에는 **각뿔대**가 생깁니다.

```figure
size 260 220
caption 각뿔을 밑면에 평행한 평면으로 자르면 아래쪽이 각뿔대
point q1 0 0 -
point q2 4 0 -
point q3 6 1.4 -
point q4 2 1.4 -
point q5 1.5 2.55 -
point q6 3.5 2.55 -
point q7 4.5 3.25 -
point q8 2.5 3.25 -
seg q1-q2
dash q1-q4
seg q1-q5
seg q2-q3
seg q2-q6
dash q3-q4
seg q3-q7
dash q4-q8
seg q5-q6
seg q5-q8
seg q6-q7
seg q7-q8
fill q1-q2-q6-q5 1
point q9 3 5.1 -
dash q5-q9 q6-q9 q7-q9 q8-q9
point q10 3 0.7 -
point q11 3 2.9 -
dash q10-q11
text 3.55 1.8 "높이"
text 2 0.85 "옆면"
text 7 1.3 "밑면"
text 5.6 2.9 "밑면"
```

자른 면과 원래 밑면이 각뿔대의 두 밑면이 되고, 두 밑면은 평행하며 모양은 같고 크기만 다릅니다. 원래의 삼각형 옆면은 윗부분이 잘려 나가 **사다리꼴**이 됩니다. 두 밑면 사이의 거리, 즉 두 밑면에 수직인 선분의 길이가 각뿔대의 **높이**입니다.

세 입체 모두 밑면의 모양에 따라 이름을 붙입니다. 밑면이 오각형이면 오각기둥, 오각뿔, 오각뿔대입니다.
