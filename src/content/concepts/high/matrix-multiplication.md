---
title: 행렬의 곱셈
level: high
grade: 공통수학1
category: 행렬
summary: A의 열의 개수와 B의 행의 개수가 같을 때, A의 제i행과 B의 제j열의 성분을 차례대로 곱하여 더한 값을 (i, j) 성분으로 하는 행렬을 곱 AB라고 합니다. (m × n 행렬)(n × l 행렬)은 m × l 행렬입니다.
formula: '\begin{aligned}&\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} x & u \\ y & v \end{pmatrix} \\ &= \begin{pmatrix} ax+by & au+bv \\ cx+dy & cu+dv \end{pmatrix}\end{aligned}'
formulas:
  - name: 곱의 꼴
    tex: '(m \times n)(n \times l) = (m \times l)'
    note: '앞 행렬의 열의 개수와 뒤 행렬의 행의 개수가 같을 때만 곱이 정의됨'
  - name: '$(1 \times 2)(2 \times 1)$'
    tex: '\begin{pmatrix} a & b \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} ax+by \end{pmatrix}'
  - name: '$(1 \times 2)(2 \times 2)$'
    tex: '\begin{aligned}&\begin{pmatrix} a & b \end{pmatrix}\begin{pmatrix} x & u \\ y & v \end{pmatrix} \\ &= \begin{pmatrix} ax+by & au+bv \end{pmatrix}\end{aligned}'
  - name: '$(2 \times 1)(1 \times 2)$'
    tex: '\begin{pmatrix} a \\ b \end{pmatrix}\begin{pmatrix} x & y \end{pmatrix} = \begin{pmatrix} ax & ay \\ bx & by \end{pmatrix}'
  - name: '$(2 \times 2)(2 \times 1)$'
    tex: '\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} ax+by \\ cx+dy \end{pmatrix}'
  - name: '$(2 \times 2)(2 \times 2)$'
    tex: '\begin{aligned}&\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} x & u \\ y & v \end{pmatrix} \\ &= \begin{pmatrix} ax+by & au+bv \\ cx+dy & cu+dv \end{pmatrix}\end{aligned}'
points:
  - '**행렬의 곱** $AB$: $A$의 열의 개수와 $B$의 행의 개수가 같을 때, $A$의 제$i$행의 성분과 $B$의 제$j$열의 성분을 차례대로 곱하여 더한 값을 $(i, j)$ 성분으로 하는 행렬'
  - '$A$가 $m \times n$ 행렬, $B$가 $n \times l$ 행렬이면 $AB$는 $m \times l$ 행렬'
  - '$A$의 열의 개수와 $B$의 행의 개수가 다르면 $AB$는 정의되지 않음'
order: 1360
prerequisites: [high/matrix-scalar-multiplication]
---

## 개념

두 행렬 $A$, $B$에서 $A$의 열의 개수와 $B$의 행의 개수가 같을 때, $A$의 제$i$행의 성분과 $B$의 제$j$열의 성분을 차례대로 곱하여 더한 값을 $(i, j)$ 성분으로 하는 행렬을 $A$와 $B$의 **곱**이라 하고 $AB$로 나타냅니다.

$A$가 $m \times n$ 행렬, $B$가 $n \times l$ 행렬이면 $AB$는 $m \times l$ 행렬입니다. 행의 개수는 $A$에서, 열의 개수는 $B$에서 옵니다.

## 왜 열과 행의 개수가 같아야 할까?

$AB$의 $(i, j)$ 성분은 $A$의 제$i$행의 성분 $n$개와 $B$의 제$j$열의 성분을 하나씩 짝 지어 곱한 것의 합입니다.

$$
a_{i1}b_{1j} + a_{i2}b_{2j} + \cdots + a_{in}b_{nj}
$$

짝을 지으려면 $A$의 한 행에 있는 성분의 개수(곧 $A$의 열의 개수)와 $B$의 한 열에 있는 성분의 개수(곧 $B$의 행의 개수)가 같아야 합니다. 예를 들어 $1 \times 3$ 행렬과 $2 \times 1$ 행렬은 짝이 맞지 않으므로 곱할 수 없습니다.
