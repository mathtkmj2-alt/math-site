---
title: 순열
level: high
grade: 공통수학1
category: 경우의 수
summary: 서로 다른 n개에서 r개를 택하여 일렬로 나열하는 것을 순열이라 하고, 그 수를 nPr로 나타냅니다. nPr은 n부터 1씩 작아지는 자연수 r개의 곱입니다.
formula: '{}_n\mathrm{P}_r = \underbrace{n(n-1)(n-2)\cdots(n-r+1)}_{r\text{개}}'
formulas:
  - name: 순열의 수
    tex: '{}_n\mathrm{P}_r = \underbrace{n(n-1)(n-2)\cdots(n-r+1)}_{r\text{개}}'
    note: '$0 < r \le n$. $n$부터 $1$씩 작아지는 자연수 $r$개의 곱'
points:
  - '**순열**: 서로 다른 $n$개에서 $r$개($0 < r \le n$)를 택하여 **일렬로 나열**하는 것. 그 수를 기호 ${}_n\mathrm{P}_r$로 나타냄'
  - '${}_n\mathrm{P}_r$에서 $n$은 서로 다른 것의 개수, $r$은 택하는 것의 개수'
order: 1304
prerequisites: [high/sum-product-rule, middle/line-up-count]
---

## 개념

서로 다른 $n$개에서 $r$개($0 < r \le n$)를 택하여 일렬로 나열하는 것을 $n$개에서 $r$개를 택하는 **순열**이라 하고, 이 순열의 수를 기호로 ${}_n\mathrm{P}_r$와 같이 나타냅니다.

$$
{}_n\mathrm{P}_r = n(n-1)(n-2)\cdots(n-r+1)
$$

## 유도 과정

$r$개를 나열하는 것은 첫 번째부터 $r$번째까지 $r$개의 자리를 차례로 채우는 것과 같습니다.

- 첫 번째 자리: $n$개 중 하나 → $n$가지
- 두 번째 자리: 첫 번째에 놓은 것을 뺀 $n - 1$가지
- 세 번째 자리: 앞의 두 개를 뺀 $n - 2$가지
- $r$번째 자리: 앞의 $r - 1$개를 뺀 $n - (r - 1) = n - r + 1$가지

앞에서 무엇을 골랐든 각 자리의 가짓수는 정해져 있으므로 곱의 법칙에 의하여

$$
{}_n\mathrm{P}_r = n(n-1)(n-2)\cdots(n-r+1)
$$

입니다.
