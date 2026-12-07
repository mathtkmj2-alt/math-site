---
title: 부등식의 기본 성질과 일차부등식
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 부등식의 양변에 같은 수를 더하거나 양수를 곱해도 부등호 방향은 그대로이고, 음수를 곱하거나 나누면 바뀝니다. 일차부등식 ax>b는 a>0, a<0, a=0으로 나누어 풉니다.
formula: '\begin{aligned}&a > 0:\ x > \frac{b}{a},\quad a < 0:\ x < \frac{b}{a} \\ &a = 0:\ b \ge 0\text{이면 해가 없음, } b < 0\text{이면 모든 실수}\end{aligned}'
formulas:
  - name: 부등식의 성질 ① (추이성)
    tex: 'a > b,\ b > c \Rightarrow a > c'
  - name: 부등식의 성질 ② (더하기·빼기)
    tex: 'a > b \Rightarrow a + c > b + c,\ a - c > b - c'
  - name: 부등식의 성질 ③ (양수를 곱하기·나누기)
    tex: 'a > b,\ c > 0 \Rightarrow ac > bc,\ \frac{a}{c} > \frac{b}{c}'
  - name: 부등식의 성질 ④ (음수를 곱하기·나누기)
    tex: 'a > b,\ c < 0 \Rightarrow ac < bc,\ \frac{a}{c} < \frac{b}{c}'
    note: '부등호의 방향이 바뀜'
  - name: '$ax > b$의 해'
    tex: '\begin{aligned}&a > 0:\ x > \frac{b}{a} \\ &a < 0:\ x < \frac{b}{a} \\ &a = 0:\ \begin{cases} b \ge 0 \text{이면 해가 없음} \\ b < 0 \text{이면 모든 실수} \end{cases}\end{aligned}'
figure: |
  size 320 130
  point Z -6.6 0 -
  point A1 -2.5 0 -
  point A2 0.37 0 -
  point A3 0.63 0 -
  point A4 3 0 -
  seg A1-A2 A3-A4
  thick A3-A4
  point Am 0.5 0 s "b/a"
  circle Am 0.13
  text -4.7 0 "a > 0 : x > b/a"
  point B1 -2.5 -1.4 -
  point B2 0.37 -1.4 -
  point B3 0.63 -1.4 -
  point B4 3 -1.4 -
  seg B1-B2 B3-B4
  thick B1-B2
  point Bm 0.5 -1.4 s "b/a"
  circle Bm 0.13
  text -4.7 -1.4 "a < 0 : x < b/a"
  caption ax > b의 해 (○는 경계의 수를 포함하지 않음)
points:
  - '$a$, $b$, $c$는 실수. 허수는 대소 관계가 없으므로 부등식의 모든 문자는 실수로 생각함'
  - '**일차부등식**: 모든 항을 좌변으로 이항하여 정리했을 때 $ax + b > 0$, $ax + b < 0$, $ax + b \ge 0$, $ax + b \le 0$ ($a \neq 0$) 꼴이 되는 부등식'
  - '$x$의 계수가 문자인 $ax > b$ 꼴은 $a > 0$, $a < 0$, $a = 0$인 경우로 나누어 풂'
  - '$a = 0$이면 $0 \times x > b$: $b \ge 0$이면 해가 없고, $b < 0$이면 해는 모든 실수'
order: 1220
prerequisites: [middle/inequality-properties, middle/linear-inequality]
---

## 개념

부등식의 양변에 같은 수를 더하거나 빼도, 양수를 곱하거나 양수로 나누어도 부등호의 방향은 그대로입니다. 음수를 곱하거나 음수로 나누면 부등호의 방향이 바뀝니다.

일차부등식은 이항하여 $ax > b$ 꼴로 정리한 뒤 양변을 $a$로 나누어 풉니다.

## 왜 그럴까?

**음수를 곱하면 방향이 바뀌는 까닭.** $a > b$이면 $a - b > 0$이고, $c < 0$이면 $(a - b)c < 0$이므로 $ac - bc < 0$, 즉 $ac < bc$입니다.

**$a = 0$일 때.** $ax > b$는 $0 \times x > b$, 즉 $0 > b$가 됩니다. 이 식에는 $x$가 없으므로 $b < 0$이면 어떤 $x$를 넣어도 참이고(모든 실수), $b \ge 0$이면 어떤 $x$를 넣어도 거짓입니다(해가 없음).
