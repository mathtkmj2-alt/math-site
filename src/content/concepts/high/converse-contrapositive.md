---
title: 명제의 역과 대우, 삼단논법
level: high
grade: 공통수학2
category: 집합과 명제
summary: 명제 p→q의 역은 q→p, 대우는 ~q→~p입니다. 명제와 그 대우는 참·거짓이 항상 같고, 두 명제 p→q, q→r이 참이면 p→r도 참입니다(삼단논법).
formula: '\begin{aligned}&\text{역: } q \to p,\quad \text{대우: } \sim q \to \sim p \\ &p \to q\text{가 참} \iff \sim q \to \sim p\text{가 참}\end{aligned}'
formulas:
  - name: 역
    tex: 'q \to p'
    note: '$p \to q$의 가정과 결론을 서로 바꾼 명제'
  - name: 대우
    tex: '\sim q \to \sim p'
    note: '$p \to q$의 가정과 결론을 각각 부정하여 서로 바꾼 명제'
  - name: 명제와 대우의 참·거짓
    tex: 'p \to q\text{가 참} \iff \sim q \to \sim p\text{가 참}'
  - name: 진리집합으로 본 대우
    tex: 'P \subset Q \iff Q^C \subset P^C'
  - name: 삼단논법
    tex: '\begin{aligned}&p \to q,\ q \to r\text{가 참} \\ &\Rightarrow p \to r\text{도 참}\end{aligned}'
figure: |
  size 230 170
  point v1 -2.300 -1.700 -
  point v2 2.300 -1.700 -
  point v3 2.300 1.700 -
  point v4 -2.300 1.700 -
  point v5 -2.300 -1.700 -
  point v6 -1.214 -0.882 -
  point v7 -1.337 -0.681 -
  point v8 -1.427 -0.464 -
  point v9 -1.482 -0.235 -
  point v10 -1.500 0.000 -
  point v11 -1.482 0.235 -
  point v12 -1.427 0.464 -
  point v13 -1.337 0.681 -
  point v14 -1.214 0.882 -
  point v15 -1.061 1.061 -
  point v16 -0.882 1.214 -
  point v17 -0.681 1.337 -
  point v18 -0.464 1.427 -
  point v19 -0.235 1.482 -
  point v20 0.000 1.500 -
  point v21 0.235 1.482 -
  point v22 0.464 1.427 -
  point v23 0.681 1.337 -
  point v24 0.882 1.214 -
  point v25 1.061 1.061 -
  point v26 1.214 0.882 -
  point v27 1.337 0.681 -
  point v28 1.427 0.464 -
  point v29 1.482 0.235 -
  point v30 1.500 -0.000 -
  point v31 1.482 -0.235 -
  point v32 1.427 -0.464 -
  point v33 1.337 -0.681 -
  point v34 1.214 -0.882 -
  point v35 1.061 -1.061 -
  point v36 0.882 -1.214 -
  point v37 0.681 -1.337 -
  point v38 0.464 -1.427 -
  point v39 0.235 -1.482 -
  point v40 -0.000 -1.500 -
  point v41 -0.235 -1.482 -
  point v42 -0.464 -1.427 -
  point v43 -0.681 -1.337 -
  point v44 -0.882 -1.214 -
  point v45 -1.061 -1.061 -
  point v46 -1.214 -0.882 -
  point v47 1.500 0.000 -
  point v48 1.482 0.235 -
  point v49 1.427 0.464 -
  point v50 1.337 0.681 -
  point v51 1.214 0.882 -
  point v52 1.061 1.061 -
  point v53 0.882 1.214 -
  point v54 0.681 1.337 -
  point v55 0.464 1.427 -
  point v56 0.235 1.482 -
  point v57 0.000 1.500 -
  point v58 -0.235 1.482 -
  point v59 -0.464 1.427 -
  point v60 -0.681 1.337 -
  point v61 -0.882 1.214 -
  point v62 -1.061 1.061 -
  point v63 -1.214 0.882 -
  point v64 -1.337 0.681 -
  point v65 -1.427 0.464 -
  point v66 -1.482 0.235 -
  point v67 -1.500 0.000 -
  point v68 -1.482 -0.235 -
  point v69 -1.427 -0.464 -
  point v70 -1.337 -0.681 -
  point v71 -1.214 -0.882 -
  point v72 -1.061 -1.061 -
  point v73 -0.882 -1.214 -
  point v74 -0.681 -1.337 -
  point v75 -0.464 -1.427 -
  point v76 -0.235 -1.482 -
  point v77 -0.000 -1.500 -
  point v78 0.235 -1.482 -
  point v79 0.464 -1.427 -
  point v80 0.681 -1.337 -
  point v81 0.882 -1.214 -
  point v82 1.061 -1.061 -
  point v83 1.214 -0.882 -
  point v84 1.337 -0.681 -
  point v85 1.427 -0.464 -
  point v86 1.482 -0.235 -
  point v87 1.500 0.000 -
  point v88 0.440 -0.125 -
  point v89 0.450 -0.250 -
  point v90 0.440 -0.375 -
  point v91 0.411 -0.497 -
  point v92 0.363 -0.613 -
  point v93 0.297 -0.720 -
  point v94 0.216 -0.816 -
  point v95 0.120 -0.897 -
  point v96 0.013 -0.963 -
  point v97 -0.103 -1.011 -
  point v98 -0.225 -1.040 -
  point v99 -0.350 -1.050 -
  point v100 -0.475 -1.040 -
  point v101 -0.597 -1.011 -
  point v102 -0.713 -0.963 -
  point v103 -0.820 -0.897 -
  point v104 -0.916 -0.816 -
  point v105 -0.997 -0.720 -
  point v106 -1.063 -0.613 -
  point v107 -1.111 -0.497 -
  point v108 -1.140 -0.375 -
  point v109 -1.150 -0.250 -
  point v110 -1.140 -0.125 -
  point v111 -1.111 -0.003 -
  point v112 -1.063 0.113 -
  point v113 -0.997 0.220 -
  point v114 -0.916 0.316 -
  point v115 -0.820 0.397 -
  point v116 -0.713 0.463 -
  point v117 -0.597 0.511 -
  point v118 -0.475 0.540 -
  point v119 -0.350 0.550 -
  point v120 -0.225 0.540 -
  point v121 -0.103 0.511 -
  point v122 0.013 0.463 -
  point v123 0.120 0.397 -
  point v124 0.216 0.316 -
  point v125 0.297 0.220 -
  point v126 0.363 0.113 -
  point v127 0.411 -0.003 -
  point v128 0.440 -0.125 -
  point o1 0.000 0.000 -
  point o2 -0.350 -0.250 -
  point u3 -2.3 -1.7 -
  point u4 2.3 -1.7 -
  point u5 2.3 1.7 -
  point u6 -2.3 1.7 -
  fill v1-v2-v3-v4-v5-v6-v7-v8-v9-v10-v11-v12-v13-v14-v15-v16-v17-v18-v19-v20-v21-v22-v23-v24-v25-v26-v27-v28-v29-v30-v31-v32-v33-v34-v35-v36-v37-v38-v39-v40-v41-v42-v43-v44-v45-v46 2
  fill v47-v48-v49-v50-v51-v52-v53-v54-v55-v56-v57-v58-v59-v60-v61-v62-v63-v64-v65-v66-v67-v68-v69-v70-v71-v72-v73-v74-v75-v76-v77-v78-v79-v80-v81-v82-v83-v84-v85-v86-v87-v88-v89-v90-v91-v92-v93-v94-v95-v96-v97-v98-v99-v100-v101-v102-v103-v104-v105-v106-v107-v108-v109-v110-v111-v112-v113-v114-v115-v116-v117-v118-v119-v120-v121-v122-v123-v124-v125-v126-v127-v128 1
  circle o1 1.5
  circle o2 0.8
  poly u3-u4-u5-u6
  text -2.05 1.45 "U"
  text -1.35 1.15 "Q"
  text -0.35 -0.25 "P"
  text 1.75 -1.3 "Qᶜ"
  caption P⊂Q이면 Qᶜ(주황)⊂Pᶜ(색칠한 부분 전체)
points:
  - '명제가 참이면 그 대우도 참, 명제가 거짓이면 그 대우도 거짓'
  - '명제가 참이어도 그 역은 참이 아닐 수 있음'
  - '역이나 대우를 만들 때 ''실수 $x$에 대하여'' 같은 전제 조건은 그대로 둠'
order: 2228
prerequisites: [high/conditional-statement]
---

## 개념

명제 $p \to q$에 대하여

- 가정과 결론의 위치를 서로 바꾼 명제 $q \to p$를 $p \to q$의 **역**이라고 합니다.
- 가정과 결론을 각각 부정하여 위치를 서로 바꾼 명제 $\sim q \to \sim p$를 $p \to q$의 **대우**라고 합니다.

명제 $p \to q$와 그 대우 $\sim q \to \sim p$는 참·거짓이 항상 일치합니다. 그래서 어떤 명제의 참·거짓을 판별하기 어려울 때는 대우를 대신 판별해도 됩니다.

## 왜 그럴까?

**명제와 대우.** $p$, $q$의 진리집합을 $P$, $Q$라 하면 $\sim p$, $\sim q$의 진리집합은 $P^C$, $Q^C$입니다.

- $p \to q$가 참이면 $P \subset Q$이므로 $Q^C \subset P^C$, 즉 $\sim q \to \sim p$도 참입니다. 거꾸로 $Q^C \subset P^C$이면 $P \subset Q$입니다.
- $p \to q$가 거짓이면 $P \not\subset Q$이므로 $Q^C \not\subset P^C$, 즉 대우도 거짓입니다.

**삼단논법.** 세 조건 $p$, $q$, $r$의 진리집합을 $P$, $Q$, $R$이라 할 때, $p \to q$와 $q \to r$이 참이면 $P \subset Q$, $Q \subset R$이므로 $P \subset R$입니다. 따라서 $p \to r$도 참입니다.
