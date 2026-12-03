---
title: 근호를 포함한 식의 계산, 분모의 유리화
level: middle
grade: 중3
category: 실수와 그 계산
summary: 제곱근끼리의 곱셈·나눗셈은 근호 안끼리 계산하고, 덧셈·뺄셈은 근호 안이 같은 것끼리 묶습니다. 분모에 근호가 있으면 유리화하여 정리합니다.
formula: '\begin{aligned}&\sqrt{a}\sqrt{b} = \sqrt{ab}, \quad \frac{\sqrt{a}}{\sqrt{b}} = \sqrt{\frac{a}{b}} \\ &\sqrt{a^2 b} = a\sqrt{b}, \quad \frac{1}{\sqrt{a}} = \frac{\sqrt{a}}{a} \\ &m\sqrt{a} + n\sqrt{a} = (m+n)\sqrt{a} \\ &(a > 0,\ b > 0)\end{aligned}'
formulas:
  - name: 제곱근의 곱셈
    tex: '\sqrt{a}\sqrt{b} = \sqrt{ab}'
  - name: 제곱근의 나눗셈
    tex: '\frac{\sqrt{a}}{\sqrt{b}} = \sqrt{\frac{a}{b}}'
  - name: 근호 밖으로 꺼내기
    tex: '\sqrt{a^2 b} = a\sqrt{b}'
  - name: 분모의 유리화
    tex: '\frac{1}{\sqrt{a}} = \frac{\sqrt{a}}{a}'
  - name: 제곱근의 덧셈
    tex: 'm\sqrt{a} + n\sqrt{a} = (m+n)\sqrt{a}'
    note: '$m$, $n$은 유리수'
points:
  - '모든 공식은 $a > 0$, $b > 0$일 때 성립'
  - '덧셈·뺄셈은 근호 안의 수가 같은 것끼리만'
  - '**분모의 유리화**: 분모와 분자에 같은 수를 곱해 분모를 유리수로 바꾸는 것'
  - '$\frac{b}{\sqrt{a}} = \frac{b\sqrt{a}}{a}$. 분모가 $c\sqrt{a}$ 꼴이면 $\sqrt{a}$만 곱함'
order: 304
prerequisites: [middle/square-roots, middle/irrational-numbers]
---

## 공식

$a > 0$, $b > 0$일 때

$$
\sqrt{a}\,\sqrt{b} = \sqrt{ab}, \qquad \frac{\sqrt{a}}{\sqrt{b}} = \sqrt{\frac{a}{b}}
$$

$$
\sqrt{a^2 b} = a\sqrt{b}
$$

덧셈과 뺄셈은 근호 안의 수가 같은 것끼리만 모읍니다. ($m$, $n$은 유리수)

$$
m\sqrt{a} + n\sqrt{a} = (m+n)\sqrt{a}
$$

## 왜 그럴까?

**1단계. 곱셈 공식 $\sqrt{a}\sqrt{b} = \sqrt{ab}$.** $\sqrt{a}\sqrt{b}$를 제곱해 봅니다. 곱셈은 순서를 바꿔도 되므로

$$
(\sqrt{a}\sqrt{b})^2 = (\sqrt{a})^2 (\sqrt{b})^2 = ab
$$

입니다. 즉 $\sqrt{a}\sqrt{b}$는 제곱해서 $ab$가 되는 수입니다. 또 양수와 양수의 곱이므로 양수입니다. 제곱해서 $ab$가 되는 양수는 $\sqrt{ab}$ 하나뿐이므로 $\sqrt{a}\sqrt{b} = \sqrt{ab}$입니다.

**2단계. 나눗셈 공식.** 같은 방법으로 $\left(\dfrac{\sqrt{a}}{\sqrt{b}}\right)^2 = \dfrac{a}{b}$이고 $\dfrac{\sqrt{a}}{\sqrt{b}} > 0$이므로 $\dfrac{\sqrt{a}}{\sqrt{b}} = \sqrt{\dfrac{a}{b}}$입니다.

**3단계. 근호 밖으로 꺼내기.** 1단계를 이용하면 ($a > 0$)

$$
\sqrt{a^2 b} = \sqrt{a^2}\,\sqrt{b} = a\sqrt{b}
$$

예를 들어 $\sqrt{12} = \sqrt{2^2 \times 3} = 2\sqrt{3}$입니다.

**4단계. 덧셈과 뺄셈.** $\sqrt{a}$를 문자 $x$처럼 생각하면 $2x + 3x = 5x$와 같은 원리(분배법칙)로 $2\sqrt{a} + 3\sqrt{a} = 5\sqrt{a}$입니다. 하지만 $\sqrt{2} + \sqrt{3}$은 $x + y$처럼 서로 다른 것이므로 더 이상 간단히 할 수 없습니다.

## 분모의 유리화

분모에 근호가 있을 때, 분모와 분자에 같은 수를 곱해 분모를 유리수로 바꾸는 것을 **분모의 유리화**라고 합니다.

**1단계.** 분수의 분모와 분자에 0이 아닌 같은 수를 곱해도 값은 변하지 않습니다.

**2단계.** 분모 $\sqrt{a}$에 $\sqrt{a}$를 곱하면 $(\sqrt{a})^2 = a$로 근호가 사라집니다. 그래서 분모와 분자에 모두 $\sqrt{a}$를 곱합니다. ($a > 0$)

$$
\frac{b}{\sqrt{a}} = \frac{b \times \sqrt{a}}{\sqrt{a} \times \sqrt{a}} = \frac{b\sqrt{a}}{a}
$$

**3단계.** 분모가 $c\sqrt{a}$ 꼴이면 $\sqrt{a}$만 곱하면 충분합니다.

$$
\frac{1}{2\sqrt{3}} = \frac{\sqrt{3}}{2\sqrt{3} \times \sqrt{3}} = \frac{\sqrt{3}}{6}
$$

> 참고: 분모가 $\sqrt{3} + \sqrt{2}$처럼 두 항이면 곱셈 공식 $(a+b)(a-b) = a^2 - b^2$을 이용해 $\sqrt{3} - \sqrt{2}$를 곱합니다. 그러면 분모가 $3 - 2 = 1$이 됩니다.

## 예시

**예 1.** $\sqrt{18} + \sqrt{8} - \sqrt{2}$

$$
\begin{aligned}
&\sqrt{18} + \sqrt{8} - \sqrt{2} \\
&= 3\sqrt{2} + 2\sqrt{2} - \sqrt{2} \\
&= 4\sqrt{2}
\end{aligned}
$$

**예 2.** $\sqrt{6} \times \sqrt{3} + \dfrac{6}{\sqrt{2}}$

$$
\begin{aligned}
&\sqrt{6} \times \sqrt{3} + \frac{6}{\sqrt{2}} \\
&= \sqrt{18} + \frac{6\sqrt{2}}{2} \\
&= 3\sqrt{2} + 3\sqrt{2} = 6\sqrt{2}
\end{aligned}
$$

## 자주 하는 실수

- $\sqrt{2} + \sqrt{3} = \sqrt{5}$라고 쓰는 실수: $\sqrt{2} + \sqrt{3} \approx 1.414 + 1.732 = 3.146$이고 $\sqrt{5} \approx 2.236$이므로 다릅니다.
- $\sqrt{4 + 9} = \sqrt{4} + \sqrt{9}$라고 쓰는 실수: 왼쪽은 $\sqrt{13}$, 오른쪽은 $5$입니다. 곱셈과 달리 덧셈은 근호를 나눌 수 없습니다.
- 유리화할 때 분모에만 곱하고 분자에는 곱하지 않는 실수.
