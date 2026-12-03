---
title: 근의 공식
level: middle
grade: 중3
category: 이차방정식
summary: 이차방정식 ax²+bx+c=0의 해는 근의 공식으로 한 번에 구할 수 있습니다. 완전제곱식을 만드는 과정에서 나옵니다.
formula: 'x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}\ \ (b^2 - 4ac \ge 0)'
formulas:
  - name: '이차방정식 $ax^2 + bx + c = 0$의 근의 공식'
    tex: 'x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}'
    note: '$a \neq 0$, $b^2 - 4ac \ge 0$'
points:
  - '$b^2 - 4ac > 0$이면 서로 다른 두 근'
  - '$b^2 - 4ac = 0$이면 중근'
  - '$b^2 - 4ac < 0$이면 실수인 근이 없음'
order: 312
prerequisites: [middle/quadratic-equation]
---

## 공식

이차방정식 $ax^2 + bx + c = 0$ ($a \neq 0$)의 해는

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a} \quad (\text{단, } b^2 - 4ac \ge 0)
$$

## 유도 과정 (완전제곱식 만들기)

**1단계.** 양변을 $a$로 나눕니다. ($a \neq 0$이므로 나눌 수 있습니다.)

$$
x^2 + \frac{b}{a}x + \frac{c}{a} = 0
$$

**2단계.** 상수항을 우변으로 옮깁니다.

$$
x^2 + \frac{b}{a}x = -\frac{c}{a}
$$

**3단계.** $x$의 계수 $\dfrac{b}{a}$의 절반을 제곱한 $\left(\dfrac{b}{2a}\right)^2$을 양변에 더합니다. 그러면 좌변이 완전제곱식이 됩니다.

$$
x^2 + \frac{b}{a}x + \left(\frac{b}{2a}\right)^2 = \left(\frac{b}{2a}\right)^2 - \frac{c}{a}
$$

$$
\left(x + \frac{b}{2a}\right)^2 = \frac{b^2}{4a^2} - \frac{4ac}{4a^2} = \frac{b^2 - 4ac}{4a^2}
$$

**4단계.** 제곱근을 구합니다. ($b^2 - 4ac \ge 0$일 때)

$$
x + \frac{b}{2a} = \pm \frac{\sqrt{b^2 - 4ac}}{2a}
$$

> $\sqrt{4a^2} = 2|a|$이지만, 앞에 $\pm$가 붙어 있으므로 $a$의 부호와 상관없이 $2a$로 써도 됩니다.

**5단계.** $\dfrac{b}{2a}$를 우변으로 옮기면

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

## 해의 개수

근호 안의 $b^2 - 4ac$를 보면 해의 개수를 알 수 있습니다.

- $b^2 - 4ac > 0$: 서로 다른 두 근
- $b^2 - 4ac = 0$: 중근(한 근)
- $b^2 - 4ac < 0$: 실수인 근이 없음

> 참고: 고등학교에서는 $b^2 - 4ac$를 **판별식**이라고 부릅니다.

## 예시

$2x^2 - 3x - 2 = 0$에서 $a=2,\ b=-3,\ c=-2$이므로

$$
x = \frac{3 \pm \sqrt{9 + 16}}{4} = \frac{3 \pm 5}{4}
$$

따라서 $x = 2$ 또는 $x = -\dfrac{1}{2}$입니다.
