---
title: 조합의 수의 성질
level: high
grade: 공통수학1
category: 경우의 수
summary: n개에서 r개를 택하는 수는 남길 n−r개를 택하는 수와 같으므로 nCr = nCn−r이고, 특정한 하나를 포함하는지로 나누면 nCr = n−1Cr + n−1Cr−1입니다.
formula: '\begin{aligned}&{}_n\mathrm{C}_r = {}_n\mathrm{C}_{n-r} \\ &{}_n\mathrm{C}_r = {}_{n-1}\mathrm{C}_r + {}_{n-1}\mathrm{C}_{r-1}\end{aligned}'
formulas:
  - name: 택하지 않을 것을 정하는 조합
    tex: '{}_n\mathrm{C}_r = {}_n\mathrm{C}_{n-r}'
    note: '$0 \le r \le n$'
  - name: 특정한 것의 포함 여부로 나누는 조합
    tex: '{}_n\mathrm{C}_r = {}_{n-1}\mathrm{C}_r + {}_{n-1}\mathrm{C}_{r-1}'
    note: '$1 \le r < n$'
points:
  - '$r$개를 택하는 것은 택하지 않을 $n - r$개를 정하는 것과 같음'
  - '${}_{n-1}\mathrm{C}_r$: 특정한 대상 A를 포함하지 않는 경우 / ${}_{n-1}\mathrm{C}_{r-1}$: A를 포함하는 경우'
order: 1312
prerequisites: [high/combinations]
---

## 왜 그럴까?

**${}_n\mathrm{C}_r = {}_n\mathrm{C}_{n-r}$.** $n$개에서 택할 $r$개를 정하면 택하지 않을 $n - r$개가 저절로 정해지고, 그 반대도 마찬가지입니다. 식으로는

$$
\begin{aligned}
{}_n\mathrm{C}_{n-r} &= \frac{n!}{(n-r)!\,\{n-(n-r)\}!} \\
&= \frac{n!}{(n-r)!\,r!} = {}_n\mathrm{C}_r
\end{aligned}
$$

**${}_n\mathrm{C}_r = {}_{n-1}\mathrm{C}_r + {}_{n-1}\mathrm{C}_{r-1}$.** 특정한 대상 A를 기준으로 나눕니다.

- A를 포함하지 않는 경우: A를 뺀 $n - 1$개에서 $r$개 → ${}_{n-1}\mathrm{C}_r$
- A를 포함하는 경우: A를 먼저 택하고 나머지 $n - 1$개에서 $r - 1$개 → ${}_{n-1}\mathrm{C}_{r-1}$

두 경우는 동시에 일어나지 않으므로 합의 법칙에 의하여 더합니다.

식으로 확인하면, 두 분수의 분모를 $r!\,(n-r)!$로 통분하여

$$
\begin{aligned}
&{}_{n-1}\mathrm{C}_r + {}_{n-1}\mathrm{C}_{r-1} \\
&= \frac{(n-1)!}{r!\,(n-1-r)!} + \frac{(n-1)!}{(r-1)!\,(n-r)!} \\
&= \frac{(n-1)!\,(n-r)}{r!\,(n-r)!} + \frac{(n-1)!\,r}{r!\,(n-r)!} \\
&= \frac{(n-1)! \times n}{r!\,(n-r)!} = \frac{n!}{r!\,(n-r)!} = {}_n\mathrm{C}_r
\end{aligned}
$$
