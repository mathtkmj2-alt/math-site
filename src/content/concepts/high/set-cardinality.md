---
title: 유한집합의 원소의 개수
level: high
grade: 공통수학2
category: 집합과 명제
summary: 두 유한집합의 합집합의 원소의 개수는 각 원소의 개수의 합에서 교집합의 원소의 개수를 뺀 것입니다. 세 집합의 합집합, 여집합, 차집합의 원소의 개수 공식도 함께 정리합니다.
formula: '\begin{aligned}&n(A \cup B) = n(A) + n(B) - n(A \cap B) \\ &n(A^C) = n(U) - n(A)\end{aligned}'
formulas:
  - name: 합집합의 원소의 개수
    tex: 'n(A \cup B) = n(A) + n(B) - n(A \cap B)'
  - name: 서로소인 두 집합의 합집합
    tex: 'n(A \cup B) = n(A) + n(B)'
    note: '$A \cap B = \varnothing$일 때'
  - name: 세 집합의 합집합의 원소의 개수
    tex: '\begin{aligned}&n(A \cup B \cup C) \\ &= n(A) + n(B) + n(C) \\ &\quad - n(A \cap B) - n(B \cap C) - n(C \cap A) \\ &\quad + n(A \cap B \cap C)\end{aligned}'
  - name: 여집합의 원소의 개수
    tex: 'n(A^C) = n(U) - n(A)'
  - name: 차집합의 원소의 개수
    tex: '\begin{aligned}n(A - B) &= n(A) - n(A \cap B) \\ &= n(A \cup B) - n(B)\end{aligned}'
  - name: 포함 관계일 때 차집합의 원소의 개수
    tex: 'n(A - B) = n(A) - n(B)'
    note: '$B \subset A$일 때'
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
  point v83 -0.000 -1.062 -
  point v84 0.147 -0.940 -
  point v85 0.276 -0.799 -
  point v86 0.382 -0.640 -
  point v87 0.463 -0.467 -
  point v88 0.519 -0.284 -
  point v89 0.546 -0.095 -
  point v90 0.546 0.095 -
  point v91 0.519 0.284 -
  point v92 0.463 0.467 -
  point v93 0.382 0.640 -
  point v94 0.276 0.799 -
  point v95 0.147 0.940 -
  point v96 -0.000 1.062 -
  point v97 -0.147 0.940 -
  point v98 -0.276 0.799 -
  point v99 -0.382 0.640 -
  point v100 -0.463 0.467 -
  point v101 -0.519 0.284 -
  point v102 -0.546 0.095 -
  point v103 -0.546 -0.095 -
  point v104 -0.519 -0.284 -
  point v105 -0.463 -0.467 -
  point v106 -0.382 -0.640 -
  point v107 -0.276 -0.799 -
  point v108 -0.147 -0.940 -
  point o1 -0.750 0.000 -
  point o2 0.750 0.000 -
  point u3 -2.3 -1.7 -
  point u4 2.3 -1.7 -
  point u5 2.3 1.7 -
  point u6 -2.3 1.7 -
  fill v1-v2-v3-v4-v5-v6-v7-v8-v9-v10-v11-v12-v13-v14-v15-v16-v17-v18-v19-v20-v21-v22-v23-v24-v25-v26-v27-v28-v29-v30-v31-v32-v33-v34-v35-v36-v37-v38-v39-v40-v41 1
  fill v42-v43-v44-v45-v46-v47-v48-v49-v50-v51-v52-v53-v54-v55-v56-v57-v58-v59-v60-v61-v62-v63-v64-v65-v66-v67-v68-v69-v70-v71-v72-v73-v74-v75-v76-v77-v78-v79-v80-v81-v82 1
  fill v83-v84-v85-v86-v87-v88-v89-v90-v91-v92-v93-v94-v95-v96-v97-v98-v99-v100-v101-v102-v103-v104-v105-v106-v107-v108 2
  circle o1 1.3
  circle o2 1.3
  poly u3-u4-u5-u6
  text -1.55 1.3 "A"
  text 1.55 1.3 "B"
  text -2.05 1.45 "U"
  caption n(A)+n(B)에서 A∩B(주황)가 두 번 세어진다
points:
  - '$A$, $B$, $C$는 유한집합, $U$는 유한집합인 전체집합'
  - '일반적으로 $n(A - B) \neq n(A) - n(B)$'
order: 2220
prerequisites: [high/complement-difference]
---

## 왜 그럴까?

**두 집합의 합집합.** $A$에만, 둘 다, $B$에만 속하는 원소의 개수를 각각 $a$, $b$, $c$라 하면

$$
\begin{aligned}
n(A \cup B) &= a + b + c \\
&= (a + b) + (b + c) - b \\
&= n(A) + n(B) - n(A \cap B)
\end{aligned}
$$

$A \cap B = \varnothing$이면 $n(A \cap B) = 0$이므로 $n(A \cup B) = n(A) + n(B)$입니다.

**세 집합의 합집합.** $n(A) + n(B) + n(C)$에서 두 집합에만 겹친 영역은 두 번, 세 집합이 모두 겹친 영역은 세 번 세어집니다. $n(A \cap B)$, $n(B \cap C)$, $n(C \cap A)$를 빼면 두 번 센 영역은 한 번이 되지만 세 집합이 겹친 영역은 0번이 되므로 $n(A \cap B \cap C)$를 다시 더합니다.

**여집합.** $U$의 원소는 $A$에 속하거나 $A^C$에 속하고 겹치지 않으므로 $n(A) + n(A^C) = n(U)$입니다.

**차집합.** 위의 $a$, $b$, $c$로 $n(A - B) = a = (a + b) - b = n(A) - n(A \cap B)$이고, $a = (a + b + c) - (b + c) = n(A \cup B) - n(B)$입니다. $B \subset A$이면 $A \cap B = B$이므로 $n(A - B) = n(A) - n(B)$입니다.
