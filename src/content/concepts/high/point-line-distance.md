---
title: 점과 직선 사이의 거리
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 점 P에서 직선에 내린 수선의 길이가 점과 직선 사이의 거리입니다. 직선의 식에 점의 좌표를 넣은 값의 절댓값을 계수 제곱합의 제곱근으로 나누어 구합니다.
formula: 'd = \frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}'
formulas:
  - name: 점과 직선 사이의 거리
    tex: 'd = \frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}'
    note: '점 $\text{P}(x_1, y_1)$과 직선 $ax + by + c = 0$'
  - name: 원점과 직선 사이의 거리
    tex: 'd = \frac{|c|}{\sqrt{a^2 + b^2}}'
    note: '원점과 직선 $ax + by + c = 0$'
figure: |
  size 260 210
  axes -0.6 5.5 -1 4.4
  point L1 -0.4 3.3 -
  point L2 5 -0.75 -
  point P 4 3 - dot
  point H 2.56 1.08 sw dot "H"
  seg L1-L2
  dash P-H
  right P H L2
  label P-H "d"
  text 1.6 3.35 "ax+by+c=0"
  text 4 3.45 "P(x₁, y₁)"
  caption 수선의 발 H까지의 거리 PH가 점과 직선 사이의 거리
points:
  - '**점과 직선 사이의 거리**: 점 P에서 P를 지나지 않는 직선 $l$에 내린 수선의 발을 H라 할 때, 선분 PH의 길이'
order: 2018
prerequisites: [high/line-position-general-form, high/distance-formula]
---

## 유도 과정

점 $\text{P}(x_1, y_1)$에서 직선 $l : ax + by + c = 0$에 내린 수선의 발을 $\text{H}(x_2, y_2)$라 합니다. $a \neq 0$, $b \neq 0$인 경우로 설명합니다.

**1단계. 수직 조건.** 직선 $l$의 기울기는 $-\dfrac{a}{b}$이고 직선 PH는 $l$과 수직이므로

$$
\begin{aligned}
&\frac{y_2 - y_1}{x_2 - x_1} \times \left(-\frac{a}{b}\right) = -1, \\
&\frac{x_2 - x_1}{a} = \frac{y_2 - y_1}{b}
\end{aligned}
$$

이 값을 $k$로 놓으면 $x_2 - x_1 = ak$, $y_2 - y_1 = bk$입니다.

**2단계. 거리를 $k$로 나타냅니다.**

$$
\overline{\text{PH}} = \sqrt{(ak)^2 + (bk)^2} = |k|\sqrt{a^2 + b^2}
$$

**3단계. H가 $l$ 위에 있습니다.** $ax_2 + by_2 + c = 0$에 $x_2 = x_1 + ak$, $y_2 = y_1 + bk$를 넣으면

$$
\begin{aligned}
&a(x_1 + ak) + b(y_1 + bk) + c = 0 \\
&k = -\frac{ax_1 + by_1 + c}{a^2 + b^2}
\end{aligned}
$$

**4단계.** 2단계에 넣으면

$$
\begin{aligned}
\overline{\text{PH}} &= \frac{|ax_1 + by_1 + c|}{a^2 + b^2} \times \sqrt{a^2 + b^2} \\
&= \frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}
\end{aligned}
$$

이 식은 $a = 0$ 또는 $b = 0$일 때에도 성립합니다. 원점까지의 거리는 $x_1 = y_1 = 0$을 넣은 것입니다.
