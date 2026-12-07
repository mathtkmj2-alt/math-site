---
title: 이차방정식의 풀이
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 이차방정식 ax²+bx+c=0은 인수분해나 근의 공식으로 풉니다. 복소수 범위까지 생각하면 계수가 실수인 이차방정식은 항상 두 근을 가지며, 실수인 근을 실근, 허수인 근을 허근이라고 합니다.
formula: '\begin{aligned}&x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a} \\ &x = \frac{-b'' \pm \sqrt{b''^2 - ac}}{a}\ \ (b = 2b'')\end{aligned}'
formulas:
  - name: 이차방정식
    tex: 'ax^2 + bx + c = 0'
    note: '$a \neq 0$, $a, b, c$는 상수'
  - name: 인수분해를 이용한 풀이
    tex: '\begin{aligned}&(ax - b)(cx - d) = 0 \\ &\Rightarrow x = \frac{b}{a} \text{ 또는 } x = \frac{d}{c}\end{aligned}'
  - name: 근의 공식
    tex: 'x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}'
    note: '$a, b, c$는 실수'
  - name: 짝수 공식
    tex: 'x = \frac{-b'' \pm \sqrt{b''^2 - ac}}{a}'
    note: '$ax^2 + 2b''x + c = 0$, 일차항의 계수가 짝수일 때'
points:
  - '**실근**: 실수인 근, **허근**: 허수인 근'
  - '계수가 실수인 이차방정식은 복소수 범위에서 항상 두 개의 근을 가짐. 두 근이 같은 실근이면 **중근**'
  - '‘이차방정식 $ax^2 + bx + c = 0$’이라 하면 $a \neq 0$이라는 뜻을 포함함'
  - '그냥 ‘방정식 $ax^2 + bx + c = 0$’이면 $a \neq 0$인 경우와 $a = 0$인 경우로 나누어 생각'
  - '$x = \alpha$가 근이면 $a\alpha^2 + b\alpha + c = 0$'
order: 1116
prerequisites: [middle/quadratic-formula, high/negative-square-roots]
---

## 개념

이제부터는 이차방정식의 근을 복소수 범위에서 구합니다. 예를 들어 $x^2 = -4$의 근은 $x = \pm 2i$로 허근입니다.

## 근의 공식의 유도

**1단계.** $a \neq 0$이므로 양변을 $a$로 나누고 상수항을 이항합니다.

$$
x^2 + \frac{b}{a}x = -\frac{c}{a}
$$

**2단계.** 양변에 $\left(\dfrac{b}{2a}\right)^2$을 더해 좌변을 완전제곱식으로 만듭니다.

$$
\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}
$$

**3단계.** $x^2 = k$이면 $x = \pm\sqrt{k}$이므로($k < 0$일 때도 성립)

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

**4단계.** $b = 2b'$이면 $b^2 - 4ac = 4(b'^2 - ac)$이므로

$$
x = \frac{-2b' \pm 2\sqrt{b'^2 - ac}}{2a} = \frac{-b' \pm \sqrt{b'^2 - ac}}{a}
$$
