---
title: 배수의 집합의 연산
level: high
grade: 공통수학2
category: 집합과 명제
summary: 자연수 k의 양의 배수의 집합을 Aₖ라 하면, 두 배수의 집합의 교집합은 최소공배수의 배수의 집합이고, n이 m의 배수이면 Aₙ⊂Aₘ이므로 합집합은 Aₘ입니다.
formula: '\begin{aligned}&A_m \cap A_n = A_k\ (k\text{는 } m, n\text{의 최소공배수}) \\ &n\text{이 } m\text{의 배수이면 } A_m \cup A_n = A_m\end{aligned}'
formulas:
  - name: 배수의 집합의 교집합
    tex: 'A_m \cap A_n = A_k'
    note: '$k$는 $m$과 $n$의 최소공배수'
  - name: 배수의 집합의 포함 관계
    tex: 'A_n \subset A_m'
    note: '$n$이 $m$의 배수일 때'
  - name: 배수의 집합의 합집합
    tex: 'A_m \cup A_n = A_m'
    note: '$n$이 $m$의 배수일 때'
points:
  - '$A_k$: 자연수 $k$의 양의 배수의 집합, 즉 $A_k = \{k, 2k, 3k, \cdots\}$'
  - '$n$이 $m$의 배수이면 $A_m \cap A_n = A_n$'
order: 2218
prerequisites: [high/set-operations, middle/least-common-multiple]
---

## 개념

자연수 $k$의 양의 배수의 집합을 $A_k$라고 할 때, 자연수 $m$, $n$에 대하여

- $m$과 $n$의 최소공배수가 $k$이면 $A_m \cap A_n = A_k$
- $n$이 $m$의 배수이면 $A_n \subset A_m$이므로 $A_m \cup A_n = A_m$ (또 $A_m \cap A_n = A_n$)

## 왜 그럴까?

**교집합.** $A_m \cap A_n$은 $m$의 배수이면서 $n$의 배수인 수, 즉 $m$과 $n$의 공배수의 집합입니다. 공배수는 최소공배수의 배수이므로 $A_m \cap A_n = A_k$입니다. 예를 들어 $A_4 \cap A_6 = A_{12}$입니다.

**합집합.** $n$이 $m$의 배수이면 $n$의 배수는 모두 $m$의 배수이므로 $A_n \subset A_m$입니다. 따라서 $A_m \cup A_n = A_m$입니다. 예를 들어 $A_3 \cup A_9 = A_3$입니다.
