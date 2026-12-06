---
title: 뿔의 부피
level: middle
grade: 중1
category: 입체도형의 성질
summary: 각뿔과 원뿔의 부피는 밑넓이와 높이가 같은 기둥의 부피의 1/3입니다. 밑넓이가 S, 높이가 h이면 V = (1/3)Sh이고, 원뿔은 V = (1/3)πr²h입니다.
formula: 'V = \dfrac{1}{3}Sh,\qquad V = \dfrac{1}{3}\pi r^2 h'
formulas:
  - name: 각뿔의 부피
    tex: 'V = \dfrac{1}{3}Sh'
    note: '$S$: 밑넓이, $h$: 높이'
  - name: 원뿔의 부피
    tex: 'V = \dfrac{1}{3}\pi r^2 h'
    note: '$r$: 밑면의 반지름의 길이, $h$: 높이'
  - name: 뿔대의 부피
    tex: '(\text{큰 뿔의 부피}) - (\text{작은 뿔의 부피})'
    note: '각뿔대, 원뿔대 모두'
points:
  - '(뿔의 부피) $= \frac{1}{3} \times$ (기둥의 부피) $= \frac{1}{3} \times$ (밑넓이) $\times$ (높이)'
  - '뿔의 **높이**: 꼭짓점에서 밑면에 내린 수선의 길이'
order: 250
figure: |
  size 320 190
  caption 밑넓이와 높이가 같은 기둥(점선)과 뿔: 뿔의 부피는 기둥의 1/3
  point q1 0 0 -
  point q2 3 0 -
  point q3 4.5 1.05 -
  point q4 1.5 1.05 -
  point q5 0 3 -
  point q6 3 3 -
  point q7 4.5 4.05 -
  point q8 1.5 4.05 -
  dash q1-q2
  dash q2-q3
  dash q3-q4
  dash q4-q1
  dash q5-q6
  dash q6-q7
  dash q7-q8
  dash q8-q5
  dash q1-q5
  dash q2-q6
  dash q3-q7
  dash q4-q8
  point q9 0 0 -
  point q10 3 0 -
  point q11 4.5 1.05 -
  point q12 1.5 1.05 -
  point q13 2.25 3.525 -
  seg q9-q10
  dash q9-q12
  seg q9-q13
  seg q10-q11
  seg q10-q13
  dash q11-q12
  seg q11-q13
  dash q12-q13
  fill q9-q10-q11-q12 1
  point q14 2.25 0.525 -
  dash q14-q13
  text 2.55 1.525 "h"
  text 1.4 0.35 "S"
  point q15 8.9 0 -
  point q16 8.88 0.079 -
  point q17 8.822 0.156 -
  point q18 8.726 0.227 -
  point q19 8.596 0.292 -
  point q20 8.436 0.349 -
  point q21 8.25 0.394 -
  point q22 8.045 0.428 -
  point q23 7.826 0.448 -
  point q24 7.6 0.455 -
  point q25 7.374 0.448 -
  point q26 7.155 0.428 -
  point q27 6.95 0.394 -
  point q28 6.764 0.349 -
  point q29 6.604 0.292 -
  point q30 6.474 0.227 -
  point q31 6.378 0.156 -
  point q32 6.32 0.079 -
  point q33 6.3 0 -
  point q34 6.32 -0.079 -
  point q35 6.378 -0.156 -
  point q36 6.474 -0.228 -
  point q37 6.604 -0.292 -
  point q38 6.764 -0.349 -
  point q39 6.95 -0.394 -
  point q40 7.155 -0.428 -
  point q41 7.374 -0.448 -
  point q42 7.6 -0.455 -
  point q43 7.826 -0.448 -
  point q44 8.045 -0.428 -
  point q45 8.25 -0.394 -
  point q46 8.436 -0.349 -
  point q47 8.596 -0.292 -
  point q48 8.726 -0.228 -
  point q49 8.822 -0.156 -
  point q50 8.88 -0.079 -
  point q51 8.9 0 -
  fill q15-q16-q17-q18-q19-q20-q21-q22-q23-q24-q25-q26-q27-q28-q29-q30-q31-q32-q33-q34-q35-q36-q37-q38-q39-q40-q41-q42-q43-q44-q45-q46-q47-q48-q49-q50-q51 1
  point q52 6.315 0.069 -
  point q53 6.3 0.004 -
  point q54 6.312 -0.061 -
  point q55 6.35 -0.125 -
  point q56 6.414 -0.186 -
  point q57 6.503 -0.244 -
  point q58 6.614 -0.296 -
  point q59 6.745 -0.343 -
  point q60 6.894 -0.382 -
  point q61 7.057 -0.413 -
  point q62 7.232 -0.436 -
  point q63 7.414 -0.45 -
  point q64 7.6 -0.455 -
  point q65 7.786 -0.45 -
  point q66 7.968 -0.436 -
  point q67 8.143 -0.413 -
  point q68 8.306 -0.382 -
  point q69 8.455 -0.343 -
  point q70 8.586 -0.296 -
  point q71 8.697 -0.244 -
  point q72 8.786 -0.186 -
  point q73 8.85 -0.125 -
  point q74 8.888 -0.061 -
  point q75 8.9 0.004 -
  point q76 8.885 0.069 -
  seg q52-q53 q53-q54 q54-q55 q55-q56 q56-q57 q57-q58 q58-q59 q59-q60 q60-q61 q61-q62 q62-q63 q63-q64
  seg q64-q65 q65-q66 q66-q67 q67-q68 q68-q69 q69-q70 q70-q71 q71-q72 q72-q73 q73-q74 q74-q75 q75-q76
  point q77 8.885 0.069 -
  point q78 8.83 0.147 -
  point q79 8.737 0.221 -
  point q80 8.607 0.288 -
  point q81 8.447 0.345 -
  point q82 8.259 0.392 -
  point q83 8.051 0.427 -
  point q84 7.829 0.448 -
  point q85 7.6 0.455 -
  point q86 7.371 0.448 -
  point q87 7.149 0.427 -
  point q88 6.941 0.392 -
  point q89 6.753 0.345 -
  point q90 6.593 0.288 -
  point q91 6.463 0.221 -
  point q92 6.37 0.147 -
  point q93 6.315 0.069 -
  seg q77-q78 q79-q80 q81-q82 q83-q84 q85-q86 q87-q88 q89-q90 q91-q92
  point q94 7.6 3 -
  point q95 8.885 0.069 -
  point q96 6.315 0.069 -
  seg q94-q95 q94-q96
  point q97 8.9 3 -
  point q98 8.856 3.118 -
  point q99 8.726 3.228 -
  point q100 8.519 3.322 -
  point q101 8.25 3.394 -
  point q102 7.936 3.439 -
  point q103 7.6 3.455 -
  point q104 7.264 3.439 -
  point q105 6.95 3.394 -
  point q106 6.681 3.322 -
  point q107 6.474 3.228 -
  point q108 6.344 3.118 -
  point q109 6.3 3 -
  point q110 6.344 2.882 -
  point q111 6.474 2.772 -
  point q112 6.681 2.678 -
  point q113 6.95 2.606 -
  point q114 7.264 2.561 -
  point q115 7.6 2.545 -
  point q116 7.936 2.561 -
  point q117 8.25 2.606 -
  point q118 8.519 2.678 -
  point q119 8.726 2.772 -
  point q120 8.856 2.882 -
  point q121 8.9 3 -
  seg q97-q98 q99-q100 q101-q102 q103-q104 q105-q106 q107-q108 q109-q110 q111-q112 q113-q114 q115-q116 q117-q118 q119-q120
  point q122 6.3 0 -
  point q123 6.3 3 -
  point q124 8.9 0 -
  point q125 8.9 3 -
  dash q122-q123 q124-q125
  point q126 7.6 0 -
  point q127 8.9 0 -
  seg q126-q127
  text 8.25 0.22 "r"
prerequisites: [middle/prism-volume, middle/pyramid-frustum]
---

## 개념

밑면의 모양과 넓이가 같고 높이도 같은 뿔과 기둥을 비교하면, 뿔의 부피는 기둥의 부피의 정확히 $\dfrac{1}{3}$입니다. 각뿔대와 원뿔대는 큰 뿔에서 작은 뿔을 잘라 낸 것이므로 두 뿔의 부피의 차로 구합니다.

```figure
size 260 210
caption 뿔대의 부피 = (큰 뿔의 부피) − (작은 뿔의 부피)
point q1 -1.8 0 -
point q2 -1.773 -0.109 -
point q3 -1.691 -0.215 -
point q4 -1.559 -0.315 -
point q5 -1.379 -0.405 -
point q6 -1.157 -0.483 -
point q7 -0.9 -0.546 -
point q8 -0.616 -0.592 -
point q9 -0.313 -0.62 -
point q10 0 -0.63 -
point q11 0.313 -0.62 -
point q12 0.616 -0.592 -
point q13 0.9 -0.546 -
point q14 1.157 -0.483 -
point q15 1.379 -0.405 -
point q16 1.559 -0.315 -
point q17 1.691 -0.215 -
point q18 1.773 -0.109 -
point q19 1.8 0 -
point q20 0.9 1.8 -
point q21 0.886 1.745 -
point q22 0.846 1.692 -
point q23 0.779 1.642 -
point q24 0.689 1.598 -
point q25 0.579 1.559 -
point q26 0.45 1.527 -
point q27 0.308 1.504 -
point q28 0.156 1.49 -
point q29 0 1.485 -
point q30 -0.156 1.49 -
point q31 -0.308 1.504 -
point q32 -0.45 1.527 -
point q33 -0.579 1.559 -
point q34 -0.689 1.598 -
point q35 -0.779 1.643 -
point q36 -0.846 1.692 -
point q37 -0.886 1.745 -
point q38 -0.9 1.8 -
fill q1-q2-q3-q4-q5-q6-q7-q8-q9-q10-q11-q12-q13-q14-q15-q16-q17-q18-q19-q20-q21-q22-q23-q24-q25-q26-q27-q28-q29-q30-q31-q32-q33-q34-q35-q36-q37-q38 1
point q39 -1.772 0.11 -
point q40 -1.799 0.023 -
point q41 -1.79 -0.065 -
point q42 -1.747 -0.152 -
point q43 -1.67 -0.235 -
point q44 -1.56 -0.315 -
point q45 -1.419 -0.388 -
point q46 -1.251 -0.453 -
point q47 -1.059 -0.509 -
point q48 -0.846 -0.556 -
point q49 -0.616 -0.592 -
point q50 -0.375 -0.616 -
point q51 -0.126 -0.628 -
point q52 0.126 -0.628 -
point q53 0.375 -0.616 -
point q54 0.616 -0.592 -
point q55 0.846 -0.556 -
point q56 1.059 -0.509 -
point q57 1.251 -0.453 -
point q58 1.419 -0.388 -
point q59 1.56 -0.315 -
point q60 1.67 -0.235 -
point q61 1.747 -0.152 -
point q62 1.79 -0.065 -
point q63 1.799 0.023 -
point q64 1.772 0.11 -
seg q39-q40 q40-q41 q41-q42 q42-q43 q43-q44 q44-q45 q45-q46 q46-q47 q47-q48 q48-q49 q49-q50 q50-q51
seg q51-q52 q52-q53 q53-q54 q54-q55 q55-q56 q56-q57 q57-q58 q58-q59 q59-q60 q60-q61 q61-q62 q62-q63
seg q63-q64
point q65 1.772 0.11 -
point q66 1.691 0.216 -
point q67 1.558 0.316 -
point q68 1.378 0.405 -
point q69 1.156 0.483 -
point q70 0.899 0.546 -
point q71 0.615 0.592 -
point q72 0.312 0.62 -
point q73 0 0.63 -
point q74 -0.312 0.62 -
point q75 -0.615 0.592 -
point q76 -0.899 0.546 -
point q77 -1.156 0.483 -
point q78 -1.378 0.405 -
point q79 -1.558 0.316 -
point q80 -1.691 0.216 -
point q81 -1.772 0.11 -
seg q65-q66 q67-q68 q69-q70 q71-q72 q73-q74 q75-q76 q77-q78 q79-q80
point q82 0.9 1.8 -
point q83 0.889 1.849 -
point q84 0.856 1.897 -
point q85 0.802 1.943 -
point q86 0.728 1.985 -
point q87 0.636 2.023 -
point q88 0.529 2.055 -
point q89 0.409 2.081 -
point q90 0.278 2.1 -
point q91 0.141 2.111 -
point q92 0 2.115 -
point q93 -0.141 2.111 -
point q94 -0.278 2.1 -
point q95 -0.409 2.081 -
point q96 -0.529 2.055 -
point q97 -0.636 2.023 -
point q98 -0.728 1.985 -
point q99 -0.802 1.943 -
point q100 -0.856 1.897 -
point q101 -0.889 1.849 -
point q102 -0.9 1.8 -
point q103 -0.889 1.751 -
point q104 -0.856 1.703 -
point q105 -0.802 1.657 -
point q106 -0.728 1.615 -
point q107 -0.636 1.577 -
point q108 -0.529 1.545 -
point q109 -0.409 1.519 -
point q110 -0.278 1.5 -
point q111 -0.141 1.489 -
point q112 0 1.485 -
point q113 0.141 1.489 -
point q114 0.278 1.5 -
point q115 0.409 1.519 -
point q116 0.529 1.545 -
point q117 0.636 1.577 -
point q118 0.728 1.615 -
point q119 0.802 1.657 -
point q120 0.856 1.703 -
point q121 0.889 1.751 -
point q122 0.9 1.8 -
seg q82-q83 q83-q84 q84-q85 q85-q86 q86-q87 q87-q88 q88-q89 q89-q90 q90-q91 q91-q92 q92-q93 q93-q94
seg q94-q95 q95-q96 q96-q97 q97-q98 q98-q99 q99-q100 q100-q101 q101-q102 q102-q103 q103-q104 q104-q105 q105-q106
seg q106-q107 q107-q108 q108-q109 q109-q110 q110-q111 q111-q112 q112-q113 q113-q114 q114-q115 q115-q116 q116-q117 q117-q118
seg q118-q119 q119-q120 q120-q121 q121-q122
point q123 1.772 0.11 -
point q124 0.886 1.855 -
seg q123-q124
point q125 -1.772 0.11 -
point q126 -0.886 1.855 -
seg q125-q126
point q127 0 3.6 -
point q128 0.886 1.855 -
point q129 -0.886 1.855 -
dash q128-q127 q129-q127
text 1.5 3.1 "작은 뿔"
```

## 왜 $\dfrac{1}{3}$일까?

```figure
size 260 230
caption 정육면체를 꼭짓점 G를 공유하는 합동인 사각뿔 3개로 나눔
point A 0 0 sw
point B 3 0 s
point C 4.65 1.2 e
point D 1.65 1.2 nw
point E 0 3 w
point F 3 3 se
point G 4.65 4.2 ne
point H 1.65 4.2 nw
seg A-B
dash A-D
seg A-E
seg B-C
seg B-F
dash C-D
seg C-G
dash D-H
seg E-F
seg E-H
seg F-G
seg G-H
fill A-B-C-D 1
fill A-B-F-E 2
fill A-D-H-E 3
seg G-B G-E
dash A-G G-D
```

**1단계.** 한 모서리의 길이가 $a$인 정육면체에서 꼭짓점 $A$와 가장 먼 꼭짓점 $G$를 잡습니다. $G$를 꼭짓점으로 하고 $A$를 포함하는 세 면 $ABCD$(파랑), $ABFE$(주황), $ADHE$(초록)를 각각 밑면으로 하는 사각뿔 3개를 만듭니다.

**2단계.** 세 사각뿔은 모서리 $AG$를 함께 가지며 정육면체를 겹치지 않게 빈틈없이 채웁니다. 또 세 사각뿔 모두 밑면은 한 변이 $a$인 정사각형, 높이는 $a$이며, 대각선 $AG$를 축으로 정육면체를 돌리면 서로 포개어지므로 합동입니다.

**3단계.** 따라서 사각뿔 하나의 부피는

$$
\begin{aligned}
\frac{1}{3} \times a^3 &= \frac{1}{3} \times a^2 \times a \\
&= \frac{1}{3} \times (\text{밑넓이}) \times (\text{높이})
\end{aligned}
$$

**4단계.** 밑면의 모양이나 높이가 달라도, 뿔을 밑면에 평행하게 자른 단면은 꼭짓점 쪽으로 갈수록 같은 비율로 줄어들기 때문에 밑넓이와 높이가 같은 뿔은 부피가 같습니다. 그래서 모든 각뿔과 원뿔의 부피는 $\dfrac{1}{3}Sh$입니다.

> 참고: 4단계는 직관적인 설명입니다. 단면이 같은 비율로 줄어드는 것은 중학교 2학년의 닮음으로, 단면을 쌓아 부피를 구하는 것은 고등학교의 적분으로 정확히 설명합니다.
