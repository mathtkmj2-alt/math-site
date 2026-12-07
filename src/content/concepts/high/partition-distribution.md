---
title: 분할과 분배
level: high
grade: 공통수학1
category: 경우의 수
summary: 서로 다른 n개를 p개, q개, r개의 세 묶음으로 나누는 수는 nCp × n−pCq × rCr이고, 개수가 같은 묶음이 있으면 같은 묶음 수의 계승으로 나눕니다. 나눈 묶음을 나누어 주는 분배는 n!을 곱합니다.
formula: '\begin{aligned}&(\text{분할}) = {}_n\mathrm{C}_p \times {}_{n-p}\mathrm{C}_q \times {}_r\mathrm{C}_r \\ &(\text{분배}) = (\text{분할}) \times (\text{묶음 수})!\end{aligned}'
formulas:
  - name: 분할의 수 ($p$, $q$, $r$가 모두 다를 때)
    tex: '{}_n\mathrm{C}_p \times {}_{n-p}\mathrm{C}_q \times {}_r\mathrm{C}_r'
    note: '서로 다른 $n$개를 $p$개, $q$개, $r$개($p + q + r = n$)의 세 묶음으로 나눔'
  - name: 분할의 수 (두 수가 같을 때)
    tex: '{}_n\mathrm{C}_p \times {}_{n-p}\mathrm{C}_q \times {}_r\mathrm{C}_r \times \frac{1}{2!}'
    note: '$p$, $q$, $r$ 중 어느 두 수가 같을 때'
  - name: 분할의 수 (세 수가 모두 같을 때)
    tex: '{}_n\mathrm{C}_p \times {}_{n-p}\mathrm{C}_q \times {}_r\mathrm{C}_r \times \frac{1}{3!}'
    note: '$p = q = r$일 때'
  - name: 분배의 수
    tex: '(n\text{묶음으로 나누는 방법의 수}) \times n!'
    note: '$n$묶음으로 나누어 $n$명에게 나누어 줄 때'
points:
  - '**분할**: 서로 다른 여러 개의 물건을 몇 개의 묶음으로 나누는 것'
  - '**분배**: 분할된 묶음을 나누어 주는 것'
  - '개수가 같은 묶음이 $k$개 있으면 그 묶음끼리는 구별되지 않으므로 $k!$로 나눔'
order: 1316
prerequisites: [high/combinations]
---

## 개념

서로 다른 $n$개의 물건을 몇 개의 묶음으로 나누는 것을 **분할**, 분할된 묶음을 사람이나 장소에 나누어 주는 것을 **분배**라고 합니다.

서로 다른 $n$개를 $p$개, $q$개, $r$개($p + q + r = n$)의 세 묶음으로 나누는 방법의 수는

- $p$, $q$, $r$가 모두 다르면 ${}_n\mathrm{C}_p \times {}_{n-p}\mathrm{C}_q \times {}_r\mathrm{C}_r$
- 어느 두 수가 같으면 위의 수에 $\dfrac{1}{2!}$을 곱함
- 세 수가 모두 같으면 위의 수에 $\dfrac{1}{3!}$을 곱함

$n$묶음으로 나누어 $n$명에게 나누어 주는 방법의 수는 $(n\text{묶음으로 나누는 방법의 수}) \times n!$입니다.

## 왜 그럴까?

**분할.** 먼저 $n$개에서 $p$개를 택하고(${}_n\mathrm{C}_p$), 남은 $n - p$개에서 $q$개를 택하고(${}_{n-p}\mathrm{C}_q$), 남은 $r$개를 모두 택합니다(${}_r\mathrm{C}_r = 1$). 곱의 법칙으로 곱합니다.

**같은 개수의 묶음.** 개수가 같은 두 묶음은 이름이 없어 서로 구별되지 않습니다. 그런데 위의 방법은 같은 두 묶음을 '먼저 택한 것'과 '나중에 택한 것'으로 구별해서 세므로, 같은 분할을 $2!$번씩 세었습니다. 그래서 $2!$로 나눕니다. 세 묶음이 모두 같으면 $3!$번씩 세었으므로 $3!$로 나눕니다.

**분배.** 나눈 $n$개의 묶음은 서로 다르므로, 이를 $n$명에게 하나씩 나누어 주는 방법은 $n$개를 일렬로 나열하는 수 $n!$과 같습니다.
