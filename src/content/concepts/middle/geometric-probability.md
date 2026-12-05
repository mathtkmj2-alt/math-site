---
title: 도형에서의 확률
level: middle
grade: 중2
category: 확률
summary: 과녁이나 원판처럼 넓이가 있는 도형에서는 경우의 수 대신 넓이를 써서, (사건에 해당하는 부분의 넓이)÷(도형 전체의 넓이)로 확률을 구합니다.
formula: '\dfrac{(\text{해당하는 부분의 넓이})}{(\text{도형 전체의 넓이})}'
formulas:
  - name: 도형에서의 확률
    tex: '\dfrac{(\text{사건에 해당하는 부분의 넓이})}{(\text{도형 전체의 넓이})}'
    note: '도형 안의 어느 곳이든 맞힐 가능성이 같을 때. 도형을 벗어나거나 경계에 맞는 경우는 생각하지 않음'
  - name: 똑같이 나눈 원판
    tex: '\dfrac{(\text{해당하는 조각 수})}{(\text{전체 조각 수})}'
    note: '원판을 넓이가 같은 조각으로 나누었을 때'
points:
  - '모든 경우의 수 → **도형 전체의 넓이**, 사건이 일어나는 경우의 수 → **해당하는 부분의 넓이**로 바꾸어 계산'
  - '넓이가 같은 조각으로 나눈 원판은 넓이 대신 **조각의 개수**로 계산해도 됨'
  - '동심원 과녁: 반지름이 $r_1 < r_2$인 두 원 사이(고리)의 넓이는 $\pi r_2^2 - \pi r_1^2$'
  - '결과는 $0$ 이상 $1$ 이하, 원의 넓이끼리 나누면 $\pi$가 약분됨'
order: 268
prerequisites: [middle/probability-basics]
figure: |
  caption 반지름 1, 2, 3인 동심원 과녁: 색칠한 고리 (4π − π) ÷ 9π = 1/3
  size 220 220
  point O 0 0 -
  point P0 2.000 0.000 -
  point P1 1.970 0.347 -
  point P2 1.879 0.684 -
  point P3 1.732 1.000 -
  point P4 1.532 1.286 -
  point P5 1.286 1.532 -
  point P6 1.000 1.732 -
  point P7 0.684 1.879 -
  point P8 0.347 1.970 -
  point P9 0.000 2.000 -
  point P10 -0.347 1.970 -
  point P11 -0.684 1.879 -
  point P12 -1.000 1.732 -
  point P13 -1.286 1.532 -
  point P14 -1.532 1.286 -
  point P15 -1.732 1.000 -
  point P16 -1.879 0.684 -
  point P17 -1.970 0.347 -
  point P18 -2.000 0.000 -
  point P19 -1.970 -0.347 -
  point P20 -1.879 -0.684 -
  point P21 -1.732 -1.000 -
  point P22 -1.532 -1.286 -
  point P23 -1.286 -1.532 -
  point P24 -1.000 -1.732 -
  point P25 -0.684 -1.879 -
  point P26 -0.347 -1.970 -
  point P27 -0.000 -2.000 -
  point P28 0.347 -1.970 -
  point P29 0.684 -1.879 -
  point P30 1.000 -1.732 -
  point P31 1.286 -1.532 -
  point P32 1.532 -1.286 -
  point P33 1.732 -1.000 -
  point P34 1.879 -0.684 -
  point P35 1.970 -0.347 -
  point Q0 1.000 0.000 -
  point Q1 0.985 0.174 -
  point Q2 0.940 0.342 -
  point Q3 0.866 0.500 -
  point Q4 0.766 0.643 -
  point Q5 0.643 0.766 -
  point Q6 0.500 0.866 -
  point Q7 0.342 0.940 -
  point Q8 0.174 0.985 -
  point Q9 0.000 1.000 -
  point Q10 -0.174 0.985 -
  point Q11 -0.342 0.940 -
  point Q12 -0.500 0.866 -
  point Q13 -0.643 0.766 -
  point Q14 -0.766 0.643 -
  point Q15 -0.866 0.500 -
  point Q16 -0.940 0.342 -
  point Q17 -0.985 0.174 -
  point Q18 -1.000 0.000 -
  point Q19 -0.985 -0.174 -
  point Q20 -0.940 -0.342 -
  point Q21 -0.866 -0.500 -
  point Q22 -0.766 -0.643 -
  point Q23 -0.643 -0.766 -
  point Q24 -0.500 -0.866 -
  point Q25 -0.342 -0.940 -
  point Q26 -0.174 -0.985 -
  point Q27 -0.000 -1.000 -
  point Q28 0.174 -0.985 -
  point Q29 0.342 -0.940 -
  point Q30 0.500 -0.866 -
  point Q31 0.643 -0.766 -
  point Q32 0.766 -0.643 -
  point Q33 0.866 -0.500 -
  point Q34 0.940 -0.342 -
  point Q35 0.985 -0.174 -
  fill P0-P1-P2-P3-P4-P5-P6-P7-P8-P9-P10-P11-P12-P13-P14-P15-P16-P17-P18-P19-P20-P21-P22-P23-P24-P25-P26-P27-P28-P29-P30-P31-P32-P33-P34-P35-P0-Q0-Q35-Q34-Q33-Q32-Q31-Q30-Q29-Q28-Q27-Q26-Q25-Q24-Q23-Q22-Q21-Q20-Q19-Q18-Q17-Q16-Q15-Q14-Q13-Q12-Q11-Q10-Q9-Q8-Q7-Q6-Q5-Q4-Q3-Q2-Q1-Q0 1
  circle O 1
  circle O 2
  circle O 3
  point X 3 0 -
  dash O-X
  text 0.5 0.3 "1"
  text 1.5 0.3 "1"
  text 2.5 0.3 "1"
---

## 개념

과녁에 화살을 쏘거나 원판을 돌려 멈추는 곳을 보는 시행에서는 맞을 수 있는 곳이 셀 수 없이 많습니다. 도형 안의 어느 곳이든 맞을 가능성이 같다면 경우의 수 대신 **넓이**를 씁니다.

$$
\begin{aligned}
&(\text{도형에서의 확률}) \\
&= \frac{(\text{해당하는 부분의 넓이})}{(\text{도형 전체의 넓이})}
\end{aligned}
$$

## 왜 그럴까?

**1단계.** 도형을 넓이가 같은 아주 작은 칸 $N$개로 나누었다고 생각합니다. 어느 칸에 맞을 가능성도 같으므로 경우의 수로 확률을 구할 수 있습니다.

**2단계.** 사건에 해당하는 부분이 그중 $M$칸이면 확률은 $\dfrac{M}{N}$입니다.

**3단계.** 한 칸의 넓이를 $s$라 하면 $\dfrac{M}{N} = \dfrac{M \times s}{N \times s}$이고, 분자는 해당하는 부분의 넓이, 분모는 전체 넓이입니다. 따라서 확률은 넓이의 비입니다.

## 똑같이 나눈 원판

넓이가 같은 조각으로 나눈 원판에서는 넓이의 비가 곧 조각 수의 비입니다.

```figure
caption 6등분 원판에서 2조각 색칠: 2/6 = 1/3
size 200 200
point O 0 0 -
point V0 0.000 3.000 -
point V1 -2.598 1.500 -
point V2 -2.598 -1.500 -
point V3 -0.000 -3.000 -
point V4 2.598 -1.500 -
point V5 2.598 1.500 -
point S0 0.000 3.000 -
point S1 -0.261 2.989 -
point S2 -0.521 2.954 -
point S3 -0.776 2.898 -
point S4 -1.026 2.819 -
point S5 -1.268 2.719 -
point S6 -1.500 2.598 -
point S7 -1.721 2.457 -
point S8 -1.928 2.298 -
point S9 -2.121 2.121 -
point S10 -2.298 1.928 -
point S11 -2.457 1.721 -
point S12 -2.598 1.500 -
point S13 -2.719 1.268 -
point S14 -2.819 1.026 -
point S15 -2.898 0.776 -
point S16 -2.954 0.521 -
point S17 -2.989 0.261 -
point S18 -3.000 0.000 -
point S19 -2.989 -0.261 -
point S20 -2.954 -0.521 -
point S21 -2.898 -0.776 -
point S22 -2.819 -1.026 -
point S23 -2.719 -1.268 -
point S24 -2.598 -1.500 -
fill O-S0-S1-S2-S3-S4-S5-S6-S7-S8-S9-S10-S11-S12-S13-S14-S15-S16-S17-S18-S19-S20-S21-S22-S23-S24 2
circle O 3
seg O-V0 O-V1 O-V2 O-V3 O-V4 O-V5
```

## 정사각형 안의 원

한 변의 길이가 $2r$인 정사각형 안에 꼭 맞게 들어 있는 원의 내부에 점이 찍힐 확률은

$$
\frac{\pi r^2}{(2r)^2} = \frac{\pi}{4}
$$

```figure
caption 한 변 2r인 정사각형 안의 반지름 r인 원: πr² ÷ 4r² = π/4
size 200 200
point O 0 0 s
point A -1 -1 sw
point B 1 -1 se
point C 1 1 ne
point D -1 1 nw
point R 1 0 -
point T0 1.000 0.000 -
point T1 0.985 0.174 -
point T2 0.940 0.342 -
point T3 0.866 0.500 -
point T4 0.766 0.643 -
point T5 0.643 0.766 -
point T6 0.500 0.866 -
point T7 0.342 0.940 -
point T8 0.174 0.985 -
point T9 0.000 1.000 -
point T10 -0.174 0.985 -
point T11 -0.342 0.940 -
point T12 -0.500 0.866 -
point T13 -0.643 0.766 -
point T14 -0.766 0.643 -
point T15 -0.866 0.500 -
point T16 -0.940 0.342 -
point T17 -0.985 0.174 -
point T18 -1.000 0.000 -
point T19 -0.985 -0.174 -
point T20 -0.940 -0.342 -
point T21 -0.866 -0.500 -
point T22 -0.766 -0.643 -
point T23 -0.643 -0.766 -
point T24 -0.500 -0.866 -
point T25 -0.342 -0.940 -
point T26 -0.174 -0.985 -
point T27 -0.000 -1.000 -
point T28 0.174 -0.985 -
point T29 0.342 -0.940 -
point T30 0.500 -0.866 -
point T31 0.643 -0.766 -
point T32 0.766 -0.643 -
point T33 0.866 -0.500 -
point T34 0.940 -0.342 -
point T35 0.985 -0.174 -
fill T0-T1-T2-T3-T4-T5-T6-T7-T8-T9-T10-T11-T12-T13-T14-T15-T16-T17-T18-T19-T20-T21-T22-T23-T24-T25-T26-T27-T28-T29-T30-T31-T32-T33-T34-T35 1
poly A-B-C-D
circle O 1
seg O-R
label O-R "r"
```
