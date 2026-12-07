---
title: 행렬의 덧셈과 뺄셈
level: high
grade: 공통수학1
category: 행렬
summary: 같은 꼴인 두 행렬의 합 A + B와 차 A − B는 대응하는 성분끼리 더하거나 뺀 행렬입니다. 행렬의 덧셈에 대하여 교환법칙과 결합법칙이 성립합니다.
formula: '\begin{aligned}&A + B = (a_{ij} + b_{ij}) \\ &A - B = (a_{ij} - b_{ij})\end{aligned}'
formulas:
  - name: 행렬의 덧셈
    tex: '\begin{aligned}&A + B \\ &= \begin{pmatrix} a_{11}+b_{11} & a_{12}+b_{12} \\ a_{21}+b_{21} & a_{22}+b_{22} \end{pmatrix}\end{aligned}'
  - name: 행렬의 뺄셈
    tex: '\begin{aligned}&A - B \\ &= \begin{pmatrix} a_{11}-b_{11} & a_{12}-b_{12} \\ a_{21}-b_{21} & a_{22}-b_{22} \end{pmatrix}\end{aligned}'
  - name: 덧셈의 교환법칙
    tex: 'A + B = B + A'
  - name: 덧셈의 결합법칙
    tex: '(A + B) + C = A + (B + C)'
    note: '그래서 괄호를 생략하여 $A + B + C$로 씀'
points:
  - '$A = \begin{pmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{pmatrix}$, $B = \begin{pmatrix} b_{11} & b_{12} \\ b_{21} & b_{22} \end{pmatrix}$'
  - '**합** $A + B$: 대응하는 각 성분의 합을 성분으로 하는 행렬'
  - '**차** $A - B$: $A$의 각 성분에서 대응하는 $B$의 성분을 뺀 값을 성분으로 하는 행렬'
  - '행렬의 덧셈과 뺄셈은 두 행렬이 **같은 꼴**일 때만 정의됨'
  - '교환법칙·결합법칙은 같은 꼴의 세 행렬 $A$, $B$, $C$에 대하여 성립'
order: 1354
prerequisites: [high/matrix-equality]
---

## 개념

같은 꼴인 두 행렬 $A$, $B$에 대하여

- $A$와 $B$의 대응하는 각 성분의 합을 성분으로 하는 행렬을 $A$와 $B$의 **합**이라 하고 $A + B$로 나타냅니다.
- $A$의 각 성분에서 이에 대응하는 $B$의 각 성분을 뺀 값을 성분으로 하는 행렬을 $A$에서 $B$를 뺀 **차**라 하고 $A - B$로 나타냅니다.

꼴이 다른 두 행렬은 대응하는 성분이 없으므로 더하거나 뺄 수 없습니다.

## 왜 교환법칙과 결합법칙이 성립할까?

행렬의 덧셈은 같은 위치의 성분끼리 수의 덧셈을 하는 것입니다. 수의 덧셈에서 $a + b = b + a$, $(a + b) + c = a + (b + c)$이므로 모든 위치의 성분에서

$$
\begin{aligned}
a_{ij} + b_{ij} &= b_{ij} + a_{ij} \\
(a_{ij} + b_{ij}) + c_{ij} &= a_{ij} + (b_{ij} + c_{ij})
\end{aligned}
$$

가 성립하고, 따라서 $A + B = B + A$, $(A + B) + C = A + (B + C)$입니다.
