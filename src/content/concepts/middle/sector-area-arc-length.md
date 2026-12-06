---
title: 부채꼴의 호의 길이와 넓이 사이의 관계
level: middle
grade: 중1
category: 평면도형의 성질
summary: 반지름의 길이가 r, 호의 길이가 l인 부채꼴의 넓이는 S = (1/2)rl입니다. 중심각의 크기를 몰라도 넓이를 구할 수 있습니다.
formula: 'S = \dfrac{1}{2}rl'
formulas:
  - name: 호의 길이를 이용한 부채꼴의 넓이
    tex: 'S = \dfrac{1}{2}rl'
points:
  - '$r$: 반지름의 길이, $l$: 호의 길이, $S$: 부채꼴의 넓이'
  - '중심각의 크기가 주어지지 않은 부채꼴의 넓이를 구할 때 씀'
order: 237
figure: |
  caption 반지름 r, 호의 길이 l인 부채꼴의 넓이 S
  point O 0 0 s dot
  point A 2.598 1.5 -
  point B -1.928 2.298 -
  point q1 2.419 1.774 -
  point q2 2.212 2.027 -
  point q3 1.978 2.256 -
  point q4 1.721 2.457 -
  point q5 1.443 2.63 -
  point q6 1.148 2.772 -
  point q7 0.839 2.88 -
  point q8 0.521 2.954 -
  point q9 0.196 2.994 -
  point q10 -0.131 2.997 -
  point q11 -0.456 2.965 -
  point q12 -0.776 2.898 -
  point q13 -1.087 2.796 -
  point q14 -1.385 2.661 -
  point q15 -1.667 2.494 -
  seg A-q1 q1-q2 q2-q3 q3-q4 q4-q5 q5-q6 q6-q7 q7-q8 q8-q9 q9-q10 q10-q11 q11-q12
  seg q12-q13 q13-q14 q14-q15 q15-B
  fill O-A-q1-q2-q3-q4-q5-q6-q7-q8-q9-q10-q11-q12-q13-q14-q15-B 1
  seg O-A O-B
  label O-A "r"
  text 0.599 3.398 "l"
  text 0.33 1.871 "S"
prerequisites: [middle/sector]
---

## 개념

부채꼴의 넓이는 (반지름의 길이) × (호의 길이)의 절반입니다. 밑변이 $l$, 높이가 $r$인 삼각형의 넓이와 같은 꼴입니다.

## 유도 과정

중심각의 크기를 $x^\circ$라 하면 [부채꼴의 넓이 공식](../sector/)에서

$$
\begin{aligned}
S &= \pi r^2 \times \frac{x}{360} \\
&= \frac{1}{2} r \times \left(2\pi r \times \frac{x}{360}\right) \\
&= \frac{1}{2} r l
\end{aligned}
$$

괄호 안이 바로 호의 길이 $l$입니다.

**그림으로 보기.** 부채꼴을 아주 잘게 잘라 엇갈려 붙이면 가로가 $\dfrac{1}{2}l$, 세로가 $r$인 직사각형에 가까워지므로 넓이는 $\dfrac{1}{2}l \times r = \dfrac{1}{2}rl$입니다.

```figure
size 300 140
caption 부채꼴을 잘게 잘라 엇갈려 붙이면 가로 ½l, 세로 r인 직사각형에 가까워진다
point q1 0 0 -
point q2 1 0 -
point q3 2 0 -
point q4 3 0 -
point q5 4 0 -
point q6 5 0 -
point q7 6 0 -
point q8 0.5 2.6 -
point q9 1.5 2.6 -
point q10 2.5 2.6 -
point q11 3.5 2.6 -
point q12 4.5 2.6 -
point q13 5.5 2.6 -
point q14 6.5 2.6 -
fill q1-q2-q3-q4-q5-q6-q7-q14-q13-q12-q11-q10-q9-q8 1
seg q1-q8 q8-q2
seg q2-q9 q9-q3
seg q3-q10 q10-q4
seg q4-q11 q11-q5
seg q5-q12 q12-q6
seg q6-q13 q13-q7
seg q1-q7 q8-q14 q7-q14
label q1-q7 "½l"
label q1-q8 "r"
```
