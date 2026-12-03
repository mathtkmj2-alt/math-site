---
title: 집합의 연산
level: high
grade: 공통수학2
category: 집합과 명제
summary: 합집합, 교집합, 여집합, 차집합의 뜻을 알고, 교환·결합·분배법칙과 드모르간의 법칙을 벤 다이어그램의 영역으로 확인합니다.
formula: '\begin{aligned}&(A \cup B)^C = A^C \cap B^C \\ &(A \cap B)^C = A^C \cup B^C \\ &A \cap (B \cup C) = (A \cap B) \cup (A \cap C) \\ &A - B = A \cap B^C \\ &n(A \cup B) = n(A) + n(B) - n(A \cap B)\end{aligned}'
formulas:
  - name: 드모르간의 법칙
    tex: '\begin{aligned}&(A \cup B)^C = A^C \cap B^C \\ &(A \cap B)^C = A^C \cup B^C\end{aligned}'
  - name: 분배법칙
    tex: 'A \cap (B \cup C) = (A \cap B) \cup (A \cap C)'
  - name: 차집합의 성질
    tex: 'A - B = A \cap B^C'
  - name: 합집합의 원소의 개수
    tex: 'n(A \cup B) = n(A) + n(B) - n(A \cap B)'
points:
  - '**합집합** $A \cup B$, **교집합** $A \cap B$, **여집합** $A^C$, **차집합** $A - B$'
  - '$A \cap B = \varnothing$이면 $A$와 $B$는 **서로소**'
  - '교환법칙, 결합법칙, 분배법칙, 드모르간의 법칙이 성립'
order: 2020
prerequisites: [high/sets]
---

## 개념

전체집합 $U$의 두 부분집합 $A$, $B$에 대하여

- **합집합** $A \cup B = \{x \mid x \in A \text{ 또는 } x \in B\}$
- **교집합** $A \cap B = \{x \mid x \in A \text{ 그리고 } x \in B\}$
- **여집합** $A^C = \{x \mid x \in U \text{ 그리고 } x \notin A\}$
- **차집합** $A - B = \{x \mid x \in A \text{ 그리고 } x \notin B\}$

$A \cap B = \varnothing$이면 $A$와 $B$는 **서로소**라고 합니다. 정의에서 바로 $A - B = A \cap B^C$임을 알 수 있습니다.

## 연산의 성질

| 법칙 | 식 |
|---|---|
| 교환법칙 | $A \cup B = B \cup A$, $A \cap B = B \cap A$ |
| 결합법칙 | $(A \cup B) \cup C = A \cup (B \cup C)$ |
| | $(A \cap B) \cap C = A \cap (B \cap C)$ |
| 분배법칙 | $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$ |
| | $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$ |
| 드모르간의 법칙 | $(A \cup B)^C = A^C \cap B^C$ |
| | $(A \cap B)^C = A^C \cup B^C$ |

## 벤 다이어그램으로 확인하기

**1단계. 영역에 번호를 붙입니다.** 전체집합 $U$를 직사각형으로, $A$와 $B$를 겹치는 두 원으로 그리면 네 영역이 생깁니다.

- ① $A$에만 속하는 부분
- ② $A$와 $B$에 모두 속하는 부분
- ③ $B$에만 속하는 부분
- ④ 두 원 밖의 부분

**2단계. 드모르간의 법칙 $(A \cup B)^C = A^C \cap B^C$.** $A \cup B$는 ①②③이므로 좌변은 ④입니다. $A^C$는 ③④, $B^C$는 ①④이고, 둘의 공통 부분은 ④입니다. 두 쪽이 같은 영역이므로 법칙이 성립합니다.

**3단계. $(A \cap B)^C = A^C \cup B^C$.** $A \cap B$는 ②이므로 좌변은 ①③④입니다. 우변은 ③④와 ①④를 합친 ①③④입니다.

**4단계. 분배법칙.** 세 원 $A$, $B$, $C$를 그리면 8개의 영역이 생깁니다. $A \cap (B \cup C)$는 '$A$ 안에 있으면서 $B$나 $C$ 중 적어도 하나에 걸친' 영역 3개입니다. $(A \cap B) \cup (A \cap C)$도 '$A$와 $B$가 겹친 곳'과 '$A$와 $C$가 겹친 곳'을 합친 것이므로 똑같은 3개 영역입니다.

## 합집합의 원소의 개수

유한집합 $A$, $B$에 대하여

$$
n(A \cup B) = n(A) + n(B) - n(A \cap B)
$$

$n(A) + n(B)$를 영역으로 세면 ①②와 ②③을 더한 것이므로 ②가 두 번 세어집니다. ②가 바로 $A \cap B$이므로 한 번 빼 주면 ①②③의 개수가 됩니다.

## 예시

$U = \{1, 2, 3, \ldots, 10\}$, $A = \{1, 2, 3, 6\}$ (6의 약수), $B = \{2, 4, 6, 8, 10\}$ (짝수)일 때

$$
\begin{aligned}
A \cup B &= \{1, 2, 3, 4, 6, 8, 10\} \\
A \cap B &= \{2, 6\} \\
A - B &= \{1, 3\}, \quad B - A = \{4, 8, 10\} \\
A^C &= \{4, 5, 7, 8, 9, 10\}
\end{aligned}
$$

원소의 개수: $n(A \cup B) = 4 + 5 - 2 = 7$로 직접 센 것과 같습니다.

드모르간의 법칙 확인: $(A \cup B)^C = \{5, 7, 9\}$이고, $B^C = \{1, 3, 5, 7, 9\}$이므로 $A^C \cap B^C = \{5, 7, 9\}$로 같습니다.

## 자주 하는 실수

- $A - B$와 $B - A$는 일반적으로 다릅니다. 차집합은 교환법칙이 성립하지 않습니다.
- 드모르간의 법칙에서 여집합을 나누어 줄 때 $\cup$와 $\cap$가 서로 바뀝니다. $(A \cup B)^C = A^C \cup B^C$로 쓰면 틀립니다.
