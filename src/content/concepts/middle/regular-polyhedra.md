---
title: 정다면체
level: middle
grade: 중1
category: 입체도형의 성질
summary: 각 면이 모두 합동인 정다각형이고 각 꼭짓점에 모인 면의 개수가 같은 다면체를 정다면체라고 합니다. 정다면체는 정사면체, 정육면체, 정팔면체, 정십이면체, 정이십면체의 5가지뿐입니다.
formula: '\text{정사면체, 정육면체, 정팔면체, 정십이면체, 정이십면체}'
formulas:
  - name: 정사면체의 (면, 모서리, 꼭짓점)
    tex: '(4,\ 6,\ 4)'
    note: '면은 정삼각형, 한 꼭짓점에 모인 면 3개'
  - name: 정육면체의 (면, 모서리, 꼭짓점)
    tex: '(6,\ 12,\ 8)'
    note: '면은 정사각형, 한 꼭짓점에 모인 면 3개'
  - name: 정팔면체의 (면, 모서리, 꼭짓점)
    tex: '(8,\ 12,\ 6)'
    note: '면은 정삼각형, 한 꼭짓점에 모인 면 4개'
  - name: 정십이면체의 (면, 모서리, 꼭짓점)
    tex: '(12,\ 30,\ 20)'
    note: '면은 정오각형, 한 꼭짓점에 모인 면 3개'
  - name: 정이십면체의 (면, 모서리, 꼭짓점)
    tex: '(20,\ 30,\ 12)'
    note: '면은 정삼각형, 한 꼭짓점에 모인 면 5개'
points:
  - '**정다면체**: ① 각 면이 모두 **합동인 정다각형**이고 ② 각 꼭짓점에 모인 **면의 개수가 같은** 다면체 (두 조건을 모두 만족해야 함)'
  - '정다면체는 **5가지뿐**'
  - '면의 모양: 정삼각형(정사면체, 정팔면체, 정이십면체), 정사각형(정육면체), 정오각형(정십이면체)'
  - '한 꼭짓점에 모인 면의 개수: 3개(정사면체, 정육면체, 정십이면체), 4개(정팔면체), 5개(정이십면체)'
order: 243
figure: |
  size 330 240
  caption 정다면체 다섯 가지의 겨냥도
  point q1 0 1.125 -
  point q2 -0.188 -0.597 -
  point q3 -0.831 -0.23 -
  point q4 1.019 -0.298 -
  dash q1-q2
  seg q1-q3
  seg q1-q4
  seg q2-q3
  seg q2-q4
  seg q3-q4
  text 0 -1.5 "정사면체"
  point q5 3.321 0.359 -
  point q6 3.321 -0.904 -
  point q7 3.882 0.731 -
  point q8 3.882 -0.532 -
  point q9 2.118 0.532 -
  point q10 2.118 -0.731 -
  point q11 2.679 0.904 -
  point q12 2.679 -0.359 -
  dash q5-q6
  dash q5-q7
  dash q5-q9
  seg q6-q8
  seg q6-q10
  seg q7-q8
  seg q7-q11
  seg q8-q12
  seg q9-q10
  seg q9-q11
  seg q10-q12
  seg q11-q12
  text 3 -1.5 "정육면체"
  point q13 7.094 -0.092 -
  point q14 4.906 0.092 -
  point q15 5.645 -0.283 -
  point q16 6.355 0.283 -
  point q17 6 1.111 -
  point q18 6 -1.111 -
  dash q13-q15
  seg q13-q16
  seg q13-q17
  seg q13-q18
  dash q14-q15
  seg q14-q16
  seg q14-q17
  seg q14-q18
  dash q15-q17
  dash q15-q18
  seg q16-q17
  seg q16-q18
  text 6 -1.5 "정팔면체"
  point q19 2.011 -2.846 -
  point q20 2.011 -4.135 -
  point q21 2.287 -2.532 -
  point q22 2.287 -3.821 -
  point q23 0.713 -2.779 -
  point q24 0.713 -4.068 -
  point q25 0.989 -2.465 -
  point q26 0.989 -3.754 -
  point q27 1.415 -2.355 -
  point q28 1.415 -4.439 -
  point q29 1.585 -2.161 -
  point q30 1.585 -4.245 -
  point q31 1.678 -3.575 -
  point q32 2.125 -3.066 -
  point q33 0.875 -3.534 -
  point q34 1.322 -3.025 -
  point q35 2.551 -2.956 -
  point q36 2.551 -3.752 -
  point q37 0.449 -2.848 -
  point q38 0.449 -3.644 -
  dash q19-q27
  dash q19-q31
  dash q19-q35
  seg q20-q28
  dash q20-q31
  seg q20-q36
  seg q21-q29
  seg q21-q32
  seg q21-q35
  seg q22-q30
  seg q22-q32
  seg q22-q36
  dash q23-q27
  dash q23-q33
  dash q23-q37
  seg q24-q28
  dash q24-q33
  seg q24-q38
  seg q25-q29
  seg q25-q34
  seg q25-q37
  seg q26-q30
  seg q26-q34
  seg q26-q38
  dash q27-q29
  seg q28-q30
  dash q31-q33
  seg q32-q34
  seg q35-q36
  seg q37-q38
  text 1.5 -4.8 "정십이면체"
  point q39 4.395 -2.467 -
  point q40 4.395 -4.381 -
  point q41 4.605 -2.219 -
  point q42 4.605 -4.133 -
  point q43 4.926 -3.522 -
  point q44 5.265 -3.122 -
  point q45 3.735 -3.478 -
  point q46 4.074 -3.078 -
  point q47 5.463 -2.744 -
  point q48 5.463 -3.927 -
  point q49 3.537 -2.673 -
  point q50 3.537 -3.856 -
  dash q39-q41
  dash q39-q43
  dash q39-q45
  dash q39-q47
  dash q39-q49
  seg q40-q42
  dash q40-q43
  dash q40-q45
  seg q40-q48
  seg q40-q50
  seg q41-q44
  seg q41-q46
  seg q41-q47
  seg q41-q49
  seg q42-q44
  seg q42-q46
  seg q42-q48
  seg q42-q50
  dash q43-q45
  dash q43-q47
  dash q43-q48
  seg q44-q46
  seg q44-q47
  seg q44-q48
  dash q45-q49
  dash q45-q50
  seg q46-q49
  seg q46-q50
  seg q47-q48
  seg q49-q50
  text 4.5 -4.8 "정이십면체"
prerequisites: [middle/polyhedron-counts, middle/polygon-angle-sum]
---

## 개념

| 정다면체 | 면의 모양 | 한 꼭짓점에 모인 면의 개수 | 면 | 모서리 | 꼭짓점 |
|---|---|---|---|---|---|
| 정사면체 | 정삼각형 | 3 | 4 | 6 | 4 |
| 정육면체 | 정사각형 | 3 | 6 | 12 | 8 |
| 정팔면체 | 정삼각형 | 4 | 8 | 12 | 6 |
| 정십이면체 | 정오각형 | 3 | 12 | 30 | 20 |
| 정이십면체 | 정삼각형 | 5 | 20 | 30 | 12 |

## 왜 5가지뿐일까?

```figure
size 330 260
caption 한 꼭짓점에 모인 면을 펼친 모양 (각의 합이 360°보다 작아야 입체가 됨)
point q1 0 0 -
point q2 1.05 0 -
point q3 0.525 0.909 -
fill q1-q2-q3 1
seg q1-q2 q2-q3 q3-q1
point q4 0 0 -
point q5 0.525 0.909 -
point q6 -0.525 0.909 -
fill q4-q5-q6 1
seg q4-q5 q5-q6 q6-q4
point q7 0 0 -
point q8 -0.525 0.909 -
point q9 -1.05 0 -
fill q7-q8-q9 1
seg q7-q8 q8-q9 q9-q7
text 0 -1.75 "정사면체"
point q10 3.6 0 -
point q11 4.509 -0.525 -
point q12 4.509 0.525 -
fill q10-q11-q12 1
seg q10-q11 q11-q12 q12-q10
point q13 3.6 0 -
point q14 4.509 0.525 -
point q15 3.6 1.05 -
fill q13-q14-q15 1
seg q13-q14 q14-q15 q15-q13
point q16 3.6 0 -
point q17 3.6 1.05 -
point q18 2.691 0.525 -
fill q16-q17-q18 1
seg q16-q17 q17-q18 q18-q16
point q19 3.6 0 -
point q20 2.691 0.525 -
point q21 2.691 -0.525 -
fill q19-q20-q21 1
seg q19-q20 q20-q21 q21-q19
text 3.6 -1.75 "정팔면체"
point q22 7.2 0 -
point q23 7.725 -0.909 -
point q24 8.25 0 -
fill q22-q23-q24 1
seg q22-q23 q23-q24 q24-q22
point q25 7.2 0 -
point q26 8.25 0 -
point q27 7.725 0.909 -
fill q25-q26-q27 1
seg q25-q26 q26-q27 q27-q25
point q28 7.2 0 -
point q29 7.725 0.909 -
point q30 6.675 0.909 -
fill q28-q29-q30 1
seg q28-q29 q29-q30 q30-q28
point q31 7.2 0 -
point q32 6.675 0.909 -
point q33 6.15 0 -
fill q31-q32-q33 1
seg q31-q32 q32-q33 q33-q31
point q34 7.2 0 -
point q35 6.15 0 -
point q36 6.675 -0.909 -
fill q34-q35-q36 1
seg q34-q35 q35-q36 q36-q34
text 7.2 -1.75 "정이십면체"
point q37 0 -4 -
point q38 0.742 -4.742 -
point q39 1.485 -4 -
point q40 0.742 -3.258 -
fill q37-q38-q39-q40 1
seg q37-q38 q38-q39 q39-q40 q40-q37
point q41 0 -4 -
point q42 0.742 -3.258 -
point q43 0 -2.515 -
point q44 -0.742 -3.258 -
fill q41-q42-q43-q44 1
seg q41-q42 q42-q43 q43-q44 q44-q41
point q45 0 -4 -
point q46 -0.742 -3.258 -
point q47 -1.485 -4 -
point q48 -0.742 -4.742 -
fill q45-q46-q47-q48 1
seg q45-q46 q46-q47 q47-q48 q48-q45
text 0 -5.75 "정육면체"
point q49 3.6 -4 -
point q50 3.924 -4.999 -
point q51 4.974 -4.999 -
point q52 5.299 -4 -
point q53 4.449 -3.383 -
fill q49-q50-q51-q52-q53 1
seg q49-q50 q50-q51 q51-q52 q52-q53 q53-q49
point q54 3.6 -4 -
point q55 4.449 -3.383 -
point q56 4.125 -2.384 -
point q57 3.075 -2.384 -
point q58 2.751 -3.383 -
fill q54-q55-q56-q57-q58 1
seg q54-q55 q55-q56 q56-q57 q57-q58 q58-q54
point q59 3.6 -4 -
point q60 2.751 -3.383 -
point q61 1.901 -4 -
point q62 2.226 -4.999 -
point q63 3.276 -4.999 -
fill q59-q60-q61-q62-q63 1
seg q59-q60 q60-q61 q61-q62 q62-q63 q63-q59
text 3.6 -5.75 "정십이면체"
point q64 7.2 -4 -
point q65 7.2 -4.7 -
point q66 7.806 -5.05 -
point q67 8.412 -4.7 -
point q68 8.412 -4 -
point q69 7.806 -3.65 -
fill q64-q65-q66-q67-q68-q69 2
seg q64-q65 q65-q66 q66-q67 q67-q68 q68-q69 q69-q64
point q70 7.2 -4 -
point q71 7.806 -3.65 -
point q72 7.806 -2.95 -
point q73 7.2 -2.6 -
point q74 6.594 -2.95 -
point q75 6.594 -3.65 -
fill q70-q71-q72-q73-q74-q75 2
seg q70-q71 q71-q72 q72-q73 q73-q74 q74-q75 q75-q70
point q76 7.2 -4 -
point q77 6.594 -3.65 -
point q78 5.988 -4 -
point q79 5.988 -4.7 -
point q80 6.594 -5.05 -
point q81 7.2 -4.7 -
fill q76-q77-q78-q79-q80-q81 2
seg q76-q77 q77-q78 q78-q79 q79-q80 q80-q81 q81-q76
text 7.2 -5.75 "360° (불가능)"
```

**1단계.** 입체도형의 꼭짓점이 되려면 한 꼭짓점에 면이 **3개 이상** 모여야 합니다.

**2단계.** 한 꼭짓점에 모인 각의 크기의 합은 **$360^\circ$보다 작아야** 합니다. $360^\circ$이면 평면이 되고, 그보다 크면 겹쳐서 입체를 만들 수 없습니다.

**3단계.** 정다각형의 한 내각의 크기로 확인합니다.

- 정삼각형($60^\circ$): 3개($180^\circ$), 4개($240^\circ$), 5개($300^\circ$) 가능 → 정사면체, 정팔면체, 정이십면체. 6개는 $360^\circ$라서 불가능
- 정사각형($90^\circ$): 3개($270^\circ$)만 가능 → 정육면체
- 정오각형($108^\circ$): 3개($324^\circ$)만 가능 → 정십이면체
- 정육각형($120^\circ$): 3개만 모여도 $360^\circ$라서 불가능. 변이 더 많은 정다각형은 한 내각이 더 크므로 모두 불가능

따라서 정다면체의 면이 될 수 있는 것은 정삼각형, 정사각형, 정오각형뿐이고, 정다면체는 5가지뿐입니다.
