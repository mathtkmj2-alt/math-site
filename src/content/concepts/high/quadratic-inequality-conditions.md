---
title: 이차부등식의 해의 조건
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 해가 α<x<β인 이차부등식은 (x−α)(x−β)<0이고, 모든 실수 x에 대하여 ax²+bx+c>0이 성립할 조건은 a>0, D<0입니다. 해가 없을 조건은 반대 부등식이 항상 성립할 조건으로 바꾸어 생각합니다.
formula: '\begin{aligned}&\text{해가 }\alpha < x < \beta \Rightarrow (x - \alpha)(x - \beta) < 0 \\ &ax^2 + bx + c > 0\text{이 항상 성립} \iff a > 0,\ D < 0\end{aligned}'
formulas:
  - name: '해가 $\alpha < x < \beta$인 이차부등식'
    tex: '\begin{aligned}&(x - \alpha)(x - \beta) < 0 \\ &x^2 - (\alpha + \beta)x + \alpha\beta < 0\end{aligned}'
    note: '$x^2$의 계수가 $1$'
  - name: '해가 $x < \alpha$ 또는 $x > \beta$인 이차부등식'
    tex: '\begin{aligned}&(x - \alpha)(x - \beta) > 0 \\ &x^2 - (\alpha + \beta)x + \alpha\beta > 0\end{aligned}'
    note: '$x^2$의 계수가 $1$, $\alpha < \beta$'
  - name: 모든 실수 $x$에 대하여 항상 성립할 조건
    tex: '\begin{aligned}&ax^2 + bx + c > 0 \iff a > 0,\ D < 0 \\ &ax^2 + bx + c \ge 0 \iff a > 0,\ D \le 0 \\ &ax^2 + bx + c < 0 \iff a < 0,\ D < 0 \\ &ax^2 + bx + c \le 0 \iff a < 0,\ D \le 0\end{aligned}'
    note: '$D = b^2 - 4ac$'
  - name: 해가 없을 조건
    tex: '\begin{aligned}&f(x) > 0\text{의 해가 없음} \\ &\iff f(x) \le 0\text{이 항상 성립} \\ &f(x) \ge 0\text{의 해가 없음} \\ &\iff f(x) < 0\text{이 항상 성립}\end{aligned}'
  - name: 제한된 범위에서 항상 성립할 조건
    tex: '\begin{aligned}&p \le x \le q\text{에서 } f(x) \le 0 \\ &\iff f(p) \le 0,\ f(q) \le 0\end{aligned}'
    note: '$f(x)$의 이차항의 계수가 양수일 때 (그래프가 아래로 볼록)'
figure: |
  size 240 180
  axes -0.8 5.4 -0.6 3.3
  parabola 0.5 2.5 0.6 0.5 4.5 "y=f(x)"
  caption a > 0, D < 0이면 모든 실수 x에 대하여 f(x) > 0
points:
  - '해가 주어진 이차부등식은 해에서 $x^2$의 계수가 $1$인 이차부등식을 만든 뒤, 주어진 부등식과 부등호 방향·계수를 비교함'
  - '모든 실수 $x$에 대하여 $ax^2 + bx + c > 0$: 그래프가 아래로 볼록하고 $x$축과 만나지 않음 ($a > 0$, $D < 0$)'
  - '모든 실수 $x$에 대하여 $ax^2 + bx + c < 0$: 그래프가 위로 볼록하고 $x$축과 만나지 않음 ($a < 0$, $D < 0$)'
  - '''이차부등식''이라는 조건이 없고 최고차항의 계수가 문자이면 그 계수가 $0$인 경우와 $0$이 아닌 경우로 나누어 생각'
  - '제한된 범위 $p \le x \le q$에서 항상 성립할 조건은 그 범위에서 $y = f(x)$의 그래프를 그려 끝값과 꼭짓점을 확인'
order: 1228
prerequisites: [high/quadratic-inequality, high/vieta]
---

## 왜 그럴까?

**해가 주어진 경우.** $(x - \alpha)(x - \beta)$는 $\alpha < x < \beta$에서만 음수이므로 해가 $\alpha < x < \beta$인 이차부등식은 $(x - \alpha)(x - \beta) < 0$입니다. 두 근 바깥에서만 양수이므로 해가 $x < \alpha$ 또는 $x > \beta$이면 $(x - \alpha)(x - \beta) > 0$입니다.

**항상 성립할 조건.** 모든 $x$에 대하여 $ax^2 + bx + c > 0$이려면 $y = ax^2 + bx + c$의 그래프가 항상 $x$축보다 위쪽에 있어야 합니다. 그러려면 그래프가 아래로 볼록하고($a > 0$) $x$축과 만나지 않아야($D < 0$) 합니다. $\ge 0$이면 $x$축에 접해도 되므로 $D \le 0$입니다.

**해가 없을 조건.** $f(x) > 0$을 만족하는 $x$가 하나도 없다는 것은 모든 $x$에 대하여 $f(x) \le 0$이라는 뜻입니다.

**제한된 범위.** 아래로 볼록한 포물선은 $p \le x \le q$에서 양 끝 중 한 곳에서 가장 큰 값을 가지므로, $f(p) \le 0$, $f(q) \le 0$이면 그 사이 모든 $x$에서 $f(x) \le 0$입니다.
