---
title: 여집합과 차집합
level: high
grade: 공통수학2
category: 집합과 명제
summary: 전체집합 U에서 A에 속하지 않는 원소의 집합이 여집합 Aᶜ, A에는 속하지만 B에는 속하지 않는 원소의 집합이 차집합 A−B입니다. A−B = A∩Bᶜ입니다.
formula: '\begin{aligned}&A^C = \{x \mid x \in U \text{ 그리고 } x \notin A\} \\ &A - B = \{x \mid x \in A \text{ 그리고 } x \notin B\}\end{aligned}'
formulas:
  - name: 여집합
    tex: 'A^C = \{x \mid x \in U \text{ 그리고 } x \notin A\}'
  - name: 차집합
    tex: 'A - B = \{x \mid x \in A \text{ 그리고 } x \notin B\}'
  - name: 여집합의 성질
    tex: '\begin{aligned}&A \cup A^C = U,\quad A \cap A^C = \varnothing \\ &U^C = \varnothing,\quad \varnothing^C = U \\ &(A^C)^C = A,\quad A^C = U - A\end{aligned}'
  - name: 전체집합과의 연산
    tex: 'A \cup U = U,\quad A \cap U = A'
  - name: 차집합의 성질
    tex: '\begin{aligned}A - B &= A \cap B^C \\ &= A - (A \cap B) \\ &= (A \cup B) - B\end{aligned}'
figure: |
  size 330 160
  point v1 -2.300 -1.700 -
  point v2 2.300 -1.700 -
  point v3 2.300 1.700 -
  point v4 -2.300 1.700 -
  point v5 -2.300 -1.700 -
  point v6 -0.971 -0.705 -
  point v7 -1.069 -0.545 -
  point v8 -1.141 -0.371 -
  point v9 -1.185 -0.188 -
  point v10 -1.200 0.000 -
  point v11 -1.185 0.188 -
  point v12 -1.141 0.371 -
  point v13 -1.069 0.545 -
  point v14 -0.971 0.705 -
  point v15 -0.849 0.849 -
  point v16 -0.705 0.971 -
  point v17 -0.545 1.069 -
  point v18 -0.371 1.141 -
  point v19 -0.188 1.185 -
  point v20 0.000 1.200 -
  point v21 0.188 1.185 -
  point v22 0.371 1.141 -
  point v23 0.545 1.069 -
  point v24 0.705 0.971 -
  point v25 0.849 0.849 -
  point v26 0.971 0.705 -
  point v27 1.069 0.545 -
  point v28 1.141 0.371 -
  point v29 1.185 0.188 -
  point v30 1.200 -0.000 -
  point v31 1.185 -0.188 -
  point v32 1.141 -0.371 -
  point v33 1.069 -0.545 -
  point v34 0.971 -0.705 -
  point v35 0.849 -0.849 -
  point v36 0.705 -0.971 -
  point v37 0.545 -1.069 -
  point v38 0.371 -1.141 -
  point v39 0.188 -1.185 -
  point v40 -0.000 -1.200 -
  point v41 -0.188 -1.185 -
  point v42 -0.371 -1.141 -
  point v43 -0.545 -1.069 -
  point v44 -0.705 -0.971 -
  point v45 -0.849 -0.849 -
  point v46 -0.971 -0.705 -
  point o1 0.000 0.000 -
  point u2 -2.3 -1.7 -
  point u3 2.3 -1.7 -
  point u4 2.3 1.7 -
  point u5 -2.3 1.7 -
  point v47 5.200 1.062 -
  point v48 5.026 1.166 -
  point v49 4.838 1.241 -
  point v50 4.640 1.286 -
  point v51 4.438 1.300 -
  point v52 4.236 1.282 -
  point v53 4.039 1.233 -
  point v54 3.852 1.154 -
  point v55 3.680 1.047 -
  point v56 3.526 0.915 -
  point v57 3.395 0.760 -
  point v58 3.290 0.587 -
  point v59 3.213 0.399 -
  point v60 3.166 0.202 -
  point v61 3.150 0.000 -
  point v62 3.166 -0.202 -
  point v63 3.213 -0.399 -
  point v64 3.290 -0.587 -
  point v65 3.395 -0.760 -
  point v66 3.526 -0.915 -
  point v67 3.680 -1.047 -
  point v68 3.852 -1.154 -
  point v69 4.039 -1.233 -
  point v70 4.236 -1.282 -
  point v71 4.438 -1.300 -
  point v72 4.640 -1.286 -
  point v73 4.838 -1.241 -
  point v74 5.026 -1.166 -
  point v75 5.200 -1.062 -
  point v76 5.053 -0.940 -
  point v77 4.924 -0.799 -
  point v78 4.818 -0.640 -
  point v79 4.737 -0.467 -
  point v80 4.681 -0.284 -
  point v81 4.654 -0.095 -
  point v82 4.654 0.095 -
  point v83 4.681 0.284 -
  point v84 4.737 0.467 -
  point v85 4.818 0.640 -
  point v86 4.924 0.799 -
  point v87 5.053 0.940 -
  point o6 4.450 0.000 -
  point o7 5.950 0.000 -
  point u8 2.9000000000000004 -1.7 -
  point u9 7.5 -1.7 -
  point u10 7.5 1.7 -
  point u11 2.9000000000000004 1.7 -
  fill v1-v2-v3-v4-v5-v6-v7-v8-v9-v10-v11-v12-v13-v14-v15-v16-v17-v18-v19-v20-v21-v22-v23-v24-v25-v26-v27-v28-v29-v30-v31-v32-v33-v34-v35-v36-v37-v38-v39-v40-v41-v42-v43-v44-v45-v46 1
  fill v47-v48-v49-v50-v51-v52-v53-v54-v55-v56-v57-v58-v59-v60-v61-v62-v63-v64-v65-v66-v67-v68-v69-v70-v71-v72-v73-v74-v75-v76-v77-v78-v79-v80-v81-v82-v83-v84-v85-v86-v87 2
  circle o1 1.2
  poly u2-u3-u4-u5
  circle o6 1.3
  circle o7 1.3
  poly u8-u9-u10-u11
  text -1.05 1.3 "A"
  text -2.05 1.45 "U"
  text 1.6 -1.25 "Aᶜ"
  text 3.65 1.3 "A"
  text 6.75 1.3 "B"
  text 3.15 1.45 "U"
  text 0 -2.05 "Aᶜ"
  text 5.2 -2.05 "A−B"
  caption 왼쪽은 여집합, 오른쪽은 차집합
points:
  - '**전체집합** $U$: 어떤 집합의 부분집합을 생각할 때 처음의 집합'
  - '**여집합** $A^C$: $U$의 원소 중 $A$에 속하지 않는 모든 원소의 집합'
  - '**차집합** $A - B$: $A$에는 속하지만 $B$에는 속하지 않는 모든 원소의 집합'
  - '일반적으로 $A - B \neq B - A$'
order: 2208
prerequisites: [high/set-operations]
---

## 개념

어떤 집합의 부분집합을 생각할 때, 처음의 집합을 **전체집합**이라 하고 $U$로 씁니다.

- 전체집합 $U$의 부분집합 $A$에 대하여, $U$의 원소 중 $A$에 속하지 않는 모든 원소의 집합을 $U$에 대한 $A$의 **여집합**이라 하고 $A^C$로 씁니다.
- 두 집합 $A$, $B$에 대하여, $A$에는 속하지만 $B$에는 속하지 않는 모든 원소의 집합을 $A$에 대한 $B$의 **차집합**이라 하고 $A - B$로 씁니다.

## 왜 그럴까?

**여집합의 성질.** $U$의 원소는 $A$에 속하거나 속하지 않거나 둘 중 하나이므로 $A \cup A^C = U$, $A \cap A^C = \varnothing$입니다. $A^C$에 속하지 않는 원소는 $A$에 속하는 원소이므로 $(A^C)^C = A$입니다. 또 정의를 비교하면 $A^C = U - A$입니다.

**차집합의 성질.** '$x \in A$ 그리고 $x \notin B$'는 '$x \in A$ 그리고 $x \in B^C$'와 같으므로 $A - B = A \cap B^C$입니다. $A$에서 $B$와 겹치는 부분 $A \cap B$를 빼도, $A \cup B$에서 $B$ 전체를 빼도 남는 것은 '$A$에만 속하는 부분'으로 같습니다.
