---
title: 이차함수의 그래프와 x축의 위치 관계
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 이차함수 y=ax²+bx+c의 그래프와 x축의 교점의 x좌표는 이차방정식 ax²+bx+c=0의 실근입니다. 그래서 판별식 D의 부호로 그래프가 x축과 두 점에서 만나는지, 접하는지, 만나지 않는지 알 수 있습니다.
formula: '\begin{aligned}&(y = ax^2 + bx + c\text{와 } x\text{축의} \\ &\ \ \text{교점의 } x\text{좌표}) \\ &= (ax^2 + bx + c = 0\text{의 실근})\end{aligned}'
formulas:
  - name: 그래프와 이차방정식의 해
    tex: '\begin{aligned}&(y = ax^2 + bx + c\text{와 } x\text{축의} \\ &\ \ \text{교점의 } x\text{좌표}) \\ &= (ax^2 + bx + c = 0\text{의 실근})\end{aligned}'
  - name: 판별식
    tex: 'D = b^2 - 4ac'
figure: |
  size 280 200
  axes -6.6 6.6 -1.2 3.8 noO
  parabola 1 -4 -0.8 -5.9 -2.1
  parabola 1 0 0 -1.65 1.65
  parabola 1 4 0.8 2.3 5.7
  point A -4.894 0 - dot
  point B -3.106 0 - dot
  point C 0 0 - dot
  text -4 -1.8 "D > 0"
  text 0 -1.8 "D = 0"
  text 4 -1.8 "D < 0"
  caption a > 0일 때 판별식에 따른 그래프와 x축
points:
  - '$D > 0$: 서로 다른 두 점에서 만남 (교점 2개)'
  - '$D = 0$: 한 점에서 만남, 즉 접함 (교점 1개)'
  - '$D < 0$: 만나지 않음 (교점 0개)'
  - '그래프와 $x$축의 교점의 개수 = $ax^2 + bx + c = 0$의 서로 다른 실근의 개수'
  - '그래프가 $x$축과 만나면 $D \ge 0$'
order: 1138
prerequisites: [high/quadratic-function-graph, high/discriminant]
---

## 개념

$x$축 위의 점은 $y$좌표가 $0$이므로, 그래프와 $x$축의 교점의 $x$좌표는 $y = 0$일 때의 $x$의 값, 즉 $ax^2 + bx + c = 0$의 실근입니다.

| 판별식 | 이차방정식의 근 | 그래프와 $x$축 |
|---|---|---|
| $D > 0$ | 서로 다른 두 실근 | 서로 다른 두 점에서 만남 |
| $D = 0$ | 중근 | 한 점에서 만남(접함) |
| $D < 0$ | 서로 다른 두 허근 | 만나지 않음 |

## 왜 그럴까? (꼭짓점으로 보기)

**1단계.** $y = a\left(x + \dfrac{b}{2a}\right)^2 - \dfrac{D}{4a}$이므로 꼭짓점의 $y$좌표는 $-\dfrac{D}{4a}$입니다.

**2단계. $a > 0$일 때(아래로 볼록).** $D > 0$이면 꼭짓점이 $x$축 아래에 있어 두 번 만나고, $D = 0$이면 꼭짓점이 $x$축 위의 점이라 한 점에서 만나고, $D < 0$이면 꼭짓점이 $x$축 위쪽에 있어 만나지 않습니다.

**3단계. $a < 0$일 때.** 위로 볼록하고 꼭짓점의 위치가 반대가 되어 같은 결론이 나옵니다.
