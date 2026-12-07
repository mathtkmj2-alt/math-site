---
title: 포함 관계와 서로소의 여러 가지 표현
level: high
grade: 공통수학2
category: 집합과 명제
summary: A⊂B는 A∪B=B, A∩B=A, A−B=∅, Bᶜ⊂Aᶜ, Aᶜ∪B=U와 같은 뜻이고, A와 B가 서로소인 것은 A−B=A, B−A=B, A⊂Bᶜ, B⊂Aᶜ와 같은 뜻입니다.
formula: '\begin{aligned}&A \subset B \iff A \cap B = A \iff A \cup B = B \\ &A \cap B = \varnothing \iff A - B = A\end{aligned}'
formulas:
  - name: A⊂B와 같은 표현
    tex: '\begin{aligned}A \subset B &\iff A \cup B = B \\ &\iff A \cap B = A \\ &\iff A - B = \varnothing \\ &\iff B^C \subset A^C \\ &\iff A^C \cup B = U\end{aligned}'
  - name: 서로소와 같은 표현
    tex: '\begin{aligned}A \cap B = \varnothing &\iff A - B = A \\ &\iff B - A = B \\ &\iff A \subset B^C \\ &\iff B \subset A^C\end{aligned}'
figure: |
  size 330 160
  point v1 0.450 -0.250 -
  point v2 0.440 -0.125 -
  point v3 0.411 -0.003 -
  point v4 0.363 0.113 -
  point v5 0.297 0.220 -
  point v6 0.216 0.316 -
  point v7 0.120 0.397 -
  point v8 0.013 0.463 -
  point v9 -0.103 0.511 -
  point v10 -0.225 0.540 -
  point v11 -0.350 0.550 -
  point v12 -0.475 0.540 -
  point v13 -0.597 0.511 -
  point v14 -0.713 0.463 -
  point v15 -0.820 0.397 -
  point v16 -0.916 0.316 -
  point v17 -0.997 0.220 -
  point v18 -1.063 0.113 -
  point v19 -1.111 -0.003 -
  point v20 -1.140 -0.125 -
  point v21 -1.150 -0.250 -
  point v22 -1.140 -0.375 -
  point v23 -1.111 -0.497 -
  point v24 -1.063 -0.613 -
  point v25 -0.997 -0.720 -
  point v26 -0.916 -0.816 -
  point v27 -0.820 -0.897 -
  point v28 -0.713 -0.963 -
  point v29 -0.597 -1.011 -
  point v30 -0.475 -1.040 -
  point v31 -0.350 -1.050 -
  point v32 -0.225 -1.040 -
  point v33 -0.103 -1.011 -
  point v34 0.013 -0.963 -
  point v35 0.120 -0.897 -
  point v36 0.216 -0.816 -
  point v37 0.297 -0.720 -
  point v38 0.363 -0.613 -
  point v39 0.411 -0.497 -
  point v40 0.440 -0.375 -
  point o1 0.000 0.000 -
  point o2 -0.350 -0.250 -
  point u3 -2.3 -1.7 -
  point u4 2.3 -1.7 -
  point u5 2.3 1.7 -
  point u6 -2.3 1.7 -
  point o7 4.150 0.000 -
  point o8 6.250 0.000 -
  point u9 2.9000000000000004 -1.7 -
  point u10 7.5 -1.7 -
  point u11 7.5 1.7 -
  point u12 2.9000000000000004 1.7 -
  fill v1-v2-v3-v4-v5-v6-v7-v8-v9-v10-v11-v12-v13-v14-v15-v16-v17-v18-v19-v20-v21-v22-v23-v24-v25-v26-v27-v28-v29-v30-v31-v32-v33-v34-v35-v36-v37-v38-v39-v40 1
  circle o1 1.5
  circle o2 0.8
  poly u3-u4-u5-u6
  circle o7 0.9
  circle o8 0.9
  poly u9-u10-u11-u12
  text -2.05 1.45 "U"
  text -1.35 1.15 "B"
  text -0.35 -0.25 "A"
  text 3.1500000000000004 1.45 "U"
  text 4.15 1.2 "A"
  text 6.25 1.2 "B"
  text 0 -2.05 "A⊂B"
  text 5.2 -2.05 "A∩B=∅"
  caption 왼쪽은 포함 관계, 오른쪽은 서로소
points:
  - '$A - B = \varnothing$은 $A \cap B^C = \varnothing$과 같음'
  - '$B^C \subset A^C$는 $B^C - A^C = \varnothing$과 같음'
order: 2210
prerequisites: [high/complement-difference]
---

## 왜 그럴까?

**$A \subset B$일 때.** 벤 다이어그램에서 원 $A$가 원 $B$ 안에 들어 있습니다.

- 합치면 $B$이므로 $A \cup B = B$, 겹치는 부분은 $A$ 전체이므로 $A \cap B = A$입니다.
- $A$에는 $B$ 밖의 원소가 없으므로 $A - B = \varnothing$입니다.
- $B$ 밖에 있는 원소는 $A$ 밖에도 있으므로 $B^C \subset A^C$입니다.
- $A^C$는 $A$ 밖 전체이고 $A$는 $B$에 들어 있으므로 $A^C \cup B = U$입니다.

**$A \cap B = \varnothing$일 때.** 두 원이 떨어져 있습니다.

- $A$에서 $B$의 원소를 빼도 빠지는 것이 없으므로 $A - B = A$, 마찬가지로 $B - A = B$입니다.
- $A$의 원소는 모두 $B$ 밖에 있으므로 $A \subset B^C$, 마찬가지로 $B \subset A^C$입니다.
