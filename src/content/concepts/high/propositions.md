---
title: 명제와 조건
level: high
grade: 공통수학2
category: 집합과 명제
summary: 참 또는 거짓을 명확하게 판별할 수 있는 문장이나 식이 명제이고, 변수의 값에 따라 참·거짓이 정해지는 것이 조건입니다. 조건을 참이 되게 하는 원소의 집합이 진리집합이며, 부정의 진리집합은 여집합입니다.
formula: '\begin{aligned}&P = \{x \mid x \in U,\ p(x)\text{가 참}\} \\ &\sim p\text{의 진리집합: } P^C\end{aligned}'
formulas:
  - name: 진리집합
    tex: 'P = \{x \mid x \in U,\ p(x)\text{가 참}\}'
  - name: 부정의 부정
    tex: '\sim(\sim p) = p'
  - name: 조건의 부정의 진리집합
    tex: '\sim p \ \rightarrow\ P^C'
  - name: '''또는''과 ''그리고''의 진리집합'
    tex: '\begin{aligned}&p \text{ 또는 } q \ \rightarrow\ P \cup Q \\ &p \text{ 그리고 } q \ \rightarrow\ P \cap Q\end{aligned}'
  - name: '''또는''과 ''그리고''의 부정'
    tex: '\begin{aligned}&\sim(p \text{ 또는 } q) = \sim p \text{ 그리고 } \sim q \\ &\sim(p \text{ 그리고 } q) = \sim p \text{ 또는 } \sim q\end{aligned}'
figure: |
  size 230 170
  point v1 0.900 0.000 -
  point v2 0.885 0.188 -
  point v3 0.841 0.371 -
  point v4 0.769 0.545 -
  point v5 0.671 0.705 -
  point v6 0.549 0.849 -
  point v7 0.405 0.971 -
  point v8 0.245 1.069 -
  point v9 0.071 1.141 -
  point v10 -0.112 1.185 -
  point v11 -0.300 1.200 -
  point v12 -0.488 1.185 -
  point v13 -0.671 1.141 -
  point v14 -0.845 1.069 -
  point v15 -1.005 0.971 -
  point v16 -1.149 0.849 -
  point v17 -1.271 0.705 -
  point v18 -1.369 0.545 -
  point v19 -1.441 0.371 -
  point v20 -1.485 0.188 -
  point v21 -1.500 0.000 -
  point v22 -1.485 -0.188 -
  point v23 -1.441 -0.371 -
  point v24 -1.369 -0.545 -
  point v25 -1.271 -0.705 -
  point v26 -1.149 -0.849 -
  point v27 -1.005 -0.971 -
  point v28 -0.845 -1.069 -
  point v29 -0.671 -1.141 -
  point v30 -0.488 -1.185 -
  point v31 -0.300 -1.200 -
  point v32 -0.112 -1.185 -
  point v33 0.071 -1.141 -
  point v34 0.245 -1.069 -
  point v35 0.405 -0.971 -
  point v36 0.549 -0.849 -
  point v37 0.671 -0.705 -
  point v38 0.769 -0.545 -
  point v39 0.841 -0.371 -
  point v40 0.885 -0.188 -
  point o1 -0.300 0.000 -
  point u2 -2.3 -1.7 -
  point u3 2.3 -1.7 -
  point u4 2.3 1.7 -
  point u5 -2.3 1.7 -
  fill v1-v2-v3-v4-v5-v6-v7-v8-v9-v10-v11-v12-v13-v14-v15-v16-v17-v18-v19-v20-v21-v22-v23-v24-v25-v26-v27-v28-v29-v30-v31-v32-v33-v34-v35-v36-v37-v38-v39-v40 1
  circle o1 1.2
  poly u2-u3-u4-u5
  text -2.05 1.45 "U"
  text -1.45 1.2 "P"
  text 1.6 -1.2 "Pᶜ"
  caption 조건 p의 진리집합 P, ~p의 진리집합 Pᶜ
points:
  - '**명제**: 참 또는 거짓을 명확하게 판별할 수 있는 문장이나 식 (거짓인 문장이나 식도 명제)'
  - '**부정** $\sim p$: ''$p$가 아니다''. $p$가 참이면 $\sim p$는 거짓, $p$가 거짓이면 $\sim p$는 참'
  - '**조건**: 변수를 포함한 문장이나 식이 변수의 값에 따라 참·거짓이 판별될 때, 그 문장이나 식. $p(x)$ 또는 간단히 $p$로 씀'
  - '**진리집합**: 전체집합 $U$의 원소 중 조건 $p$를 참이 되게 하는 모든 원소의 집합. 조건 $p$, $q$, $r$의 진리집합은 $P$, $Q$, $R$'
  - '특별한 말이 없으면 전체집합은 실수 전체의 집합'
order: 2222
prerequisites: [high/de-morgan]
---

## 개념

**명제.** 참 또는 거짓을 명확하게 판별할 수 있는 문장이나 식을 **명제**라고 합니다. 참이면 참인 명제, 거짓이면 거짓인 명제입니다. '9는 3의 배수이다.'는 참인 명제, '$2 + 5 = 8$'은 거짓인 명제이고, '파란색은 아름답다.'는 판별 기준이 분명하지 않아 명제가 아닙니다.

**명제의 부정.** 명제 $p$에 대하여 '$p$가 아니다.'를 $p$의 **부정**이라 하고 $\sim p$로 씁니다. $p$와 $\sim p$는 하나가 참이면 다른 하나는 거짓이고, $\sim(\sim p) = p$입니다. 예를 들어 '$a < b$'의 부정은 '$a \ge b$'입니다.

**조건과 진리집합.** '$x + 1 = 4$'처럼 변수의 값에 따라 참·거짓이 정해지는 문장이나 식을 **조건**이라고 합니다. 전체집합 $U$의 원소 중 조건 $p$를 참이 되게 하는 모든 원소의 집합을 $p$의 **진리집합**이라고 합니다.

**조건의 부정.** 조건 $p$의 부정 $\sim p$의 진리집합은 $P^C$이고, $\sim(\sim p)$의 진리집합은 $(P^C)^C = P$입니다.

## 왜 그럴까?

**'또는', '그리고'.** '$p$ 또는 $q$'는 둘 중 하나라도 참이면 참이므로 진리집합이 $P \cup Q$, '$p$ 그리고 $q$'는 둘 다 참이어야 하므로 $P \cap Q$입니다.

**부정.** 드모르간의 법칙에서

$$
\begin{aligned}
(P \cup Q)^C &= P^C \cap Q^C \\
(P \cap Q)^C &= P^C \cup Q^C
\end{aligned}
$$

이므로 '$p$ 또는 $q$'의 부정은 '$\sim p$ 그리고 $\sim q$', '$p$ 그리고 $q$'의 부정은 '$\sim p$ 또는 $\sim q$'입니다.
