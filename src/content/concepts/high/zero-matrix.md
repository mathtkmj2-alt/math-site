---
title: 영행렬과 −A
level: high
grade: 공통수학1
category: 행렬
summary: 모든 성분이 0인 행렬을 영행렬 O라 하고, A의 모든 성분의 부호를 바꾼 행렬을 −A라고 합니다. A + O = A, A + (−A) = O, A + (−B) = A − B가 성립합니다.
formula: '\begin{aligned}&A + O = O + A = A \\ &A + (-A) = (-A) + A = O \\ &A + (-B) = A - B\end{aligned}'
formulas:
  - name: 영행렬
    tex: 'O = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}'
    note: '$2 \times 2$ 영행렬. 꼴마다 영행렬이 있음'
  - name: 영행렬의 덧셈
    tex: 'A + O = O + A = A'
    note: '$O$는 $A$와 같은 꼴인 영행렬'
  - name: '$-A$'
    tex: '-\begin{pmatrix} a & b \\ c & d \end{pmatrix} = \begin{pmatrix} -a & -b \\ -c & -d \end{pmatrix}'
  - name: '$A$와 $-A$의 합'
    tex: 'A + (-A) = (-A) + A = O'
  - name: '$-B$를 더하는 것과 뺄셈'
    tex: 'A + (-B) = A - B'
    note: '$A$, $B$는 같은 꼴'
points:
  - '**영행렬**: 모든 성분이 $0$인 행렬. 기호 $O$'
  - '$\begin{pmatrix} 0 \\ 0 \end{pmatrix}$, $\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$, $\begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$은 각각 $2 \times 1$, $2 \times 2$, $2 \times 3$ 영행렬'
  - '**$-A$**: 행렬 $A$의 모든 성분의 부호를 바꾼 것을 성분으로 하는 행렬'
order: 1356
prerequisites: [high/matrix-addition]
---

## 개념

- 행렬의 모든 성분이 $0$인 행렬을 **영행렬**이라 하고 기호 $O$로 나타냅니다. 영행렬은 꼴마다 하나씩 있습니다.
- 행렬 $A$의 모든 성분의 부호를 바꾼 것을 성분으로 하는 행렬을 $-A$로 나타냅니다.

## 왜 그럴까?

- $A + O$의 각 성분은 $a_{ij} + 0 = a_{ij}$이므로 $A + O = O + A = A$입니다. 영행렬은 수의 덧셈에서 $0$과 같은 역할을 합니다.
- $A + (-A)$의 각 성분은 $a_{ij} + (-a_{ij}) = 0$이므로 $A + (-A) = (-A) + A = O$입니다.
- $A + (-B)$의 각 성분은 $a_{ij} + (-b_{ij}) = a_{ij} - b_{ij}$이므로 $A + (-B) = A - B$입니다.
