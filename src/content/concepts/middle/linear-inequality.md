---
title: 일차부등식과 그 풀이
level: middle
grade: 중2
category: 일차부등식
summary: 이항하여 정리했을 때 (일차식) > 0, (일차식) < 0, (일차식) ≥ 0, (일차식) ≤ 0 꼴이 되는 부등식입니다. 이항하여 ax > b 꼴로 만든 뒤 양변을 a로 나누어 풀고, 해를 수직선 위에 나타냅니다.
formula: '\begin{aligned}&ax + b > 0,\quad ax + b < 0 \\ &ax + b \ge 0,\quad ax + b \le 0 \quad (a \neq 0)\end{aligned}'
formulas:
  - name: 일차부등식의 꼴
    tex: '\begin{aligned}&ax + b > 0,\quad ax + b < 0 \\ &ax + b \ge 0,\quad ax + b \le 0\end{aligned}'
    note: '$a \neq 0$'
  - name: 일차부등식의 해의 꼴
    tex: 'x > (\text{수}),\ x < (\text{수}),\ x \ge (\text{수}),\ x \le (\text{수})'
figure: |
  size 300 190
  point L1 -3 -0.0 -
  point R1 3 -0.0 -
  point A1 0 -0.0 s "a"
  point P1 -0.13 -0.0 -
  point Q1 0.13 -0.0 -
  seg L1-P1 Q1-R1
  thick Q1-R1
  circle A1 0.13
  text -4.3 -0.0 "x > a"
  point L2 -3 -1.5 -
  point R2 3 -1.5 -
  point A2 0 -1.5 s "a"
  point P2 -0.13 -1.5 -
  point Q2 0.13 -1.5 -
  seg L2-P2 Q2-R2
  thick P2-L2
  circle A2 0.13
  text -4.3 -1.5 "x < a"
  point L3 -3 -3.0 -
  point R3 3 -3.0 -
  point A3 0 -3.0 s "a"
  point P3 -0.13 -3.0 -
  point Q3 0.13 -3.0 -
  seg L3-P3 Q3-R3
  thick Q3-R3
  circle A3 0.13 solid
  text -4.3 -3.0 "x ≥ a"
  point L4 -3 -4.5 -
  point R4 3 -4.5 -
  point A4 0 -4.5 s "a"
  point P4 -0.13 -4.5 -
  point Q4 0.13 -4.5 -
  seg L4-P4 Q4-R4
  thick P4-L4
  circle A4 0.13 solid
  text -4.3 -4.5 "x ≤ a"
  caption ○는 경계의 수를 포함하지 않고, ●는 포함한다
points:
  - '**일차부등식**: 모든 항을 좌변으로 이항해 정리하면 위 꼴 중 하나가 되는 부등식'
  - '**해**: 부등식을 참이 되게 하는 $x$의 값. 해를 모두 구하는 것을 **부등식을 푼다**고 함'
  - '**풀이**: $x$가 있는 항은 좌변, 상수항은 우변으로 이항 → $ax > b$, $ax < b$, $ax \ge b$, $ax \le b$ ($a \neq 0$) 꼴로 정리 → 양변을 $x$의 계수 $a$로 나눔'
  - '$a < 0$으로 나누면 **부등호의 방향이 바뀜**'
  - '**수직선**: $<$, $>$는 경계에 빈 동그라미(○), $\le$, $\ge$는 색칠한 동그라미(●)'
order: 350
prerequisites: [middle/inequality-properties, middle/linear-equation]
---

## 개념

부등식의 모든 항을 좌변으로 이항하여 정리했을 때

$$
\begin{aligned}
&ax + b > 0, \quad ax + b < 0 \\
&ax + b \ge 0, \quad ax + b \le 0
\end{aligned}
$$

($a \neq 0$) 중 하나의 꼴이 되는 부등식을 **일차부등식**이라고 합니다. 부등식을 참이 되게 하는 $x$의 값을 **해**라 하고, 해를 모두 구하는 것을 **부등식을 푼다**고 합니다. 일차방정식의 해는 하나지만, 일차부등식의 해는 $x < 4$처럼 **범위**로 나옵니다.

## 푸는 순서와 그 이유

1. $x$가 있는 항은 좌변으로, 상수항은 우변으로 이항합니다. 이항은 양변에 같은 수를 더하거나 빼는 것이므로 부등호의 방향이 그대로입니다.
2. 양변을 정리하여 $ax > b$, $ax < b$, $ax \ge b$, $ax \le b$ 꼴로 만듭니다.
3. 양변을 $x$의 계수 $a$로 나눕니다. 양수로 나누면 부등호의 방향이 그대로이고, **음수로 나누면 부등호의 방향이 바뀝니다.**

$$
\begin{aligned}
-5x - 9 &< x + 3 \\
-5x - x &< 3 + 9 \\
-6x &< 12 \\
x &> -2
\end{aligned}
$$

마지막 줄에서 양변을 음수 $-6$으로 나누었으므로 $<$가 $>$로 바뀌었습니다.

## 해를 수직선에 나타내기

- $x > a$, $x < a$: 경계의 수 $a$는 해가 아니므로 **빈 동그라미(○)**
- $x \ge a$, $x \le a$: 경계의 수 $a$가 해에 들어가므로 **색칠한 동그라미(●)**
- $>$, $\ge$이면 오른쪽, $<$, $\le$이면 왼쪽으로 범위를 표시합니다.

괄호가 있거나 계수가 소수·분수인 부등식은 [복잡한 일차부등식의 풀이](../linear-inequality-complex/)에서 정리합니다.
