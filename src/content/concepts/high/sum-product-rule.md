---
title: 합의 법칙과 곱의 법칙
level: high
grade: 공통수학1
category: 경우의 수
summary: 두 사건이 동시에 일어나지 않을 때 A 또는 B가 일어나는 경우의 수는 m + n(합의 법칙), 두 사건이 동시에(잇달아) 일어나는 경우의 수는 m × n(곱의 법칙)입니다.
formula: '\begin{aligned}&(A \text{ 또는 } B) = m + n \\ &(A, B \text{ 동시에}) = m \times n\end{aligned}'
formulas:
  - name: 합의 법칙
    tex: '(A \text{ 또는 } B\text{의 경우의 수}) = m + n'
    note: '$A$, $B$가 동시에 일어나지 않을 때'
  - name: 동시에 일어나는 경우가 있을 때
    tex: '(A \text{ 또는 } B\text{의 경우의 수}) = m + n - l'
    note: '$A$, $B$가 동시에 일어나는 경우의 수가 $l$일 때'
  - name: 곱의 법칙
    tex: '\begin{aligned}&(A, B\text{가 동시에 일어나는 경우}) \\ &= m \times n\end{aligned}'
    note: '$A$가 일어나는 $m$가지 각각에 대하여 $B$가 일어나는 경우가 $n$가지일 때'
figure: |
  size 240 170
  point CA -0.9 0 -
  point CB 0.9 0 -
  circle CA 1.6
  circle CB 1.6
  text -1.4 0 "m − l"
  text 0 0 "l"
  text 1.4 0 "n − l"
  text -2.2 1.5 "A"
  text 2.2 1.5 "B"
  caption A가 m가지, B가 n가지, 둘이 함께 일어나는 경우가 l가지
points:
  - '사건 $A$가 일어나는 경우의 수가 $m$, 사건 $B$가 일어나는 경우의 수가 $n$'
  - '**합의 법칙**: $A$, $B$가 **동시에 일어나지 않을 때** $A$ 또는 $B$가 일어나는 경우의 수는 $m + n$'
  - '**곱의 법칙**: $A$가 일어나는 $m$가지 **각각에 대하여** $B$가 $n$가지씩 일어나면 $A$, $B$가 동시에 일어나는 경우의 수는 $m \times n$'
  - '두 법칙 모두 세 개 이상의 사건에서도 성립'
order: 1302
prerequisites: [high/events-and-outcomes, middle/counting-sum-rule, middle/counting-product-rule]
---

## 개념

**합의 법칙**: 두 사건 $A$, $B$가 **동시에 일어나지 않을 때**, $A$, $B$가 일어나는 경우의 수가 각각 $m$, $n$이면 사건 $A$ 또는 사건 $B$가 일어나는 경우의 수는 $m + n$입니다.

두 사건이 동시에 일어나는 경우가 $l$가지 있으면, 그 $l$가지를 두 번 세었으므로 한 번 빼서 $m + n - l$입니다.

**곱의 법칙**: 사건 $A$가 일어나는 경우의 수가 $m$이고, 그 **각각에 대하여** 사건 $B$가 일어나는 경우의 수가 $n$이면 두 사건 $A$, $B$가 동시에 일어나는 경우의 수는 $m \times n$입니다.

두 법칙 모두 세 개 이상의 사건에 대해서도 성립합니다.

## 왜 그럴까?

**합의 법칙.** $A$의 경우 $m$개와 $B$의 경우 $n$개를 모으면 $m + n$개입니다. 두 사건이 동시에 일어나지 않으므로 겹쳐 세는 경우가 없습니다. 겹치는 경우가 $l$개이면 위 그림처럼 $(m - l) + l + (n - l) = m + n - l$입니다.

**곱의 법칙.** 수형도에서 첫 단계의 가지 $m$개 끝마다 다시 $n$개씩 가지가 갈라지므로 마지막 가지 끝의 개수는

$$
\underbrace{n + n + \cdots + n}_{m\text{개}} = m \times n
$$

입니다.
