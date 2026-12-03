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

## 예시

**예시 1.** $p : x = 1$, $q : x^2 = 1$ (실수 $x$)

- $P = \{1\}$, $Q = \{-1, 1\}$이므로 $P \subset Q$, $Q \not\subset P$
- $p$는 $q$이기 위한 충분조건이지만 필요조건은 아닙니다. ($x = -1$이 반례)

**예시 2.** $p$ : 사각형이 정사각형이다, $q$ : 사각형이 직사각형이다

정사각형은 모두 직사각형이므로 $p \Rightarrow q$이고, 정사각형이 아닌 직사각형도 있으므로 $q \not\Rightarrow p$입니다. $p$는 $q$이기 위한 충분조건, $q$는 $p$이기 위한 필요조건입니다.

**예시 3.** 실수 $x$, $y$에 대하여 $p : x^2 + y^2 = 0$, $q : x = 0 \text{ 그리고 } y = 0$

$x^2 \ge 0$, $y^2 \ge 0$이므로 합이 0이면 둘 다 0이고, 거꾸로 둘 다 0이면 합도 0입니다. 따라서 $p \Leftrightarrow q$, 필요충분조건입니다.

**예시 4.** $p : 1 \le x \le 3$이 $q : a \le x \le 5$이기 위한 충분조건이 되도록 하는 실수 $a$의 값의 범위를 구합니다.

$P \subset Q$이어야 하므로 수직선에서 '1 이상 3 이하'인 부분이 '$a$ 이상 5 이하'인 부분 안에 들어가야 합니다. 오른쪽 끝은 $3 \le 5$로 이미 만족하므로 왼쪽 끝 조건 $a \le 1$만 있으면 됩니다.

## 자주 하는 실수

- '$p$는 $q$이기 위한 ○○조건'에서 기준은 $q$입니다. $p \Rightarrow q$이면 $p$가 충분조건이고, 방향을 거꾸로 읽지 않도록 합니다.
- 필요조건인지 확인할 때는 $q \Rightarrow p$를 따로 확인해야 합니다. $p \Rightarrow q$가 참이라고 해서 $q \Rightarrow p$가 참인 것은 아닙니다.
