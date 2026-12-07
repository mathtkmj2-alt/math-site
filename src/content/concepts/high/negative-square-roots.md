---
title: 음수의 제곱근
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: a>0일 때 √−a=√a i로 정하고, −a의 제곱근은 ±√a i입니다. 음수의 제곱근끼리 곱하거나 나눌 때는 √a√b=√ab, √a/√b=√(a/b)가 성립하지 않는 경우가 있습니다.
formula: '\begin{aligned}&\sqrt{-a} = \sqrt{a}\,i\ \ (a > 0) \\ &a<0,\, b<0 \Rightarrow \sqrt{a}\sqrt{b} = -\sqrt{ab} \\ &a>0,\, b<0 \Rightarrow \frac{\sqrt{a}}{\sqrt{b}} = -\sqrt{\frac{a}{b}}\end{aligned}'
formulas:
  - name: 음수의 제곱근
    tex: '\sqrt{-a} = \sqrt{a}\,i'
    note: '$a > 0$. $-a$의 제곱근은 $\sqrt{a}\,i$와 $-\sqrt{a}\,i$'
  - name: 음수끼리의 곱
    tex: '\sqrt{a}\sqrt{b} = -\sqrt{ab}'
    note: '$a < 0$, $b < 0$일 때'
  - name: 양수를 음수로 나눈 몫
    tex: '\frac{\sqrt{a}}{\sqrt{b}} = -\sqrt{\frac{a}{b}}'
    note: '$a > 0$, $b < 0$일 때'
  - name: 그 외의 경우
    tex: '\sqrt{a}\sqrt{b} = \sqrt{ab},\quad \frac{\sqrt{a}}{\sqrt{b}} = \sqrt{\frac{a}{b}}'
    note: '몫은 $b \neq 0$'
points:
  - '$0$이 아닌 두 실수 $a$, $b$에 대하여 $\sqrt{a}\sqrt{b} = -\sqrt{ab}$이면 $a < 0$, $b < 0$'
  - '$0$이 아닌 두 실수 $a$, $b$에 대하여 $\dfrac{\sqrt{a}}{\sqrt{b}} = -\sqrt{\dfrac{a}{b}}$이면 $a > 0$, $b < 0$'
  - '근호 안이 음수이면 먼저 $\sqrt{-a} = \sqrt{a}\,i$로 바꾼 뒤 계산'
order: 1110
prerequisites: [high/complex-numbers, middle/square-root-properties]
---

## 개념

$a > 0$일 때 $(\sqrt{a}\,i)^2 = a i^2 = -a$이고 $(-\sqrt{a}\,i)^2 = -a$이므로 $-a$의 제곱근은 $\pm\sqrt{a}\,i$입니다. 이 중 $\sqrt{a}\,i$를 $\sqrt{-a}$로 나타냅니다.

## 왜 부호가 바뀔까?

**1단계. $a < 0$, $b < 0$일 때.** $-a > 0$, $-b > 0$이므로

$$
\begin{aligned}
\sqrt{a}\sqrt{b} &= \sqrt{-a}\,i \times \sqrt{-b}\,i \\
&= \sqrt{(-a)(-b)}\,i^2 = -\sqrt{ab}
\end{aligned}
$$

**2단계. $a > 0$, $b < 0$일 때.** $-b > 0$이므로

$$
\begin{aligned}
\frac{\sqrt{a}}{\sqrt{b}} &= \frac{\sqrt{a}}{\sqrt{-b}\,i} = \frac{\sqrt{a}\,i}{\sqrt{-b}\,i^2} \\
&= -\sqrt{\frac{a}{-b}}\,i = -\sqrt{\frac{a}{b}}
\end{aligned}
$$

마지막 등호는 $\dfrac{a}{b} < 0$이므로 $\sqrt{\dfrac{a}{b}} = \sqrt{-\dfrac{a}{b}}\,i$이기 때문입니다.
