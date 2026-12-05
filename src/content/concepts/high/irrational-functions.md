---
title: 무리함수
level: high
grade: 공통수학2
category: 함수와 그래프
summary: 근호 안에 문자가 있는 무리함수의 그래프는 y=√(ax)를 평행이동하여 그립니다. 근호 안이 0 이상이어야 하므로 정의역과 시작점을 먼저 찾습니다.
formula: '\begin{aligned}&y = \sqrt{a(x - p)} + q \ \ (a \neq 0) \\ &\sqrt{ax + b} = \sqrt{a\left(x + \frac{b}{a}\right)}\end{aligned}'
formulas:
  - name: 무리함수의 표준형
    tex: 'y = \sqrt{a(x - p)} + q'
    note: '$a \neq 0$'
  - name: 표준형으로 고치기
    tex: '\sqrt{ax + b} = \sqrt{a\left(x + \frac{b}{a}\right)}'
points:
  - '정의역이 없으면 **근호 안이 0 이상**이 되는 실수 전체'
  - '$y = \sqrt{ax}$: $a > 0$이면 정의역 $x \ge 0$, $a < 0$이면 $x \le 0$. 치역은 $y \ge 0$'
  - '$y = \sqrt{a(x-p)} + q$는 $y = \sqrt{ax}$를 $x$축 방향 $p$, $y$축 방향 $q$만큼 평행이동. 시작점 $(p, q)$'
  - '$y = \sqrt{ax}$ ($a > 0$)는 $y = \frac{1}{a}x^2$ ($x \ge 0$)의 역함수'
order: 2038
prerequisites: [high/inverse-functions, high/translation, middle/square-roots]
---

## 개념

근호 안에 문자를 포함한 식 중 유리식으로 나타낼 수 없는 식을 **무리식**이라 하고, $y = f(x)$에서 $f(x)$가 $x$에 대한 무리식인 함수를 **무리함수**라고 합니다.

무리식의 값이 실수가 되려면 **근호 안이 0 이상**이어야 합니다. 그래서 정의역이 따로 주어지지 않으면 근호 안을 0 이상으로 만드는 실수 전체를 정의역으로 합니다.

## 기본형 $y = \sqrt{ax}$ ($a \neq 0$)

**① $a > 0$일 때.** 정의역은 $\{x \mid x \ge 0\}$, 치역은 $\{y \mid y \ge 0\}$입니다. 원점에서 출발해 오른쪽 위로 점점 완만하게 올라갑니다.

**② $a < 0$일 때.** $ax \ge 0$이려면 $x \le 0$이므로 정의역은 $\{x \mid x \le 0\}$, 치역은 $\{y \mid y \ge 0\}$입니다. ①의 그래프를 $y$축에 대하여 대칭이동한 모양으로 왼쪽 위로 뻗습니다.

$y = -\sqrt{ax}$는 $y = \sqrt{ax}$를 $x$축에 대하여 대칭이동한 그래프로, 치역이 $\{y \mid y \le 0\}$입니다.

## 왜 그런 모양일까? (역함수와의 관계)

**1단계.** $a > 0$일 때 $y = \sqrt{ax}$를 $x$에 대하여 풀면, $y \ge 0$이고 양변을 제곱하여 $y^2 = ax$, 즉 $x = \dfrac{1}{a}y^2$입니다.

**2단계.** $x$와 $y$를 바꾸면 $y = \dfrac{1}{a}x^2$ ($x \ge 0$)입니다. 따라서 $y = \sqrt{ax}$는 이차함수 $y = \dfrac{1}{a}x^2$ ($x \ge 0$)의 역함수입니다.

**3단계.** 역함수의 그래프는 직선 $y = x$에 대하여 대칭이므로, $y = \sqrt{ax}$의 그래프는 포물선의 오른쪽 절반을 $y = x$에 대하여 뒤집은 모양입니다. 포물선이 점점 가파르게 올라가므로, 뒤집은 그래프는 점점 완만해집니다.

## 평행이동한 꼴

$y = \sqrt{a(x - p)} + q$는 $y = \sqrt{ax}$를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동한 그래프입니다. 시작점이 $(p, q)$로 옮겨집니다.

$y = \sqrt{ax + b} + c$ 꼴은 근호 안을 $a$로 묶어서 이 꼴로 바꿉니다.

$$
\sqrt{ax + b} = \sqrt{a\left(x + \frac{b}{a}\right)}
$$
