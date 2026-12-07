---
title: 연립일차부등식
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 두 개 이상의 부등식을 한 쌍으로 묶은 것을 연립부등식이라 하고, 각 부등식의 해의 공통부분이 그 해입니다. A<B<C 꼴은 A<B와 B<C를 연립하여 풉니다.
formula: '\begin{aligned}&(\text{연립부등식의 해}) = (\text{각 해의 공통부분}) \\ &A < B < C \iff \begin{cases} A < B \\ B < C \end{cases}\end{aligned}'
formulas:
  - name: 연립부등식의 해
    tex: '\begin{aligned}&(\text{연립부등식의 해}) \\ &= (\text{각 부등식의 해의 공통부분})\end{aligned}'
  - name: '$A < B < C$ 꼴의 부등식'
    tex: 'A < B < C \iff \begin{cases} A < B \\ B < C \end{cases}'
  - name: 해가 하나뿐인 경우
    tex: '\begin{cases} x \le a \\ x \ge a \end{cases} \Rightarrow x = a'
  - name: 해가 없는 경우
    tex: '\begin{aligned}&\begin{cases} x \le a \\ x \ge b \end{cases}\ (a < b) \\ &\begin{cases} x < a \\ x > a \end{cases},\ \ \begin{cases} x < a \\ x \ge a \end{cases}\end{aligned}'
    note: '공통부분이 없음'
figure: |
  size 300 190
  point Z -5.4 0 -
  point A1 -2.5 0 -
  point A2 -1.13 0 -
  point A3 -0.87 0 -
  point A4 3 0 -
  seg A1-A2 A3-A4
  thick A3-A4
  point Ma -1 0 s "a"
  circle Ma 0.13 solid
  text -4 0 "x ≥ a"
  point B1 -2.5 -1.4 -
  point B2 1.07 -1.4 -
  point B3 1.33 -1.4 -
  point B4 3 -1.4 -
  seg B1-B2 B3-B4
  thick B1-B2
  point Mb 1.2 -1.4 s "b"
  circle Mb 0.13
  text -4 -1.4 "x < b"
  point C1 -2.5 -2.8 -
  point C2 -1.13 -2.8 -
  point C3 -0.87 -2.8 -
  point C4 1.07 -2.8 -
  point C5 1.33 -2.8 -
  point C6 3 -2.8 -
  seg C1-C2 C3-C4 C5-C6
  thick C3-C4
  point Mc -1 -2.8 s "a"
  circle Mc 0.13 solid
  point Md 1.2 -2.8 s "b"
  circle Md 0.13
  text -4 -2.8 "a ≤ x < b"
  caption 두 해의 공통부분 (a < b)
points:
  - '**연립부등식**: 두 개 이상의 부등식을 한 쌍으로 묶어서 나타낸 것. 각 부등식이 일차부등식이면 **연립일차부등식**'
  - '**연립부등식의 해**: 각 부등식의 공통인 해. 해를 구하는 것을 **연립부등식을 푼다**고 함'
  - '**풀이 순서**: (i) 각각의 일차부등식을 풂 (ii) 각 해를 하나의 수직선 위에 나타냄 (iii) 공통부분을 찾음'
  - '수직선에서 등호가 포함된 경계는 ●, 포함되지 않은 경계는 ○'
  - '$a < b$일 때: $\begin{cases} x \ge a \\ x < b \end{cases} \Rightarrow a \le x < b$, $\begin{cases} x \ge a \\ x > b \end{cases} \Rightarrow x > b$, $\begin{cases} x \le a \\ x < b \end{cases} \Rightarrow x \le a$'
order: 1222
prerequisites: [high/linear-inequality-ax-b]
---

## 개념

**연립부등식**은 여러 부등식을 동시에 만족해야 하므로 그 해는 각 부등식의 해가 **모두 겹치는 부분**입니다. 수직선 위에 각 해를 그리면 겹치는 부분이 한눈에 보입니다.

**$A < B < C$ 꼴**은 $A < B$와 $B < C$가 동시에 성립한다는 뜻이므로 두 부등식을 연립한 것입니다.

## 왜 그럴까?

**해가 하나뿐인 경우.** $x \le a$이면서 $x \ge a$인 수는 $a$ 하나뿐입니다.

**해가 없는 경우.** $a < b$일 때 $x \le a$인 수는 모두 $b$보다 작으므로 $x \ge b$를 만족할 수 없습니다. $x < a$인 수는 $a$보다 작으므로 $x \ge a$나 $x > a$와 겹치는 부분이 없습니다.
