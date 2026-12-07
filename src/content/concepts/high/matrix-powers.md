---
title: 행렬의 거듭제곱
level: high
grade: 공통수학1
category: 행렬
summary: 정사각행렬 A를 거듭 곱한 것을 A², A³, …으로 나타내며, Aⁿ⁺¹ = AⁿA입니다. 자연수 m, n에 대하여 AᵐAⁿ = Aᵐ⁺ⁿ, (Aᵐ)ⁿ = Aᵐⁿ이 성립합니다.
formula: '\begin{aligned}&A^{n+1} = A^n A \\ &A^m A^n = A^{m+n},\quad (A^m)^n = A^{mn}\end{aligned}'
formulas:
  - name: 행렬의 거듭제곱
    tex: '\begin{aligned}&A^2 = AA,\quad A^3 = A^2A, \\ &A^4 = A^3A,\ \cdots,\ A^{n+1} = A^nA\end{aligned}'
  - name: 거듭제곱의 곱
    tex: 'A^m A^n = A^{m+n}'
    note: '$m$, $n$은 자연수'
  - name: 거듭제곱의 거듭제곱
    tex: '(A^m)^n = A^{mn}'
    note: '$m$, $n$은 자연수'
points:
  - '행렬의 거듭제곱은 **정사각행렬**에 대해서만 정의됨'
  - '$A$가 정사각행렬이고 $m$, $n$이 자연수일 때 성립'
order: 1362
prerequisites: [high/matrix-multiplication]
---

## 개념

정사각행렬 $A$에 대하여 $AA$를 $A^2$, $A^2A$를 $A^3$, …과 같이 나타내고, 일반적으로 $A^{n+1} = A^nA$입니다. 정사각행렬이 아니면 $AA$에서 앞 행렬의 열의 개수와 뒤 행렬의 행의 개수가 달라 곱할 수 없으므로 거듭제곱을 생각하지 않습니다.

## 왜 그럴까?

행렬의 곱셈은 결합법칙이 성립하므로 같은 행렬 $A$를 여러 번 곱할 때 괄호를 어디에 두어도 결과가 같습니다.

- $A^mA^n$은 $A$를 $m$번 곱한 것에 다시 $A$를 $n$번 곱한 것이므로 $A$를 $m + n$번 곱한 $A^{m+n}$입니다.
- $(A^m)^n$은 $A^m$을 $n$번 곱한 것이므로 $A$를 $mn$번 곱한 $A^{mn}$입니다.

같은 행렬끼리의 곱이므로 순서를 바꿀 필요가 없어, 수의 지수법칙과 같은 꼴이 성립합니다.
