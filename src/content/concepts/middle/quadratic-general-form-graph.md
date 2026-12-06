---
title: 이차함수 y = ax² + bx + c의 그래프
level: middle
grade: 중3
category: 이차함수
summary: y = ax² + bx + c는 완전제곱식을 이용해 y = a(x − p)² + q 꼴로 고쳐 그립니다. 꼭짓점은 (−b/2a, −(b² − 4ac)/4a), 축은 x = −b/2a이고, y축과 점 (0, c)에서 만납니다.
formula: '\begin{aligned}&y = ax^2 + bx + c \\ &= a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a}\end{aligned}'
formulas:
  - name: 표준형으로 고치기
    tex: 'y = a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a}'
  - name: 꼭짓점의 좌표
    tex: '\left(-\frac{b}{2a},\ -\frac{b^2 - 4ac}{4a}\right)'
  - name: 축의 방정식
    tex: 'x = -\frac{b}{2a}'
  - name: '$y$축과 만나는 점의 좌표'
    tex: '(0, c)'
points:
  - '**일반형** $y = ax^2 + bx + c$ / **표준형** $y = a(x-p)^2 + q$'
  - '$a > 0$이면 아래로 볼록, $a < 0$이면 위로 볼록 (일반형에서 바로 알 수 있음)'
  - '**고치는 순서**: 상수항을 빼고 $x^2$의 계수로 묶기 → 괄호 안에 $\left(\frac{x\text{의 계수}}{2}\right)^2$을 더하고 빼기 → (완전제곱식) + (상수) 꼴로 정리'
  - '**그리는 순서**: 표준형으로 바꿔 꼭짓점·축을 찾고, $y$축과의 교점 $(0, c)$를 지나도록 그림'
  - '$y = ax^2 + bx + c$의 그래프는 $y = ax^2$의 그래프를 평행이동한 것 → 모양과 폭은 $y = ax^2$과 같음'
order: 390
prerequisites: [middle/quadratic-function-vertex, middle/quadratic-completing-square]
figure: |
  size 260 240
  caption y = x² − 4x + 5 = (x − 2)² + 1
  axes -1.2 5.6 -0.9 6.8
  parabola 1 2 1 -0.3 4.3
  point A 2 6.6 -
  point B 2 1 -
  dash A-B
  point V 2 1 s dot "(2, 1)"
  point C 0 5 - dot
  text -1.0 5 "(0, 5)"
  text 1.45 6.6 "x=2"
---

## 개념

이차함수 $y = ax^2 + bx + c$의 그래프는 식을 $y = a(x-p)^2 + q$ 꼴(표준형)로 고쳐서 그린 그래프와 같습니다. 고치면

$$
y = a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a}
$$

이므로

- 꼭짓점의 좌표: $\left(-\dfrac{b}{2a},\ -\dfrac{b^2 - 4ac}{4a}\right)$
- 축의 방정식: $x = -\dfrac{b}{2a}$
- $y$축과 만나는 점: $x = 0$을 넣으면 $y = c$이므로 $(0, c)$

위 그림은 $y = x^2 - 4x + 5 = (x - 2)^2 + 1$의 그래프입니다. 꼭짓점 $(2, 1)$, 축 $x = 2$이고 점 $(0, 5)$를 지납니다.

## 유도 과정

**1단계.** 상수항을 남기고 $x$가 있는 항을 $x^2$의 계수 $a$로 묶습니다.

$$
y = a\left(x^2 + \frac{b}{a}x\right) + c
$$

**2단계.** 괄호 안에 $x$의 계수 $\frac{b}{a}$의 절반의 제곱 $\left(\frac{b}{2a}\right)^2$을 더하고 뺍니다.

$$
y = a\left\{x^2 + \frac{b}{a}x + \left(\frac{b}{2a}\right)^2 - \left(\frac{b}{2a}\right)^2\right\} + c
$$

**3단계.** 완전제곱식을 만들고, 괄호 밖으로 나온 $-\left(\frac{b}{2a}\right)^2$에는 $a$를 곱합니다.

$$
\begin{aligned}
y &= a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a} + c \\
&= a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a}
\end{aligned}
$$

**같은 순서로 직접 고치기** ($y = x^2 - 4x + 5$):

$$
\begin{aligned}
y &= (x^2 - 4x + 4 - 4) + 5 \\
&= (x - 2)^2 + 1
\end{aligned}
$$

검산: $(x-2)^2 + 1 = x^2 - 4x + 4 + 1 = x^2 - 4x + 5$
