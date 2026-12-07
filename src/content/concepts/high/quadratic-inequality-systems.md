---
title: 연립이차부등식
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 연립부등식에서 차수가 가장 높은 부등식이 이차부등식인 것을 연립이차부등식이라 합니다. 연립일차부등식처럼 각 부등식의 해를 구해 공통부분을 찾습니다.
formula: '\begin{cases} (\text{일차부등식}) \\ (\text{이차부등식}) \end{cases} \text{ 또는 } \begin{cases} (\text{이차부등식}) \\ (\text{이차부등식}) \end{cases}'
formulas:
  - name: 연립이차부등식의 꼴
    tex: '\begin{cases} (\text{일차부등식}) \\ (\text{이차부등식}) \end{cases},\ \ \begin{cases} (\text{이차부등식}) \\ (\text{이차부등식}) \end{cases}'
  - name: 연립이차부등식의 해
    tex: '(\text{각 부등식의 해의 공통부분})'
  - name: '$A < B < C$ 꼴의 부등식'
    tex: 'A < B < C \iff \begin{cases} A < B \\ B < C \end{cases}'
figure: |
  size 300 190
  point Z -6.4 0 -
  point A1 -3 0 -
  point A2 -2.13 0 -
  point A3 -1.87 0 -
  point A4 2.87 0 -
  point A5 3.13 0 -
  point A6 4 0 -
  seg A1-A2 A3-A4 A5-A6
  thick A3-A4
  point Ma -2 0 s "−2"
  circle Ma 0.13
  point Mb 3 0 s "3"
  circle Mb 0.13
  text -5 0 "−2 < x < 3"
  point B1 -3 -1.4 -
  point B2 0.87 -1.4 -
  point B3 1.13 -1.4 -
  point B4 4 -1.4 -
  seg B1-B2 B3-B4
  thick B3-B4
  point Mc 1 -1.4 s "1"
  circle Mc 0.13 solid
  text -5 -1.4 "x ≥ 1"
  point C1 -3 -2.8 -
  point C2 0.87 -2.8 -
  point C3 1.13 -2.8 -
  point C4 2.87 -2.8 -
  point C5 3.13 -2.8 -
  point C6 4 -2.8 -
  seg C1-C2 C3-C4 C5-C6
  thick C3-C4
  point Md 1 -2.8 s "1"
  circle Md 0.13 solid
  point Me 3 -2.8 s "3"
  circle Me 0.13
  text -5 -2.8 "1 ≤ x < 3"
  caption x² − x − 6 < 0, x ≥ 1의 공통부분
points:
  - '**연립이차부등식**: 연립부등식에서 차수가 가장 높은 부등식이 이차부등식인 것'
  - '**풀이 순서**: (i) 각각의 부등식을 풂 (ii) 각 부등식의 해를 하나의 수직선 위에 나타냄 (iii) 공통부분을 찾음'
  - '각 부등식의 해의 공통부분이 없으면 연립부등식의 해는 없음'
  - '계수가 문자인 부등식은 문자의 값의 범위를 나누어 해를 구한 뒤, 주어진 해와 일치하도록 수직선 위에 나타냄'
order: 1230
prerequisites: [high/quadratic-inequality, high/linear-inequality-systems]
---

## 개념

연립이차부등식도 모든 부등식을 동시에 만족하는 $x$의 범위를 구하는 것이므로, 각 부등식의 해를 따로 구한 뒤 수직선 위에서 겹치는 부분을 찾습니다. 이차부등식의 해는 '두 근 사이' 또는 '두 근 바깥'처럼 두 부분으로 나뉠 수 있으므로 공통부분도 두 부분이 될 수 있습니다.

## 왜 그럴까?

위 그림에서 $x^2 - x - 6 = (x + 2)(x - 3) < 0$의 해는 $-2 < x < 3$이고, 이것과 $x \ge 1$이 겹치는 부분은 $1 \le x < 3$입니다. $1$은 두 부등식을 모두 만족하므로 ●, $3$은 첫 번째 부등식을 만족하지 않으므로 ○로 나타냅니다.
