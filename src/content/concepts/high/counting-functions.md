---
title: 함수의 개수
level: high
grade: 공통수학2
category: 함수와 그래프
summary: 원소가 n개인 집합 X에서 원소가 m개인 집합 Y로의 함수는 m^n개, 일대일함수는 mPn개, 일대일대응은 m!개(m = n), 상수함수는 m개입니다.
formula: '\begin{aligned}&\text{함수: } m^n,\quad \text{일대일함수: } {}_m\mathrm{P}_n \\ &\text{일대일대응: } m!,\quad \text{상수함수: } m\end{aligned}'
formulas:
  - name: 함수의 개수
    tex: 'm^n'
  - name: 일대일함수의 개수
    tex: '{}_m\mathrm{P}_n'
    note: '$m \ge n$'
  - name: 일대일대응의 개수
    tex: '{}_m\mathrm{P}_m = m!'
    note: '$m = n$'
  - name: 상수함수의 개수
    tex: 'm'
  - name: '$a < b$이면 $f(a) < f(b)$인 함수의 개수'
    tex: '{}_m\mathrm{C}_n'
    note: '$a$, $b \in X$. $f(a) > f(b)$인 경우도 같음'
points:
  - '$X = \{x_1, x_2, \cdots, x_n\}$, $Y = \{y_1, y_2, \cdots, y_m\}$일 때 $X$에서 $Y$로의 함수의 개수'
  - '함숫값의 크기 순서가 정해진 함수는 $Y$에서 $n$개를 뽑기만 하면 대응이 하나로 정해지므로 조합의 수'
order: 2412
prerequisites: [high/identity-constant-functions, high/permutations, high/combinations]
---

## 유도 과정

$n(X) = n$, $n(Y) = m$이라고 합시다.

**함수.** $X$의 원소 $x_1, x_2, \cdots, x_n$이 각각 $Y$의 원소 $m$개 중 하나에 대응하므로

$$
\underbrace{m \times m \times \cdots \times m}_{n\text{개}} = m^n
$$

**일대일함수.** $X$의 원소 $n$개에 $Y$의 서로 다른 원소를 하나씩 대응시켜야 하므로, 서로 다른 $m$개에서 $n$개를 택하여 일렬로 나열하는 순열의 수와 같습니다.

$$
{}_m\mathrm{P}_n = m(m-1)(m-2) \cdots (m-n+1)
$$

**일대일대응.** 일대일함수에서 $m = n$인 경우이므로 ${}_m\mathrm{P}_m = m!$입니다.

**상수함수.** $Y$의 원소 하나를 골라 $X$의 모든 원소를 대응시키면 되므로 ${}_m\mathrm{P}_1 = m$입니다.

**크기 순서가 정해진 함수.** $a < b$이면 $f(a) < f(b)$인 함수는, $Y$에서 서로 다른 $n$개를 택하면 작은 것부터 차례로 $X$의 원소에 대응시키는 방법이 하나뿐입니다. 따라서 서로 다른 $m$개에서 $n$개를 택하는 조합의 수 ${}_m\mathrm{C}_n$과 같습니다.
