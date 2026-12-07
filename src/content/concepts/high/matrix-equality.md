---
title: 서로 같은 행렬
level: high
grade: 공통수학1
category: 행렬
summary: 행의 개수와 열의 개수가 각각 같은 두 행렬을 같은 꼴이라 하고, 같은 꼴이면서 대응하는 성분이 각각 같은 두 행렬을 서로 같다고 하여 A = B로 나타냅니다.
formula: '\begin{aligned}&A = B \\ &\iff a_{11} = b_{11},\ a_{12} = b_{12}, \\ &\quad\ \ a_{21} = b_{21},\ a_{22} = b_{22}\end{aligned}'
formulas:
  - name: 두 행렬이 서로 같을 조건
    tex: '\begin{aligned}&A = B \\ &\iff a_{11} = b_{11},\ a_{12} = b_{12}, \\ &\quad\ \ a_{21} = b_{21},\ a_{22} = b_{22}\end{aligned}'
    note: '$A = \begin{pmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{pmatrix}$, $B = \begin{pmatrix} b_{11} & b_{12} \\ b_{21} & b_{22} \end{pmatrix}$'
  - name: 같은 행렬의 추이성
    tex: 'A = B,\ B = C \implies A = C'
points:
  - '**같은 꼴의 행렬**: 행의 개수와 열의 개수가 각각 같은 두 행렬'
  - '**서로 같은 행렬**: 같은 꼴이고 대응하는 성분이 각각 같은 두 행렬. 기호 $A = B$'
  - '두 행렬 $A$, $B$가 서로 같지 않으면 $A \neq B$'
order: 1352
prerequisites: [high/matrices]
---

## 개념

두 행렬 $A$, $B$의 행의 개수와 열의 개수가 각각 같을 때, 두 행렬을 **같은 꼴**의 행렬이라고 합니다.

두 행렬 $A$, $B$가 같은 꼴이고 대응하는 성분이 각각 같을 때, 두 행렬 $A$, $B$는 **서로 같다**고 하고 $A = B$로 나타냅니다. 서로 같지 않으면 $A \neq B$로 나타냅니다.

꼴이 다른 두 행렬은 성분과 관계없이 서로 같지 않습니다. 또 $A = B$이고 $B = C$이면 대응하는 성분이 모두 같으므로 $A = C$입니다.
