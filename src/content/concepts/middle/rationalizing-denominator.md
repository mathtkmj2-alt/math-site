---
title: 분모의 유리화
level: middle
grade: 중3
category: 실수와 그 계산
summary: 분모가 근호가 있는 무리수일 때 분모와 분자에 같은 수를 곱해 분모를 유리수로 고치는 것을 분모의 유리화라고 합니다. 분모가 √b이면 분모, 분자에 √b를 곱합니다.
formula: '\begin{aligned}&\frac{a}{\sqrt{b}} = \frac{a\sqrt{b}}{b}, \quad \frac{\sqrt{a}}{\sqrt{b}} = \frac{\sqrt{ab}}{b} \\ &\frac{\sqrt{a} \pm \sqrt{b}}{\sqrt{c}} = \frac{\sqrt{ac} \pm \sqrt{bc}}{c}\end{aligned}'
formulas:
  - name: 분모의 유리화 (분자가 유리수)
    tex: '\frac{a}{\sqrt{b}} = \frac{a \times \sqrt{b}}{\sqrt{b} \times \sqrt{b}} = \frac{a\sqrt{b}}{b}'
    note: '$b > 0$'
  - name: 분모의 유리화 (분자가 제곱근)
    tex: '\frac{\sqrt{a}}{\sqrt{b}} = \frac{\sqrt{a} \times \sqrt{b}}{\sqrt{b} \times \sqrt{b}} = \frac{\sqrt{ab}}{b}'
    note: '$a > 0$, $b > 0$'
  - name: 분모가 $c\sqrt{b}$ 꼴
    tex: '\frac{a}{c\sqrt{b}} = \frac{a\sqrt{b}}{cb}'
    note: '근호 부분 $\sqrt{b}$만 곱함'
  - name: 분배법칙을 이용한 분모의 유리화
    tex: '\begin{aligned}\frac{\sqrt{a} \pm \sqrt{b}}{\sqrt{c}} &= \frac{(\sqrt{a} \pm \sqrt{b})\sqrt{c}}{\sqrt{c}\sqrt{c}} \\ &= \frac{\sqrt{ac} \pm \sqrt{bc}}{c}\end{aligned}'
    note: '$a > 0$, $b > 0$, $c > 0$'
points:
  - '**분모의 유리화**: 분모가 근호가 있는 무리수일 때, 분모와 분자에 0이 아닌 같은 수를 곱해 분모를 유리수로 고치는 것'
  - '분모의 **근호 부분만** 분모와 분자에 똑같이 곱함'
  - '분모가 $\sqrt{a^2 b}$ 꼴이면 먼저 $a\sqrt{b}$로 고친 뒤 유리화. 예) $\frac{3}{\sqrt{20}} = \frac{3}{2\sqrt{5}} = \frac{3\sqrt{5}}{10}$'
order: 516
prerequisites: [middle/radical-operations]
---

## 개념

분수의 분모와 분자에 0이 아닌 같은 수를 곱해도 값은 같습니다. 분모 $\sqrt{b}$에 $\sqrt{b}$를 곱하면 $(\sqrt{b})^2 = b$로 근호가 없어지므로, 분모와 분자에 모두 $\sqrt{b}$를 곱합니다. 이것이 **분모의 유리화**입니다.

## 유도 과정

1. 분모가 $\sqrt{b}$이면 분모·분자에 $\sqrt{b}$를 곱해 $\dfrac{a}{\sqrt{b}} = \dfrac{a\sqrt{b}}{b}$
2. 분모가 $c\sqrt{b}$이면 근호 부분 $\sqrt{b}$만 곱하면 분모가 $cb$가 됩니다. 예) $\dfrac{5}{3\sqrt{2}} = \dfrac{5\sqrt{2}}{3 \times 2} = \dfrac{5\sqrt{2}}{6}$
3. 분자가 두 항이면 분배법칙으로 각 항에 곱합니다. 예)

$$
\begin{aligned}
\frac{\sqrt{3} + \sqrt{7}}{\sqrt{2}}
&= \frac{(\sqrt{3} + \sqrt{7})\sqrt{2}}{\sqrt{2}\sqrt{2}} \\
&= \frac{\sqrt{6} + \sqrt{14}}{2}
\end{aligned}
$$

> 참고: 분모가 $\sqrt{a} + \sqrt{b}$처럼 두 항이면 곱셈 공식 $(x+y)(x-y) = x^2 - y^2$을 이용해 분모·분자에 $\sqrt{a} - \sqrt{b}$를 곱합니다. 분모는 $a - b$가 됩니다.
