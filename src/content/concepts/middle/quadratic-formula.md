---
title: 근의 공식
level: middle
grade: 중3
category: 이차방정식
summary: 이차방정식 ax²+bx+c=0의 근은 근의 공식 x=(−b±√(b²−4ac))/2a로 한 번에 구할 수 있습니다. 완전제곱식을 만드는 과정을 일반적으로 적용해 얻습니다.
formula: 'x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}\ \ (b^2 - 4ac \ge 0)'
formulas:
  - name: 근의 공식
    tex: 'x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}'
    note: '이차방정식 $ax^2 + bx + c = 0$ ($a \ne 0$), 단 $b^2 - 4ac \ge 0$'
points:
  - '$b^2 - 4ac < 0$이면 근호 안이 음수가 되어 **근이 없음**'
  - '$b$가 음수이면 괄호를 써서 대입: $-(-b)$, $(-b)^2$처럼'
  - '좌변이 인수분해되면 인수분해, 되지 않으면 근의 공식을 이용'
  - '$x$의 계수가 짝수이면 [짝수 공식](../quadratic-formula-even/)이 더 간단'
order: 360
prerequisites: [middle/quadratic-completing-square]
---

## 공식

이차방정식 $ax^2 + bx + c = 0$ ($a \neq 0$)의 근은

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a} \quad (\text{단, } b^2 - 4ac \ge 0)
$$

예를 들어 $2x^2 - 5x + 1 = 0$은 $a = 2$, $b = -5$, $c = 1$이므로

$$
\begin{aligned}
x &= \frac{-(-5) \pm \sqrt{(-5)^2 - 4 \times 2 \times 1}}{2 \times 2} \\
&= \frac{5 \pm \sqrt{17}}{4}
\end{aligned}
$$

## 유도 과정 (완전제곱식 만들기)

**① 양변을 $x^2$의 계수 $a$로 나눕니다.** ($a \neq 0$이므로 나눌 수 있습니다.)

$$
x^2 + \frac{b}{a}x + \frac{c}{a} = 0
$$

**② 상수항을 우변으로 이항합니다.**

$$
x^2 + \frac{b}{a}x = -\frac{c}{a}
$$

**③ 양변에 $\left(\dfrac{x\text{의 계수}}{2}\right)^2 = \left(\dfrac{b}{2a}\right)^2$을 더합니다.**

$$
x^2 + \frac{b}{a}x + \left(\frac{b}{2a}\right)^2 = -\frac{c}{a} + \left(\frac{b}{2a}\right)^2
$$

**④ 좌변을 완전제곱식으로, 우변을 통분해 정리합니다.**

$$
\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}
$$

**⑤ 제곱근을 구합니다.** ($b^2 - 4ac \ge 0$일 때)

$$
x + \frac{b}{2a} = \pm \frac{\sqrt{b^2 - 4ac}}{2a}
$$

> $\sqrt{4a^2} = 2|a|$이지만, 앞에 $\pm$가 붙어 있으므로 $a$의 부호와 상관없이 $2a$로 써도 됩니다.

$\dfrac{b}{2a}$를 우변으로 옮기면

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

근호 안의 $b^2 - 4ac$의 부호로 근의 개수를 알 수 있습니다. [이차방정식의 근의 개수](../quadratic-root-count/)를 보세요.
