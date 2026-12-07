---
title: 명제 p→q의 참과 거짓
level: high
grade: 공통수학2
category: 집합과 명제
summary: '''p이면 q이다.''를 p→q로 쓰고 p를 가정, q를 결론이라고 합니다. 진리집합 P, Q에 대하여 P⊂Q이면 참, P⊄Q이면 거짓이고, 거짓임은 반례 하나로 보입니다.'
formula: '\begin{aligned}&P \subset Q \iff p \to q\text{는 참} \\ &P \not\subset Q \iff p \to q\text{는 거짓}\end{aligned}'
formulas:
  - name: 참인 명제와 진리집합
    tex: 'P \subset Q \iff p \to q\text{는 참}'
  - name: 거짓인 명제와 진리집합
    tex: 'P \not\subset Q \iff p \to q\text{는 거짓}'
  - name: 반례가 속하는 집합
    tex: 'P \cap Q^C = P - Q'
    note: '이 집합의 원소가 $p \to q$의 반례'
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
  point v41 5.200 1.062 -
  point v42 5.026 1.166 -
  point v43 4.838 1.241 -
  point v44 4.640 1.286 -
  point v45 4.438 1.300 -
  point v46 4.236 1.282 -
  point v47 4.039 1.233 -
  point v48 3.852 1.154 -
  point v49 3.680 1.047 -
  point v50 3.526 0.915 -
  point v51 3.395 0.760 -
  point v52 3.290 0.587 -
  point v53 3.213 0.399 -
  point v54 3.166 0.202 -
  point v55 3.150 0.000 -
  point v56 3.166 -0.202 -
  point v57 3.213 -0.399 -
  point v58 3.290 -0.587 -
  point v59 3.395 -0.760 -
  point v60 3.526 -0.915 -
  point v61 3.680 -1.047 -
  point v62 3.852 -1.154 -
  point v63 4.039 -1.233 -
  point v64 4.236 -1.282 -
  point v65 4.438 -1.300 -
  point v66 4.640 -1.286 -
  point v67 4.838 -1.241 -
  point v68 5.026 -1.166 -
  point v69 5.200 -1.062 -
  point v70 5.053 -0.940 -
  point v71 4.924 -0.799 -
  point v72 4.818 -0.640 -
  point v73 4.737 -0.467 -
  point v74 4.681 -0.284 -
  point v75 4.654 -0.095 -
  point v76 4.654 0.095 -
  point v77 4.681 0.284 -
  point v78 4.737 0.467 -
  point v79 4.818 0.640 -
  point v80 4.924 0.799 -
  point v81 5.053 0.940 -
  point o7 4.450 0.000 -
  point o8 5.950 0.000 -
  point u9 2.9000000000000004 -1.7 -
  point u10 7.5 -1.7 -
  point u11 7.5 1.7 -
  point u12 2.9000000000000004 1.7 -
  fill v1-v2-v3-v4-v5-v6-v7-v8-v9-v10-v11-v12-v13-v14-v15-v16-v17-v18-v19-v20-v21-v22-v23-v24-v25-v26-v27-v28-v29-v30-v31-v32-v33-v34-v35-v36-v37-v38-v39-v40 1
  fill v41-v42-v43-v44-v45-v46-v47-v48-v49-v50-v51-v52-v53-v54-v55-v56-v57-v58-v59-v60-v61-v62-v63-v64-v65-v66-v67-v68-v69-v70-v71-v72-v73-v74-v75-v76-v77-v78-v79-v80-v81 2
  circle o1 1.5
  circle o2 0.8
  poly u3-u4-u5-u6
  circle o7 1.3
  circle o8 1.3
  poly u9-u10-u11-u12
  text -2.05 1.45 "U"
  text -1.35 1.15 "Q"
  text -0.35 -0.25 "P"
  text 3.1500000000000004 1.45 "U"
  text 3.6500000000000004 1.3 "P"
  text 6.75 1.3 "Q"
  text 4.2 0 "반례"
  text 0 -2.05 "P⊂Q: 참"
  text 5.2 -2.05 "P⊄Q: 거짓"
  caption 왼쪽은 참인 명제, 오른쪽 색칠한 부분의 원소가 반례
points:
  - '두 조건 $p$, $q$로 이루어진 명제 ''$p$이면 $q$이다.''를 $p \to q$로 씀'
  - '**가정**: $p$, **결론**: $q$'
  - '**반례**: 가정 $p$는 만족하지만 결론 $q$는 만족하지 않는 예. 반례가 하나라도 있으면 $p \to q$는 거짓'
order: 2224
prerequisites: [high/propositions]
---

## 개념

두 조건 $p$, $q$로 이루어진 명제 '$p$이면 $q$이다.'를 기호로 $p \to q$와 같이 나타내고, $p$를 **가정**, $q$를 **결론**이라고 합니다.

두 조건 $p$, $q$의 진리집합을 각각 $P$, $Q$라 할 때

- $P \subset Q$이면 $p \to q$는 참이고, 거꾸로 $p \to q$가 참이면 $P \subset Q$입니다.
- $P \not\subset Q$이면 $p \to q$는 거짓이고, 거꾸로 $p \to q$가 거짓이면 $P \not\subset Q$입니다.

## 왜 그럴까?

$p \to q$가 참이라는 것은 조건 $p$가 참이 되는 모든 경우에 $q$도 참이 된다는 뜻입니다. 이것은 $P$의 모든 원소가 $Q$에 속한다는 것, 즉 $P \subset Q$와 같은 말입니다.

반대로 $p$는 참이 되지만 $q$는 거짓이 되는 경우가 하나라도 있으면 명제는 거짓입니다. 그런 원소는 $P$에 속하고 $Q$에 속하지 않으므로 $P \cap Q^C$의 원소이고, 이것이 **반례**입니다.
