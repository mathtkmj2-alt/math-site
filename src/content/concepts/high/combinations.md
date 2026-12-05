---
title: 조합
level: high
grade: 공통수학1
category: 경우의 수
summary: 서로 다른 n개에서 순서를 생각하지 않고 r개를 택하는 것을 조합이라 합니다. 조합 하나를 나열하는 방법이 r!가지이므로 nCr = nPr / r!입니다.
formula: '\begin{aligned}&{}_n\mathrm{C}_r = \frac{{}_n\mathrm{P}_r}{r!} = \frac{n!}{r!(n-r)!} \\ &{}_n\mathrm{C}_r = {}_n\mathrm{C}_{n-r}\end{aligned}'
formulas:
  - name: 조합의 수
    tex: '{}_n\mathrm{C}_r = \frac{{}_n\mathrm{P}_r}{r!} = \frac{n!}{r!(n-r)!}'
  - name: 조합의 성질
    tex: '{}_n\mathrm{C}_r = {}_n\mathrm{C}_{n-r}'
    note: '$0 \le r \le n$'
points:
  - '**조합**: 서로 다른 $n$개에서 순서를 생각하지 않고 $r$개($0 < r \le n$)를 택하는 것'
  - '순열은 뽑은 뒤 줄을 세움, 조합은 뽑기만 함'
  - '${}_n\mathrm{C}_0 = 1$로 정함'
order: 1034
prerequisites: [high/permutations]
---

## 개념

서로 다른 $n$개에서 **순서를 생각하지 않고** $r$개($0 < r \le n$)를 택하는 것을 $n$개에서 $r$개를 택하는 **조합**이라 하고, 그 수를 기호로 ${}_n\mathrm{C}_r$라고 씁니다.

- 순열: 뽑은 뒤 **줄을 세움** (순서가 다르면 다른 경우)
- 조합: **뽑기만** 함 (구성이 같으면 같은 경우)

## 공식

$$
{}_n\mathrm{C}_r = \frac{{}_n\mathrm{P}_r}{r!} = \frac{n!}{r!\,(n-r)!}
$$

또 ${}_n\mathrm{C}_0 = 1$로 정하고, 다음이 성립합니다.

$$
{}_n\mathrm{C}_r = {}_n\mathrm{C}_{n-r} \quad (0 \le r \le n)
$$

## 유도 과정

**1단계. 작은 예로 관찰합니다.** 네 문자 $a, b, c, d$에서 $3$개를 택하는 조합은

$$
\{a,b,c\},\ \{a,b,d\},\ \{a,c,d\},\ \{b,c,d\}
$$

의 $4$가지입니다. 이 중 $\{a, b, c\}$ 하나를 일렬로 나열하면 $abc, acb, bac, bca, cab, cba$의 $3! = 6$가지 순열이 나옵니다.

**2단계. 순열을 두 단계로 셉니다.** $n$개에서 $r$개를 택해 나열하는 일은 다음 두 단계로 나눌 수 있습니다.

1. 먼저 $r$개를 고릅니다(순서 없이): ${}_n\mathrm{C}_r$가지
2. 고른 $r$개를 일렬로 나열합니다: $r!$가지

서로 다른 조합에서는 서로 다른 순열이 나오므로 같은 순열을 두 번 세지 않습니다.

**3단계. 곱의 법칙을 씁니다.**

$$
{}_n\mathrm{C}_r \times r! = {}_n\mathrm{P}_r
$$

1단계의 예에서도 $4 \times 6 = 24 = {}_4\mathrm{P}_3$입니다.

**4단계. ${}_n\mathrm{C}_r$에 대해 풉니다.** 양변을 $r!$로 나누고 ${}_n\mathrm{P}_r = \dfrac{n!}{(n-r)!}$을 넣으면

$$
{}_n\mathrm{C}_r = \frac{{}_n\mathrm{P}_r}{r!} = \frac{n!}{r!\,(n-r)!}
$$

$r = 0$을 넣으면 $\dfrac{n!}{0!\,n!} = 1$이므로 ${}_n\mathrm{C}_0 = 1$과도 맞습니다.

**5단계. ${}_n\mathrm{C}_r = {}_n\mathrm{C}_{n-r}$인 이유.** $n$개 중 **택할** $r$개를 정하는 것은 **남길** $n - r$개를 정하는 것과 같습니다. 식으로도 4단계의 분모 $r!\,(n-r)!$에서 $r$ 대신 $n - r$을 넣으면 $(n-r)!\,r!$로 같습니다.
