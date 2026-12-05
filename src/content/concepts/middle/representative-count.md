---
title: 대표를 뽑는 경우의 수
level: middle
grade: 중2
category: 확률
summary: 'n명 중 자격이 다른 대표 2명(회장, 부회장)은 n×(n−1)가지, 자격이 같은 대표 2명은 순서가 없으므로 n×(n−1)÷2가지입니다. 3명이면 n×(n−1)×(n−2), 자격이 같을 때는 이를 6으로 나눕니다.'
formula: '\begin{aligned}&\text{자격이 다른 2명: } n(n-1) \\ &\text{자격이 같은 2명: } \dfrac{n(n-1)}{2 \times 1}\end{aligned}'
formulas:
  - name: 자격이 다른 대표 2명
    tex: 'n \times (n-1)'
    note: '회장 1명, 부회장 1명처럼 뽑는 **순서와 관계가 있을 때**'
  - name: 자격이 다른 대표 3명
    tex: 'n \times (n-1) \times (n-2)'
  - name: 자격이 같은 대표 2명
    tex: '\dfrac{n \times (n-1)}{2 \times 1}'
    note: '대표 2명, 청소 당번 2명처럼 **순서와 관계가 없을 때**'
  - name: 자격이 같은 대표 3명
    tex: '\dfrac{n \times (n-1) \times (n-2)}{3 \times 2 \times 1}'
  - name: 선분의 개수 (점 n개)
    tex: '\dfrac{n \times (n-1)}{2 \times 1}'
    note: '어느 세 점도 한 직선 위에 있지 않을 때'
  - name: 삼각형의 개수 (점 n개)
    tex: '\dfrac{n \times (n-1) \times (n-2)}{3 \times 2 \times 1}'
    note: '어느 세 점도 한 직선 위에 있지 않을 때'
points:
  - '자격이 다른 대표 뽑기 = $n$명 중 그 인원만큼 뽑아 **한 줄로 세우기**와 같음'
  - '자격이 같으면 (A, B)와 (B, A)가 같은 경우 → 2명이면 $2 \times 1 = 2$로, 3명이면 $3 \times 2 \times 1 = 6$으로 나눔'
  - '예: 5명 중 회장·부회장 $5 \times 4 = 20$, 5명 중 대표 2명 $\dfrac{5 \times 4}{2} = 10$, 5명 중 대표 3명 $\dfrac{5 \times 4 \times 3}{6} = 10$'
  - '$n$명이 서로 한 번씩 **악수**하는 횟수, $n$팀이 서로 한 번씩 **경기**하는 수도 자격이 같은 2명 뽑기와 같음'
  - '회장 1명 + 부회장 2명처럼 섞이면 회장을 먼저 뽑고, 남은 사람 중 자격이 같은 2명을 뽑아 **곱함**'
order: 262
figure: |
  caption 점 5개: 선분 5×4÷2 = 10개, 삼각형 5×4×3÷6 = 10개 (색칠한 것은 그중 하나)
  size 220 210
  point A 0 3 n dot
  point B -2.853 0.927 w dot
  point C -1.763 -2.427 sw dot
  point D 1.763 -2.427 se dot
  point E 2.853 0.927 e dot
  fill A-C-D 1
  seg A-B A-C A-D A-E B-C B-D B-E C-D C-E D-E
prerequisites: [middle/line-up-count]
---

## 공식

| | 자격이 다를 때 (순서 있음) | 자격이 같을 때 (순서 없음) |
|---|---|---|
| 대표 2명 | $n \times (n-1)$ | $\dfrac{n \times (n-1)}{2 \times 1}$ |
| 대표 3명 | $n \times (n-1) \times (n-2)$ | $\dfrac{n \times (n-1) \times (n-2)}{3 \times 2 \times 1}$ |

## 왜 그럴까?

**1단계. 자격이 다른 대표** 회장을 먼저 $n$가지, 남은 사람 중 부회장을 $n-1$가지로 뽑으므로 $n \times (n-1)$입니다. $n$명 중 2명을 뽑아 [한 줄로 세우는 경우의 수](../line-up-count/)와 같습니다.

**2단계. 자격이 같은 대표 2명** 대표 2명은 갑·을을 뽑든 을·갑을 뽑든 같은 결과입니다. 1단계에서는 같은 두 사람이 $2 \times 1 = 2$번씩(뽑힌 2명을 한 줄로 세우는 수) 세어졌으므로 2로 나눕니다.

$$
\frac{n \times (n-1)}{2 \times 1}
$$

**3단계. 자격이 같은 대표 3명** 같은 세 사람이 $3 \times 2 \times 1 = 6$번씩 세어졌으므로 6으로 나눕니다.

$$
\frac{n \times (n-1) \times (n-2)}{3 \times 2 \times 1}
$$

## 선분과 삼각형의 개수

어느 세 점도 한 직선 위에 있지 않은 점 $n$개가 있을 때, 선분 $PQ$와 선분 $QP$는 같으므로 선분의 개수는 **자격이 같은 2명 뽑기**와 같습니다. 점 5개이면 $\dfrac{5 \times 4}{2} = 10$개입니다.

```figure
caption 원 위의 점 5개를 두 개씩 이은 선분 10개
size 220 210
point A 0 3 n dot
point B -2.853 0.927 w dot
point C -1.763 -2.427 sw dot
point D 1.763 -2.427 se dot
point E 2.853 0.927 e dot
point O 0 0 -
circle O 3 dash
seg A-B A-C A-D A-E B-C B-D B-E C-D C-E D-E
```

세 점을 고르면 삼각형이 하나 생기고 고르는 순서는 상관없으므로, 삼각형의 개수는 **자격이 같은 3명 뽑기**와 같습니다. 점 5개이면 $\dfrac{5 \times 4 \times 3}{3 \times 2 \times 1} = 10$개입니다.

```figure
caption 세 점 A, C, D를 고르면 삼각형 하나
size 220 210
point A 0 3 n dot
point B -2.853 0.927 w dot
point C -1.763 -2.427 sw dot
point D 1.763 -2.427 se dot
point E 2.853 0.927 e dot
point O 0 0 -
circle O 3 dash
fill A-C-D 1
poly A-C-D
```

> 참고: 세 점이 한 직선 위에 있으면 그 세 점으로는 삼각형이 생기지 않습니다.

## 악수와 경기 수

$n$명이 서로 한 번씩 악수하는 횟수, $n$팀이 서로 한 번씩 경기하는 리그전의 경기 수는 모두 순서 없이 2명(2팀)을 고르는 것이므로 $\dfrac{n \times (n-1)}{2}$입니다.
