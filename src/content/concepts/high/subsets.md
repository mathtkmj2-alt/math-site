---
title: 부분집합과 서로 같은 집합
level: high
grade: 공통수학2
category: 집합과 명제
summary: 집합 A의 모든 원소가 집합 B에 속하면 A는 B의 부분집합입니다. 서로가 서로의 부분집합이면 두 집합은 같고, 부분집합 중 자기 자신이 아닌 것이 진부분집합입니다.
formula: '\begin{aligned}&A \subset B \iff (x \in A \Rightarrow x \in B) \\ &\varnothing \subset A,\quad A \subset A\end{aligned}'
formulas:
  - name: 부분집합의 정의
    tex: 'A \subset B \iff (x \in A \Rightarrow x \in B)'
  - name: 부분집합의 성질
    tex: '\varnothing \subset A,\quad A \subset A'
    note: '모든 집합 $A$에 대하여'
  - name: 포함 관계의 추이성
    tex: 'A \subset B,\ B \subset C \Rightarrow A \subset C'
  - name: 서로 같은 집합
    tex: 'A \subset B,\ B \subset A \iff A = B'
  - name: 진부분집합
    tex: 'A \subset B,\ A \neq B'
    note: '이때 $A$를 $B$의 진부분집합이라고 함'
  - name: 포함 관계와 원소의 개수
    tex: 'A \subset B \Rightarrow n(A) \le n(B)'
    note: '$A = B$이면 $n(A) = n(B)$'
figure: |
  size 200 170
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
  fill v1-v2-v3-v4-v5-v6-v7-v8-v9-v10-v11-v12-v13-v14-v15-v16-v17-v18-v19-v20-v21-v22-v23-v24-v25-v26-v27-v28-v29-v30-v31-v32-v33-v34-v35-v36-v37-v38-v39-v40 1
  circle o1 1.5
  circle o2 0.8
  text -1.35 1.15 "B"
  text -0.35 -0.25 "A"
  caption A⊂B: A의 모든 원소가 B에 속한다
points:
  - '**부분집합**: $A$의 모든 원소가 $B$에 속할 때 $A \subset B$ (''$A$는 $B$에 포함된다'', ''$B$는 $A$를 포함한다'')'
  - '$A$가 $B$의 부분집합이 아니면 $A \not\subset B$: $A$의 원소 중 $B$에 속하지 않는 것이 적어도 하나 있음'
  - '공집합은 모든 집합의 부분집합, 모든 집합은 자기 자신의 부분집합'
  - '**서로 같다**: $A \subset B$이고 $B \subset A$일 때 $A = B$ (두 집합의 원소가 모두 같음). 같지 않으면 $A \neq B$'
  - '**진부분집합**: $A \subset B$이고 $A \neq B$일 때 $A$는 $B$의 진부분집합 (자기 자신을 뺀 부분집합)'
  - '$A \subset B$는 ''$A$가 $B$의 진부분집합'' 또는 ''$A = B$''라는 뜻'
order: 2202
prerequisites: [high/sets]
---

## 개념

두 집합 $A$, $B$에 대하여 $x \in A$이면 $x \in B$일 때, 즉 $A$의 모든 원소가 $B$에 속할 때 $A$를 $B$의 **부분집합**이라 하고 $A \subset B$로 씁니다. 그렇지 않으면 $A \not\subset B$로 씁니다.

$A \subset B$이고 $B \subset A$이면 두 집합의 원소가 모두 같으므로 **서로 같다**고 하고 $A = B$로 씁니다. $A \subset B$이지만 $A \neq B$이면 $A$를 $B$의 **진부분집합**이라고 합니다.

## 왜 그럴까?

**$\varnothing \subset A$.** $\varnothing \not\subset A$이려면 '$\varnothing$에 속하지만 $A$에는 속하지 않는 원소'가 있어야 하는데, $\varnothing$에는 원소가 없으므로 그런 원소는 없습니다.

**$A \subset A$.** $A$의 원소는 당연히 모두 $A$에 속합니다.

**추이성.** $x \in A$이면 $A \subset B$에서 $x \in B$이고, 다시 $B \subset C$에서 $x \in C$입니다. 따라서 $A \subset C$입니다.

**원소의 개수.** $A \subset B$이면 $A$의 원소가 모두 $B$에 있으므로 $n(A) \le n(B)$입니다.
