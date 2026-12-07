---
title: 합집합과 교집합
level: high
grade: 공통수학2
category: 집합과 명제
summary: A 또는 B에 속하는 원소의 집합이 합집합 A∪B, A와 B에 모두 속하는 원소의 집합이 교집합 A∩B입니다. 공통인 원소가 없으면 두 집합은 서로소입니다.
formula: '\begin{aligned}&A \cup B = \{x \mid x \in A \text{ 또는 } x \in B\} \\ &A \cap B = \{x \mid x \in A \text{ 그리고 } x \in B\}\end{aligned}'
formulas:
  - name: 합집합
    tex: 'A \cup B = \{x \mid x \in A \text{ 또는 } x \in B\}'
  - name: 교집합
    tex: 'A \cap B = \{x \mid x \in A \text{ 그리고 } x \in B\}'
  - name: 서로소
    tex: 'A \cap B = \varnothing'
    note: '이때 $A$와 $B$는 서로소'
  - name: 공집합과의 연산
    tex: 'A \cup \varnothing = A,\quad A \cap \varnothing = \varnothing'
  - name: 자기 자신과의 연산
    tex: 'A \cup A = A,\quad A \cap A = A'
  - name: 흡수 관계
    tex: '\begin{aligned}&A \cup (A \cap B) = A \\ &A \cap (A \cup B) = A\end{aligned}'
  - name: 합집합·교집합과 포함 관계
    tex: '(A \cap B) \subset A \subset (A \cup B)'
figure: |
  size 330 150
  point v1 -0.000 1.062 -
  point v2 -0.174 1.166 -
  point v3 -0.362 1.241 -
  point v4 -0.560 1.286 -
  point v5 -0.762 1.300 -
  point v6 -0.964 1.282 -
  point v7 -1.161 1.233 -
  point v8 -1.348 1.154 -
  point v9 -1.520 1.047 -
  point v10 -1.674 0.915 -
  point v11 -1.805 0.760 -
  point v12 -1.910 0.587 -
  point v13 -1.987 0.399 -
  point v14 -2.034 0.202 -
  point v15 -2.050 0.000 -
  point v16 -2.034 -0.202 -
  point v17 -1.987 -0.399 -
  point v18 -1.910 -0.587 -
  point v19 -1.805 -0.760 -
  point v20 -1.674 -0.915 -
  point v21 -1.520 -1.047 -
  point v22 -1.348 -1.154 -
  point v23 -1.161 -1.233 -
  point v24 -0.964 -1.282 -
  point v25 -0.762 -1.300 -
  point v26 -0.560 -1.286 -
  point v27 -0.362 -1.241 -
  point v28 -0.174 -1.166 -
  point v29 -0.000 -1.062 -
  point v30 0.174 -1.166 -
  point v31 0.362 -1.241 -
  point v32 0.560 -1.286 -
  point v33 0.762 -1.300 -
  point v34 0.964 -1.282 -
  point v35 1.161 -1.233 -
  point v36 1.348 -1.154 -
  point v37 1.520 -1.047 -
  point v38 1.674 -0.915 -
  point v39 1.805 -0.760 -
  point v40 1.910 -0.587 -
  point v41 1.987 -0.399 -
  point v42 2.034 -0.202 -
  point v43 2.050 0.000 -
  point v44 2.034 0.202 -
  point v45 1.987 0.399 -
  point v46 1.910 0.587 -
  point v47 1.805 0.760 -
  point v48 1.674 0.915 -
  point v49 1.520 1.047 -
  point v50 1.348 1.154 -
  point v51 1.161 1.233 -
  point v52 0.964 1.282 -
  point v53 0.762 1.300 -
  point v54 0.560 1.286 -
  point v55 0.362 1.241 -
  point v56 0.174 1.166 -
  point o1 -0.750 0.000 -
  point o2 0.750 0.000 -
  point v57 5.200 -1.062 -
  point v58 5.347 -0.940 -
  point v59 5.476 -0.799 -
  point v60 5.582 -0.640 -
  point v61 5.663 -0.467 -
  point v62 5.719 -0.284 -
  point v63 5.746 -0.095 -
  point v64 5.746 0.095 -
  point v65 5.719 0.284 -
  point v66 5.663 0.467 -
  point v67 5.582 0.640 -
  point v68 5.476 0.799 -
  point v69 5.347 0.940 -
  point v70 5.200 1.062 -
  point v71 5.053 0.940 -
  point v72 4.924 0.799 -
  point v73 4.818 0.640 -
  point v74 4.737 0.467 -
  point v75 4.681 0.284 -
  point v76 4.654 0.095 -
  point v77 4.654 -0.095 -
  point v78 4.681 -0.284 -
  point v79 4.737 -0.467 -
  point v80 4.818 -0.640 -
  point v81 4.924 -0.799 -
  point v82 5.053 -0.940 -
  point o3 4.450 0.000 -
  point o4 5.950 0.000 -
  fill v1-v2-v3-v4-v5-v6-v7-v8-v9-v10-v11-v12-v13-v14-v15-v16-v17-v18-v19-v20-v21-v22-v23-v24-v25-v26-v27-v28-v29-v30-v31-v32-v33-v34-v35-v36-v37-v38-v39-v40-v41-v42-v43-v44-v45-v46-v47-v48-v49-v50-v51-v52-v53-v54-v55-v56 1
  fill v57-v58-v59-v60-v61-v62-v63-v64-v65-v66-v67-v68-v69-v70-v71-v72-v73-v74-v75-v76-v77-v78-v79-v80-v81-v82 2
  circle o1 1.3
  circle o2 1.3
  circle o3 1.3
  circle o4 1.3
  text -1.55 1.3 "A"
  text 1.55 1.3 "B"
  text 3.65 1.3 "A"
  text 6.75 1.3 "B"
  text 0 -1.75 "A∪B"
  text 5.2 -1.75 "A∩B"
  caption 왼쪽 색칠한 부분이 합집합, 오른쪽 색칠한 부분이 교집합
points:
  - '**합집합** $A \cup B$: $A$에 속하거나 $B$에 속하는 모든 원소의 집합'
  - '**교집합** $A \cap B$: $A$에도 속하고 $B$에도 속하는 모든 원소의 집합'
  - '**서로소**: 공통인 원소가 하나도 없을 때, 즉 $A \cap B = \varnothing$'
  - '공집합은 모든 집합과 서로소'
order: 2206
prerequisites: [high/subsets]
---

## 개념

두 집합 $A$, $B$에 대하여

- $A$에 속하거나 $B$에 속하는 모든 원소로 이루어진 집합을 $A$와 $B$의 **합집합**이라 하고 $A \cup B$로 씁니다.
- $A$에도 속하고 $B$에도 속하는 모든 원소로 이루어진 집합을 $A$와 $B$의 **교집합**이라 하고 $A \cap B$로 씁니다.
- $A \cap B = \varnothing$, 즉 공통인 원소가 하나도 없으면 $A$와 $B$는 **서로소**라고 합니다.

## 왜 그럴까?

**공집합, 자기 자신과의 연산.** $\varnothing$에는 원소가 없으므로 $A \cup \varnothing$은 $A$의 원소뿐이고, $A \cap \varnothing$은 공통 원소가 없으므로 $\varnothing$입니다. $A$와 $A$를 합하거나 공통 부분을 잡아도 $A$ 그대로입니다.

**흡수 관계.** $A \cap B$는 $A$의 일부이므로 $A$에 더해도 늘어나는 원소가 없어 $A \cup (A \cap B) = A$입니다. 또 $A \subset A \cup B$이므로 $A$와 $A \cup B$의 공통 부분은 $A$ 전체, 즉 $A \cap (A \cup B) = A$입니다.
