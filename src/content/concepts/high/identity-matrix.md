---
title: 단위행렬
level: high
grade: 공통수학1
category: 행렬
summary: n차 정사각행렬 중 왼쪽 위에서 오른쪽 아래로 가는 대각선의 성분이 모두 1이고 나머지 성분이 모두 0인 행렬을 단위행렬 E라고 합니다. AE = EA = A, Eⁿ = E가 성립합니다.
formula: '\begin{aligned}&AE = EA = A \\ &E^n = E\end{aligned}'
formulas:
  - name: 이차단위행렬
    tex: 'E = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}'
  - name: 삼차단위행렬
    tex: 'E = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}'
  - name: 단위행렬과의 곱
    tex: 'AE = EA = A'
    note: '$A$는 $n$차 정사각행렬, $E$는 $n$차 단위행렬'
  - name: 단위행렬의 거듭제곱
    tex: 'E^2 = E,\ E^3 = E,\ \cdots,\ E^n = E'
    note: '$n$은 자연수'
  - name: 단위행렬을 포함한 곱셈 공식
    tex: '\begin{aligned}&(A + E)^2 = A^2 + 2A + E \\ &(A - E)^2 = A^2 - 2A + E \\ &(A + E)(A - E) = A^2 - E\end{aligned}'
points:
  - '**$n$차 단위행렬**: $n$차 정사각행렬 중 $a_{11} = a_{22} = \cdots = a_{nn} = 1$이고 나머지 성분은 모두 $0$인 행렬. 기호 $E$'
  - '일차단위행렬은 $(1)$'
  - '단위행렬은 정사각행렬에 대해서만 정의됨'
order: 1366
prerequisites: [high/matrix-multiplication-properties]
---

## 개념

$n$차 정사각행렬 중에서 $a_{11} = a_{22} = a_{33} = \cdots = a_{nn} = 1$이고 그 밖의 성분은 모두 $0$인 행렬을 **$n$차 단위행렬**이라 하고 기호 $E$로 나타냅니다.

## 왜 그럴까?

**$AE = EA = A$.** $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$이면

$$
\begin{aligned}
AE &= \begin{pmatrix} a \cdot 1 + b \cdot 0 & a \cdot 0 + b \cdot 1 \\ c \cdot 1 + d \cdot 0 & c \cdot 0 + d \cdot 1 \end{pmatrix} = A
\end{aligned}
$$

이고, 같은 방법으로 $EA = A$입니다. $n$차에서도 같습니다.

**$E^n = E$.** 위 성질에서 $A = E$로 놓으면 $E^2 = EE = E$이고, $E^3 = E^2E = EE = E$입니다. 이를 반복하면 $E^n = E$입니다.

**곱셈 공식.** $AE = EA = A$이므로 $A$와 $E$는 곱하는 순서를 바꿀 수 있습니다. 따라서

$$
\begin{aligned}
(A + E)^2 &= A^2 + AE + EA + E^2 \\
&= A^2 + 2A + E
\end{aligned}
$$

이고, 같은 방법으로 $(A - E)^2 = A^2 - 2A + E$, $(A + E)(A - E) = A^2 - E$입니다.
