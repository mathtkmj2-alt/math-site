---
title: 뿔의 겉넓이
level: middle
grade: 중1
category: 입체도형의 성질
summary: 뿔의 겉넓이는 (밑넓이)+(옆넓이)입니다. 원뿔의 옆면은 반지름이 모선의 길이 l, 호의 길이가 2πr인 부채꼴이므로 원뿔의 겉넓이는 πr²+πrl입니다.
formula: '\begin{aligned}&(\text{겉넓이}) = (\text{밑넓이}) + (\text{옆넓이}) \\ &\text{원뿔: } S = \pi r^2 + \pi rl\end{aligned}'
formulas:
  - name: 각뿔의 겉넓이
    tex: '(\text{겉넓이}) = (\text{밑넓이}) + (\text{옆넓이})'
    note: '옆넓이는 옆면인 삼각형들의 넓이의 합'
  - name: 원뿔의 옆넓이
    tex: '\pi rl'
  - name: 원뿔의 겉넓이
    tex: 'S = \pi r^2 + \pi rl'
    note: '$r$: 밑면의 반지름의 길이, $l$: 모선의 길이'
points:
  - '뿔의 밑면은 **1개**'
  - '각뿔의 옆면은 모두 **삼각형**, 원뿔의 옆면은 **부채꼴**'
  - '원뿔의 옆면인 부채꼴: 반지름 $l$, 호의 길이 $2\pi r$ (밑면의 둘레)'
  - '겉넓이는 **전개도**를 이용해 구함'
order: 249
figure: |
  size 240 240
  caption 원뿔의 전개도: 옆면은 반지름 l, 호의 길이 2πr인 부채꼴
  point q1 0 0 -
  point q2 -2.598 -1.5 -
  point q3 -2.487 -1.678 -
  point q4 -2.364 -1.847 -
  point q5 -2.229 -2.007 -
  point q6 -2.084 -2.158 -
  point q7 -1.928 -2.298 -
  point q8 -1.763 -2.427 -
  point q9 -1.59 -2.544 -
  point q10 -1.408 -2.649 -
  point q11 -1.22 -2.741 -
  point q12 -1.026 -2.819 -
  point q13 -0.827 -2.884 -
  point q14 -0.624 -2.934 -
  point q15 -0.418 -2.971 -
  point q16 -0.209 -2.993 -
  point q17 0 -3 -
  point q18 0.209 -2.993 -
  point q19 0.418 -2.971 -
  point q20 0.624 -2.934 -
  point q21 0.827 -2.884 -
  point q22 1.026 -2.819 -
  point q23 1.22 -2.741 -
  point q24 1.408 -2.649 -
  point q25 1.59 -2.544 -
  point q26 1.763 -2.427 -
  point q27 1.928 -2.298 -
  point q28 2.084 -2.158 -
  point q29 2.229 -2.007 -
  point q30 2.364 -1.847 -
  point q31 2.487 -1.678 -
  point q32 2.598 -1.5 -
  seg q2-q3 q3-q4 q4-q5 q5-q6 q6-q7 q7-q8 q8-q9 q9-q10 q10-q11 q11-q12 q12-q13 q13-q14
  seg q14-q15 q15-q16 q16-q17 q17-q18 q18-q19 q19-q20 q20-q21 q21-q22 q22-q23 q23-q24 q24-q25 q25-q26
  seg q26-q27 q27-q28 q28-q29 q29-q30 q30-q31 q31-q32
  fill q1-q2-q3-q4-q5-q6-q7-q8-q9-q10-q11-q12-q13-q14-q15-q16-q17-q18-q19-q20-q21-q22-q23-q24-q25-q26-q27-q28-q29-q30-q31-q32 2
  seg q1-q2 q1-q32
  point q33 1 -4 -
  point q34 0.985 -3.826 -
  point q35 0.94 -3.658 -
  point q36 0.866 -3.5 -
  point q37 0.766 -3.357 -
  point q38 0.643 -3.234 -
  point q39 0.5 -3.134 -
  point q40 0.342 -3.06 -
  point q41 0.174 -3.015 -
  point q42 0 -3 -
  point q43 -0.174 -3.015 -
  point q44 -0.342 -3.06 -
  point q45 -0.5 -3.134 -
  point q46 -0.643 -3.234 -
  point q47 -0.766 -3.357 -
  point q48 -0.866 -3.5 -
  point q49 -0.94 -3.658 -
  point q50 -0.985 -3.826 -
  point q51 -1 -4 -
  point q52 -0.985 -4.174 -
  point q53 -0.94 -4.342 -
  point q54 -0.866 -4.5 -
  point q55 -0.766 -4.643 -
  point q56 -0.643 -4.766 -
  point q57 -0.5 -4.866 -
  point q58 -0.342 -4.94 -
  point q59 -0.174 -4.985 -
  point q60 0 -5 -
  point q61 0.174 -4.985 -
  point q62 0.342 -4.94 -
  point q63 0.5 -4.866 -
  point q64 0.643 -4.766 -
  point q65 0.766 -4.643 -
  point q66 0.866 -4.5 -
  point q67 0.94 -4.342 -
  point q68 0.985 -4.174 -
  point q69 1 -4 -
  seg q33-q34 q34-q35 q35-q36 q36-q37 q37-q38 q38-q39 q39-q40 q40-q41 q41-q42 q42-q43 q43-q44 q44-q45
  seg q45-q46 q46-q47 q47-q48 q48-q49 q49-q50 q50-q51 q51-q52 q52-q53 q53-q54 q54-q55 q55-q56 q56-q57
  seg q57-q58 q58-q59 q59-q60 q60-q61 q61-q62 q62-q63 q63-q64 q64-q65 q65-q66 q66-q67 q67-q68 q68-q69
  fill q33-q34-q35-q36-q37-q38-q39-q40-q41-q42-q43-q44-q45-q46-q47-q48-q49-q50-q51-q52-q53-q54-q55-q56-q57-q58-q59-q60-q61-q62-q63-q64-q65-q66-q67-q68-q69 1
  point q70 0 -4 -
  point q71 1 -4 -
  seg q70-q71
  label q70-q71 "r"
  label q1-q32 "l"
  text 2.49 -2.242 "2πr"
prerequisites: [middle/prism-surface-area, middle/sector-area-arc-length]
---

## 개념

뿔의 전개도는 밑면 1개와 옆면으로 이루어지므로 겉넓이는 (밑넓이) + (옆넓이)입니다. 각뿔은 옆면인 삼각형들의 넓이를 모두 더하면 옆넓이가 됩니다.

```figure
size 240 240
caption 정사각뿔의 전개도: 밑면 1개 + 옆면 삼각형 4개
point q1 0 0 -
point q2 2 0 -
point q3 2 2 -
point q4 0 2 -
fill q1-q2-q3-q4 1
point q5 1 -2 -
fill q1-q2-q5 2
seg q1-q5 q5-q2
point q6 4 1 -
fill q2-q3-q6 2
seg q2-q6 q6-q3
point q7 1 4 -
fill q3-q4-q7 2
seg q3-q7 q7-q4
point q8 -2 1 -
fill q4-q1-q8 2
seg q4-q8 q8-q1
seg q1-q2 q2-q3 q3-q4 q4-q1
text 1 1 "밑면"
text 1 -0.75 "옆면"
```

## 유도 과정 (원뿔)

**1단계.** 밑면은 반지름의 길이가 $r$인 원이므로 (밑넓이) $= \pi r^2$입니다.

**2단계.** 옆면은 반지름의 길이가 $l$, 호의 길이가 $2\pi r$인 부채꼴입니다. [부채꼴의 넓이](../sector-area-arc-length/) $\dfrac{1}{2} \times (\text{반지름}) \times (\text{호의 길이})$를 쓰면

$$
(\text{옆넓이}) = \frac{1}{2} \times l \times 2\pi r = \pi rl
$$

**3단계.** 따라서

$$
S = \pi r^2 + \pi rl
$$
