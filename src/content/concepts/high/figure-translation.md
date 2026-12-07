---
title: 도형의 평행이동
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 방정식 f(x, y) = 0이 나타내는 도형을 x축의 방향으로 a만큼, y축의 방향으로 b만큼 평행이동한 도형의 방정식은 x 대신 x − a, y 대신 y − b를 대입한 f(x − a, y − b) = 0입니다.
formula: 'f(x, y) = 0 \longrightarrow f(x - a,\ y - b) = 0'
formulas:
  - name: 도형의 평행이동
    tex: 'f(x, y) = 0 \longrightarrow f(x - a,\ y - b) = 0'
    note: '$x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼. $x$ 대신 $x - a$, $y$ 대신 $y - b$를 대입'
figure: |
  size 270 210
  axes -2 6 -0.6 5.2
  parabola 0.6 0 0.6 -1.7 1.7
  parabola 0.6 3.2 2.4 1.5 4.9
  point P 0 0.6 - dot
  point Q 3.2 2.4 - dot
  point R 3.2 0.6 -
  dash P-R R-Q
  thick P-Q
  label P-R "a"
  label R-Q "b"
  text -1.35 3.2 "f(x, y)=0"
  text 4.6 4.7 "f(x−a, y−b)=0"
  caption 도형 위의 모든 점이 같은 만큼 평행이동한다
points:
  - '방정식 $ax + by + c = 0$이 직선을, $x^2 + y^2 + Ax + By + C = 0$이 원을 나타내듯이, 방정식 $f(x, y) = 0$은 일반적으로 좌표평면 위의 도형을 나타냄'
order: 2044
prerequisites: [high/translation, middle/quadratic-graph-translation]
---

## 유도 과정

**1단계.** 도형 $f(x, y) = 0$ 위의 점 $\text{P}(x, y)$를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동한 점을 $\text{P}'(x', y')$이라 하면

$$
\begin{aligned}
&x' = x + a,\ y' = y + b \\
&x = x' - a,\ y = y' - b
\end{aligned}
$$

**2단계.** 점 P는 도형 $f(x, y) = 0$ 위의 점이므로 여기에 대입하면

$$
f(x' - a,\ y' - b) = 0
$$

**3단계.** 즉 옮긴 점 $\text{P}'(x', y')$은 방정식 $f(x - a, y - b) = 0$이 나타내는 도형 위에 있습니다. 따라서 평행이동한 도형의 방정식은 $f(x - a, y - b) = 0$입니다.
