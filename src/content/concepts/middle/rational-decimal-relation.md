---
title: 유리수와 소수의 관계
level: middle
grade: 중2
category: 수와 식
summary: 정수가 아닌 유리수는 유한소수 또는 순환소수로 나타낼 수 있고, 거꾸로 유한소수와 순환소수는 모두 분수로 나타낼 수 있으므로 유리수입니다. 순환하지 않는 무한소수는 유리수가 아닙니다.
formula: '\text{(정수가 아닌 유리수)} \Leftrightarrow \text{유한소수 또는 순환소수}'
formulas:
  - name: 유리수 → 소수
    tex: '\begin{aligned}&\text{정수가 아닌 유리수} \\ &\Rightarrow \text{유한소수 또는 순환소수}\end{aligned}'
  - name: 소수 → 유리수
    tex: '\text{유한소수, 순환소수} \Rightarrow \text{유리수}'
points:
  - '정수가 아닌 유리수는 **유한소수 또는 순환소수**로 나타낼 수 있음'
  - '유한소수와 순환소수는 모두 **유리수**'
  - '순환하지 않는 무한소수(예: $\pi = 3.1415\cdots$)는 분수로 나타낼 수 없으므로 유리수가 아님'
order: 304
prerequisites: [middle/finite-decimal-fractions, middle/repeating-decimal-fraction-formula]
---

## 개념

소수를 다음과 같이 나누어 보면 유리수와의 관계가 보입니다.

| 소수의 종류 | | 유리수인가? |
|---|---|---|
| 유한소수 | | 유리수 |
| 무한소수 | 순환소수 | 유리수 |
| 무한소수 | 순환하지 않는 무한소수 | 유리수가 아님 |

**1. 유리수 → 소수.** 정수가 아닌 유리수를 기약분수로 나타냈을 때, 분모의 소인수가 2 또는 5뿐이면 유한소수, 그렇지 않으면 순환소수가 됩니다([유한소수로 나타낼 수 있는 분수](../finite-decimal-fractions/)).

**2. 소수 → 유리수.** 유한소수는 분모가 10의 거듭제곱인 분수로, 순환소수는 [10의 거듭제곱을 곱해 빼는 방법](../repeating-decimal-to-fraction/)으로 분수로 나타낼 수 있으므로 둘 다 유리수입니다.

따라서 무한소수 가운데 순환하지 않는 것은 유리수가 아닙니다. 이런 수는 중3에서 [무리수](../irrational-numbers/)로 배웁니다.
