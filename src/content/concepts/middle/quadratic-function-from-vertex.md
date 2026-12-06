---
title: 이차함수의 식 구하기 (꼭짓점이나 축이 주어질 때)
level: middle
grade: 중3
category: 이차함수
summary: 꼭짓점 (p, q)나 축 x = p가 주어지면 이차함수의 식을 y = a(x − p)² + q로 놓고, 그래프가 지나는 점의 좌표를 대입해 나머지 상수를 구합니다.
formula: '\begin{aligned}&\text{꼭짓점 } (p, q) \text{ 또는 축 } x = p \\ &\Rightarrow\ y = a(x-p)^2 + q \text{로 놓기}\end{aligned}'
formulas:
  - name: '꼭짓점 $(p, q)$와 다른 한 점이 주어질 때'
    tex: 'y = a(x-p)^2 + q'
    note: '지나는 한 점의 좌표를 대입해 $a$를 구함'
  - name: '축 $x = p$와 두 점이 주어질 때'
    tex: 'y = a(x-p)^2 + q'
    note: '두 점의 좌표를 각각 대입해 $a$, $q$에 대한 연립방정식을 풂'
points:
  - '꼭짓점이 $(0, 0)$이면 $y = ax^2$, $(0, q)$이면 $y = ax^2 + q$, $(p, 0)$이면 $y = a(x-p)^2$으로 놓음'
  - '"그래프가 점 $(m, n)$을 지난다" → 식에 $x = m$, $y = n$을 대입'
  - '$y = ax^2$의 그래프를 평행이동한 것이거나 폭·모양이 같다고 주어지면 $a$가 같음'
  - '답은 보통 $y = ax^2 + bx + c$ 꼴로 전개해서 나타냄'
order: 396
prerequisites: [middle/quadratic-function-vertex, middle/simultaneous-equations]
figure: |
  size 260 220
  axes -1.4 5.2 -2.8 3.6
  parabola 0.5 1 -2 -1 4
  point V 1 -2 s dot "(p, q)"
  point P 3.6 1.38 - dot
  text 4.6 1.0 "(m, n)"
  point A 1 3.4 -
  point B 1 -2 -
  dash A-B
  text 1.7 3.35 "x=p"
---

## 개념

이차함수의 그래프가 주어진 조건에 따라 식을 놓는 방법이 다릅니다. **꼭짓점이나 축**이 주어지면 표준형 $y = a(x-p)^2 + q$로 놓습니다.

**① 꼭짓점 $(p, q)$와 그래프 위의 다른 한 점 $(m, n)$**

1. $y = a(x-p)^2 + q$로 놓습니다. (모르는 수는 $a$ 하나)
2. 점 $(m, n)$을 대입해 $n = a(m - p)^2 + q$에서 $a$를 구합니다.

**② 축 $x = p$와 그래프 위의 두 점**

1. $y = a(x-p)^2 + q$로 놓습니다. (모르는 수는 $a$, $q$ 두 개)
2. 두 점의 좌표를 각각 대입해 얻은 연립방정식을 풀어 $a$, $q$를 구합니다.

## 유도 과정

**①의 예** — 꼭짓점이 $(1, -2)$이고 점 $(3, 0)$을 지나는 포물선:

$$
\begin{aligned}
&y = a(x - 1)^2 - 2 \text{에 } (3, 0) \text{ 대입} \\
&0 = 4a - 2 \quad \therefore\ a = \tfrac{1}{2}
\end{aligned}
$$

$$
y = \tfrac{1}{2}(x - 1)^2 - 2 = \tfrac{1}{2}x^2 - x - \tfrac{3}{2}
$$

**②의 예** — 축이 $x = 2$이고 두 점 $(0, 1)$, $(3, -2)$를 지나는 포물선:

$$
\begin{aligned}
&y = a(x - 2)^2 + q \text{에 대입하면} \\
&1 = 4a + q,\quad -2 = a + q
\end{aligned}
$$

두 식을 빼면 $3a = 3$이므로 $a = 1$, $q = -3$입니다.

$$
y = (x - 2)^2 - 3 = x^2 - 4x + 1
$$

검산: $x = 0$이면 $1$, $x = 3$이면 $9 - 12 + 1 = -2$
