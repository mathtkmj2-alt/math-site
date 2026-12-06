---
title: 중심각과 호의 길이, 부채꼴의 넓이
level: middle
grade: 중1
category: 평면도형의 성질
summary: 한 원 또는 합동인 두 원에서 중심각의 크기가 같은 두 부채꼴은 호의 길이와 넓이가 각각 같고, 부채꼴의 호의 길이와 넓이는 각각 중심각의 크기에 정비례합니다.
formula: '\angle AOB = \angle BOC \;\Rightarrow\; \overset{\frown}{AB} = \overset{\frown}{BC}'
formulas:
  - name: 중심각의 크기가 같으면 호의 길이가 같다
    tex: '\angle AOB = \angle BOC \;\Rightarrow\; \overset{\frown}{AB} = \overset{\frown}{BC}'
  - name: 중심각의 크기가 같으면 부채꼴의 넓이가 같다
    tex: '\angle AOB = \angle BOC \;\Rightarrow\; S_1 = S_2'
    note: '$S_1$, $S_2$: 부채꼴 $AOB$, 부채꼴 $BOC$의 넓이'
  - name: 호의 길이는 중심각의 크기에 정비례
    tex: '\angle AOB : \angle AOC = \overset{\frown}{AB} : \overset{\frown}{AC}'
  - name: 부채꼴의 넓이는 중심각의 크기에 정비례
    tex: '\angle AOB : \angle AOC = S_1 : S'
    note: '$S$: 부채꼴 $AOC$의 넓이'
points:
  - '위의 성질은 모두 **한 원 또는 합동인 두 원**에서 성립'
  - '중심각의 크기가 2배, 3배, 4배, …가 되면 호의 길이와 부채꼴의 넓이도 각각 2배, 3배, 4배, …'
  - '그림에서 $\angle AOC = 2\angle AOB$이므로 $\overset{\frown}{AC} = 2\overset{\frown}{AB}$, $S = 2S_1$'
order: 233
figure: |
  caption ∠AOB = ∠BOC이면 호의 길이와 부채꼴의 넓이가 같다
  point O 0 0 s dot
  point A 2.989 0.261 e
  point B 1.5 2.598 ne
  point C -1.268 2.719 nw
  point q1 2.944 0.578 -
  point q2 2.865 0.888 -
  point q3 2.755 1.188 -
  point q4 2.612 1.475 -
  point q5 2.441 1.744 -
  point q6 2.241 1.994 -
  point q7 2.016 2.222 -
  point q8 1.768 2.424 -
  fill O-A-q1-q2-q3-q4-q5-q6-q7-q8-B 1
  point q9 1.215 2.743 -
  point q10 0.916 2.857 -
  point q11 0.607 2.938 -
  point q12 0.29 2.986 -
  point q13 -0.029 3 -
  point q14 -0.348 2.98 -
  point q15 -0.664 2.926 -
  point q16 -0.971 2.838 -
  fill O-B-q9-q10-q11-q12-q13-q14-q15-q16-C 2
  circle O 3
  seg O-A O-B O-C
  angle A O B 1
  angle B O C 1
prerequisites: [middle/circle-sector-terms, middle/direct-inverse-proportion]
---

## 개념

한 원(또는 합동인 두 원)에서 중심각의 크기가 같은 두 부채꼴은 호의 길이도, 넓이도 같습니다. 그리고 중심각이 커지는 만큼 같은 비율로 호의 길이와 넓이도 커집니다. 즉 호의 길이와 부채꼴의 넓이는 각각 **중심각의 크기에 정비례**합니다.

## 왜 그럴까?

**1단계.** $\angle AOB = \angle BOC$이면 부채꼴 $AOB$를 중심 $O$를 축으로 돌려 부채꼴 $BOC$에 완전히 포갤 수 있습니다. 반지름의 길이가 같고 벌어진 각도 같기 때문입니다. 따라서 $\overset{\frown}{AB} = \overset{\frown}{BC}$이고 두 부채꼴의 넓이도 같습니다.

```figure
caption 중심각이 3배이면 호의 길이와 넓이도 3배
point O 0 0 s dot
point A 3 0 e
point B 2.298 1.928 ne
point C -0.521 2.954 n
point D -2.298 -1.928 sw
point q1 2.98 0.348 -
point q2 2.919 0.692 -
point q3 2.819 1.026 -
point q4 2.681 1.346 -
point q5 2.506 1.649 -
fill O-A-q1-q2-q3-q4-q5-B 1
point q6 -0.827 2.884 -
point q7 -1.124 2.782 -
point q8 -1.408 2.649 -
point q9 -1.678 2.487 -
point q10 -1.928 2.298 -
point q11 -2.158 2.084 -
point q12 -2.364 1.847 -
point q13 -2.544 1.59 -
point q14 -2.696 1.315 -
point q15 -2.819 1.026 -
point q16 -2.911 0.726 -
point q17 -2.971 0.418 -
point q18 -2.998 0.105 -
point q19 -2.993 -0.209 -
point q20 -2.954 -0.521 -
point q21 -2.884 -0.827 -
point q22 -2.782 -1.124 -
point q23 -2.649 -1.408 -
point q24 -2.487 -1.678 -
fill O-C-q6-q7-q8-q9-q10-q11-q12-q13-q14-q15-q16-q17-q18-q19-q20-q21-q22-q23-q24-D 2
point q25 -2.298 1.928 -
point q26 -3 0 -
circle O 3
seg O-A O-B O-C O-D
dash O-q25 O-q26
angle A O B 1 "40°"
text -1.785 0.65 "120°"
```

**2단계.** 중심각이 $120^\circ$인 부채꼴은 중심각이 $40^\circ$인 부채꼴 3개로 나눌 수 있습니다. 1단계에 의해 세 조각의 호의 길이와 넓이는 모두 $40^\circ$짜리 부채꼴과 같으므로, 중심각이 3배이면 호의 길이와 넓이도 3배입니다.

**3단계.** 다른 배수에서도 같은 방법으로 나누어 볼 수 있으므로 호의 길이와 넓이는 각각 중심각의 크기에 정비례합니다. 그래서 중심각의 비와 호의 길이의 비, 넓이의 비가 모두 같습니다.
