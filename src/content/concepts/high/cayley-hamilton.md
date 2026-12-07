---
title: 케일리-해밀턴의 정리
level: high
grade: 공통수학1
category: 행렬
summary: 이차정사각행렬 A = (a b; c d)에 대하여 A² − (a + d)A + (ad − bc)E = O가 성립합니다. 이를 케일리-해밀턴의 정리라고 합니다.
formula: 'A^2 - (a + d)A + (ad - bc)E = O'
formulas:
  - name: 케일리-해밀턴의 정리
    tex: 'A^2 - (a + d)A + (ad - bc)E = O'
    note: '$A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, $E$는 단위행렬, $O$는 영행렬'
points:
  - '이차정사각행렬 $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, $E = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$, $O = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$에 대하여 성립'
  - '역은 성립하지 않음: $A^2 - pA + qE = O$를 만족시키는 행렬 $A$가 하나로 정해지는 것은 아님 (예: $A^2 - 3A + 2E = O$는 $A = \begin{pmatrix} 1 & 2 \\ 0 & 2 \end{pmatrix}$와 $A = E$가 모두 만족)'
order: 1368
prerequisites: [high/identity-matrix]
---

## 유도 과정

$A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$에서 세 행렬을 각각 계산합니다.

$$
\begin{aligned}
A^2 &= \begin{pmatrix} a^2 + bc & ab + bd \\ ac + cd & bc + d^2 \end{pmatrix} \\
(a + d)A &= \begin{pmatrix} a^2 + ad & ab + bd \\ ac + cd & ad + d^2 \end{pmatrix} \\
(ad - bc)E &= \begin{pmatrix} ad - bc & 0 \\ 0 & ad - bc \end{pmatrix}
\end{aligned}
$$

$A^2 - (a + d)A$의 성분은 차례로 $bc - ad$, $0$, $0$, $bc - ad$이므로 여기에 $(ad - bc)E$를 더하면 모든 성분이 $0$이 됩니다. 따라서

$$
A^2 - (a + d)A + (ad - bc)E = O
$$

입니다.
