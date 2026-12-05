---
title: 두 점 사이의 거리
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 좌표평면 위 두 점 사이의 거리는 두 점을 빗변의 양 끝으로 하는 직각삼각형을 만들어 피타고라스 정리로 구합니다.
formula: '\begin{aligned}&\overline{AB} = |x_2 - x_1| \\ &\overline{AB} = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}\end{aligned}'
formulas:
  - name: 수직선 위의 두 점 사이의 거리
    tex: '\overline{AB} = |x_2 - x_1|'
    note: '$A(x_1)$, $B(x_2)$'
  - name: 좌표평면 위의 두 점 사이의 거리
    tex: '\overline{AB} = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}'
    note: '$A(x_1, y_1)$, $B(x_2, y_2)$'
points:
  - '원점과 점 $A(x_1, y_1)$ 사이의 거리는 $\sqrt{x_1^2 + y_1^2}$'
order: 2000
prerequisites: [middle/pythagorean-theorem, middle/coordinate-plane, middle/absolute-value]
---

## 공식

**수직선 위**의 두 점 $A(x_1)$, $B(x_2)$ 사이의 거리는

$$
\overline{AB} = |x_2 - x_1|
$$

**좌표평면 위**의 두 점 $A(x_1, y_1)$, $B(x_2, y_2)$ 사이의 거리는

$$
\overline{AB} = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

특히 원점 $O(0, 0)$과 점 $A(x_1, y_1)$ 사이의 거리는 $\overline{OA} = \sqrt{x_1^2 + y_1^2}$입니다.

## 유도 과정 (피타고라스 정리)

**1단계. 수직선에서 거리를 정합니다.** 수직선 위의 두 점 사이의 거리는 큰 좌표에서 작은 좌표를 뺀 값입니다. 어느 쪽이 큰지 모를 때는 차에 절댓값을 씌워 $|x_2 - x_1|$로 쓰면 항상 0 이상의 길이가 됩니다.

**2단계. 직각삼각형을 만듭니다.** $x_1 \neq x_2$, $y_1 \neq y_2$라고 합시다. 점 $A$를 지나고 $x$축에 평행한 직선과, 점 $B$를 지나고 $y$축에 평행한 직선이 만나는 점을 $C$라 하면 $C$의 좌표는 $(x_2, y_1)$입니다. 두 직선은 서로 수직이므로 $\triangle ABC$는 $\angle C = 90^\circ$인 직각삼각형이고, 빗변은 $\overline{AB}$입니다.

**3단계. 두 변의 길이를 구합니다.** $A$와 $C$는 $y$좌표가 같으므로 가로 방향으로만 떨어져 있고, $B$와 $C$는 $x$좌표가 같으므로 세로 방향으로만 떨어져 있습니다. 1단계의 방법으로

$$
\overline{AC} = |x_2 - x_1|, \quad \overline{BC} = |y_2 - y_1|
$$

**4단계. 피타고라스 정리를 씁니다.** 빗변의 제곱은 나머지 두 변의 제곱의 합이고, 절댓값을 제곱하면 절댓값 기호가 필요 없어집니다($|a|^2 = a^2$).

$$
\begin{aligned}
\overline{AB}^2 &= \overline{AC}^2 + \overline{BC}^2 \\
&= (x_2 - x_1)^2 + (y_2 - y_1)^2
\end{aligned}
$$

$\overline{AB} > 0$이므로 양변의 양의 제곱근을 택하면 공식이 나옵니다.

**5단계. 삼각형이 생기지 않는 경우도 확인합니다.** $y_1 = y_2$이면 두 점이 가로로 나란하므로 $\overline{AB} = |x_2 - x_1|$입니다. 이때 공식은 $\sqrt{(x_2 - x_1)^2 + 0} = |x_2 - x_1|$이 되어 결과가 같습니다. $x_1 = x_2$일 때도 마찬가지입니다. 따라서 공식은 모든 경우에 성립합니다.
