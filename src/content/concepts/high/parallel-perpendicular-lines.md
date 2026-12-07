---
title: 두 직선의 위치 관계와 평행·수직 조건
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 한 평면 위의 두 직선은 평행하거나, 일치하거나, 한 점에서 만납니다. y = mx + n 꼴에서는 기울기가 같고 y절편이 다르면 평행, 기울기의 곱이 -1이면 수직입니다.
formula: '\begin{aligned}&\text{평행: } m = m'',\ n \neq n'' \\ &\text{수직: } mm'' = -1\end{aligned}'
formulas:
  - name: 두 직선의 평행 조건
    tex: 'm = m'',\ n \neq n'''
  - name: 두 직선이 일치할 조건
    tex: 'm = m'',\ n = n'''
  - name: 두 직선이 한 점에서 만날 조건
    tex: 'm \neq m'''
  - name: 두 직선의 수직 조건
    tex: 'mm'' = -1'
figure: |
  size 260 210
  axes -1.2 5.5 -1.8 4
  point A1 -1 0.5 -
  point A2 5 3.5 -
  point B1 -1 -1.5 -
  point B2 5 1.5 -
  point C1 0.5 3 -
  point C2 2.5 -1 -
  point R 1.2 1.6 -
  seg A1-A2 B1-B2 C1-C2
  right A2 R C1
  para A1-A2 B1-B2 1
  text 3.6 3.95 "y = mx + n"
  text 4 1.9 "y = m′x + n′"
  caption 기울기가 같으면 평행, 기울기의 곱이 −1이면 수직
points:
  - '두 직선 $y = mx + n$, $y = m''x + n''$에 대한 조건'
  - '한 평면 위의 두 직선의 위치 관계: **평행하다**, **일치한다**, **한 점에서 만난다**'
  - '각 조건은 역도 성립 (예: $mm'' = -1$이면 두 직선은 수직)'
  - '두 직선이 수직인 것은 한 점에서 만나는 경우의 특수한 경우'
order: 2014
prerequisites: [high/line-equation, high/distance-formula, middle/linear-function-parallel]
---

## 왜 그럴까? (평행·일치·한 점)

두 직선의 교점의 $x$좌표는 $mx + n = m'x + n'$, 즉 $(m - m')x = n' - n$의 해입니다.

- $m \neq m'$이면 해가 하나이므로 한 점에서 만납니다.
- $m = m'$, $n \neq n'$이면 $0 \times x = n' - n \neq 0$이므로 해가 없어 평행합니다.
- $m = m'$, $n = n'$이면 모든 $x$가 해이므로 일치합니다.

## 유도 과정 (수직 조건)

**1단계.** 두 직선 $y = mx + n$, $y = m'x + n'$이 수직이면, 이 두 직선에 각각 평행하고 원점을 지나는 두 직선 $y = mx$, $y = m'x$도 수직입니다.

**2단계.** 두 직선 $y = mx$, $y = m'x$와 직선 $x = 1$의 교점을 각각 $\text{P}(1, m)$, $\text{Q}(1, m')$이라 하면, $\triangle\text{POQ}$는 $\angle\text{POQ} = 90^\circ$인 직각삼각형입니다.

**3단계.** 피타고라스 정리 $\overline{\text{OP}}^2 + \overline{\text{OQ}}^2 = \overline{\text{PQ}}^2$에서

$$
\begin{aligned}
(1 + m^2) + (1 + m'^2) &= (m - m')^2 \\
2 &= -2mm' \\
mm' &= -1
\end{aligned}
$$

**4단계.** 거꾸로 $mm' = -1$이면 $\overline{\text{OP}}^2 + \overline{\text{OQ}}^2 = \overline{\text{PQ}}^2$이 성립하므로 피타고라스 정리의 역에 의하여 $\angle\text{POQ} = 90^\circ$이고, 두 직선은 수직입니다.
