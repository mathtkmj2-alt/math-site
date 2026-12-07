---
title: 이차식이 완전제곱식이 될 조건
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 이차식 ax²+bx+c가 완전제곱식이 되는 것은 이차방정식 ax²+bx+c=0의 판별식이 0일 때, 즉 이 방정식이 중근을 가질 때입니다.
formula: '\begin{aligned}&ax^2 + bx + c\ \text{가 완전제곱식} \\ &\iff b^2 - 4ac = 0\end{aligned}'
formulas:
  - name: 완전제곱식이 될 조건
    tex: '\begin{aligned}&ax^2 + bx + c\ \text{가 완전제곱식} \\ &\iff D = b^2 - 4ac = 0\end{aligned}'
  - name: 그때의 꼴
    tex: 'ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2'
    note: '$D = 0$일 때'
points:
  - '이차식 $f(x)$가 완전제곱식이면 $f(x) = a(x - \alpha)^2$ 꼴이므로 이차방정식 $f(x) = 0$은 중근 $\alpha$를 가짐'
  - '판별식 $D = 0$을 이용하는 경우: 이차방정식이 중근을 가질 때, 이차식이 완전제곱식이 될 때'
order: 1122
prerequisites: [high/discriminant, middle/perfect-squares]
---

## 왜 그럴까?

**1단계. 완전제곱식 꼴로 바꿉니다.**

$$
ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a}
$$

**2단계.** 이 식이 완전제곱식이 되려면 뒤의 상수 $-\dfrac{b^2 - 4ac}{4a}$가 $0$이어야 하므로 $b^2 - 4ac = 0$입니다.

**3단계. 거꾸로** $b^2 - 4ac = 0$이면 뒤의 항이 사라져 $ax^2 + bx + c = a\left(x + \dfrac{b}{2a}\right)^2$으로 완전제곱식입니다.
