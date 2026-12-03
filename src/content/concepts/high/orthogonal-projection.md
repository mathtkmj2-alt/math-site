---
title: 정사영
level: high
grade: 기하
category: 공간도형과 공간좌표
summary: 도형의 각 점에서 평면에 수선을 내려 생기는 그림자가 정사영입니다. 선분의 길이와 도형의 넓이는 이루는 각 θ에 대하여 cos θ배가 됩니다.
formula: '\begin{aligned}&\overline{A''B''} = \overline{AB}\cos\theta \\ &S'' = S\cos\theta\end{aligned}'
formulas:
  - name: 정사영의 길이
    tex: '\overline{A''B''} = \overline{AB}\cos\theta'
  - name: 정사영의 넓이
    tex: 'S'' = S\cos\theta'
points:
  - '**정사영**: 점 $P$에서 평면 $\alpha$에 내린 수선의 발 $P''$. 도형의 각 점의 정사영 전체가 도형의 정사영'
  - '**직선과 평면이 이루는 각**: 직선과 그 정사영이 이루는 각'
  - '$\theta$ ($0^\circ \le \theta \le 90^\circ$)는 선분 또는 도형이 있는 평면과 $\alpha$가 이루는 각'
order: 7012
prerequisites: [high/three-perpendiculars, middle/trig-ratios]
---

## 개념

점 $P$에서 평면 $\alpha$에 내린 수선의 발 $P'$을 점 $P$의 평면 $\alpha$ 위로의 **정사영**이라고 합니다. 도형 $F$의 각 점의 정사영 전체로 이루어진 도형 $F'$을 도형 $F$의 정사영이라고 합니다. 햇빛이 평면에 수직으로 내리쬘 때 생기는 그림자를 떠올리면 됩니다.

- **직선과 평면이 이루는 각**: 직선 $l$이 평면 $\alpha$와 수직이 아니고 만날 때, $l$과 $l$의 정사영 $l'$이 이루는 각 $\theta$를 직선과 평면이 이루는 각이라고 합니다.

## 공식

선분 $AB$와 평면 $\alpha$가 이루는 각이 $\theta$, 넓이가 $S$인 평면도형이 있는 평면과 $\alpha$가 이루는 각이 $\theta$ ($0^\circ \le \theta \le 90^\circ$)일 때

$$
\begin{aligned}
\overline{A'B'} &= \overline{AB}\cos\theta \\
S' &= S\cos\theta
\end{aligned}
$$

($A'$, $B'$은 $A$, $B$의 정사영, $S'$은 도형의 정사영의 넓이)

## 유도 과정 1: 선분의 정사영

**1단계.** 점 $A$, $B$에서 평면 $\alpha$에 내린 수선의 발을 $A'$, $B'$이라 합니다. 두 수선 $AA'$, $BB'$은 같은 평면 $\alpha$에 수직이므로 평행하고, 네 점 $A$, $B$, $B'$, $A'$은 한 평면 위에 있습니다.

**2단계.** 그 평면 위에서 점 $A$를 지나고 $A'B'$에 평행한 직선을 그어 $BB'$(또는 그 연장선)과 만나는 점을 $C$라 합니다. 사각형 $AA'B'C$는 직사각형이므로 $\overline{AC} = \overline{A'B'}$입니다.

**3단계.** $AC \parallel A'B'$이므로 $\angle BAC = \theta$이고, $\angle ACB = 90^\circ$입니다. 직각삼각형 $ACB$에서

$$
\overline{A'B'} = \overline{AC} = \overline{AB}\cos\theta
$$

## 유도 과정 2: 넓이의 정사영

**1단계.** 삼각형 $ABC$가 있는 평면을 $\beta$, $\alpha$와 $\beta$의 교선을 $l$이라 합니다. 먼저 변 $BC$가 $l$ 위에 있는 경우를 생각합니다.

**2단계.** 점 $A$에서 $BC$에 내린 수선의 발을 $H$, $A$의 정사영을 $A'$이라 합니다. $\overline{AA'} \perp \alpha$, $\overline{AH} \perp BC$이므로 삼수선 정리에 의해 $\overline{A'H} \perp BC$입니다.

**3단계.** $\overline{AH} \perp l$, $\overline{A'H} \perp l$이므로 $\angle AHA'$은 두 평면의 이면각 $\theta$입니다. 직각삼각형 $AA'H$에서

$$
\overline{A'H} = \overline{AH}\cos\theta
$$

**4단계.** 정사영인 삼각형 $A'BC$는 밑변 $BC$, 높이 $\overline{A'H}$인 삼각형이므로

$$
\begin{aligned}
S' &= \frac{1}{2} \times \overline{BC} \times \overline{AH}\cos\theta \\
&= S\cos\theta
\end{aligned}
$$

**5단계.** 일반적인 경우로 넓힙니다. 한 변이 $l$에 평행한 삼각형은 $\alpha$에 수직인 방향으로 평행이동하여 그 변이 평면 $\alpha$ 위(옮긴 평면과 $\alpha$의 교선 위)에 오게 할 수 있고, 이렇게 옮겨도 정사영은 변하지 않습니다. 어떤 삼각형이든 한 꼭짓점을 지나며 $l$에 평행한 직선으로 자르면 이런 삼각형 두 개로 나뉘고, 다각형은 삼각형으로 나눌 수 있으므로 $S' = S\cos\theta$가 성립합니다. 곡선으로 둘러싸인 도형도 이런 조각들로 잘게 나누어 생각하면 같은 관계가 성립합니다.

## 예시

**예 1.** 길이가 $6$인 선분 $AB$와 평면 $\alpha$가 이루는 각이 $30^\circ$이면 정사영의 길이는

$$
6\cos 30^\circ = 6 \times \frac{\sqrt{3}}{2} = 3\sqrt{3}
$$

**예 2.** 한 변의 길이가 $4$인 정사각형이 있는 평면과 평면 $\alpha$가 이루는 각이 $60^\circ$이면 정사영의 넓이는

$$
16\cos 60^\circ = 16 \times \frac{1}{2} = 8
$$

**예 3.** 넓이가 $10$인 삼각형의 평면 $\alpha$ 위로의 정사영의 넓이가 $5\sqrt{3}$이면

$$
\cos\theta = \frac{5\sqrt{3}}{10} = \frac{\sqrt{3}}{2}
$$

이므로 두 평면이 이루는 각은 $\theta = 30^\circ$입니다.

## 자주 하는 실수

- 정사영의 넓이가 원래 넓이보다 커질 수 있다고 생각합니다. $0 \le \cos\theta \le 1$이므로 정사영은 원래 도형보다 커지지 않습니다.
- $\theta$를 두 평면이 아니라 평면과 그 위의 아무 선분이 이루는 각으로 잡습니다. 넓이 공식의 $\theta$는 **두 평면이 이루는 각**(교선에 수직인 두 선분 사이의 각)입니다.
