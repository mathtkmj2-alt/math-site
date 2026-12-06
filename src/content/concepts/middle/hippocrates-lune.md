---
title: 직각삼각형과 반원으로 이루어진 도형의 성질
level: middle
grade: 중2
category: 피타고라스 정리
summary: 직각삼각형의 세 변을 지름으로 하는 반원에서 빗변 위 반원의 넓이는 나머지 두 반원의 넓이의 합과 같고, 이를 이용하면 히포크라테스의 초승달 두 개의 넓이의 합이 직각삼각형의 넓이와 같음을 알 수 있습니다.
formula: 'S_3 = S_1 + S_2'
formulas:
  - name: 세 반원의 넓이 관계
    tex: 'S_3 = S_1 + S_2'
    note: '$\angle A = 90^\circ$인 직각삼각형 $ABC$에서 $S_1$, $S_2$, $S_3$은 $\overline{AB}$, $\overline{AC}$, 빗변 $\overline{BC}$를 지름으로 하는 반원의 넓이'
  - name: 지름이 d인 반원의 넓이
    tex: '\frac{1}{2} \pi \left(\frac{d}{2}\right)^2 = \frac{1}{8}\pi d^2'
  - name: 히포크라테스의 초승달
    tex: '\begin{aligned}&(\text{초승달 두 개의 넓이의 합}) \\ &= \triangle ABC = \frac{1}{2}bc\end{aligned}'
    note: '$\overline{AB} = c$, $\overline{CA} = b$이고, 빗변 위 반원을 점 $A$ 쪽으로 그렸을 때'
points:
  - '빗변 위 반원의 넓이 = 나머지 두 반원의 넓이의 합 ($S_3 = S_1 + S_2$)'
  - '**히포크라테스의 원의 넓이**: 세 변을 지름으로 하는 반원을 그리면 빗변 위 반원 바깥에 생기는 초승달 모양 두 개의 넓이의 합은 직각삼각형 $ABC$의 넓이와 같습니다.'
  - '초승달 넓이 = $(S_1 + S_2) + \triangle ABC - S_3 = \triangle ABC$'
  - '주의: 세 반원 그림에서는 $S_1 + S_2 = S_3$이고, 초승달 그림에서는 (초승달 두 개) $= \triangle ABC$입니다. 두 그림을 헷갈리지 않습니다.'
  - '일반적으로 직각삼각형의 각 변을 한 변으로 하는 **닮은 도형**(정삼각형, 정사각형, 정다각형, 반원 등)을 그리면 (가장 큰 도형의 넓이) = (나머지 두 도형의 넓이의 합)'
order: 456
figure: |
  size 260 260
  point A 1.8 2.4 n
  point B 0 0 sw
  point C 5 0 se
  point p1 1.636 2.507 -
  point p2 1.459 2.592 -
  point p3 1.272 2.653 -
  point p4 1.079 2.689 -
  point p5 0.884 2.700 -
  point p6 0.688 2.685 -
  point p7 0.496 2.645 -
  point p8 0.311 2.579 -
  point p9 0.136 2.491 -
  point p10 -0.026 2.380 -
  point p11 -0.172 2.249 -
  point p12 -0.300 2.100 -
  point p13 -0.407 1.936 -
  point p14 -0.492 1.759 -
  point p15 -0.553 1.572 -
  point p16 -0.589 1.379 -
  point p17 -0.600 1.184 -
  point p18 -0.585 0.988 -
  point p19 -0.545 0.796 -
  point p20 -0.479 0.611 -
  point p21 -0.391 0.436 -
  point p22 -0.280 0.274 -
  point p23 -0.149 0.128 -
  point q1 5.143 0.219 -
  point q2 5.256 0.455 -
  point q3 5.337 0.704 -
  point q4 5.386 0.961 -
  point q5 5.400 1.222 -
  point q6 5.380 1.483 -
  point q7 5.326 1.739 -
  point q8 5.239 1.986 -
  point q9 5.121 2.219 -
  point q10 4.973 2.435 -
  point q11 4.799 2.630 -
  point q12 4.600 2.800 -
  point q13 4.381 2.943 -
  point q14 4.145 3.056 -
  point q15 3.896 3.137 -
  point q16 3.639 3.186 -
  point q17 3.378 3.200 -
  point q18 3.117 3.180 -
  point q19 2.861 3.126 -
  point q20 2.614 3.039 -
  point q21 2.381 2.921 -
  point q22 2.165 2.773 -
  point q23 1.970 2.599 -
  point w1 0.014 -0.261 -
  point w2 0.055 -0.520 -
  point w3 0.122 -0.773 -
  point w4 0.216 -1.017 -
  point w5 0.335 -1.250 -
  point w6 0.477 -1.469 -
  point w7 0.642 -1.673 -
  point w8 0.827 -1.858 -
  point w9 1.031 -2.023 -
  point w10 1.250 -2.165 -
  point w11 1.483 -2.284 -
  point w12 1.727 -2.378 -
  point w13 1.980 -2.445 -
  point w14 2.239 -2.486 -
  point w15 2.500 -2.500 -
  point w16 2.761 -2.486 -
  point w17 3.020 -2.445 -
  point w18 3.273 -2.378 -
  point w19 3.517 -2.284 -
  point w20 3.750 -2.165 -
  point w21 3.969 -2.023 -
  point w22 4.173 -1.858 -
  point w23 4.358 -1.673 -
  point w24 4.523 -1.469 -
  point w25 4.665 -1.250 -
  point w26 4.784 -1.017 -
  point w27 4.878 -0.773 -
  point w28 4.945 -0.520 -
  point w29 4.986 -0.261 -
  fill A-p1-p2-p3-p4-p5-p6-p7-p8-p9-p10-p11-p12-p13-p14-p15-p16-p17-p18-p19-p20-p21-p22-p23-B 1
  fill C-q1-q2-q3-q4-q5-q6-q7-q8-q9-q10-q11-q12-q13-q14-q15-q16-q17-q18-q19-q20-q21-q22-q23-A 2
  fill B-w1-w2-w3-w4-w5-w6-w7-w8-w9-w10-w11-w12-w13-w14-w15-w16-w17-w18-w19-w20-w21-w22-w23-w24-w25-w26-w27-w28-w29-C 3
  poly A-p1-p2-p3-p4-p5-p6-p7-p8-p9-p10-p11-p12-p13-p14-p15-p16-p17-p18-p19-p20-p21-p22-p23-B C-q1-q2-q3-q4-q5-q6-q7-q8-q9-q10-q11-q12-q13-q14-q15-q16-q17-q18-q19-q20-q21-q22-q23-A B-w1-w2-w3-w4-w5-w6-w7-w8-w9-w10-w11-w12-w13-w14-w15-w16-w17-w18-w19-w20-w21-w22-w23-w24-w25-w26-w27-w28-w29-C
  poly A-B-C
  right B A C
  text 0.3 1.65 "S1"
  text 4.0 2.0 "S2"
  text 2.5 -1.3 "S3"
prerequisites: [middle/pythagorean-theorem]
---

## 1. 직각삼각형과 세 반원 사이의 관계

$\angle A = 90^\circ$인 직각삼각형 $ABC$에서 $\overline{BC} = a$(빗변), $\overline{CA} = b$, $\overline{AB} = c$라 하고, 세 변을 지름으로 하는 반원의 넓이를 각각 $S_3$($\overline{BC}$), $S_1$($\overline{AB}$), $S_2$($\overline{AC}$)라 하면

$$
S_3 = S_1 + S_2
$$

### 왜 그럴까?

**1단계. 반원의 넓이를 지름으로 나타내기**

지름이 $d$인 반원은 반지름이 $\dfrac{d}{2}$이므로 넓이는

$$
\frac{1}{2} \times \pi \times \left(\frac{d}{2}\right)^2 = \frac{1}{8}\pi d^2
$$

**2단계. 세 반원의 넓이**

$$
\begin{aligned}
S_3 &= \frac{1}{8}\pi a^2 \\
S_1 + S_2 &= \frac{1}{8}\pi c^2 + \frac{1}{8}\pi b^2 \\
&= \frac{1}{8}\pi (b^2 + c^2)
\end{aligned}
$$

**3단계. 피타고라스 정리 쓰기**

빗변이 $a$이므로 $a^2 = b^2 + c^2$이고, 따라서 $S_3 = S_1 + S_2$입니다. 즉 반원의 넓이는 지름의 제곱에 비례하기 때문에, 지름의 제곱 사이에 성립하는 피타고라스 정리가 반원의 넓이 사이에도 그대로 성립합니다.

### 다른 닮은 도형도 마찬가지

```figure
caption 정삼각형을 붙여도 (가장 큰 것) = (나머지 두 개의 합)
size 240 260
point A 1.8 2.4 n
point B 0 0 sw
point C 5 0 se
point T1 -1.178 2.759 -
point T2 5.478 3.971 -
point T3 2.500 -4.330 -
fill A-B-T1 1
fill C-A-T2 2
fill B-C-T3 3
poly A-B-T1 C-A-T2 B-C-T3
poly A-B-C
right B A C
```

정사각형(피타고라스 정리 그 자체), 정삼각형, 정다각형, 반원처럼 서로 닮은 도형을 세 변 위에 그리면, 넓이는 모두 (변의 길이)$^2$ × (일정한 수)로 나타나므로 같은 이유로

$$
\begin{aligned}
&(\text{가장 큰 도형의 넓이}) \\
&= (\text{나머지 두 도형의 넓이의 합})
\end{aligned}
$$

입니다.

## 2. 히포크라테스의 원의 넓이 (초승달)

```figure
caption 색칠한 초승달 두 개의 넓이의 합 = △ABC
size 260 220
point A 1.8 2.4 n
point B 0 0 sw
point C 5 0 se
point p1 1.636 2.507 -
point p2 1.459 2.592 -
point p3 1.272 2.653 -
point p4 1.079 2.689 -
point p5 0.884 2.700 -
point p6 0.688 2.685 -
point p7 0.496 2.645 -
point p8 0.311 2.579 -
point p9 0.136 2.491 -
point p10 -0.026 2.380 -
point p11 -0.172 2.249 -
point p12 -0.300 2.100 -
point p13 -0.407 1.936 -
point p14 -0.492 1.759 -
point p15 -0.553 1.572 -
point p16 -0.589 1.379 -
point p17 -0.600 1.184 -
point p18 -0.585 0.988 -
point p19 -0.545 0.796 -
point p20 -0.479 0.611 -
point p21 -0.391 0.436 -
point p22 -0.280 0.274 -
point p23 -0.149 0.128 -
point q1 5.143 0.219 -
point q2 5.256 0.455 -
point q3 5.337 0.704 -
point q4 5.386 0.961 -
point q5 5.400 1.222 -
point q6 5.380 1.483 -
point q7 5.326 1.739 -
point q8 5.239 1.986 -
point q9 5.121 2.219 -
point q10 4.973 2.435 -
point q11 4.799 2.630 -
point q12 4.600 2.800 -
point q13 4.381 2.943 -
point q14 4.145 3.056 -
point q15 3.896 3.137 -
point q16 3.639 3.186 -
point q17 3.378 3.200 -
point q18 3.117 3.180 -
point q19 2.861 3.126 -
point q20 2.614 3.039 -
point q21 2.381 2.921 -
point q22 2.165 2.773 -
point q23 1.970 2.599 -
point u1 0.008 0.201 -
point u2 0.032 0.400 -
point u3 0.072 0.597 -
point u4 0.128 0.791 -
point u5 0.199 0.979 -
point u6 0.286 1.160 -
point u7 0.386 1.334 -
point u8 0.500 1.500 -
point u9 0.627 1.656 -
point u10 0.766 1.801 -
point u11 0.916 1.934 -
point u12 1.077 2.055 -
point u13 1.247 2.163 -
point u14 1.425 2.257 -
point u15 1.609 2.336 -
point v1 1.987 2.447 -
point v2 2.178 2.479 -
point v3 2.370 2.497 -
point v4 2.563 2.499 -
point v5 2.756 2.487 -
point v6 2.947 2.460 -
point v7 3.136 2.418 -
point v8 3.321 2.362 -
point v9 3.500 2.291 -
point v10 3.674 2.207 -
point v11 3.841 2.110 -
point v12 4.000 2.000 -
point v13 4.150 1.878 -
point v14 4.290 1.745 -
point v15 4.419 1.602 -
point v16 4.537 1.449 -
point v17 4.643 1.287 -
point v18 4.736 1.118 -
point v19 4.816 0.942 -
point v20 4.882 0.760 -
point v21 4.933 0.574 -
point v22 4.970 0.385 -
point v23 4.993 0.193 -
fill A-p1-p2-p3-p4-p5-p6-p7-p8-p9-p10-p11-p12-p13-p14-p15-p16-p17-p18-p19-p20-p21-p22-p23-B-u1-u2-u3-u4-u5-u6-u7-u8-u9-u10-u11-u12-u13-u14-u15 1
fill C-q1-q2-q3-q4-q5-q6-q7-q8-q9-q10-q11-q12-q13-q14-q15-q16-q17-q18-q19-q20-q21-q22-q23-A-v1-v2-v3-v4-v5-v6-v7-v8-v9-v10-v11-v12-v13-v14-v15-v16-v17-v18-v19-v20-v21-v22-v23 1
fill A-B-C 2
poly A-p1-p2-p3-p4-p5-p6-p7-p8-p9-p10-p11-p12-p13-p14-p15-p16-p17-p18-p19-p20-p21-p22-p23-B C-q1-q2-q3-q4-q5-q6-q7-q8-q9-q10-q11-q12-q13-q14-q15-q16-q17-q18-q19-q20-q21-q22-q23-A B-u1-u2-u3-u4-u5-u6-u7-u8-u9-u10-u11-u12-u13-u14-u15-A-v1-v2-v3-v4-v5-v6-v7-v8-v9-v10-v11-v12-v13-v14-v15-v16-v17-v18-v19-v20-v21-v22-v23-C
poly A-B-C
right B A C
```

직각삼각형 $ABC$의 세 변을 지름으로 하는 반원을 그리되, 빗변 $\overline{BC}$ 위의 반원은 점 $A$가 있는 쪽으로 그립니다(이 반원은 점 $A$를 지납니다). 그러면 $\overline{AB}$, $\overline{AC}$ 위의 반원 중 큰 반원 바깥으로 나온 **초승달 모양** 두 개(파랑)가 생기는데, 그 넓이의 합은

$$
(\text{초승달 두 개}) = \triangle ABC = \frac{1}{2}bc
$$

이 성질은 고대 그리스의 히포크라테스가 발견했습니다. 곡선으로 둘러싸인 도형의 넓이가 다각형의 넓이와 정확히 같아지는 예입니다.

### 왜 그럴까?

**1단계. 두 작은 반원과 삼각형을 합치기**

```figure
caption S1 + S2 + △ABC
size 240 200
point A 1.8 2.4 n
point B 0 0 sw
point C 5 0 se
point p1 1.636 2.507 -
point p2 1.459 2.592 -
point p3 1.272 2.653 -
point p4 1.079 2.689 -
point p5 0.884 2.700 -
point p6 0.688 2.685 -
point p7 0.496 2.645 -
point p8 0.311 2.579 -
point p9 0.136 2.491 -
point p10 -0.026 2.380 -
point p11 -0.172 2.249 -
point p12 -0.300 2.100 -
point p13 -0.407 1.936 -
point p14 -0.492 1.759 -
point p15 -0.553 1.572 -
point p16 -0.589 1.379 -
point p17 -0.600 1.184 -
point p18 -0.585 0.988 -
point p19 -0.545 0.796 -
point p20 -0.479 0.611 -
point p21 -0.391 0.436 -
point p22 -0.280 0.274 -
point p23 -0.149 0.128 -
point q1 5.143 0.219 -
point q2 5.256 0.455 -
point q3 5.337 0.704 -
point q4 5.386 0.961 -
point q5 5.400 1.222 -
point q6 5.380 1.483 -
point q7 5.326 1.739 -
point q8 5.239 1.986 -
point q9 5.121 2.219 -
point q10 4.973 2.435 -
point q11 4.799 2.630 -
point q12 4.600 2.800 -
point q13 4.381 2.943 -
point q14 4.145 3.056 -
point q15 3.896 3.137 -
point q16 3.639 3.186 -
point q17 3.378 3.200 -
point q18 3.117 3.180 -
point q19 2.861 3.126 -
point q20 2.614 3.039 -
point q21 2.381 2.921 -
point q22 2.165 2.773 -
point q23 1.970 2.599 -
point u1 0.008 0.201 -
point u2 0.032 0.400 -
point u3 0.072 0.597 -
point u4 0.128 0.791 -
point u5 0.199 0.979 -
point u6 0.286 1.160 -
point u7 0.386 1.334 -
point u8 0.500 1.500 -
point u9 0.627 1.656 -
point u10 0.766 1.801 -
point u11 0.916 1.934 -
point u12 1.077 2.055 -
point u13 1.247 2.163 -
point u14 1.425 2.257 -
point u15 1.609 2.336 -
point v1 1.987 2.447 -
point v2 2.178 2.479 -
point v3 2.370 2.497 -
point v4 2.563 2.499 -
point v5 2.756 2.487 -
point v6 2.947 2.460 -
point v7 3.136 2.418 -
point v8 3.321 2.362 -
point v9 3.500 2.291 -
point v10 3.674 2.207 -
point v11 3.841 2.110 -
point v12 4.000 2.000 -
point v13 4.150 1.878 -
point v14 4.290 1.745 -
point v15 4.419 1.602 -
point v16 4.537 1.449 -
point v17 4.643 1.287 -
point v18 4.736 1.118 -
point v19 4.816 0.942 -
point v20 4.882 0.760 -
point v21 4.933 0.574 -
point v22 4.970 0.385 -
point v23 4.993 0.193 -
fill A-p1-p2-p3-p4-p5-p6-p7-p8-p9-p10-p11-p12-p13-p14-p15-p16-p17-p18-p19-p20-p21-p22-p23-B 1
fill C-q1-q2-q3-q4-q5-q6-q7-q8-q9-q10-q11-q12-q13-q14-q15-q16-q17-q18-q19-q20-q21-q22-q23-A 1
fill A-B-C 2
poly A-p1-p2-p3-p4-p5-p6-p7-p8-p9-p10-p11-p12-p13-p14-p15-p16-p17-p18-p19-p20-p21-p22-p23-B C-q1-q2-q3-q4-q5-q6-q7-q8-q9-q10-q11-q12-q13-q14-q15-q16-q17-q18-q19-q20-q21-q22-q23-A
polydash B-u1-u2-u3-u4-u5-u6-u7-u8-u9-u10-u11-u12-u13-u14-u15-A-v1-v2-v3-v4-v5-v6-v7-v8-v9-v10-v11-v12-v13-v14-v15-v16-v17-v18-v19-v20-v21-v22-v23-C
poly A-B-C
right B A C
text 0.3 1.65 "S1"
text 4.0 2.0 "S2"
```

두 작은 반원 $S_1$, $S_2$(파랑)와 $\triangle ABC$(주황)를 합친 도형은 초승달 두 개와 빗변 위 반원 $S_3$이 합쳐진 도형과 같습니다. 그 넓이는 $S_1 + S_2 + \triangle ABC$입니다.

**2단계. 빗변 위의 반원을 빼기**

```figure
caption 여기서 BC를 지름으로 하는 반원 S3을 뺌
size 240 200
point A 1.8 2.4 n
point B 0 0 sw
point C 5 0 se
point p1 1.636 2.507 -
point p2 1.459 2.592 -
point p3 1.272 2.653 -
point p4 1.079 2.689 -
point p5 0.884 2.700 -
point p6 0.688 2.685 -
point p7 0.496 2.645 -
point p8 0.311 2.579 -
point p9 0.136 2.491 -
point p10 -0.026 2.380 -
point p11 -0.172 2.249 -
point p12 -0.300 2.100 -
point p13 -0.407 1.936 -
point p14 -0.492 1.759 -
point p15 -0.553 1.572 -
point p16 -0.589 1.379 -
point p17 -0.600 1.184 -
point p18 -0.585 0.988 -
point p19 -0.545 0.796 -
point p20 -0.479 0.611 -
point p21 -0.391 0.436 -
point p22 -0.280 0.274 -
point p23 -0.149 0.128 -
point q1 5.143 0.219 -
point q2 5.256 0.455 -
point q3 5.337 0.704 -
point q4 5.386 0.961 -
point q5 5.400 1.222 -
point q6 5.380 1.483 -
point q7 5.326 1.739 -
point q8 5.239 1.986 -
point q9 5.121 2.219 -
point q10 4.973 2.435 -
point q11 4.799 2.630 -
point q12 4.600 2.800 -
point q13 4.381 2.943 -
point q14 4.145 3.056 -
point q15 3.896 3.137 -
point q16 3.639 3.186 -
point q17 3.378 3.200 -
point q18 3.117 3.180 -
point q19 2.861 3.126 -
point q20 2.614 3.039 -
point q21 2.381 2.921 -
point q22 2.165 2.773 -
point q23 1.970 2.599 -
point u1 0.008 0.201 -
point u2 0.032 0.400 -
point u3 0.072 0.597 -
point u4 0.128 0.791 -
point u5 0.199 0.979 -
point u6 0.286 1.160 -
point u7 0.386 1.334 -
point u8 0.500 1.500 -
point u9 0.627 1.656 -
point u10 0.766 1.801 -
point u11 0.916 1.934 -
point u12 1.077 2.055 -
point u13 1.247 2.163 -
point u14 1.425 2.257 -
point u15 1.609 2.336 -
point v1 1.987 2.447 -
point v2 2.178 2.479 -
point v3 2.370 2.497 -
point v4 2.563 2.499 -
point v5 2.756 2.487 -
point v6 2.947 2.460 -
point v7 3.136 2.418 -
point v8 3.321 2.362 -
point v9 3.500 2.291 -
point v10 3.674 2.207 -
point v11 3.841 2.110 -
point v12 4.000 2.000 -
point v13 4.150 1.878 -
point v14 4.290 1.745 -
point v15 4.419 1.602 -
point v16 4.537 1.449 -
point v17 4.643 1.287 -
point v18 4.736 1.118 -
point v19 4.816 0.942 -
point v20 4.882 0.760 -
point v21 4.933 0.574 -
point v22 4.970 0.385 -
point v23 4.993 0.193 -
fill B-u1-u2-u3-u4-u5-u6-u7-u8-u9-u10-u11-u12-u13-u14-u15-A-v1-v2-v3-v4-v5-v6-v7-v8-v9-v10-v11-v12-v13-v14-v15-v16-v17-v18-v19-v20-v21-v22-v23-C 3
polydash A-p1-p2-p3-p4-p5-p6-p7-p8-p9-p10-p11-p12-p13-p14-p15-p16-p17-p18-p19-p20-p21-p22-p23-B C-q1-q2-q3-q4-q5-q6-q7-q8-q9-q10-q11-q12-q13-q14-q15-q16-q17-q18-q19-q20-q21-q22-q23-A
poly B-u1-u2-u3-u4-u5-u6-u7-u8-u9-u10-u11-u12-u13-u14-u15-A-v1-v2-v3-v4-v5-v6-v7-v8-v9-v10-v11-v12-v13-v14-v15-v16-v17-v18-v19-v20-v21-v22-v23-C
poly A-B-C
right B A C
text 2.5 0.6 "S3"
```

여기서 빗변 위의 반원 $S_3$(초록)을 빼면 초승달 두 개만 남습니다.

$$
\begin{aligned}
(\text{초승달 두 개}) &= (S_1 + S_2) + \triangle ABC - S_3 \\
&= S_3 + \triangle ABC - S_3 \\
&= \triangle ABC
\end{aligned}
$$

두 번째 줄에서 1번의 성질 $S_1 + S_2 = S_3$을 썼습니다.

> 참고: 빗변을 지름으로 하는 원이 직각의 꼭짓점 $A$를 지난다는 것은 중3 원주각에서 배웁니다.

