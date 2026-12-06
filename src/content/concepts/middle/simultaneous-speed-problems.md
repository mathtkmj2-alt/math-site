---
title: 거리·속력·시간에 대한 연립방정식
level: middle
grade: 중2
category: 연립일차방정식
summary: 거리·속력·시간 문제는 (거리)=(속력)×(시간)을 이용해 거리에 대한 식과 시간에 대한 식으로 연립방정식을 세웁니다. 단위가 다르면 먼저 통일합니다.
formula: '\begin{aligned}&(\text{거리}) = (\text{속력}) \times (\text{시간}) \\ &(\text{시간}) = \frac{(\text{거리})}{(\text{속력})},\ (\text{속력}) = \frac{(\text{거리})}{(\text{시간})}\end{aligned}'
formulas:
  - name: 거리
    tex: '(\text{거리}) = (\text{속력}) \times (\text{시간})'
  - name: 시간
    tex: '(\text{시간}) = \dfrac{(\text{거리})}{(\text{속력})}'
  - name: 속력
    tex: '(\text{속력}) = \dfrac{(\text{거리})}{(\text{시간})}'
  - name: 연립방정식 세우기
    tex: '\begin{cases} (\text{거리에 대한 일차방정식}) \\ (\text{시간에 대한 일차방정식}) \end{cases}'
  - name: 단위 바꾸기
    tex: '\begin{aligned}&1\text{ km} = 1000\text{ m},\ 1\text{ m} = 100\text{ cm} \\ &1\text{시간} = 60\text{분},\ 1\text{분} = 60\text{초}\end{aligned}'
points:
  - '도중에 속력이 바뀌면 각 구간의 거리를 $x$, $y$로 놓고 거리의 합, 시간의 합으로 두 식을 세움'
  - '거리, 속력, 시간의 단위가 서로 다르면 방정식을 세우기 전에 **단위를 통일**'
order: 367
prerequisites: [middle/simultaneous-word-problems, middle/linear-equation-speed-work]
---

## 개념

속력이 다른 두 구간을 지나는 문제는 두 구간의 거리(또는 시간)를 $x$, $y$로 놓고,

- 전체 **거리**에 대한 식
- 전체 **시간**에 대한 식

두 개로 연립방정식을 세웁니다. 거리를 미지수로 놓으면 시간은 $\dfrac{(\text{거리})}{(\text{속력})}$로 나타냅니다.

## 풀이 과정

모두 $12$ km인 길을 처음에는 시속 $4$ km로 걷고, 나머지는 시속 $6$ km로 뛰어서 2시간 30분이 걸렸습니다. 걸은 거리를 $x$ km, 뛴 거리를 $y$ km라 하면, 2시간 30분 $= \dfrac{5}{2}$시간이므로

$$
\begin{cases}
x + y = 12 & (\text{거리}) \\
\dfrac{x}{4} + \dfrac{y}{6} = \dfrac{5}{2} & (\text{시간})
\end{cases}
$$

둘째 식의 양변에 $12$를 곱하면 $3x + 2y = 30$이고, 첫째 식×2를 빼면 $x = 6$, $y = 6$입니다. 확인하면 걸린 시간은 $\dfrac{6}{4} + \dfrac{6}{6} = \dfrac{5}{2}$(시간)입니다.
