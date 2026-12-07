---
title: 조합
level: high
grade: 공통수학1
category: 경우의 수
summary: 서로 다른 n개에서 순서를 생각하지 않고 r개를 택하는 것을 조합이라 하고, 그 수를 nCr로 나타냅니다. nCr = nPr / r! = n! / (r!(n−r)!)입니다.
formula: '{}_n\mathrm{C}_r = \frac{{}_n\mathrm{P}_r}{r!} = \frac{n!}{r!\,(n-r)!}'
formulas:
  - name: 조합의 수
    tex: '{}_n\mathrm{C}_r = \frac{{}_n\mathrm{P}_r}{r!} = \frac{n!}{r!\,(n-r)!}'
    note: '$0 \le r \le n$'
  - name: 순열의 수와 조합의 수의 관계
    tex: '{}_n\mathrm{P}_r = {}_n\mathrm{C}_r \times r!'
    note: '$(\text{순열의 수}) = (\text{조합의 수}) \times (\text{일렬로 나열하는 방법의 수})$'
  - name: '${}_n\mathrm{C}_0$'
    tex: '{}_n\mathrm{C}_0 = 1'
    note: '이렇게 정함'
points:
  - '**조합**: 서로 다른 $n$개에서 **순서를 생각하지 않고** $r$개($0 < r \le n$)를 택하는 것. 그 수를 기호 ${}_n\mathrm{C}_r$로 나타냄'
  - '${}_n\mathrm{C}_r$에서 $n$은 서로 다른 것의 개수, $r$은 택하는 것의 개수'
  - '순열은 순서를 생각하여 택하는 것, 조합은 순서를 생각하지 않고 택하는 것'
order: 1310
prerequisites: [high/factorial, middle/representative-count]
---

## 개념

서로 다른 $n$개에서 순서를 생각하지 않고 $r$개($0 < r \le n$)를 택하는 것을 $n$개에서 $r$개를 택하는 **조합**이라 하고, 이 조합의 수를 기호로 ${}_n\mathrm{C}_r$와 같이 나타냅니다.

$$
{}_n\mathrm{C}_r = \frac{{}_n\mathrm{P}_r}{r!} = \frac{n!}{r!\,(n-r)!} \quad (0 \le r \le n)
$$

## 유도 과정

$n$개에서 $r$개를 택하여 일렬로 나열하는 일(순열)은 두 단계로 나눌 수 있습니다.

1. 순서를 생각하지 않고 $r$개를 택합니다: ${}_n\mathrm{C}_r$가지
2. 택한 $r$개를 일렬로 나열합니다: $r!$가지

곱의 법칙에 의하여 ${}_n\mathrm{C}_r \times r! = {}_n\mathrm{P}_r$이므로

$$
{}_n\mathrm{C}_r = \frac{{}_n\mathrm{P}_r}{r!} = \frac{n!}{r!\,(n-r)!}
$$

입니다. ${}_n\mathrm{C}_0 = 1$로 정하면 $0! = 1$이므로 이 식은 $r = 0$일 때도 성립합니다.
