---
title: 이차부등식
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 이차부등식의 해는 이차함수의 그래프가 x축보다 위 또는 아래에 있는 x의 범위입니다. 이차방정식의 두 근 α<β를 구하면, a>0일 때 (x−α)(x−β)<0의 해는 α<x<β, >0의 해는 x<α 또는 x>β입니다.
formula: '\begin{aligned}&(x-\alpha)(x-\beta) < 0 \iff \alpha < x < \beta \\ &(x-\alpha)(x-\beta) > 0 \\ &\iff x < \alpha\text{ 또는 } x > \beta\end{aligned}'
formulas:
  - name: 이차부등식의 해 (0보다 작을 때)
    tex: '(x-\alpha)(x-\beta) < 0 \iff \alpha < x < \beta'
  - name: 이차부등식의 해 (0보다 클 때)
    tex: '\begin{aligned}&(x-\alpha)(x-\beta) > 0 \\ &\iff x < \alpha\text{ 또는 } x > \beta\end{aligned}'
points:
  - '$a > 0$, $D > 0$이고 두 근이 $\alpha < \beta$일 때. $\ge$, $\le$이면 등호 포함'
  - '$D = 0$ (중근 $\alpha$): $f(x) > 0$의 해는 $x \neq \alpha$인 모든 실수, $f(x) < 0$은 해가 없음'
  - '$D < 0$: $f(x) > 0$의 해는 모든 실수, $f(x) < 0$은 해가 없음'
  - '$a < 0$이면 양변에 $-1$을 곱해 $a > 0$으로 바꾼 뒤(부등호 방향도 바뀜) 풂'
order: 1028
prerequisites: [high/quadratic-equation-function, high/linear-inequality-systems]
---

## 개념

부등식의 모든 항을 좌변으로 옮겨 정리했을 때 좌변이 $x$에 대한 이차식인 부등식을 **이차부등식**이라고 합니다.

$$
ax^2 + bx + c > 0 \quad (a \neq 0)
$$

$f(x) = ax^2 + bx + c$라 하면

- $f(x) > 0$의 해: $y = f(x)$의 그래프가 $x$축보다 **위쪽**에 있는 $x$의 범위
- $f(x) < 0$의 해: 그래프가 $x$축보다 **아래쪽**에 있는 $x$의 범위

## 공식 ($a > 0$일 때)

$D = b^2 - 4ac$이고, $D > 0$일 때 $ax^2 + bx + c = 0$의 두 근을 $\alpha < \beta$라 합니다.

| | $D > 0$ | $D = 0$ (중근 $\alpha$) | $D < 0$ |
|---|---|---|---|
| $f(x) > 0$ | $x < \alpha$ 또는 $x > \beta$ | $x \neq \alpha$인 모든 실수 | 모든 실수 |
| $f(x) \ge 0$ | $x \le \alpha$ 또는 $x \ge \beta$ | 모든 실수 | 모든 실수 |
| $f(x) < 0$ | $\alpha < x < \beta$ | 해가 없음 | 해가 없음 |
| $f(x) \le 0$ | $\alpha \le x \le \beta$ | $x = \alpha$ | 해가 없음 |

$a < 0$이면 양변에 $-1$을 곱해 $a > 0$으로 바꾼 뒤(부등호 방향도 바뀜) 위 표를 씁니다.

## 왜 그럴까?

**1단계. 인수분해된 꼴로 씁니다.** $a > 0$, $D > 0$이면

$$
f(x) = a(x - \alpha)(x - \beta)
$$

$a > 0$이므로 $f(x)$의 부호는 $(x - \alpha)(x - \beta)$의 부호와 같습니다.

**2단계. 각 인수의 부호를 봅니다.** 수직선을 $\alpha$, $\beta$로 세 부분으로 나누면

| $x$의 범위 | $x - \alpha$ | $x - \beta$ | 곱 |
|---|---|---|---|
| $x < \alpha$ | $-$ | $-$ | $+$ |
| $\alpha < x < \beta$ | $+$ | $-$ | $-$ |
| $x > \beta$ | $+$ | $+$ | $+$ |

따라서 $f(x) < 0$인 곳은 두 근 **사이**, $f(x) > 0$인 곳은 두 근 **바깥**입니다. 그래프로 보면 아래로 볼록한 포물선이 $x = \alpha$, $x = \beta$에서 $x$축을 지나고 그 사이에서만 $x$축 아래로 내려가는 모습입니다.

**3단계. $D = 0$인 경우.** $f(x) = a(x - \alpha)^2$이므로 $x = \alpha$에서만 $0$이고 나머지에서는 항상 양수입니다. 그래프가 $x$축에 접합니다.

**4단계. $D < 0$인 경우.** 그래프가 $x$축과 만나지 않고 $x$축 위쪽에만 있으므로 $f(x)$는 항상 양수입니다.
