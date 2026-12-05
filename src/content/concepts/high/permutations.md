---
title: 순열
level: high
grade: 공통수학1
category: 경우의 수
summary: 서로 다른 n개에서 r개를 택해 순서 있게 나열하는 것을 순열이라 하고, 그 수는 nPr = n(n−1)···(n−r+1)입니다. 자리를 하나씩 채우며 곱의 법칙을 쓰면 얻을 수 있습니다.
formula: '\begin{aligned}&{}_n\mathrm{P}_r = n(n-1)\cdots(n-r+1) \\ &{}_n\mathrm{P}_r = \frac{n!}{(n-r)!},\quad {}_n\mathrm{P}_n = n! \\ &0! = 1,\quad {}_n\mathrm{P}_0 = 1\end{aligned}'
formulas:
  - name: 순열의 수
    tex: '{}_n\mathrm{P}_r = n(n-1)\cdots(n-r+1)'
  - name: 순열의 수 (계승으로 나타내기)
    tex: '{}_n\mathrm{P}_r = \frac{n!}{(n-r)!}'
  - name: 모두 나열하는 경우의 수
    tex: '{}_n\mathrm{P}_n = n!'
  - name: '$0!$과 ${}_n\mathrm{P}_0$의 약속'
    tex: '0! = 1,\quad {}_n\mathrm{P}_0 = 1'
points:
  - '**순열**: 서로 다른 $n$개에서 $r$개($0 < r \le n$)를 택하여 일렬로 나열하는 것'
  - '**계승** $n! = n \times (n-1) \times \cdots \times 2 \times 1$'
order: 1032
prerequisites: [high/sum-product-rule]
---

## 개념

서로 다른 $n$개에서 $r$개($0 < r \le n$)를 택하여 **일렬로 나열**하는 것을 $n$개에서 $r$개를 택하는 **순열**이라 하고, 그 수를 기호로 ${}_n\mathrm{P}_r$라고 씁니다.

**계승**: $1$부터 $n$까지의 자연수를 모두 곱한 것을 $n$의 계승이라 하고 $n!$로 씁니다.

$$
n! = n \times (n-1) \times \cdots \times 2 \times 1
$$

## 공식

$$
{}_n\mathrm{P}_r = \underbrace{n(n-1)(n-2) \cdots (n-r+1)}_{r\text{개}}
$$

$$
{}_n\mathrm{P}_r = \frac{n!}{(n-r)!}, \qquad {}_n\mathrm{P}_n = n!
$$

또 $0! = 1$, ${}_n\mathrm{P}_0 = 1$로 정합니다.

## 유도 과정

**1단계. 자리를 만듭니다.** $r$개를 나열하는 것은 첫째 자리부터 $r$째 자리까지 $r$개의 자리를 차례로 채우는 것과 같습니다.

**2단계. 자리마다 가능한 경우를 셉니다.**

- 첫째 자리: $n$개 중 아무거나 → $n$가지
- 둘째 자리: 첫째 자리에 쓴 것을 뺀 $n - 1$가지
- 셋째 자리: 앞의 두 개를 뺀 $n - 2$가지
- $k$째 자리: 앞의 $k - 1$개를 뺀 $n - (k-1)$가지

앞에서 무엇을 골랐는지와 관계없이 각 자리의 경우의 수는 정해져 있습니다.

**3단계. 곱의 법칙을 씁니다.** 마지막 $r$째 자리는 $n - (r-1) = n - r + 1$가지이므로

$$
{}_n\mathrm{P}_r = n(n-1) \cdots (n-r+1)
$$

**4단계. 계승으로 나타냅니다.** 위 곱에 $(n-r)!$를 곱하면 $n$부터 $1$까지 빠짐없이 곱한 $n!$이 됩니다.

$$
{}_n\mathrm{P}_r \times (n-r)! = n!
$$

따라서 ${}_n\mathrm{P}_r = \dfrac{n!}{(n-r)!}$입니다.

**5단계. $0! = 1$로 정하는 이유.** $r = n$이면 3단계에서 ${}_n\mathrm{P}_n = n!$이고, 4단계의 식은 $\dfrac{n!}{0!}$이 됩니다. 두 결과가 같으려면 $0! = 1$이어야 합니다. 같은 이유로 ${}_n\mathrm{P}_0 = \dfrac{n!}{n!} = 1$입니다.
