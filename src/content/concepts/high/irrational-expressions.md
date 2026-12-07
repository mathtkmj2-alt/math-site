---
title: 무리식과 그 계산
level: high
grade: 공통수학2
category: 함수와 그래프
summary: 근호 안에 문자가 포함된 식 중 유리식으로 나타낼 수 없는 식이 무리식입니다. 무리식의 값이 실수가 되려면 근호 안의 식의 값이 0 이상, 분모가 0이 아니어야 하며, 계산은 제곱근의 성질과 분모의 유리화를 이용합니다.
formula: '\begin{aligned}&(\text{근호 안의 식의 값}) \ge 0 \\ &(\text{분모}) \neq 0\end{aligned}'
formulas:
  - name: 무리식의 값이 실수가 될 조건
    tex: '\begin{aligned}&(\text{근호 안의 식의 값}) \ge 0 \\ &(\text{분모}) \neq 0\end{aligned}'
  - name: 제곱근의 곱셈과 나눗셈
    tex: '\sqrt{a}\sqrt{b} = \sqrt{ab},\quad \frac{\sqrt{a}}{\sqrt{b}} = \sqrt{\frac{a}{b}}'
    note: '$a > 0$, $b > 0$'
  - name: 근호 밖으로 꺼내기
    tex: '\sqrt{a^2 b} = a\sqrt{b},\quad \sqrt{\frac{a}{b^2}} = \frac{\sqrt{a}}{b}'
    note: '$a > 0$, $b > 0$'
  - name: 분모의 유리화
    tex: '\frac{a}{\sqrt{b}} = \frac{a\sqrt{b}}{b}'
    note: '$a > 0$, $b > 0$'
  - name: '분모의 유리화 ($\sqrt{a} + \sqrt{b}$)'
    tex: '\frac{c}{\sqrt{a} + \sqrt{b}} = \frac{c(\sqrt{a} - \sqrt{b})}{a - b}'
    note: '$a > 0$, $b > 0$, $a \neq b$'
  - name: '분모의 유리화 ($\sqrt{a} - \sqrt{b}$)'
    tex: '\frac{c}{\sqrt{a} - \sqrt{b}} = \frac{c(\sqrt{a} + \sqrt{b})}{a - b}'
    note: '$a > 0$, $b > 0$, $a \neq b$'
points:
  - '**무리식**: 근호 안에 문자가 포함된 식 중에서 유리식으로 나타낼 수 없는 식'
  - '무리식을 계산할 때에는 근호 안의 식의 값이 0 이상, 분모가 0이 아닌 문자의 값의 범위에서만 생각함'
  - '식의 분류: 식은 **유리식**(다항식, 분수식)과 **무리식**으로 나뉨'
  - '무리식의 계산은 무리수의 계산과 마찬가지로 제곱근의 성질과 분모의 유리화를 이용함'
order: 2436
prerequisites: [high/rational-expressions, middle/square-root-properties, middle/rationalizing-denominator]
---

## 개념

$\sqrt{x + 1}$, $\dfrac{1}{\sqrt{2x}}$처럼 근호 안에 문자가 있고 유리식으로 나타낼 수 없는 식을 **무리식**이라고 합니다. 실수의 범위에서 음수의 제곱근은 없으므로 근호 안의 식의 값이 0 이상이어야 하고, 분모는 0이 아니어야 합니다. 예를 들어 $\dfrac{1}{\sqrt{x - 2}}$의 값이 실수이려면 $x - 2 \ge 0$이고 $x - 2 \neq 0$이므로 $x > 2$입니다.

## 왜 그럴까? (분모의 유리화)

분모가 $\sqrt{a} + \sqrt{b}$이면 분모와 분자에 $\sqrt{a} - \sqrt{b}$를 곱합니다. 합차 공식에 의해

$$
(\sqrt{a} + \sqrt{b})(\sqrt{a} - \sqrt{b}) = a - b
$$

이므로 분모에서 근호가 없어집니다. 분모가 $\sqrt{a} - \sqrt{b}$이면 $\sqrt{a} + \sqrt{b}$를 곱합니다.
