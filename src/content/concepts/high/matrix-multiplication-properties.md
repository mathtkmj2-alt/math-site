---
title: 행렬의 곱셈의 성질
level: high
grade: 공통수학1
category: 행렬
summary: 행렬의 곱셈에서는 결합법칙과 분배법칙이 성립하지만 교환법칙은 성립하지 않습니다(AB ≠ BA). 그래서 수의 곱셈 공식이나 AB = O이면 A = O 또는 B = O 같은 성질이 행렬에서는 성립하지 않습니다.
formula: '\begin{aligned}&AB \neq BA \\ &(AB)C = A(BC) \\ &A(B+C) = AB + AC \\ &(A+B)C = AC + BC\end{aligned}'
formulas:
  - name: 교환법칙은 성립하지 않음
    tex: 'AB \neq BA'
    note: '일반적으로'
  - name: 곱셈의 결합법칙
    tex: '(AB)C = A(BC)'
    note: '그래서 괄호를 생략하여 $ABC$로 씀'
  - name: 분배법칙
    tex: '\begin{aligned}&A(B + C) = AB + AC \\ &(A + B)C = AC + BC\end{aligned}'
  - name: 실수배와 곱셈
    tex: 'k(AB) = (kA)B = A(kB)'
    note: '$k$는 실수'
  - name: 영행렬과의 곱
    tex: 'AO = OA = O'
    note: '$O$는 영행렬'
  - name: 두 행렬의 합의 제곱
    tex: '(A + B)^2 = A^2 + AB + BA + B^2'
    note: '$A^2 + 2AB + B^2$과 같지 않음'
  - name: 두 행렬의 차의 제곱
    tex: '(A - B)^2 = A^2 - AB - BA + B^2'
    note: '$A^2 - 2AB + B^2$과 같지 않음'
  - name: 합과 차의 곱
    tex: '\begin{aligned}&(A + B)(A - B) \\ &= A^2 - AB + BA - B^2\end{aligned}'
    note: '$A^2 - B^2$과 같지 않음'
  - name: 곱의 제곱
    tex: '(AB)^2 = ABAB'
    note: '$A^2B^2$과 같지 않음'
points:
  - '성질은 합과 곱이 정의되는 세 행렬 $A$, $B$, $C$에 대하여 성립'
  - '$AB = O$이어도 $A = O$ 또는 $B = O$라고 할 수 없음'
  - '$A \neq O$, $AB = AC$이어도 $B = C$라고 할 수 없음'
  - '교환법칙이 성립하지 않으므로 수의 지수법칙과 곱셈 공식은 그대로 쓸 수 없음. $AB = BA$일 때는 성립'
order: 1364
prerequisites: [high/matrix-powers]
---

## 왜 교환법칙이 성립하지 않을까?

$AB$는 $A$의 행과 $B$의 열을, $BA$는 $B$의 행과 $A$의 열을 짝 지으므로 일반적으로 결과가 다릅니다. 예를 들어

$$
\begin{aligned}
&\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix} \\
&\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}
\end{aligned}
$$

입니다. 꼴에 따라 $AB$는 정의되는데 $BA$는 정의되지 않기도 합니다.

## 수의 곱셈과 다른 점

**$AB = O$.** $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$, $B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$이면 $A \neq O$, $B \neq O$이지만 $AB = O$입니다.

**$AB = AC$.** 위의 $A$와 $C = O$에 대하여 $AB = AC = O$이지만 $B \neq C$입니다.

**곱셈 공식.** 분배법칙으로 전개하면

$$
\begin{aligned}
(A + B)^2 &= (A + B)(A + B) \\
&= A^2 + AB + BA + B^2
\end{aligned}
$$

이고, $AB$와 $BA$가 같지 않을 수 있으므로 $2AB$로 묶을 수 없습니다. 차의 제곱, 합과 차의 곱도 같은 방법으로 전개합니다. 또 $(AB)^2 = (AB)(AB) = ABAB$이고 가운데의 $BA$를 $AB$로 바꿀 수 없으므로 $A^2B^2$과 같지 않습니다.
