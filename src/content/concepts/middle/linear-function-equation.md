---
title: 일차함수와 일차방정식
level: middle
grade: 중2
category: 일차함수
summary: 미지수가 2개인 일차방정식 ax + by + c = 0 (b ≠ 0)의 그래프는 일차함수 y = −(a/b)x − c/b의 그래프와 같은 직선입니다. x = p는 y축에 평행한 직선, y = q는 x축에 평행한 직선입니다.
formula: '\begin{aligned}&ax + by + c = 0 \ (b \neq 0) \\ &\iff y = -\dfrac{a}{b}x - \dfrac{c}{b}\end{aligned}'
formulas:
  - name: 일차방정식과 일차함수
    tex: '\begin{aligned}&ax + by + c = 0 \\ &\iff y = -\dfrac{a}{b}x - \dfrac{c}{b}\end{aligned}'
    note: '$a \neq 0$, $b \neq 0$'
  - name: '$x = p$의 그래프'
    tex: 'x = p \quad (p \neq 0)'
    note: '점 $(p, 0)$을 지나고 $y$축에 평행한(x축에 수직인) 직선'
  - name: '$y = q$의 그래프'
    tex: 'y = q \quad (q \neq 0)'
    note: '점 $(0, q)$를 지나고 $x$축에 평행한(y축에 수직인) 직선'
figure: |
  size 240 200
  axes -1 4.5 -1 3.5
  point P 2.5 0 s "p"
  point P2 2.5 3.2 n "x=p"
  point Q 0 1.8 w "q"
  point Q2 4.2 1.8 e "y=q"
  thick P-P2
  thick Q-Q2
  caption x = p는 y축에 평행, y = q는 x축에 평행
points:
  - '**일차방정식의 그래프**: 일차방정식의 해 $(x, y)$를 좌표평면 위에 나타낸 것. $x$, $y$의 값의 범위가 수 전체이면 직선'
  - '$ax + by + c = 0$ ($a \neq 0$, $b \neq 0$)의 그래프는 일차함수 $y = -\dfrac{a}{b}x - \dfrac{c}{b}$의 그래프와 같음'
  - '**직선의 방정식**: $x$, $y$의 값의 범위가 수 전체일 때, 일차방정식 $ax + by + c = 0$ ($a \neq 0$ 또는 $b \neq 0$)'
  - '$x = 0$의 그래프는 $y$축, $y = 0$의 그래프는 $x$축'
  - '$x = p$는 함수가 아님, $y = q$는 함수이지만 일차함수는 아님'
order: 390
prerequisites: [middle/linear-function, middle/simultaneous-equations]
---

## 개념

미지수가 2개인 일차방정식

$$
ax + by + c = 0 \quad (a \neq 0 \text{ 또는 } b \neq 0)
$$

의 해 $(x, y)$를 모두 좌표평면 위에 나타낸 것을 이 **방정식의 그래프**라고 합니다. 이 그래프는 항상 **직선**입니다.

## 왜 직선이 될까?

**1단계. $b \neq 0$인 경우**

$y$에 대해 풀면

$$
\begin{aligned}
by &= -ax - c \\
y &= -\frac{a}{b}x - \frac{c}{b}
\end{aligned}
$$

방정식을 만족하는 $(x, y)$와 이 식을 만족하는 $(x, y)$는 똑같으므로, 방정식의 그래프는 기울기가 $-\dfrac{a}{b}$, $y$절편이 $-\dfrac{c}{b}$인 직선입니다. ($a = 0$이면 기울기가 0인 $y = -\dfrac{c}{b}$, 즉 $x$축에 평행한 직선이 됩니다. $c = 0$이면 $x$축 자신입니다.)

**2단계. $b = 0$인 경우**

이때는 $a \neq 0$이므로 $ax + c = 0$에서 $x = -\dfrac{c}{a}$입니다. $y$는 아무 값이나 될 수 있으므로 그래프는 $x$좌표가 $-\dfrac{c}{a}$인 점을 모두 모은 **$y$축에 평행한 직선**입니다. 이것은 함수의 그래프가 아닙니다. 하나의 $x$값에 $y$값이 무수히 많이 대응하기 때문입니다.

정리하면

- $y = q$ ($q \neq 0$): $x$축에 평행한 직선 ($q = 0$이면 $x$축 자신)
- $x = p$ ($p \neq 0$): $y$축에 평행한 직선 ($p = 0$이면 $y$축 자신)

두 일차방정식의 그래프와 연립방정식의 해의 관계는 [연립일차방정식의 해와 그래프](../linear-graph-simultaneous/)에서 정리합니다.
