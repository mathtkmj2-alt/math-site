---
title: 필요조건과 충분조건
level: high
grade: 공통수학2
category: 집합과 명제
summary: p⇒q일 때 p는 q이기 위한 충분조건, q는 p이기 위한 필요조건입니다. 진리집합으로 보면 작은 쪽이 충분조건, 큰 쪽이 필요조건입니다.
formula: '\begin{aligned}&p \Rightarrow q \iff P \subset Q\end{aligned}'
formulas:
  - name: 조건과 진리집합의 관계
    tex: 'p \Rightarrow q \iff P \subset Q'
    note: '$P$, $Q$는 조건 $p$, $q$의 진리집합'
points:
  - '명제 $p \to q$가 참이면 $p \Rightarrow q$로 씀'
  - '$p \Rightarrow q$일 때 $p$는 $q$이기 위한 **충분조건**, $q$는 $p$이기 위한 **필요조건**'
  - '$p \Rightarrow q$이고 $q \Rightarrow p$이면 $p \Leftrightarrow q$, $p$는 $q$이기 위한 **필요충분조건**'
  - '진리집합으로 보면 작은 쪽($P$)이 충분조건, 큰 쪽($Q$)이 필요조건'
order: 2024
prerequisites: [high/propositions]
---

## 개념

명제 $p \to q$가 참일 때 이것을 $p \Rightarrow q$로 나타내고,

- $p$는 $q$이기 위한 **충분조건**
- $q$는 $p$이기 위한 **필요조건**

이라고 합니다. $p \Rightarrow q$이고 $q \Rightarrow p$이면 $p \Leftrightarrow q$로 쓰고, $p$는 $q$이기 위한 **필요충분조건**이라고 합니다.

## 왜 이런 이름일까?

**1단계. 충분.** $p \Rightarrow q$이면 $p$가 성립하는 것만으로 $q$가 성립하기에 **충분**합니다. 예를 들어 '$x = 1$'이면 '$x^2 = 1$'이 되기에 충분합니다.

**2단계. 필요.** 같은 상황을 대우로 보면 $\sim q \Rightarrow \sim p$입니다. 즉 $q$가 성립하지 않으면 $p$도 절대 성립할 수 없으므로, $p$가 성립하려면 $q$가 반드시 **필요**합니다.

**3단계. 진리집합으로 보기.** $p \Rightarrow q$는 $P \subset Q$와 같으므로 다음처럼 정리됩니다.

| 관계 | 진리집합 |
|---|---|
| $p$는 $q$이기 위한 충분조건 | $P \subset Q$ |
| $p$는 $q$이기 위한 필요조건 | $Q \subset P$ |
| $p$는 $q$이기 위한 필요충분조건 | $P = Q$ |

'작은 집합 → 큰 집합' 방향으로 화살표가 성립하고, 작은 쪽이 충분조건, 큰 쪽이 필요조건입니다.
