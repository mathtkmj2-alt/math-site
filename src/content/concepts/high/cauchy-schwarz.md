---
title: 코시-슈바르츠의 부등식
level: high
grade: 공통수학2
category: 집합과 명제
summary: 실수 a, b, x, y에 대하여 (a²+b²)(x²+y²)≥(ax+by)²이 성립하고, 등호는 ay=bx일 때 성립합니다.
formula: '(a^2 + b^2)(x^2 + y^2) \ge (ax + by)^2'
formulas:
  - name: 코시-슈바르츠의 부등식
    tex: '(a^2 + b^2)(x^2 + y^2) \ge (ax + by)^2'
    note: '$a$, $b$, $x$, $y$는 실수 (등호는 $ay = bx$일 때)'
points:
  - '$x^2 + y^2$의 값이 일정할 때 $ax + by$의 값의 범위, 또는 $ax + by$의 값이 일정할 때 $x^2 + y^2$의 값의 범위를 구하는 데 씀'
order: 2240
prerequisites: [high/absolute-inequality]
---

## 유도 과정

**1단계. 좌변에서 우변을 뺍니다.**

$$
\begin{aligned}
&(a^2 + b^2)(x^2 + y^2) - (ax + by)^2 \\
&= a^2x^2 + a^2y^2 + b^2x^2 + b^2y^2 \\
&\quad - (a^2x^2 + 2abxy + b^2y^2) \\
&= a^2y^2 - 2abxy + b^2x^2 \\
&= (ay - bx)^2 \ge 0
\end{aligned}
$$

**2단계. 등호 조건.** 등호는 $ay - bx = 0$, 즉 $ay = bx$일 때 성립합니다.
