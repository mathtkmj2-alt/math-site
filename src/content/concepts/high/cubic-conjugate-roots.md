---
title: 삼차방정식의 켤레근
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 계수가 유리수인 삼차방정식은 p+q√m이 근이면 p−q√m도 근이고, 계수가 실수인 삼차방정식은 p+qi가 근이면 p−qi도 근입니다.
formula: '\begin{aligned}&p + q\sqrt{m}\ \text{이 근} \Rightarrow p - q\sqrt{m}\ \text{도 근} \\ &p + qi\ \text{가 근} \Rightarrow p - qi\ \text{도 근}\end{aligned}'
formulas:
  - name: 계수가 유리수일 때
    tex: 'p + q\sqrt{m}\ \text{이 근} \Rightarrow p - q\sqrt{m}\ \text{도 근}'
    note: '$a$, $b$, $c$, $d$가 유리수. $p$, $q$는 유리수, $q \neq 0$, $\sqrt{m}$은 무리수'
  - name: 계수가 실수일 때
    tex: 'p + qi\ \text{가 근} \Rightarrow p - qi\ \text{도 근}'
    note: '$a$, $b$, $c$, $d$가 실수. $p$, $q$는 실수, $q \neq 0$, $i = \sqrt{-1}$'
points:
  - '삼차방정식 $ax^3 + bx^2 + cx + d = 0$에 대한 성질'
  - '계수가 유리수인 삼차방정식에서 두 근이 $p \pm q\sqrt{m}$이면 나머지 한 근은 **유리수**'
  - '계수가 실수인 삼차방정식에서 두 근이 $p \pm qi$이면 나머지 한 근은 **실수**'
  - '이차방정식의 켤레근의 성질과 같음'
order: 1208
prerequisites: [high/cubic-vieta, high/complex-numbers]
---

## 왜 그럴까?

**계수가 실수일 때.** $f(x) = ax^3 + bx^2 + cx + d$에서 $f(p + qi) = 0$입니다. 계수가 실수이므로 양변의 켤레복소수를 생각하면

$$
\overline{f(p + qi)} = f(\overline{p + qi}) = f(p - qi) = 0
$$

이므로 $p - qi$도 근입니다.

**계수가 유리수일 때.** $x = p + q\sqrt{m}$을 $f(x)$에 넣어 정리하면 유리수 $A$, $B$에 대하여 $A + B\sqrt{m} = 0$ 꼴이 되고, $\sqrt{m}$이 무리수이므로 $A = 0$, $B = 0$입니다. $x = p - q\sqrt{m}$을 넣으면 $\sqrt{m}$ 앞의 부호만 바뀌어 $A - B\sqrt{m} = 0$이 되므로 $p - q\sqrt{m}$도 근입니다.

**나머지 한 근.** 나머지 근을 $\gamma$라 하면 근과 계수의 관계에서 $2p + \gamma = -\dfrac{b}{a}$이므로 $\gamma = -\dfrac{b}{a} - 2p$입니다. 계수와 $p$가 유리수(실수)이면 $\gamma$도 유리수(실수)입니다.
