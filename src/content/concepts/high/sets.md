---
title: 집합의 뜻과 표현, 부분집합
level: high
grade: 공통수학2
category: 집합과 명제
summary: 집합은 대상이 분명하게 정해지는 모임입니다. 원소를 나열하거나 조건으로 나타내고, 한 집합의 원소가 모두 다른 집합에 속하면 부분집합이라고 합니다.
formula: '\begin{aligned}&A \subset B \iff (x \in A \Rightarrow x \in B) \\ &\varnothing \subset A,\quad A \subset A\end{aligned}'
formulas:
  - name: 부분집합의 정의
    tex: 'A \subset B \iff (x \in A \Rightarrow x \in B)'
  - name: 부분집합의 성질
    tex: '\varnothing \subset A,\quad A \subset A'
points:
  - '**집합**: 기준에 따라 대상을 분명하게 정할 수 있는 것들의 모임. $a \in A$, $a \notin A$'
  - '원소의 개수 $n(A)$. 원소가 없으면 **공집합** $\varnothing$'
  - '$A \subset B$이고 $B \subset A$이면 $A = B$. $A \subset B$, $A \neq B$이면 **진부분집합**'
  - '원소가 $n$개인 집합의 부분집합은 $2^n$개, 진부분집합은 $2^n - 1$개'
order: 2018
prerequisites: [high/sum-product-rule]
---

## 개념

**집합.** 어떤 기준에 따라 대상을 분명하게 정할 수 있는 것들의 모임을 **집합**이라 하고, 집합을 이루는 대상 하나하나를 **원소**라고 합니다.

- '10보다 작은 소수의 모임'은 집합입니다. 2, 3, 5, 7로 분명히 정해집니다.
- '키가 큰 학생의 모임'은 집합이 아닙니다. '크다'의 기준이 사람마다 다릅니다.

$a$가 집합 $A$의 원소이면 $a \in A$, 원소가 아니면 $a \notin A$로 씁니다.

**집합을 나타내는 방법.**

- 원소나열법: $A = \{2, 3, 5, 7\}$
- 조건제시법: $A = \{x \mid x \text{는 10보다 작은 소수}\}$
- 벤 다이어그램: 원 안에 원소를 적어 그림으로 나타냅니다.

원소가 유한개이면 **유한집합**, 무한히 많으면 **무한집합**입니다. 원소가 하나도 없는 집합을 **공집합**이라 하고 $\varnothing$으로 씁니다. 유한집합 $A$의 원소의 개수는 $n(A)$로 씁니다. 예를 들어 $n(\{2, 3, 5, 7\}) = 4$, $n(\varnothing) = 0$입니다.

## 부분집합

집합 $A$의 모든 원소가 집합 $B$에 속할 때 $A$를 $B$의 **부분집합**이라 하고 $A \subset B$로 씁니다. 그렇지 않으면 $A \not\subset B$입니다.

- 모든 집합 $A$에 대하여 $A \subset A$이고 $\varnothing \subset A$입니다.
- $A \subset B$이고 $B \subset A$이면 두 집합의 원소가 완전히 같으므로 **서로 같다**고 하고 $A = B$로 씁니다.
- $A \subset B$이지만 $A \neq B$이면 $A$를 $B$의 **진부분집합**이라고 합니다.
- $A \subset B$이고 $B \subset C$이면 $A \subset C$입니다.

**왜 공집합은 모든 집합의 부분집합일까?** $\varnothing \not\subset A$라면 '$\varnothing$에 속하지만 $A$에는 속하지 않는 원소'가 있어야 합니다. 그런데 $\varnothing$에는 원소가 하나도 없으므로 그런 원소는 없습니다.

## 부분집합의 개수

원소가 $n$개인 집합의 부분집합의 개수는 $2^n$입니다.

**1단계.** 부분집합을 하나 만드는 것은 각 원소마다 '넣는다' 또는 '넣지 않는다'를 정하는 일과 같습니다.

**2단계.** 원소마다 2가지씩 선택할 수 있고, $n$개의 원소에 대한 선택은 서로 영향을 주지 않으므로 곱의 법칙에 의해

$$
\underbrace{2 \times 2 \times \cdots \times 2}_{n\text{개}} = 2^n
$$

**3단계.** 모두 넣지 않으면 $\varnothing$, 모두 넣으면 자기 자신이 되므로 이 둘도 빠짐없이 세어졌습니다. 진부분집합의 개수는 자기 자신을 뺀 $2^n - 1$입니다.
