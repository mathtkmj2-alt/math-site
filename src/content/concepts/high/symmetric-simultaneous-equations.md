---
title: 대칭식인 연립방정식
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 두 방정식이 모두 x, y에 대한 대칭식인 연립방정식은 x+y=a, xy=b로 놓아 a, b를 구한 뒤, x, y를 이차방정식 t²−at+b=0의 두 근으로 구합니다.
formula: '\begin{aligned}&x + y = a,\ xy = b \\ &\Rightarrow x, y\text{는 } t^2 - at + b = 0\text{의 두 근}\end{aligned}'
formulas:
  - name: 대칭식의 치환
    tex: 'x + y = a, \quad xy = b'
  - name: 제곱의 합
    tex: 'x^2 + y^2 = (x + y)^2 - 2xy = a^2 - 2b'
  - name: '$x$, $y$를 두 근으로 하는 이차방정식'
    tex: 't^2 - at + b = 0'
points:
  - '**대칭식**: $x$와 $y$를 서로 바꾸어도 원래 식과 같아지는 식. 예) $x + y$, $xy$, $x^2 + y^2$, $x^2 - xy + y^2$'
  - '**풀이 순서**: (i) $x + y = a$, $xy = b$로 놓아 $a$, $b$에 대한 연립방정식으로 변형 (ii) $a$, $b$의 값을 구함 (iii) $x$, $y$는 $t$에 대한 이차방정식 $t^2 - at + b = 0$의 두 근'
  - '$t^2 - at + b = 0$의 두 근이 $t_1$, $t_2$이면 해는 $x = t_1, y = t_2$ 또는 $x = t_2, y = t_1$'
order: 1214
prerequisites: [high/simultaneous-quadratic, high/vieta]
---

## 개념

$x$와 $y$를 서로 바꾸어도 변하지 않는 식을 **대칭식**이라고 합니다. 두 방정식이 모두 대칭식이면 모든 식을 $x + y$와 $xy$로 나타낼 수 있으므로, 이 둘을 새 문자로 놓으면 식이 간단해집니다.

## 왜 그럴까?

$x + y = a$, $xy = b$이면 근과 계수의 관계에 의하여 $x$, $y$는 두 근의 합이 $a$, 곱이 $b$인 이차방정식

$$
t^2 - at + b = 0
$$

의 두 근입니다. 거꾸로 이 이차방정식의 두 근을 $x$, $y$로 놓으면 $x + y = a$, $xy = b$를 만족합니다.
