---
title: 이차함수의 최대·최소
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 이차함수 y=ax²+bx+c를 y=a(x−p)²+q 꼴로 바꾸면, a>0일 때 x=p에서 최솟값 q를 갖고 최댓값은 없으며, a<0일 때 x=p에서 최댓값 q를 갖고 최솟값은 없습니다.
formula: '\begin{aligned}&y = a(x-p)^2 + q \\ &a > 0:\ \text{최솟값 } q \\ &a < 0:\ \text{최댓값 } q\end{aligned}'
formulas:
  - name: '$a > 0$일 때'
    tex: 'x = p \text{일 때 최솟값 } q'
    note: '최댓값은 없음'
  - name: '$a < 0$일 때'
    tex: 'x = p \text{일 때 최댓값 } q'
    note: '최솟값은 없음'
figure: |
  size 240 220
  axes -1 4.6 -0.8 5
  parabola 1 2 1 -0.1 4.1
  point V 2 1 - dot
  text 2 0.45 "(p, q)"
  caption a > 0이면 꼭짓점에서 최솟값 q
points:
  - '$x$의 값의 범위가 실수 전체일 때, 이차함수의 최대·최소는 $y = a(x-p)^2 + q$ 꼴로 바꾸어 꼭짓점에서 구함'
order: 1142
prerequisites: [high/quadratic-function-graph]
---

## 왜 그럴까?

$(x - p)^2 \ge 0$이고, 등호는 $x = p$일 때만 성립합니다.

**$a > 0$일 때.** $a(x - p)^2 \ge 0$이므로 $y \ge q$이고, $x = p$일 때 $y = q$입니다. 따라서 최솟값은 $q$입니다. $x$가 $p$에서 멀어질수록 $y$는 한없이 커지므로 최댓값은 없습니다.

**$a < 0$일 때.** $a(x - p)^2 \le 0$이므로 $y \le q$이고, $x = p$일 때 최댓값 $q$를 갖습니다. $y$는 한없이 작아지므로 최솟값은 없습니다.
