---
title: 이차부등식
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 이차부등식 ax²+bx+c>0의 해는 이차함수 y=ax²+bx+c의 그래프가 x축보다 위쪽에 있는 x의 범위입니다. a>0이고 두 근이 α<β이면 a(x−α)(x−β)<0의 해는 α<x<β, >0의 해는 x<α 또는 x>β입니다.
formula: '\begin{aligned}&a(x - \alpha)(x - \beta) > 0 \iff x < \alpha\text{ 또는 }x > \beta \\ &a(x - \alpha)(x - \beta) < 0 \iff \alpha < x < \beta\end{aligned}'
formulas:
  - name: 이차부등식의 꼴
    tex: '\begin{aligned}&ax^2 + bx + c > 0,\ \ ax^2 + bx + c < 0 \\ &ax^2 + bx + c \ge 0,\ \ ax^2 + bx + c \le 0\end{aligned}'
    note: '$a \neq 0$, $a$, $b$, $c$는 상수'
  - name: '$D > 0$일 때 (두 근 $\alpha < \beta$)'
    tex: '\begin{aligned}&a(x - \alpha)(x - \beta) > 0 \\ &\iff x < \alpha\text{ 또는 }x > \beta \\ &a(x - \alpha)(x - \beta) < 0 \\ &\iff \alpha < x < \beta\end{aligned}'
    note: '$a > 0$. $\ge$, $\le$이면 $x \le \alpha$ 또는 $x \ge \beta$, $\alpha \le x \le \beta$'
  - name: '$D = 0$일 때 (중근 $\alpha$)'
    tex: '\begin{aligned}&a(x - \alpha)^2 > 0:\ x \neq \alpha\text{인 모든 실수} \\ &a(x - \alpha)^2 \ge 0:\ \text{모든 실수} \\ &a(x - \alpha)^2 < 0:\ \text{해가 없음} \\ &a(x - \alpha)^2 \le 0:\ x = \alpha\end{aligned}'
    note: '$a > 0$'
  - name: '$D < 0$일 때'
    tex: '\begin{aligned}&ax^2 + bx + c > 0,\ \ge 0:\ \text{모든 실수} \\ &ax^2 + bx + c < 0,\ \le 0:\ \text{해가 없음}\end{aligned}'
    note: '$a > 0$. $ax^2 + bx + c = a(x - p)^2 + q$ ($q > 0$)'
figure: |
  size 260 190
  axes -0.8 5.6 -1.6 2.4
  parabola 0.5 2.5 -1.125 0.2 4.8 "y=f(x)"
  point Pa 1 0 - dot
  point Pb 4 0 - dot
  thick Pa-Pb
  text 0.75 -0.35 "α"
  text 4.25 -0.35 "β"
  caption a > 0, D > 0일 때 f(x) < 0의 해는 α < x < β
points:
  - '**이차부등식**: 모든 항을 좌변으로 이항하여 정리했을 때 좌변이 $x$에 대한 이차식이 되는 부등식'
  - '$ax^2 + bx + c > 0$의 해: $y = ax^2 + bx + c$의 그래프가 $x$축보다 **위쪽**에 있는 $x$의 값의 범위'
  - '$ax^2 + bx + c < 0$의 해: 그래프가 $x$축보다 **아래쪽**에 있는 $x$의 값의 범위. $\ge$, $\le$이면 $x$축과 만나는 점의 $x$좌표도 포함'
  - '그래프와 $x$축의 교점의 $x$좌표는 이차방정식 $ax^2 + bx + c = 0$의 실근'
  - '$f(x) > g(x)$의 해: $y = f(x)$의 그래프가 $y = g(x)$의 그래프보다 위쪽에 있는 $x$의 값의 범위 ($<$이면 아래쪽)'
  - '$a < 0$이면 양변에 $-1$을 곱해 이차항의 계수를 양수로 바꾼 뒤 풂 (부등호 방향이 바뀜)'
  - '인수분해가 안 되면 근의 공식으로 두 근을 구하거나 $a(x - p)^2 + q$ 꼴로 변형'
order: 1226
prerequisites: [high/quadratic-equation-function, high/linear-inequality-systems]
---

## 개념

$f(x) = ax^2 + bx + c$ ($a > 0$)라 하고 판별식을 $D = b^2 - 4ac$라 하면 이차부등식의 해는 다음과 같습니다.

| | $D > 0$ | $D = 0$ | $D < 0$ |
|---|---|---|---|
| $f(x) > 0$ | $x < \alpha$ 또는 $x > \beta$ | $x \neq \alpha$인 모든 실수 | 모든 실수 |
| $f(x) \ge 0$ | $x \le \alpha$ 또는 $x \ge \beta$ | 모든 실수 | 모든 실수 |
| $f(x) < 0$ | $\alpha < x < \beta$ | 해가 없음 | 해가 없음 |
| $f(x) \le 0$ | $\alpha \le x \le \beta$ | $x = \alpha$ | 해가 없음 |

($D > 0$이면 두 근 $\alpha < \beta$, $D = 0$이면 중근 $\alpha$)

## 왜 그럴까?

**$D > 0$.** $f(x) = a(x - \alpha)(x - \beta)$이고 $a > 0$이므로 $f(x)$의 부호는 $(x - \alpha)(x - \beta)$의 부호와 같습니다.

| $x$의 범위 | $x - \alpha$ | $x - \beta$ | 곱 |
|---|---|---|---|
| $x < \alpha$ | $-$ | $-$ | $+$ |
| $\alpha < x < \beta$ | $+$ | $-$ | $-$ |
| $x > \beta$ | $+$ | $+$ | $+$ |

따라서 $f(x) < 0$은 두 근 사이, $f(x) > 0$은 두 근 바깥입니다.

**$D = 0$.** $f(x) = a(x - \alpha)^2$이므로 $x \neq \alpha$이면 $f(x) > 0$, $x = \alpha$이면 $f(x) = 0$입니다. 그래프가 $x$축에 접합니다.

**$D < 0$.** $f(x) = a(x - p)^2 + q$에서 $q > 0$이므로 모든 실수 $x$에 대하여 $f(x) > 0$입니다. 그래프가 $x$축보다 항상 위쪽에 있습니다.
