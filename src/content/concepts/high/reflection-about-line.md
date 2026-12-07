---
title: 직선에 대한 대칭이동
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 점 P를 직선 l에 대하여 대칭이동한 점 P′은 선분 PP′의 중점이 l 위에 있고, 직선 PP′이 l과 수직이라는 두 조건으로 구합니다.
formula: '\begin{aligned}&a \cdot \frac{x + x''}{2} + b \cdot \frac{y + y''}{2} + c = 0 \\ &\frac{y'' - y}{x'' - x} \times \left(-\frac{a}{b}\right) = -1\end{aligned}'
formulas:
  - name: 중점 조건
    tex: 'a \cdot \frac{x + x''}{2} + b \cdot \frac{y + y''}{2} + c = 0'
    note: '선분 $\text{PP}''$의 중점이 직선 $l$ 위에 있음'
  - name: 수직 조건
    tex: '\frac{y'' - y}{x'' - x} \times \left(-\frac{a}{b}\right) = -1'
    note: '직선 $\text{PP}''$과 직선 $l$이 수직'
figure: |
  size 270 200
  axes -2.4 6.6 -0.6 4.8
  point L1 -2 0 -
  point L2 6 4 -
  point P 1 4 - dot
  point Q 3 0 - dot
  point M 2 2 - dot
  seg L1-L2
  dash P-Q
  right P M L2
  ticks 1 P-M M-Q
  text 2.6 1.75 "M"
  text 4.6 4.5 "l : ax+by+c=0"
  text 1.9 4.4 "P(x, y)"
  text 4.4 0.4 "P′(x′, y′)"
  caption 직선 l은 선분 PP′의 수직이등분선
points:
  - '점 $\text{P}(x, y)$를 직선 $l : ax + by + c = 0$에 대하여 대칭이동한 점을 $\text{P}''(x'', y'')$이라 할 때의 두 조건'
  - '직선 $l$은 선분 $\text{PP}''$의 수직이등분선'
  - '직선 $y = -x$에 대한 대칭이동: $(x, y) \longrightarrow (-y, -x)$'
order: 2052
prerequisites: [high/reflection, high/parallel-perpendicular-lines, high/section-formula]
---

## 왜 그럴까?

점 P를 직선 $l$에 대하여 대칭이동하면 $l$은 선분 PP′을 수직으로 이등분합니다. 그래서

- **중점 조건:** 선분 PP′의 중점 $\text{M}\left(\dfrac{x + x'}{2}, \dfrac{y + y'}{2}\right)$이 직선 $l$ 위에 있으므로 $l$의 방정식에 대입하면 성립합니다.
- **수직 조건:** 직선 $l$의 기울기는 $-\dfrac{a}{b}$ ($b \neq 0$)이고 직선 PP′의 기울기는 $\dfrac{y' - y}{x' - x}$이므로, 두 기울기의 곱이 $-1$입니다.

두 식을 $x'$, $y'$에 대한 연립방정식으로 풀면 대칭점이 나옵니다.

**직선 $y = -x$의 경우.** 중점 조건 $\dfrac{y + y'}{2} = -\dfrac{x + x'}{2}$에서 $x' + y' = -x - y$, 수직 조건 $\dfrac{y' - y}{x' - x} = 1$에서 $x' - y' = x - y$이므로, 연립하면 $x' = -y$, $y' = -x$입니다.
