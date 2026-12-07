---
title: 절댓값 기호를 포함한 함수의 그래프
level: high
grade: 공통수학2
category: 함수와 그래프
summary: 절댓값 기호를 포함한 함수의 그래프는 절댓값 안이 0이 되는 x를 경계로 구간을 나누어 그립니다. y = |f(x)|와 y = f(|x|)는 y = f(x)의 그래프를 대칭이동하여 그릴 수 있습니다.
formula: '\begin{aligned}&|A| = \begin{cases} A & (A \ge 0) \\ -A & (A < 0) \end{cases}\end{aligned}'
formulas:
  - name: 절댓값의 뜻
    tex: '|A| = \begin{cases} A & (A \ge 0) \\ -A & (A < 0) \end{cases}'
  - name: '$y = |f(x)|$'
    tex: '|f(x)| = \begin{cases} f(x) & (f(x) \ge 0) \\ -f(x) & (f(x) < 0) \end{cases}'
    note: '$y = f(x)$의 그래프에서 $y < 0$인 부분을 $x$축에 대하여 대칭이동'
  - name: '$y = f(|x|)$'
    tex: 'f(|x|) = \begin{cases} f(x) & (x \ge 0) \\ f(-x) & (x < 0) \end{cases}'
    note: '$x \ge 0$인 부분을 그리고, 그 부분을 $y$축에 대하여 대칭이동'
figure: |
  size 260 210
  axes -0.8 4.8 -1.6 4.2
  parabola 1 2 -1 -0.1 1
  parabola 1 2 -1 3 4.1
  parabola -1 2 1 1 3
  parabola 1 2 -1 1 3 dash
  text 0.8 -0.32 "1"
  text 3.2 -0.32 "3"
  text 3.75 -0.95 "y=f(x)"
  text 3.6 4 "y=|f(x)|"
  caption x축 아래 부분을 x축에 대하여 대칭이동
points:
  - '**구간을 나누어 그리기**: ① 절댓값 기호 안의 식의 값이 0이 되는 $x$의 값을 구함 ② 그 값을 경계로 구간을 나누어 함수식을 구함 ③ 각 구간에서 그래프를 그림'
  - '$y = |f(x)|$: ($x$축의 윗부분) + ($x$축의 아랫부분을 $x$축에 대하여 대칭이동한 부분). 그래프는 $x$축 아래로 내려가지 않음'
  - '$y = f(|x|)$: ($y$축의 오른쪽 부분) + ($y$축의 오른쪽 부분을 $y$축에 대하여 대칭이동한 부분). 그래프는 $y$축에 대하여 대칭'
order: 2404
prerequisites: [high/function-graph, middle/absolute-value, high/reflection]
---

## 구간을 나누어 그리기

$|A|$는 $A \ge 0$이면 $A$, $A < 0$이면 $-A$입니다. 그래서 절댓값 기호 안의 식이 0이 되는 $x$를 경계로 나누면 각 구간에서 절댓값 기호 없는 식이 됩니다. 예를 들어 $y = |x + 1| - 2$는

$$
\begin{aligned}
x < -1 &\text{일 때 } y = -x - 3 \\
x \ge -1 &\text{일 때 } y = x - 1
\end{aligned}
$$

이므로 두 직선의 일부를 이어 그립니다.

## 왜 대칭이동으로 그릴 수 있을까?

**$y = |f(x)|$.** $f(x) \ge 0$인 곳에서는 $|f(x)| = f(x)$이므로 그래프가 그대로입니다. $f(x) < 0$인 곳에서는 $|f(x)| = -f(x)$이므로 점 $(x, f(x))$가 $(x, -f(x))$로 바뀝니다. 이것은 $x$축에 대한 대칭이동입니다.

**$y = f(|x|)$.** $x \ge 0$에서는 $f(|x|) = f(x)$입니다. $x < 0$에서는 $f(|x|) = f(-x)$이므로, $x = -t$ ($t > 0$)에서의 값이 $x = t$에서의 값과 같습니다. 따라서 $x < 0$ 부분은 $x \ge 0$ 부분을 $y$축에 대하여 대칭이동한 것이고, 원래 $y = f(x)$의 $x < 0$ 부분은 쓰지 않습니다.

```figure
size 280 200
axes -4.8 4.8 -1.6 4.2
parabola 1 2 -1 0 4.05
parabola 1 -2 -1 -4.05 0
parabola 1 2 -1 -0.05 0 dash
text 2.4 3.9 "x ≥ 0 부분"
text -2.4 3.9 "y축 대칭"
caption y = f(|x|)의 그래프
```
