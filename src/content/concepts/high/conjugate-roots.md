---
title: 이차방정식의 켤레근
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 계수가 유리수인 이차방정식의 한 근이 p+q√m이면 다른 한 근은 p−q√m이고, 계수가 실수인 이차방정식의 한 근이 p+qi이면 다른 한 근은 p−qi입니다.
formula: '\begin{aligned}&p + q\sqrt{m} \ \Rightarrow\ p - q\sqrt{m} \\ &p + qi \ \Rightarrow\ p - qi\end{aligned}'
formulas:
  - name: 계수가 유리수일 때
    tex: '\begin{aligned}&\text{한 근이 } p + q\sqrt{m} \\ &\Rightarrow \text{다른 한 근은 } p - q\sqrt{m}\end{aligned}'
    note: '$p$, $q$는 유리수, $q \neq 0$, $\sqrt{m}$은 무리수'
  - name: 계수가 실수일 때
    tex: '\begin{aligned}&\text{한 근이 } p + qi \\ &\Rightarrow \text{다른 한 근은 } p - qi\end{aligned}'
    note: '$p$, $q$는 실수, $q \neq 0$, $i = \sqrt{-1}$'
points:
  - '이차방정식 $ax^2 + bx + c = 0$에서'
  - '$q \neq 0$일 때 $p + q\sqrt{m}$과 $p - q\sqrt{m}$, $p + qi$와 $p - qi$를 각각 **켤레근**이라고 함'
  - '계수가 유리수라는 조건이 없으면 무리수 켤레근이, 계수가 실수라는 조건이 없으면 허수 켤레근이 성립하지 않을 수 있음'
order: 1130
prerequisites: [high/vieta, high/conjugate-properties]
---

## 왜 그럴까?

판별식을 $D$라 하면 근의 공식에서 두 근은

$$
\alpha = -\frac{b}{2a} + \frac{\sqrt{D}}{2a}, \quad \beta = -\frac{b}{2a} - \frac{\sqrt{D}}{2a}
$$

입니다. 두 근은 $\sqrt{D}$ 앞의 부호만 다릅니다.

**1단계. $a, b, c$가 유리수이고 $\sqrt{D}$가 무리수일 때.** $-\dfrac{b}{2a}$는 유리수이므로 두 근은 $p + q\sqrt{m}$, $p - q\sqrt{m}$ 꼴입니다.

**2단계. $a, b, c$가 실수이고 $D < 0$일 때.** $\sqrt{D} = \sqrt{-D}\,i$이고 $-\dfrac{b}{2a}$는 실수이므로 두 근은 $p + qi$, $p - qi$ 꼴입니다.
