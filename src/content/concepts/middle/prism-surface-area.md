---
title: 기둥의 겉넓이
level: middle
grade: 중1
category: 입체도형의 성질
summary: 기둥의 겉넓이는 (밑넓이)×2+(옆넓이)이고, 옆면을 펼치면 가로가 밑면의 둘레, 세로가 높이인 직사각형입니다. 원기둥의 겉넓이는 2πr²+2πrh입니다.
formula: '\begin{aligned}&(\text{겉넓이}) = (\text{밑넓이}) \times 2 + (\text{옆넓이}) \\ &\text{원기둥: } S = 2\pi r^2 + 2\pi rh\end{aligned}'
formulas:
  - name: 각기둥의 겉넓이
    tex: '(\text{겉넓이}) = (\text{밑넓이}) \times 2 + (\text{옆넓이})'
  - name: 기둥의 옆넓이
    tex: '(\text{옆넓이}) = (\text{밑면의 둘레}) \times (\text{높이})'
  - name: 원기둥의 겉넓이
    tex: 'S = 2\pi r^2 + 2\pi rh'
    note: '$r$: 밑면의 반지름의 길이, $h$: 높이'
points:
  - '**밑넓이**: 한 밑면의 넓이, **옆넓이**: 옆면 전체의 넓이, **겉넓이**: 겉면 전체의 넓이'
  - '기둥에는 합동인 밑면이 2개 (위, 아래의 평행한 두 면을 모두 밑면이라고 함)'
  - '겉넓이는 **전개도**를 이용해 구함'
  - '원기둥의 옆면인 직사각형: 가로 $2\pi r$(밑면의 둘레), 세로 $h$'
order: 247
figure: |
  size 260 230
  caption 원기둥의 전개도: 밑면 2개(파랑) + 옆면 직사각형(주황)
  point q1 0 0 -
  point q2 5.655 0 -
  point q3 5.655 2.6 -
  point q4 0 2.6 -
  fill q1-q2-q3-q4 2
  seg q1-q2 q2-q3 q3-q4 q4-q1
  point q5 3.727 3.5 -
  point q6 3.714 3.656 -
  point q7 3.673 3.808 -
  point q8 3.607 3.95 -
  point q9 3.517 4.079 -
  point q10 3.406 4.189 -
  point q11 3.277 4.279 -
  point q12 3.135 4.346 -
  point q13 2.984 4.386 -
  point q14 2.827 4.4 -
  point q15 2.671 4.386 -
  point q16 2.52 4.346 -
  point q17 2.377 4.279 -
  point q18 2.249 4.189 -
  point q19 2.138 4.079 -
  point q20 2.048 3.95 -
  point q21 1.982 3.808 -
  point q22 1.941 3.656 -
  point q23 1.927 3.5 -
  point q24 1.941 3.344 -
  point q25 1.982 3.192 -
  point q26 2.048 3.05 -
  point q27 2.138 2.921 -
  point q28 2.249 2.811 -
  point q29 2.377 2.721 -
  point q30 2.52 2.654 -
  point q31 2.671 2.614 -
  point q32 2.827 2.6 -
  point q33 2.984 2.614 -
  point q34 3.135 2.654 -
  point q35 3.277 2.721 -
  point q36 3.406 2.811 -
  point q37 3.517 2.921 -
  point q38 3.607 3.05 -
  point q39 3.673 3.192 -
  point q40 3.714 3.344 -
  point q41 3.727 3.5 -
  seg q5-q6 q6-q7 q7-q8 q8-q9 q9-q10 q10-q11 q11-q12 q12-q13 q13-q14 q14-q15 q15-q16 q16-q17
  seg q17-q18 q18-q19 q19-q20 q20-q21 q21-q22 q22-q23 q23-q24 q24-q25 q25-q26 q26-q27 q27-q28 q28-q29
  seg q29-q30 q30-q31 q31-q32 q32-q33 q33-q34 q34-q35 q35-q36 q36-q37 q37-q38 q38-q39 q39-q40 q40-q41
  fill q5-q6-q7-q8-q9-q10-q11-q12-q13-q14-q15-q16-q17-q18-q19-q20-q21-q22-q23-q24-q25-q26-q27-q28-q29-q30-q31-q32-q33-q34-q35-q36-q37-q38-q39-q40-q41 1
  point q42 3.727 -0.9 -
  point q43 3.714 -0.744 -
  point q44 3.673 -0.592 -
  point q45 3.607 -0.45 -
  point q46 3.517 -0.321 -
  point q47 3.406 -0.211 -
  point q48 3.277 -0.121 -
  point q49 3.135 -0.054 -
  point q50 2.984 -0.014 -
  point q51 2.827 0 -
  point q52 2.671 -0.014 -
  point q53 2.52 -0.054 -
  point q54 2.377 -0.121 -
  point q55 2.249 -0.211 -
  point q56 2.138 -0.321 -
  point q57 2.048 -0.45 -
  point q58 1.982 -0.592 -
  point q59 1.941 -0.744 -
  point q60 1.927 -0.9 -
  point q61 1.941 -1.056 -
  point q62 1.982 -1.208 -
  point q63 2.048 -1.35 -
  point q64 2.138 -1.479 -
  point q65 2.249 -1.589 -
  point q66 2.377 -1.679 -
  point q67 2.52 -1.746 -
  point q68 2.671 -1.786 -
  point q69 2.827 -1.8 -
  point q70 2.984 -1.786 -
  point q71 3.135 -1.746 -
  point q72 3.277 -1.679 -
  point q73 3.406 -1.589 -
  point q74 3.517 -1.479 -
  point q75 3.607 -1.35 -
  point q76 3.673 -1.208 -
  point q77 3.714 -1.056 -
  point q78 3.727 -0.9 -
  seg q42-q43 q43-q44 q44-q45 q45-q46 q46-q47 q47-q48 q48-q49 q49-q50 q50-q51 q51-q52 q52-q53 q53-q54
  seg q54-q55 q55-q56 q56-q57 q57-q58 q58-q59 q59-q60 q60-q61 q61-q62 q62-q63 q63-q64 q64-q65 q65-q66
  seg q66-q67 q67-q68 q68-q69 q69-q70 q70-q71 q71-q72 q72-q73 q73-q74 q74-q75 q75-q76 q76-q77 q77-q78
  fill q42-q43-q44-q45-q46-q47-q48-q49-q50-q51-q52-q53-q54-q55-q56-q57-q58-q59-q60-q61-q62-q63-q64-q65-q66-q67-q68-q69-q70-q71-q72-q73-q74-q75-q76-q77-q78 1
  point q79 2.827 3.5 -
  point q80 3.727 3.5 -
  seg q79-q80
  label q79-q80 "r"
  text 4.637 -0.35 "2πr"
  label q2-q3 "h"
prerequisites: [middle/solid-of-revolution-nets, middle/circle-circumference-area, middle/pyramid-frustum]
---

## 개념

입체도형의 겉넓이는 전개도의 넓이와 같습니다. 기둥의 전개도는 합동인 밑면 2개와 옆면으로 이루어지므로

$$
(\text{겉넓이}) = (\text{밑넓이}) \times 2 + (\text{옆넓이})
$$

## 유도 과정

**1단계. 옆넓이.** 각기둥의 옆면을 이어 펼치면 하나의 직사각형이 됩니다. 세로는 기둥의 높이이고, 가로는 밑면의 변을 모두 이은 길이, 즉 **밑면의 둘레**입니다.

```figure
size 320 200
caption 사각기둥의 전개도: 옆면의 가로 = 밑면의 둘레
point q1 0 0 -
point q2 2 0 -
point q3 3.2 0 -
point q4 5.2 0 -
point q5 6.4 0 -
point q6 0 2.2 -
point q7 2 2.2 -
point q8 3.2 2.2 -
point q9 5.2 2.2 -
point q10 6.4 2.2 -
fill q1-q5-q10-q6 2
seg q1-q2 q2-q3 q3-q4 q4-q5 q6-q7 q7-q8 q8-q9 q9-q10
seg q1-q6 q2-q7 q3-q8 q4-q9 q5-q10
point q11 2 3.4 -
point q12 3.2 3.4 -
point q13 2 -1.2 -
point q14 3.2 -1.2 -
fill q7-q8-q12-q11 1
fill q2-q3-q14-q13 1
seg q7-q11 q11-q12 q12-q8 q2-q13 q13-q14 q14-q3
text 5.4 -0.35 "밑면의 둘레"
label q5-q10 "h"
text 2.6 2.8 "밑면"
text 2.6 -0.6 "밑면"
text 4.2 1.1 "옆면"
```

**2단계. 원기둥.** 원기둥의 옆면도 펼치면 가로가 밑면의 둘레 $2\pi r$, 세로가 $h$인 직사각형입니다(맨 위 그림). 따라서

$$
\begin{aligned}
S &= \pi r^2 \times 2 + 2\pi r \times h \\
&= 2\pi r^2 + 2\pi rh
\end{aligned}
$$
