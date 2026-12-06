---
title: 제곱근의 곱셈과 나눗셈
level: middle
grade: 중3
category: 실수와 그 계산
summary: 제곱근끼리 곱하거나 나눌 때는 근호 안의 수끼리, 근호 밖의 수끼리 계산합니다. 근호 안에 제곱인 인수가 있으면 근호 밖으로 꺼내 √ 안을 가장 작은 자연수로 만듭니다.
formula: '\begin{aligned}&\sqrt{a}\sqrt{b} = \sqrt{ab}, \quad \frac{\sqrt{a}}{\sqrt{b}} = \sqrt{\frac{a}{b}} \\ &\sqrt{a^2 b} = a\sqrt{b}, \quad \sqrt{\frac{a}{b^2}} = \frac{\sqrt{a}}{b} \\ &(a > 0,\ b > 0)\end{aligned}'
formulas:
  - name: 제곱근의 곱셈
    tex: '\sqrt{a} \times \sqrt{b} = \sqrt{ab}'
    note: '$a > 0$, $b > 0$. 세 개 이상도 같음: $\sqrt{a}\sqrt{b}\sqrt{c} = \sqrt{abc}$'
  - name: 근호 밖에 수가 있는 곱셈
    tex: 'm\sqrt{a} \times n\sqrt{b} = mn\sqrt{ab}'
    note: '$m$, $n$은 유리수'
  - name: 제곱근의 나눗셈
    tex: '\sqrt{a} \div \sqrt{b} = \frac{\sqrt{a}}{\sqrt{b}} = \sqrt{\frac{a}{b}}'
  - name: 근호 밖에 수가 있는 나눗셈
    tex: 'm\sqrt{a} \div n\sqrt{b} = \frac{m}{n}\sqrt{\frac{a}{b}}'
    note: '$n \ne 0$'
  - name: 근호 밖으로 꺼내기(곱)
    tex: '\sqrt{a^2 b} = a\sqrt{b}'
    note: '예) $\sqrt{50} = \sqrt{5^2 \times 2} = 5\sqrt{2}$'
  - name: 근호 밖으로 꺼내기(분수)
    tex: '\sqrt{\frac{a}{b^2}} = \frac{\sqrt{a}}{b}'
    note: '예) $\sqrt{\frac{7}{16}} = \frac{\sqrt{7}}{4}$'
points:
  - '근호 안의 수끼리 곱하거나 나누고, 근호 밖의 수끼리 곱하거나 나눔'
  - '근호 안을 소인수분해해서 제곱인 인수는 모두 밖으로 꺼냄 → 근호 안은 **가장 작은 자연수**. 예) $\sqrt{72} = 6\sqrt{2}$ ($2\sqrt{18}$은 덜 정리된 것)'
  - '근호 안으로 넣을 때 근호 밖의 수가 음수이면 **부호는 밖에 두고** 양수만 제곱해서 넣음: $-3\sqrt{2} = -\sqrt{18}$ ($\sqrt{(-3)^2 \times 2}$가 아님)'
  - '곱셈과 나눗셈이 섞이면 앞에서부터 차례로. 나눗셈은 나누는 수의 역수를 곱함'
  - '계산 결과의 분모에 근호가 있으면 보통 분모를 유리화함'
order: 314
prerequisites: [middle/square-root-properties, middle/perfect-squares, middle/irrational-numbers]
---

## 공식

$a > 0$, $b > 0$이고 $m$, $n$이 유리수일 때

$$
\sqrt{a}\,\sqrt{b} = \sqrt{ab}, \qquad m\sqrt{a} \times n\sqrt{b} = mn\sqrt{ab}
$$

$$
\frac{\sqrt{a}}{\sqrt{b}} = \sqrt{\frac{a}{b}}, \qquad \sqrt{a^2 b} = a\sqrt{b}
$$

곱셈과 나눗셈이 섞인 식은 앞에서부터 차례로 계산하고, 나눗셈은 역수의 곱셈으로 바꿉니다. 예)

$$
\begin{aligned}
\sqrt{6} \div \sqrt{2} \times \sqrt{5}
&= \sqrt{6} \times \frac{1}{\sqrt{2}} \times \sqrt{5} \\
&= \sqrt{\frac{6 \times 5}{2}} = \sqrt{15}
\end{aligned}
$$

## 유도 과정

**1단계. 곱셈.** $(\sqrt{a}\sqrt{b})^2 = (\sqrt{a})^2(\sqrt{b})^2 = ab$이므로 $\sqrt{a}\sqrt{b}$는 제곱해서 $ab$가 되는 양수, 즉 $\sqrt{ab}$입니다.

**2단계. 나눗셈.** $\left(\dfrac{\sqrt{a}}{\sqrt{b}}\right)^2 = \dfrac{a}{b}$이고 $\dfrac{\sqrt{a}}{\sqrt{b}} > 0$이므로 $\dfrac{\sqrt{a}}{\sqrt{b}} = \sqrt{\dfrac{a}{b}}$입니다.

**3단계. 근호 밖으로 꺼내기.** 1단계에서 $\sqrt{a^2 b} = \sqrt{a^2}\sqrt{b} = a\sqrt{b}$이고, 2단계에서 $\sqrt{\dfrac{a}{b^2}} = \dfrac{\sqrt{a}}{\sqrt{b^2}} = \dfrac{\sqrt{a}}{b}$입니다. 거꾸로 읽으면 근호 밖의 양수를 제곱해서 근호 안으로 넣을 수 있습니다: $a\sqrt{b} = \sqrt{a^2 b}$
