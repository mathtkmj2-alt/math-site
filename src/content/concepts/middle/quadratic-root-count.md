---
title: 이차방정식의 근의 개수
level: middle
grade: 중3
category: 이차방정식
summary: 이차방정식 ax²+bx+c=0의 근의 개수는 근의 공식의 근호 안 b²−4ac의 부호로 정해집니다. 양수이면 2개, 0이면 1개(중근), 음수이면 근이 없습니다.
formula: '\begin{aligned}&b^2 - 4ac > 0 \Rightarrow \text{서로 다른 두 근} \\ &b^2 - 4ac = 0 \Rightarrow \text{중근} \\ &b^2 - 4ac < 0 \Rightarrow \text{근이 없음}\end{aligned}'
formulas:
  - name: 서로 다른 두 근 (2개)
    tex: 'b^2 - 4ac > 0 \Rightarrow x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}'
  - name: 중근 (1개)
    tex: 'b^2 - 4ac = 0 \Rightarrow x = -\frac{b}{2a}'
  - name: 근이 없음
    tex: 'b^2 - 4ac < 0'
  - name: 근을 가질 조건
    tex: 'b^2 - 4ac \ge 0'
  - name: 짝수 공식일 때
    tex: '\begin{aligned}&ax^2 + 2b''x + c = 0 \text{은} \\ &b''^2 - ac \text{의 부호로 판단}\end{aligned}'
points:
  - '이차방정식 $ax^2 + bx + c = 0$ ($a \ne 0$)의 근의 개수는 $b^2 - 4ac$의 부호로 결정'
  - '**판별식**: 근의 개수를 판별하는 식 $b^2 - 4ac$, 기호 $D$로 나타내기도 함'
  - '$b^2 - 4ac < 0$이면 $\sqrt{b^2 - 4ac}$가 실수로 존재하지 않아 근이 없음'
order: 366
prerequisites: [middle/quadratic-formula]
---

## 개념

이차방정식 $ax^2 + bx + c = 0$ ($a \ne 0$)의 근은 근의 공식

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

이므로 근호 안의 $b^2 - 4ac$의 부호에 따라 근의 개수가 정해집니다. 그래서 $b^2 - 4ac$를 **판별식**이라 하고 $D$로 나타내기도 합니다.

## 왜 그럴까?

- $b^2 - 4ac > 0$: $+\sqrt{b^2 - 4ac}$와 $-\sqrt{b^2 - 4ac}$가 서로 다르므로 근이 2개
- $b^2 - 4ac = 0$: $\pm\sqrt{0} = 0$이므로 근은 $x = -\dfrac{b}{2a}$ 하나(중근)
- $b^2 - 4ac < 0$: 제곱해서 음수가 되는 실수는 없으므로 근이 없음

예를 들어 $x^2 - 4x + k = 0$에서 $b^2 - 4ac = 16 - 4k$이므로 $k < 4$이면 2개, $k = 4$이면 1개, $k > 4$이면 근이 없습니다.

$x$의 계수가 짝수($b = 2b'$)이면 $b^2 - 4ac = 4(b'^2 - ac)$이므로 $b'^2 - ac$의 부호만 봐도 됩니다.

> 참고: 고등학교에서는 근의 범위를 복소수까지 넓혀 판별식을 다룹니다. [이차방정식의 판별식](../../high/discriminant/)
