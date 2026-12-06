---
title: 일차함수의 그래프의 평행과 일치
level: middle
grade: 중2
category: 일차함수
summary: 기울기가 같은 두 일차함수의 그래프는 y절편이 다르면 평행하고, y절편도 같으면 일치합니다. 거꾸로 서로 평행한 두 일차함수의 그래프는 기울기가 같습니다.
formula: '\begin{aligned}&a = c,\ b \neq d \Rightarrow \text{평행} \\ &a = c,\ b = d \Rightarrow \text{일치}\end{aligned}'
formulas:
  - name: 평행
    tex: 'a = c,\ b \neq d'
    note: '두 일차함수 $y = ax + b$, $y = cx + d$의 그래프에서 기울기가 같고 $y$절편이 다름'
  - name: 일치
    tex: 'a = c,\ b = d'
    note: '기울기와 $y$절편이 모두 같음'
points:
  - '기울기가 같은 두 일차함수의 그래프는 서로 **평행**하거나 **일치**함'
  - '기울기가 같고 $y$절편이 다르면 서로 평행, 기울기가 같고 $y$절편이 같으면 일치'
  - '서로 평행한 두 일차함수의 그래프의 기울기는 같음'
  - '기울기가 다른 두 일차함수의 그래프는 한 점에서 만남'
order: 386
prerequisites: [middle/linear-function-translation, middle/linear-function-slope]
figure: |
  size 260 220
  axes -3.4 3.4 -2.6 3.6
  point A1 -3.4 0.3 -
  point A2 2.6 3.3 -
  text -2.3 1.7 "y=½x+2"
  seg A1-A2
  point B1 -2.8 -2.4 -
  point B2 3.4 0.7 -
  text 2.6 -1.1 "y=½x−1"
  seg B1-B2
  point P 0 2 nw dot "2"
  point Q 0 -1 se dot "−1"
  point M1 1 2.5 -
  point M2 2 3 -
  point M3 1 -0.5 -
  point M4 2 0 -
  para M1-M2 M3-M4
---

## 개념

두 일차함수 $y = ax + b$, $y = cx + d$의 그래프에서

- $a = c$, $b \neq d$이면 서로 **평행**합니다.
- $a = c$, $b = d$이면 두 식이 같으므로 **일치**합니다.

위 그림의 두 직선은 기울기가 $\dfrac{1}{2}$로 같고 $y$절편이 $2$와 $-1$로 다르므로 평행합니다.

## 왜 그럴까?

기울기가 같으면 두 그래프는 모두 같은 $y = ax$의 그래프를 $y$축의 방향으로 각각 $b$, $d$만큼 [평행이동](../linear-function-translation/)한 것입니다. 같은 직선을 위아래로만 옮긴 것이므로 $b \neq d$이면 서로 만나지 않는 평행한 직선이 되고, $b = d$이면 같은 직선이 됩니다.

거꾸로 기울기가 다르면 한쪽이 다른 쪽보다 더 가파르므로 두 직선은 어딘가에서 만나고, 평행하지 않습니다. 그래서 서로 평행한 두 그래프는 기울기가 같습니다.
