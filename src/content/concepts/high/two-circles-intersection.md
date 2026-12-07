---
title: 두 원의 교점을 지나는 직선과 원
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 서로 다른 두 점에서 만나는 두 원의 교점을 지나는 직선은 두 원의 방정식을 빼서, 교점을 지나는 원은 한 방정식에 다른 방정식의 k배를 더해서 나타냅니다.
formula: '\begin{aligned}&(a - a'')x + (b - b'')y + c - c'' = 0 \\ &(\text{원 } O) + k(\text{원 } O'') = 0\ (k \neq -1)\end{aligned}'
formulas:
  - name: 두 원의 교점을 지나는 직선
    tex: '\begin{aligned}&x^2 + y^2 + ax + by + c \\ &- (x^2 + y^2 + a''x + b''y + c'') = 0\end{aligned}'
    note: '즉 $(a - a'')x + (b - b'')y + c - c'' = 0$'
  - name: 두 원의 교점을 지나는 원
    tex: '\begin{aligned}&x^2 + y^2 + ax + by + c \\ &+ k(x^2 + y^2 + a''x + b''y + c'') = 0\end{aligned}'
    note: '$k \neq -1$인 실수. 원 $O''$은 나타낼 수 없음'
  - name: 두 원이 서로 다른 두 점에서 만날 조건
    tex: 'r - r'' < d < r + r'''
    note: '반지름의 길이 $r$, $r''$ ($r > r''$), 중심 사이의 거리 $d$'
figure: |
  size 270 210
  point O 0 0 w dot
  point O' 2.5 0 e dot
  point C 1 0 -
  circle O 2
  circle O' 1.5
  circle C 1.342 dash
  point L1 1.6 -2.3 -
  point L2 1.6 2.3 -
  seg L1-L2
  point A 1.6 1.2 - dot
  point B 1.6 -1.2 - dot
  caption 교점을 지나는 직선(실선)과 원(점선)
points:
  - '두 원 $O : x^2 + y^2 + ax + by + c = 0$, $O'' : x^2 + y^2 + a''x + b''y + c'' = 0$이 서로 다른 두 점에서 만날 때'
order: 2040
prerequisites: [high/circle-general-form, high/line-through-intersection]
---

## 왜 그럴까?

두 원의 교점의 좌표는 두 방정식을 동시에 만족하므로, 실수 $k$에 대하여

$$
\begin{aligned}
&x^2 + y^2 + ax + by + c \\
&+ k(x^2 + y^2 + a'x + b'y + c') = 0
\end{aligned}
$$

도 만족합니다. 즉 이 방정식이 나타내는 도형은 $k$의 값에 관계없이 두 원의 교점을 지납니다.

- $k = -1$이면 $x^2$, $y^2$항이 없어져 $x$, $y$에 대한 일차방정식이 되므로 **두 교점을 지나는 직선**입니다.
- $k \neq -1$이면 $x^2$, $y^2$의 계수가 $1 + k$로 같고 $xy$항이 없는 이차방정식이므로 **두 교점을 지나는 원**입니다. 이때 $k$에 어떤 값을 넣어도 원 $O'$의 방정식은 만들 수 없습니다.

**만날 조건.** 두 원이 두 점에서 만나면 두 중심과 한 교점이 삼각형을 이루므로, 삼각형의 세 변의 길이 $d$, $r$, $r'$ 사이의 관계에서 $r - r' < d < r + r'$입니다.
