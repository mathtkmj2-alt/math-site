---
title: 이차방정식의 실근의 부호
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 이차방정식의 두 실근의 부호는 판별식과 근과 계수의 관계로 알 수 있습니다. 두 근이 모두 양수이면 D≥0, α+β>0, αβ>0이고, 서로 다른 부호이면 αβ<0입니다.
formula: '\begin{aligned}&\text{모두 양수} \iff D \ge 0,\ \alpha + \beta > 0,\ \alpha\beta > 0 \\ &\text{모두 음수} \iff D \ge 0,\ \alpha + \beta < 0,\ \alpha\beta > 0 \\ &\text{서로 다른 부호} \iff \alpha\beta < 0\end{aligned}'
formulas:
  - name: 두 근이 모두 양수일 조건
    tex: 'D \ge 0,\ \ \alpha + \beta > 0,\ \ \alpha\beta > 0'
    note: '$b^2 - 4ac \ge 0$, $-\dfrac{b}{a} > 0$, $\dfrac{c}{a} > 0$'
  - name: 두 근이 모두 음수일 조건
    tex: 'D \ge 0,\ \ \alpha + \beta < 0,\ \ \alpha\beta > 0'
    note: '$b^2 - 4ac \ge 0$, $-\dfrac{b}{a} < 0$, $\dfrac{c}{a} > 0$'
  - name: 두 근이 서로 다른 부호일 조건
    tex: '\alpha\beta < 0'
    note: '$\dfrac{c}{a} < 0$'
  - name: 부호가 다르고 절댓값이 같을 조건
    tex: '\alpha + \beta = 0,\ \ \alpha\beta < 0'
  - name: 음수인 근의 절댓값이 더 클 조건
    tex: '\alpha + \beta < 0,\ \ \alpha\beta < 0'
  - name: 양수인 근의 절댓값이 더 클 조건
    tex: '\alpha + \beta > 0,\ \ \alpha\beta < 0'
points:
  - '이차방정식 $ax^2 + bx + c = 0$ ($a$, $b$, $c$는 실수)의 두 실근이 $\alpha$, $\beta$, 판별식이 $D$'
  - '양수·음수는 실수에만 쓰는 말이므로 두 근이 실근이라는 조건 $D \ge 0$이 필요함'
  - '''서로 다른''이라는 조건이 없으면 $D \ge 0$, 있으면 $D > 0$'
  - '$\alpha\beta < 0$이면 $D > 0$이 저절로 성립하므로 판별식을 따로 조사하지 않음'
order: 1232
prerequisites: [high/vieta, high/discriminant, high/quadratic-inequality]
---

## 왜 그럴까?

**모두 양수.** 두 실수가 모두 양수이면 합과 곱이 모두 양수입니다. 거꾸로 두 실수의 곱이 양수이면 부호가 같고, 합까지 양수이면 둘 다 양수입니다.

**$D \ge 0$이 필요한 까닭.** 허근 $1 + i$, $1 - i$는 합이 $2 > 0$, 곱이 $2 > 0$이지만 양수가 아닙니다. 합과 곱의 부호만으로는 부족하고 두 근이 실근이라는 조건이 있어야 합니다.

**서로 다른 부호.** $\alpha\beta = \dfrac{c}{a} < 0$이면 $ac < 0$이므로 $D = b^2 - 4ac > 0$입니다. 따라서 두 근은 서로 다른 실근이고, 곱이 음수이므로 부호가 다릅니다.

**절댓값의 비교.** 부호가 다를 때 $\alpha + \beta$는 양수인 근의 절댓값에서 음수인 근의 절댓값을 뺀 값입니다. 그래서 합이 $0$이면 절댓값이 같고, 합이 음수이면 음수인 근의 절댓값이 더 큽니다.
