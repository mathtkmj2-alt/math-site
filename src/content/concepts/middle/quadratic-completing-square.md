---
title: 완전제곱식을 이용한 이차방정식의 풀이
level: middle
grade: 중3
category: 이차방정식
summary: 좌변이 인수분해되지 않는 이차방정식은 양변에 (x의 계수의 1/2)²을 더해 (x−p)²=q 꼴로 바꾼 뒤 제곱근을 이용해 풉니다.
formula: '\begin{aligned}&x^2 + bx = c \\ &\Rightarrow \left(x + \frac{b}{2}\right)^2 = c + \left(\frac{b}{2}\right)^2\end{aligned}'
formulas:
  - name: 완전제곱식 만들기
    tex: 'x^2 + bx + \left(\frac{b}{2}\right)^2 = \left(x + \frac{b}{2}\right)^2'
  - name: 완전제곱식으로 고친 꼴
    tex: '\begin{aligned}&x^2 + bx = c \\ &\Rightarrow \left(x + \frac{b}{2}\right)^2 = c + \left(\frac{b}{2}\right)^2\end{aligned}'
points:
  - '좌변을 인수분해하기 어려울 때 $(x-p)^2 = q$ 꼴로 바꾸어 푸는 방법'
  - '**순서** ① 양변을 $x^2$의 계수로 나눔'
  - '② 상수항을 우변으로 이항'
  - '③ 양변에 $\left(\dfrac{x\text{의 계수}}{2}\right)^2$을 더함'
  - '④ $(\text{완전제곱식}) = (\text{상수})$ 꼴로 정리'
  - '⑤ 제곱근을 이용해 해를 구함'
  - '인수분해가 되면 인수분해 이용, 안 되면 $(x-p)^2 = q$ 꼴로 바꾸어 제곱근 이용'
order: 358
figure: |
  size 220 200
  point P 0 0 -
  point Q 4 0 -
  point R 6 0 -
  point S 0 4 -
  point T 4 4 -
  point U 6 4 -
  point V 0 6 -
  point W 4 6 -
  point Z 6 6 -
  fill P-Q-T-S 1
  fill Q-R-U-T 3
  fill S-T-W-V 3
  fill T-U-Z-W 2
  poly P-Q-T-S
  poly Q-R-U-T
  poly S-T-W-V
  polydash T-U-Z-W
  text 2 2 "x²"
  text 5 2 "(b/2)x"
  text 2 5 "(b/2)x"
  text 5 5 "(b/2)²"
  label P-Q "x"
  label Q-R "b/2"
  label P-S "x"
  label S-V "b/2"
  caption x²+bx에 (b/2)²을 더하면 한 변이 x+b/2인 정사각형
prerequisites: [middle/quadratic-square-root-solution, middle/multiplication-formulas]
---

## 개념

인수분해가 되지 않는 이차방정식은 좌변을 완전제곱식으로 만들어 $(x - p)^2 = q$ 꼴로 바꾼 다음 [제곱근을 이용한 풀이](../quadratic-square-root-solution/)를 씁니다.

## 왜 그럴까?

곱셈 공식에서

$$
\left(x + \frac{b}{2}\right)^2 = x^2 + bx + \left(\frac{b}{2}\right)^2
$$

이므로 $x^2 + bx$에 $x$의 계수의 절반의 제곱 $\left(\dfrac{b}{2}\right)^2$을 더하면 완전제곱식이 됩니다. 넓이로 보면 위 그림처럼 넓이 $x^2$인 정사각형과 넓이 $\dfrac{b}{2}x$인 직사각형 두 개에 넓이 $\left(\dfrac{b}{2}\right)^2$인 작은 정사각형을 채우면 한 변이 $x + \dfrac{b}{2}$인 정사각형이 됩니다. 그래서 방정식의 양변에 같은 수 $\left(\dfrac{b}{2}\right)^2$을 더합니다.

## 풀이 과정

$3x^2 - 12x + 6 = 0$을 풉니다.

**① 양변을 $x^2$의 계수 3으로 나눕니다.**

$$
x^2 - 4x + 2 = 0
$$

**② 상수항을 우변으로 이항합니다.**

$$
x^2 - 4x = -2
$$

**③ 양변에 $\left(\dfrac{-4}{2}\right)^2 = 4$를 더합니다.**

$$
x^2 - 4x + 4 = -2 + 4
$$

**④ 완전제곱식으로 정리합니다.**

$$
(x - 2)^2 = 2
$$

**⑤ 제곱근을 구합니다.**

$$
x - 2 = \pm\sqrt{2} \Rightarrow x = 2 \pm \sqrt{2}
$$

이 과정을 일반적인 $ax^2 + bx + c = 0$에 적용하면 [근의 공식](../quadratic-formula/)이 나옵니다.
