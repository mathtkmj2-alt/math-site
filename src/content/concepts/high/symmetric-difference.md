---
title: 대칭차집합
level: high
grade: 공통수학2
category: 집합과 명제
summary: 두 차집합 A−B와 B−A의 합집합을 대칭차집합 A△B라고 합니다. 두 집합 중 한쪽에만 속하는 원소의 집합이며, 교환법칙과 결합법칙이 성립합니다.
formula: '\begin{aligned}A \triangle B &= (A - B) \cup (B - A) \\ &= (A \cup B) - (A \cap B)\end{aligned}'
formulas:
  - name: 대칭차집합
    tex: '\begin{aligned}A \triangle B &= (A - B) \cup (B - A) \\ &= (A \cup B) - (A \cap B) \\ &= (A \cup B) \cap (A \cap B)^C\end{aligned}'
  - name: 교환법칙
    tex: 'A \triangle B = B \triangle A'
  - name: 결합법칙
    tex: '(A \triangle B) \triangle C = A \triangle (B \triangle C)'
figure: |
  size 230 170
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
  point v30 -0.147 -0.940 -
  point v31 -0.276 -0.799 -
  point v32 -0.382 -0.640 -
  point v33 -0.463 -0.467 -
  point v34 -0.519 -0.284 -
  point v35 -0.546 -0.095 -
  point v36 -0.546 0.095 -
  point v37 -0.519 0.284 -
  point v38 -0.463 0.467 -
  point v39 -0.382 0.640 -
  point v40 -0.276 0.799 -
  point v41 -0.147 0.940 -
  point v42 -0.000 1.062 -
  point v43 0.147 0.940 -
  point v44 0.276 0.799 -
  point v45 0.382 0.640 -
  point v46 0.463 0.467 -
  point v47 0.519 0.284 -
  point v48 0.546 0.095 -
  point v49 0.546 -0.095 -
  point v50 0.519 -0.284 -
  point v51 0.463 -0.467 -
  point v52 0.382 -0.640 -
  point v53 0.276 -0.799 -
  point v54 0.147 -0.940 -
  point v55 -0.000 -1.062 -
  point v56 0.174 -1.166 -
  point v57 0.362 -1.241 -
  point v58 0.560 -1.286 -
  point v59 0.762 -1.300 -
  point v60 0.964 -1.282 -
  point v61 1.161 -1.233 -
  point v62 1.348 -1.154 -
  point v63 1.520 -1.047 -
  point v64 1.674 -0.915 -
  point v65 1.805 -0.760 -
  point v66 1.910 -0.587 -
  point v67 1.987 -0.399 -
  point v68 2.034 -0.202 -
  point v69 2.050 0.000 -
  point v70 2.034 0.202 -
  point v71 1.987 0.399 -
  point v72 1.910 0.587 -
  point v73 1.805 0.760 -
  point v74 1.674 0.915 -
  point v75 1.520 1.047 -
  point v76 1.348 1.154 -
  point v77 1.161 1.233 -
  point v78 0.964 1.282 -
  point v79 0.762 1.300 -
  point v80 0.560 1.286 -
  point v81 0.362 1.241 -
  point v82 0.174 1.166 -
  point o1 -0.750 0.000 -
  point o2 0.750 0.000 -
  point u3 -2.3 -1.7 -
  point u4 2.3 -1.7 -
  point u5 2.3 1.7 -
  point u6 -2.3 1.7 -
  fill v1-v2-v3-v4-v5-v6-v7-v8-v9-v10-v11-v12-v13-v14-v15-v16-v17-v18-v19-v20-v21-v22-v23-v24-v25-v26-v27-v28-v29-v30-v31-v32-v33-v34-v35-v36-v37-v38-v39-v40-v41 1
  fill v42-v43-v44-v45-v46-v47-v48-v49-v50-v51-v52-v53-v54-v55-v56-v57-v58-v59-v60-v61-v62-v63-v64-v65-v66-v67-v68-v69-v70-v71-v72-v73-v74-v75-v76-v77-v78-v79-v80-v81-v82 1
  circle o1 1.3
  circle o2 1.3
  poly u3-u4-u5-u6
  text -1.55 1.3 "A"
  text 1.55 1.3 "B"
  text -2.05 1.45 "U"
  text 0 -2.05 "A△B"
  caption 색칠한 부분이 대칭차집합
points:
  - '**대칭차집합**: 전체집합 $U$의 두 부분집합 $A$, $B$에 대하여 $A - B$와 $B - A$의 합집합'
  - '$A \triangle B$는 $A$와 $B$ 중 어느 한쪽에만 속하는 원소의 집합'
order: 2216
prerequisites: [high/set-laws]
---

## 개념

전체집합 $U$의 두 부분집합 $A$, $B$에 대하여 두 차집합 $A - B$와 $B - A$의 합집합을 **대칭차집합**이라 하고, 연산 기호 $\triangle$를 써서 $A \triangle B$로 나타냅니다.

## 왜 그럴까?

**세 가지 표현이 같은 이유.** $A - B$는 '$A$에만', $B - A$는 '$B$에만' 속하는 부분이므로 합하면 $A \cup B$에서 겹치는 부분 $A \cap B$를 뺀 것과 같습니다. 차집합의 성질 $X - Y = X \cap Y^C$를 쓰면 $(A \cup B) - (A \cap B) = (A \cup B) \cap (A \cap B)^C$입니다.

**교환법칙.** 정의 $(A - B) \cup (B - A)$에서 $A$와 $B$를 바꾸면 $(B - A) \cup (A - B)$이고, 합집합의 교환법칙에 의해 같습니다.

**결합법칙.** 세 원 $A$, $B$, $C$의 8개 영역 중 $(A \triangle B) \triangle C$와 $A \triangle (B \triangle C)$는 모두 '세 집합 중 홀수 개(1개 또는 3개)에 속하는 영역'이 됩니다. 따라서 두 집합은 같습니다.
