---
title: 정적분의 정의와 성질
level: high
grade: 미적분Ⅰ
category: 적분
summary: 연속함수의 그래프와 x축 사이의 넓이에서 출발해 정적분을 정의합니다. x축 아래 부분은 음수로 세며, 구간을 나누어 더하는 등의 성질이 있습니다.
formula: '\begin{aligned}&\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx \\ &\int_a^b kf(x)\,dx = k\int_a^b f(x)\,dx \\ &\int_a^b \{f(x) \pm g(x)\}\,dx \\ &\quad = \int_a^b f(x)\,dx \pm \int_a^b g(x)\,dx \\ &\int_a^c f(x)\,dx + \int_c^b f(x)\,dx = \int_a^b f(x)\,dx\end{aligned}'
formulas:
  - name: 위끝과 아래끝 바꾸기
    tex: '\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx'
  - name: 상수배의 정적분
    tex: '\int_a^b kf(x)\,dx = k\int_a^b f(x)\,dx'
  - name: 합과 차의 정적분
    tex: '\begin{aligned}&\int_a^b \{f(x) \pm g(x)\}\,dx \\ &\quad = \int_a^b f(x)\,dx \pm \int_a^b g(x)\,dx\end{aligned}'
  - name: 적분 구간 나누기
    tex: '\int_a^c f(x)\,dx + \int_c^b f(x)\,dx = \int_a^b f(x)\,dx'
    note: '$a, b, c$의 크기 순서와 관계없이 성립'
points:
  - '$f(x) \ge 0$이면 $\int_a^b f(x)\,dx$는 곡선과 $x$축, $x = a$, $x = b$로 둘러싸인 넓이'
  - '일반적으로 ($x$축 위쪽 넓이) − ($x$축 아래쪽 넓이)이므로 음수일 수도 있음'
  - '$\int_a^a f(x)\,dx = 0$'
  - '$[a, b]$에서 $m \le f(x) \le M$이면 $m(b-a) \le \int_a^b f(x)\,dx \le M(b-a)$'
order: 4028
prerequisites: [high/continuity, high/indefinite-integral]
---

## 개념

### 넓이로 정의하는 정적분

함수 $f(x)$가 닫힌구간 $[a, b]$에서 연속이고 $f(x) \ge 0$일 때, 곡선 $y = f(x)$와 $x$축, 두 직선 $x = a$, $x = b$로 둘러싸인 도형의 넓이를 $f(x)$의 $a$에서 $b$까지의 **정적분**이라 하고

$$
\int_a^b f(x)\,dx
$$

로 나타냅니다. $a$를 아래끝, $b$를 위끝이라고 합니다.

### 일반적인 연속함수로 넓히기

$f(x)$의 값이 음수인 부분이 있으면, **$x$축 위쪽 넓이는 더하고 아래쪽 넓이는 뺍니다.**

$$
\int_a^b f(x)\,dx = (\text{위쪽 넓이}) - (\text{아래쪽 넓이})
$$

그래서 정적분은 음수가 될 수도 있고, 넓이와 항상 같지는 않습니다.

### 약속

$$
\begin{aligned}
&\int_a^a f(x)\,dx = 0, \\
&\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx
\end{aligned}
$$

폭이 $0$이면 넓이가 $0$이고, 거꾸로 가면 부호가 바뀐다고 약속합니다. 또 정적분의 값은 변수 이름과 관계없으므로 $\displaystyle\int_a^b f(x)\,dx = \int_a^b f(t)\,dt$입니다.

## 정적분의 성질

$f(x)$, $g(x)$가 연속이고 $k$가 상수일 때

$$
\begin{aligned}
&\int_a^b kf(x)\,dx = k\int_a^b f(x)\,dx \\
&\int_a^b \{f(x) \pm g(x)\}\,dx \\
&\quad = \int_a^b f(x)\,dx \pm \int_a^b g(x)\,dx \\
&\int_a^c f(x)\,dx + \int_c^b f(x)\,dx = \int_a^b f(x)\,dx
\end{aligned}
$$

마지막 성질은 $a, b, c$의 크기 순서와 관계없이 성립합니다.

또 $[a, b]$에서 $m \le f(x) \le M$이면

$$
m(b - a) \le \int_a^b f(x)\,dx \le M(b - a)
$$

입니다. (높이가 $m$인 직사각형보다 크고 높이가 $M$인 직사각형보다 작습니다.) 이 성질은 미적분의 기본정리에서 쓰입니다.

## 왜 그럴까? (넓이로 이해하기)

**1단계. 실수배.** 그래프의 높이를 모두 $k$배 하면 세로로 $k$배 늘린 도형이 되므로 넓이도 $k$배가 됩니다.

**2단계. 합.** $f(x) + g(x)$의 그래프는 각 $x$에서 높이를 쌓은 것이므로, 넓이도 두 넓이의 합입니다.

**3단계. 구간 나누기.** $a < c < b$이면 직선 $x = c$로 도형을 잘라 두 조각으로 나눈 것이므로 넓이가 더해집니다. 다른 순서일 때는 "거꾸로 가면 부호가 바뀐다"는 약속으로 같은 식이 성립합니다.

## 예시

**예시 1.** $\displaystyle\int_0^2 x\,dx$는 밑변 $2$, 높이 $2$인 직각삼각형의 넓이이므로 $2$입니다.

**예시 2.** $\displaystyle\int_{-1}^1 x\,dx$는 $x$축 위쪽 삼각형 넓이 $\dfrac{1}{2}$에서 아래쪽 삼각형 넓이 $\dfrac{1}{2}$을 빼므로 $0$입니다. 도형의 넓이는 $1$이지만 정적분은 $0$입니다.

**예시 3.** $\displaystyle\int_0^3 2\,dx$는 가로 $3$, 세로 $2$인 직사각형이므로 $6$입니다.

> 참고: 그래프가 $y$축에 대하여 대칭이면($f(-x) = f(x)$) $\displaystyle\int_{-a}^a f(x)\,dx = 2\int_0^a f(x)\,dx$, 원점에 대하여 대칭이면($f(-x) = -f(x)$) $\displaystyle\int_{-a}^a f(x)\,dx = 0$입니다. 예시 2가 뒤의 경우입니다.

곡선 아래의 넓이를 실제로 계산하는 방법은 다음 개념인 미적분의 기본정리에서 다룹니다.

## 자주 하는 실수

- 정적분을 항상 넓이라고 생각하는 것. $x$축 아래 부분은 음수로 계산됩니다.
- 위끝과 아래끝을 바꾸고 부호를 바꾸지 않는 것.
