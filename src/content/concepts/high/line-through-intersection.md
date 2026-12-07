---
title: 두 직선의 교점을 지나는 직선
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 한 점에서 만나는 두 직선의 교점을 지나는 직선은 두 직선의 방정식을 k배하여 더한 꼴로 나타낼 수 있습니다.
formula: 'ax + by + c + k(a''x + b''y + c'') = 0'
formulas:
  - name: 두 직선의 교점을 지나는 직선
    tex: 'ax + by + c + k(a''x + b''y + c'') = 0'
    note: '$k$는 실수. 두 직선 $ax + by + c = 0$, $a''x + b''y + c'' = 0$이 한 점에서 만날 때'
figure: |
  size 260 210
  axes -1.2 6.4 -1.6 4.6
  point P 2 2 - dot
  point A1 -1 3.5 -
  point A2 5 0.5 -
  point B1 -0.5 -0.5 -
  point B2 4.2 4.2 -
  point C1 0.5 -1 -
  point C2 3.1 4.2 -
  seg A1-A2 B1-B2
  dash C1-C2
  text 1.8 2.45 "P"
  text 4.7 1.75 "ax+by+c=0"
  text 5 4.45 "a′x+b′y+c′=0"
  caption 교점 P를 지나는 직선은 k의 값에 따라 정해진다
points:
  - '$k$에 어떤 값을 넣어도 직선 $a''x + b''y + c'' = 0$은 나타낼 수 없음 (교점을 지나는 직선 중 이 직선만 제외)'
  - '직선 $ax + by + c + k(a''x + b''y + c'') = 0$은 실수 $k$의 값에 관계없이 항상 두 직선의 교점을 지남'
order: 2012
prerequisites: [high/line-general-form, high/identities]
---

## 왜 그럴까?

**1단계. 교점을 지납니다.** 두 직선의 교점을 $\text{P}(x_0, y_0)$이라 하면 $ax_0 + by_0 + c = 0$, $a'x_0 + b'y_0 + c' = 0$이므로

$$
\begin{aligned}
&(ax_0 + by_0 + c) + k(a'x_0 + b'y_0 + c') \\
&= 0 + k \times 0 = 0
\end{aligned}
$$

즉 $k$의 값에 관계없이 점 P는 이 도형 위에 있습니다.

**2단계. 직선입니다.** 식을 정리하면 $(a + ka')x + (b + kb')y + (c + kc') = 0$으로 $x$, $y$에 대한 일차방정식이므로 직선을 나타냅니다. ($a + ka'$과 $b + kb'$이 동시에 0이면 두 직선의 기울기가 같아져 한 점에서 만난다는 조건에 어긋납니다.)

**3단계. 제외되는 직선.** 이 식이 $a'x + b'y + c' = 0$이 되려면 $ax + by + c$ 부분이 없어져야 하는데, $k$는 그 앞에 곱해져 있지 않으므로 어떤 $k$로도 만들 수 없습니다.
