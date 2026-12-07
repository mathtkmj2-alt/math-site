---
title: 계승과 순열의 수
level: high
grade: 공통수학1
category: 경우의 수
summary: 1부터 n까지의 자연수를 모두 곱한 것을 n의 계승 n!이라고 합니다. 계승을 쓰면 순열의 수는 nPr = n!/(n−r)!이고, nPn = n!, nP0 = 1, 0! = 1로 정합니다.
formula: '\begin{aligned}&n! = n(n-1)\cdots 2 \times 1 \\ &{}_n\mathrm{P}_r = \frac{n!}{(n-r)!}\end{aligned}'
formulas:
  - name: 계승
    tex: 'n! = n(n-1)(n-2)\times\cdots\times 3 \times 2 \times 1'
  - name: 모두 나열하는 순열의 수
    tex: '{}_n\mathrm{P}_n = n!'
  - name: '$0!$과 ${}_n\mathrm{P}_0$'
    tex: '0! = 1,\quad {}_n\mathrm{P}_0 = 1'
    note: '이렇게 정함'
  - name: 계승으로 나타낸 순열의 수
    tex: '{}_n\mathrm{P}_r = \frac{n!}{(n-r)!}'
    note: '$0 \le r \le n$'
points:
  - '**$n$의 계승**: $1$부터 $n$까지의 자연수를 차례대로 곱한 것. 기호 $n!$'
  - '${}_n\mathrm{P}_n$은 서로 다른 $n$개를 모두 일렬로 나열하는 경우의 수'
  - '$0! = 1$, ${}_n\mathrm{P}_0 = 1$로 정하면 ${}_n\mathrm{P}_r = \dfrac{n!}{(n-r)!}$이 $r = 0$, $r = n$일 때도 성립'
order: 1306
prerequisites: [high/permutations]
---

## 개념

$1$부터 $n$까지의 자연수를 차례대로 곱한 것을 $n$의 **계승**이라 하고, 기호로 $n!$과 같이 나타냅니다.

$$
n! = n(n-1)(n-2)\times\cdots\times 3\times 2\times 1
$$

## 유도 과정

**${}_n\mathrm{P}_n = n!$.** $r = n$이면 $n$부터 $1$까지 $n$개의 자연수를 모두 곱하므로 ${}_n\mathrm{P}_n = n!$입니다.

**${}_n\mathrm{P}_r = \dfrac{n!}{(n-r)!}$.** $0 < r < n$일 때 ${}_n\mathrm{P}_r$의 분모와 분자에 $(n-r)!$을 곱하면

$$
\begin{aligned}
{}_n\mathrm{P}_r &= n(n-1)\cdots(n-r+1) \\
&= \frac{n(n-1)\cdots(n-r+1) \times (n-r)!}{(n-r)!} \\
&= \frac{n!}{(n-r)!}
\end{aligned}
$$

**$0! = 1$, ${}_n\mathrm{P}_0 = 1$로 정하는 이유.** ${}_n\mathrm{P}_0 = 1$로 정하면 $\dfrac{n!}{n!} = 1$이므로 위 식이 $r = 0$일 때도 성립합니다. 또 $0! = 1$로 정하면 ${}_n\mathrm{P}_n = \dfrac{n!}{0!} = n!$이므로 위 식이 $r = n$일 때도 성립합니다.
