---
title: 절대부등식
level: high
grade: 공통수학2
category: 집합과 명제
summary: 문자에 어떤 실수를 대입해도 성립하는 부등식이 절대부등식입니다. 부등식의 증명에 쓰는 실수의 성질과 자주 쓰는 절대부등식을 등호 조건과 함께 정리합니다.
formula: '\begin{aligned}&a^2 \pm 2ab + b^2 \ge 0 \\ &a^2 + b^2 + c^2 - ab - bc - ca \ge 0\end{aligned}'
formulas:
  - name: 부등식의 증명에 쓰는 실수의 성질
    tex: '\begin{aligned}&a > b \iff a - b > 0 \\ &a^2 \ge 0,\quad a^2 + b^2 \ge 0 \\ &a^2 + b^2 = 0 \iff a = b = 0 \\ &|a|^2 = a^2,\quad |ab| = |a||b|\end{aligned}'
    note: '$a$, $b$는 실수'
  - name: 양수의 대소와 제곱, 제곱근
    tex: 'a > b \iff a^2 > b^2 \iff \sqrt{a} > \sqrt{b}'
    note: '$a > 0$, $b > 0$일 때'
  - name: 절대부등식 ①
    tex: 'a^2 \pm ab + b^2 \ge 0'
    note: '등호는 $a = b = 0$일 때'
  - name: 절대부등식 ②
    tex: 'a^2 \pm 2ab + b^2 \ge 0'
    note: '등호는 $a = \mp b$일 때 (복호동순)'
  - name: 절대부등식 ③
    tex: 'a^2 + b^2 + c^2 - ab - bc - ca \ge 0'
    note: '등호는 $a = b = c$일 때'
points:
  - '**절대부등식**: 문자를 포함한 부등식에서 그 문자에 어떤 실수를 대입해도 성립하는 부등식'
  - '$a$, $b$, $c$는 실수'
  - '등호가 있는 절대부등식을 증명할 때는 특별한 말이 없어도 등호가 성립하는 조건을 찾음'
order: 2236
prerequisites: [high/inequality-comparison]
---

## 개념

$x^2 + 4 > 0$처럼 문자에 어떤 실수를 대입해도 항상 성립하는 부등식을 **절대부등식**이라고 합니다. $x - 3 > 0$은 $x = 1$일 때 성립하지 않으므로 절대부등식이 아닙니다.

## 유도 과정

**① $a^2 \pm ab + b^2 \ge 0$.** 완전제곱식으로 고치면

$$
\begin{aligned}
a^2 \pm ab + b^2 &= \left(a \pm \frac{b}{2}\right)^2 + \frac{3}{4}b^2 \\
&\ge 0 \quad (\text{복호동순})
\end{aligned}
$$

등호는 $a \pm \dfrac{b}{2} = 0$이고 $b = 0$, 즉 $a = b = 0$일 때 성립합니다.

**② $a^2 \pm 2ab + b^2 \ge 0$.** $a^2 \pm 2ab + b^2 = (a \pm b)^2 \ge 0$이고, 등호는 $a \pm b = 0$, 즉 $a = \mp b$일 때 성립합니다.

**③ $a^2 + b^2 + c^2 - ab - bc - ca \ge 0$.** 2를 곱했다가 나누어 완전제곱식의 합으로 고치면

$$
\begin{aligned}
&a^2 + b^2 + c^2 - ab - bc - ca \\
&= \frac{1}{2}(2a^2 + 2b^2 + 2c^2 - 2ab - 2bc - 2ca) \\
&= \frac{1}{2}\{(a - b)^2 + (b - c)^2 + (c - a)^2\} \ge 0
\end{aligned}
$$

등호는 $a - b = 0$, $b - c = 0$, $c - a = 0$, 즉 $a = b = c$일 때 성립합니다.
