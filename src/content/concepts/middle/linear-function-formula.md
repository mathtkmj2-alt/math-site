---
title: 일차함수의 식 구하기
level: middle
grade: 중2
category: 일차함수
summary: 일차함수 y = ax + b의 식은 기울기와 y절편으로 정해집니다. 기울기와 y절편, 기울기와 한 점, 서로 다른 두 점, x절편과 y절편이 주어질 때 식을 구하는 방법을 정리합니다.
formula: '\begin{aligned}&a = \dfrac{y_2 - y_1}{x_2 - x_1} \\ &y_1 = a x_1 + b \text{에서 } b \text{를 구함}\end{aligned}'
formulas:
  - name: '기울기 $a$, $y$절편 $b$'
    tex: 'y = ax + b'
  - name: '기울기 $a$, 점 $(x_1, y_1)$'
    tex: 'y_1 = a x_1 + b'
    note: '$y = ax + b$에 대입하여 $b$를 구함'
  - name: '두 점 $(x_1, y_1)$, $(x_2, y_2)$'
    tex: 'a = \dfrac{y_2 - y_1}{x_2 - x_1}'
    note: '$x_1 \neq x_2$. 기울기를 구한 뒤 한 점을 대입하여 $b$를 구함'
  - name: '$x$절편 $m$, $y$절편 $n$'
    tex: 'y = -\dfrac{n}{m}x + n'
    note: '두 점 $(m, 0)$, $(0, n)$을 지나는 직선'
figure: |
  size 260 220
  axes -1 5.5 -1 4.5
  point P 1 1.5 - dot
  text 0.7 2.05 "(x₁, y₁)"
  point Q 4 3.5 - dot
  text 3.1 3.95 "(x₂, y₂)"
  point R 4 1.5 -
  point L0 -0.5 0.5 -
  point L1 5 4.17 -
  seg L0-L1
  dash P-R R-Q
  label P-R "x₂ − x₁"
  text 4.75 2.5 "y₂ − y₁"
  caption 두 점을 지나는 직선의 기울기
points:
  - '**기울기와 $y$절편**: $y = ax + b$에 바로 넣음'
  - '**기울기와 한 점**: $y = ax + b$로 놓고, 점의 좌표를 대입하여 $b$를 구함'
  - '**서로 다른 두 점** (방법 1): 기울기 $a$를 구한 뒤 한 점의 좌표를 대입하여 $b$를 구함'
  - '**서로 다른 두 점** (방법 2): $y = ax + b$에 두 점의 좌표를 각각 대입한 두 식을 연립하여 $a$, $b$를 구함'
  - '**$x$절편과 $y$절편**: 두 점 $(m, 0)$, $(0, n)$을 지나는 직선과 같음'
order: 387
prerequisites: [middle/linear-function-slope, middle/linear-function-intercepts]
---

## 개념

일차함수 $y = ax + b$는 기울기 $a$와 $y$절편 $b$만 알면 식이 정해집니다. 그래서 어떤 조건이 주어지든 $a$와 $b$를 구하는 것이 목표입니다.

점 $(x_1, y_1)$이 그래프 위에 있다는 것은 $x = x_1$일 때 $y = y_1$이라는 뜻이므로, 그 좌표를 식에 대입하면 등식 $y_1 = a x_1 + b$가 성립합니다.

## 두 점이 주어질 때 기울기

기울기는 $x$의 값의 증가량에 대한 $y$의 값의 증가량의 비율이므로, 두 점 $(x_1, y_1)$, $(x_2, y_2)$ 사이에서

$$
\begin{aligned}
a &= \frac{(y\text{의 값의 증가량})}{(x\text{의 값의 증가량})} \\
&= \frac{y_2 - y_1}{x_2 - x_1}
\end{aligned}
$$

입니다. 두 점의 순서를 바꾸어 계산해도 분자와 분모의 부호가 함께 바뀌므로 값은 같습니다.

## $x$절편과 $y$절편이 주어질 때

$x$절편이 $m$, $y$절편이 $n$이면 직선은 두 점 $(m, 0)$, $(0, n)$을 지나므로

$$
\begin{aligned}
(\text{기울기}) &= \frac{n - 0}{0 - m} = -\frac{n}{m} \\
y &= -\frac{n}{m}x + n
\end{aligned}
$$
