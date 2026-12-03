---
title: 확률의 덧셈정리와 여사건
level: high
grade: 확률과 통계
category: 확률
summary: A 또는 B가 일어날 확률은 P(A)+P(B)에서 둘이 겹치는 P(A∩B)를 한 번 빼서 구합니다. A가 일어나지 않을 확률은 1−P(A)입니다.
formula: '\begin{aligned}&\mathrm{P}(A \cup B) = \mathrm{P}(A) + \mathrm{P}(B) - \mathrm{P}(A \cap B) \\ &\mathrm{P}(A^C) = 1 - \mathrm{P}(A)\end{aligned}'
formulas:
  - name: 확률의 덧셈정리
    tex: '\mathrm{P}(A \cup B) = \mathrm{P}(A) + \mathrm{P}(B) - \mathrm{P}(A \cap B)'
  - name: 여사건의 확률
    tex: '\mathrm{P}(A^C) = 1 - \mathrm{P}(A)'
points:
  - '**배반사건**($A \cap B = \varnothing$)이면 $\mathrm{P}(A \cup B) = \mathrm{P}(A) + \mathrm{P}(B)$'
  - '**합사건** $A \cup B$: $A$ 또는 $B$가 일어남. **곱사건** $A \cap B$: 동시에 일어남'
  - '**여사건** $A^C$: $A$가 일어나지 않는 사건'
order: 5010
prerequisites: [high/probability-definition, high/set-operations]
---

## 용어

표본공간 $S$의 두 사건 $A$, $B$에 대하여

- **합사건** $A \cup B$: $A$ 또는 $B$가 일어나는 사건
- **곱사건** $A \cap B$: $A$와 $B$가 동시에 일어나는 사건
- **배반사건**: $A \cap B = \varnothing$, 즉 동시에 일어나지 않는 두 사건
- **여사건** $A^C$: $A$가 일어나지 않는 사건. $A$와 $A^C$는 서로 배반사건입니다.

## 공식

**확률의 덧셈정리**

$$
\mathrm{P}(A \cup B) = \mathrm{P}(A) + \mathrm{P}(B) - \mathrm{P}(A \cap B)
$$

특히 $A$와 $B$가 서로 배반사건이면 $\mathrm{P}(A \cap B) = 0$이므로

$$
\mathrm{P}(A \cup B) = \mathrm{P}(A) + \mathrm{P}(B)
$$

**여사건의 확률**

$$
\mathrm{P}(A^C) = 1 - \mathrm{P}(A)
$$

## 유도 과정

각 근원사건의 가능성이 같은 경우(수학적 확률)로 설명합니다.

**1단계. 원소의 개수부터 셉니다.** $n(A) + n(B)$를 계산하면, $A$와 $B$에 공통으로 들어 있는 원소, 즉 $A \cap B$의 원소는 $A$에서 한 번, $B$에서 한 번, 모두 두 번 세어집니다. 그러므로 한 번을 빼야 합니다.

$$
n(A \cup B) = n(A) + n(B) - n(A \cap B)
$$

**2단계. 양변을 $n(S)$로 나눕니다.** 수학적 확률의 정의 $\mathrm{P}(A) = \dfrac{n(A)}{n(S)}$에 의해 확률의 덧셈정리를 얻습니다.

**3단계. 배반인 경우.** $A \cap B = \varnothing$이면 겹쳐 센 것이 없으므로 빼는 항이 $0$입니다.

**4단계. 여사건.** $A$와 $A^C$는 서로 배반이고 $A \cup A^C = S$입니다. 3단계의 식에 넣으면

$$
\mathrm{P}(A) + \mathrm{P}(A^C) = \mathrm{P}(S) = 1
$$

이므로 $\mathrm{P}(A^C) = 1 - \mathrm{P}(A)$입니다.

> 참고: 덧셈정리는 통계적 확률을 포함해 확률 일반에서 성립합니다.

## 예시

**예 1.** 1부터 20까지의 자연수가 하나씩 적힌 카드 20장 중 한 장을 뽑을 때, 2의 배수 또는 3의 배수가 나올 확률을 구합니다.

- $A$(2의 배수): $10$개
- $B$(3의 배수): $3, 6, 9, 12, 15, 18$의 $6$개
- $A \cap B$(6의 배수): $6, 12, 18$의 $3$개

$$
\mathrm{P}(A \cup B) = \frac{10}{20} + \frac{6}{20} - \frac{3}{20} = \frac{13}{20}
$$

**예 2. ("적어도"는 여사건)** 남학생 4명, 여학생 3명 중에서 3명을 뽑을 때, 여학생이 적어도 1명 뽑힐 확률을 구합니다. 그 여사건은 "3명 모두 남학생"이므로

$$
\mathrm{P}(A^C) = \frac{{}_4\mathrm{C}_3}{{}_7\mathrm{C}_3} = \frac{4}{35}
$$

따라서 구하는 확률은 $1 - \dfrac{4}{35} = \dfrac{31}{35}$입니다.

## 자주 하는 실수

- **겹치는 부분을 빼지 않기**: 예 1을 $\dfrac{10}{20} + \dfrac{6}{20} = \dfrac{16}{20}$으로 하면 6의 배수를 두 번 센 것입니다. 배반사건일 때만 그냥 더합니다.
- **"적어도"를 직접 세기**: 여학생이 1명, 2명, 3명인 경우를 각각 구해 더해도 되지만 계산이 길고 빠뜨리기 쉽습니다. "적어도", "~이 아닌"이 보이면 여사건을 먼저 떠올립니다.
