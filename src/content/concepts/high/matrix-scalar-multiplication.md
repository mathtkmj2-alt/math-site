---
title: 행렬의 실수배
level: high
grade: 공통수학1
category: 행렬
summary: 실수 k에 대하여 행렬 A의 각 성분에 k를 곱한 행렬을 A의 k배 kA라고 합니다. 실수배에 대하여 결합법칙 (kl)A = k(lA)와 분배법칙 (k + l)A = kA + lA, k(A + B) = kA + kB가 성립합니다.
formula: '\begin{aligned}&kA = (ka_{ij}) \\ &(kl)A = k(lA) \\ &(k+l)A = kA + lA \\ &k(A+B) = kA + kB\end{aligned}'
formulas:
  - name: 행렬의 실수배
    tex: '\begin{aligned}&k\begin{pmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{pmatrix} \\ &= \begin{pmatrix} ka_{11} & ka_{12} \\ ka_{21} & ka_{22} \end{pmatrix}\end{aligned}'
  - name: '$1$, $-1$, $0$배와 영행렬의 실수배'
    tex: '\begin{aligned}&1 \times A = A,\quad (-1) \times A = -A \\ &0 \times A = O,\quad k \times O = O\end{aligned}'
    note: '$O$는 $A$와 같은 꼴인 영행렬'
  - name: 실수배의 결합법칙
    tex: '(kl)A = k(lA)'
  - name: 실수배의 분배법칙
    tex: '\begin{aligned}&(k + l)A = kA + lA \\ &k(A + B) = kA + kB\end{aligned}'
points:
  - '**$A$의 $k$배**: 임의의 실수 $k$에 대하여 행렬 $A$의 각 성분에 $k$를 곱한 수를 성분으로 하는 행렬. 기호 $kA$'
  - '실수배의 성질은 같은 꼴의 두 행렬 $A$, $B$와 실수 $k$, $l$에 대하여 성립'
order: 1358
prerequisites: [high/zero-matrix]
---

## 개념

임의의 실수 $k$에 대하여 행렬 $A$의 각 성분에 $k$를 곱한 수를 성분으로 하는 행렬을 $A$의 **$k$배**라 하고 $kA$로 나타냅니다.

## 왜 그럴까?

실수배는 성분마다 수의 곱셈을 하는 것이므로 수의 성질이 성분마다 그대로 성립합니다.

- $1 \times a_{ij} = a_{ij}$, $(-1) \times a_{ij} = -a_{ij}$, $0 \times a_{ij} = 0$, $k \times 0 = 0$에서 $1 \times A = A$, $(-1) \times A = -A$, $0 \times A = O$, $k \times O = O$입니다.
- $(kl)a_{ij} = k(la_{ij})$에서 $(kl)A = k(lA)$입니다.
- $(k + l)a_{ij} = ka_{ij} + la_{ij}$에서 $(k + l)A = kA + lA$입니다.
- $k(a_{ij} + b_{ij}) = ka_{ij} + kb_{ij}$에서 $k(A + B) = kA + kB$입니다.
