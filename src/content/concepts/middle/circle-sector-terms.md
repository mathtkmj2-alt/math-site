---
title: 원과 부채꼴
level: middle
grade: 중1
category: 평면도형의 성질
summary: 원 위의 두 점 사이의 원의 일부분을 호, 두 점을 이은 선분을 현이라고 합니다. 두 반지름과 호로 이루어진 도형이 부채꼴, 현과 호로 이루어진 도형이 활꼴이며, 부채꼴에서 두 반지름이 이루는 각이 중심각입니다.
formula: '\overset{\frown}{AB},\quad \overline{AB},\quad \angle AOB'
formulas:
  - name: 호 AB의 기호
    tex: '\overset{\frown}{AB}'
    note: '보통 길이가 짧은 쪽의 호. 긴 쪽의 호는 그 위의 점 $C$를 넣어 $\overset{\frown}{ACB}$로 씀'
  - name: 현 AB의 기호
    tex: '\overline{AB}'
  - name: 부채꼴 AOB의 중심각(호 AB의 중심각)
    tex: '\angle AOB'
points:
  - '**원**: 평면 위의 한 점 $O$(중심)로부터 일정한 거리에 있는 모든 점으로 이루어진 도형'
  - '**반지름**: 원의 중심과 원 위의 한 점을 이은 선분. 한 원에서 반지름의 길이는 모두 같음'
  - '**호** $AB$: 원 위의 두 점 $A$, $B$를 양 끝으로 하는 원의 일부분'
  - '**현** $AB$: 원 위의 두 점 $A$, $B$를 이은 선분. 호는 원의 일부이지만 현은 원의 일부가 아님'
  - '**할선** $CD$: 원 위의 두 점 $C$, $D$를 지나는 직선'
  - '원의 중심을 지나는 현은 **지름**이고, 한 원에서 가장 긴 현은 지름'
  - '**부채꼴** $AOB$: 두 반지름 $OA$, $OB$와 호 $AB$로 이루어진 도형'
  - '**중심각**: 부채꼴 $AOB$에서 두 반지름이 이루는 각 $\angle AOB$. $\overset{\frown}{AB}$를 중심각 $\angle AOB$에 대한 호라고 함'
  - '**활꼴**: 현 $CD$와 호 $CD$로 이루어진 도형'
  - '**반원**은 부채꼴인 동시에 활꼴 (중심각 $180^\circ$)'
order: 232
figure: |
  size 300 240
  caption 부채꼴 AOB와 중심각 ∠AOB, 현 CD와 호 CD로 이루어진 활꼴
  point O 0 0 sw dot
  point A 3 0 e
  point B -0.261 2.989 n
  point C -2.898 -0.776 w
  point D 1.721 -2.457 se
  point q1 2.982 0.331 -
  point q2 2.927 0.658 -
  point q3 2.837 0.977 -
  point q4 2.712 1.284 -
  point q5 2.553 1.575 -
  point q6 2.364 1.847 -
  point q7 2.146 2.096 -
  point q8 1.901 2.32 -
  point q9 1.634 2.516 -
  point q10 1.346 2.681 -
  point q11 1.042 2.813 -
  point q12 0.726 2.911 -
  point q13 0.4 2.973 -
  point q14 0.07 2.999 -
  fill O-A-q1-q2-q3-q4-q5-q6-q7-q8-q9-q10-q11-q12-q13-q14-B 1
  point q15 -2.799 -1.081 -
  point q16 -2.668 -1.372 -
  point q17 -2.506 -1.649 -
  point q18 -2.317 -1.906 -
  point q19 -2.101 -2.142 -
  point q20 -1.861 -2.353 -
  point q21 -1.6 -2.538 -
  point q22 -1.32 -2.694 -
  point q23 -1.026 -2.819 -
  point q24 -0.72 -2.912 -
  point q25 -0.406 -2.972 -
  point q26 -0.087 -2.999 -
  point q27 0.232 -2.991 -
  point q28 0.55 -2.949 -
  point q29 0.86 -2.874 -
  point q30 1.161 -2.766 -
  point q31 1.449 -2.627 -
  fill C-q15-q16-q17-q18-q19-q20-q21-q22-q23-q24-q25-q26-q27-q28-q29-q30-q31-D 2
  circle O 3
  seg O-A O-B C-D
  angle A O B 1 "중심각"
  text 1.414 1.685 "부채꼴"
  text -0.838 -2.302 "활꼴"
prerequisites: [middle/points-lines-planes, middle/polygon-angle-sum]
---

## 개념

원 $O$ 위에 두 점이 있을 때, 그 두 점으로 정해지는 곡선 부분이 **호**, 곧은 선분이 **현**, 두 점을 지나는 직선이 **할선**입니다.

```figure
caption 호 AB(굵은 곡선), 현 AB, 할선 CD
point O 0 0 s dot
point A -2.457 1.721 nw
point B 2.457 1.721 ne
point q1 2.26 1.973 -
point q2 2.037 2.202 -
point q3 1.791 2.406 -
point q4 1.525 2.583 -
point q5 1.241 2.731 -
point q6 0.944 2.848 -
point q7 0.635 2.932 -
point q8 0.319 2.983 -
point q9 0 3 -
point q10 -0.319 2.983 -
point q11 -0.635 2.932 -
point q12 -0.944 2.848 -
point q13 -1.241 2.731 -
point q14 -1.525 2.583 -
point q15 -1.791 2.406 -
point q16 -2.037 2.202 -
point q17 -2.26 1.973 -
thick B-q1 q1-q2 q2-q3 q3-q4 q4-q5 q5-q6 q6-q7 q7-q8 q8-q9 q9-q10 q10-q11 q11-q12
thick q12-q13 q13-q14 q14-q15 q15-q16 q16-q17 q17-A
point C -2.819 -1.026 nw
point D 2.457 -1.721 ne
circle O 3
seg A-B
line C-D 0.3
text 0 3.45 "호 AB"
text 0 1.3 "현 AB"
text 3.7 -2.5 "할선 CD"
```

원 위의 두 점 $A$, $B$는 원을 두 개의 호로 나눕니다. 그냥 $\overset{\frown}{AB}$라고 쓰면 길이가 짧은 쪽 호를 뜻하고, 긴 쪽 호는 그 위에 점 $C$를 하나 잡아 $\overset{\frown}{ACB}$처럼 세 글자로 씁니다.

두 반지름 $OA$, $OB$와 호 $AB$로 둘러싸인 도형이 **부채꼴** $AOB$이고, 두 반지름이 이루는 $\angle AOB$를 부채꼴 $AOB$의 **중심각**(또는 $\overset{\frown}{AB}$의 중심각)이라고 합니다. 현과 호로 둘러싸인 도형은 **활꼴**입니다.

현 $AB$가 중심 $O$를 지나면 지름이 되고, 이때 부채꼴 $AOB$와 활꼴이 모두 반원으로 같아집니다. 그래서 반원은 중심각이 $180^\circ$인 부채꼴이면서 활꼴입니다.
