---
title: 삼차방정식과 사차방정식
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 다항식 f(x)가 삼차식, 사차식일 때 f(x)=0을 삼차방정식, 사차방정식이라 합니다. 좌변을 인수분해한 뒤 곱이 0일 조건으로 풀고, 인수분해가 어려우면 인수정리와 조립제법을 씁니다.
formula: '\begin{aligned}&ABC = 0 \iff A = 0\text{ 또는 }B = 0\text{ 또는 }C = 0 \\ &f(\alpha) = 0 \Rightarrow f(x) = (x - \alpha)g(x)\end{aligned}'
formulas:
  - name: 곱이 0일 조건 (삼차)
    tex: '\begin{aligned}&ABC = 0 \iff A = 0 \\ &\text{또는 } B = 0 \text{ 또는 } C = 0\end{aligned}'
  - name: 곱이 0일 조건 (사차)
    tex: '\begin{aligned}&ABCD = 0 \iff A = 0\text{ 또는 }B = 0 \\ &\text{또는 } C = 0 \text{ 또는 } D = 0\end{aligned}'
  - name: 인수정리를 이용한 인수분해
    tex: 'f(\alpha) = 0 \Rightarrow f(x) = (x - \alpha)g(x)'
    note: '$g(x)$는 조립제법으로 구함'
  - name: 근의 후보
    tex: '\alpha = \pm\frac{(\text{상수항의 약수})}{(\text{최고차항의 계수의 약수})}'
    note: '$f(x)$의 계수가 모두 정수일 때, $f(\alpha) = 0$인 유리수 $\alpha$를 찾는 범위'
points:
  - '**삼차방정식·사차방정식**: 다항식 $f(x)$가 $x$에 대한 삼차식·사차식일 때 방정식 $f(x) = 0$'
  - '**고차방정식**: 삼차 이상의 방정식'
  - '특별한 조건이 없으면 근은 복소수 범위에서 구함. 계수가 실수인 삼차방정식은 $3$개, 사차방정식은 $4$개의 근을 가짐 (중근은 겹치는 만큼 셈)'
  - '**삼중근**: 삼차방정식의 세 근이 모두 같을 때 그 근'
  - '**풀이**: 좌변을 인수분해 (공통인수, 인수분해 공식 $a^3 \pm b^3$, $(a \pm b)^3$ 등) → 각 인수를 $0$으로 놓은 일차·이차방정식을 풂'
  - '인수분해 공식이 안 되면 근의 후보 중 $f(\alpha) = 0$인 $\alpha$를 찾아 조립제법으로 $f(x) = (x - \alpha)g(x)$ 꼴로 바꿈'
  - '$\alpha$가 방정식 $f(x) = 0$의 한 근이면 $f(\alpha) = 0$'
order: 1200
prerequisites: [high/factoring-formulas, high/remainder-theorem, high/synthetic-division, high/discriminant]
---

## 개념

$f(x)$가 삼차식이면 $f(x) = 0$을 **삼차방정식**, 사차식이면 **사차방정식**이라고 합니다. 좌변을 일차식과 이차식의 곱으로 인수분해하면, 곱이 $0$일 조건에 의해 일차방정식과 이차방정식을 푸는 문제가 됩니다. 이차방정식은 근의 공식으로 풀고, 근은 복소수 범위에서 구합니다.

## 왜 그럴까?

**인수정리.** $f(\alpha) = 0$이면 $f(x)$를 $x - \alpha$로 나눈 나머지가 $f(\alpha) = 0$이므로 $f(x)$는 $x - \alpha$로 나누어떨어집니다. 몫을 $g(x)$라 하면 $f(x) = (x - \alpha)g(x)$입니다.

**근의 후보.** 계수가 정수인 $f(x) = a_n x^n + \cdots + a_1 x + a_0$이 기약분수 $\alpha = \dfrac{q}{p}$를 근으로 가지면, $f\left(\dfrac{q}{p}\right) = 0$의 양변에 $p^n$을 곱해

$$
a_n q^n + a_{n-1} q^{n-1} p + \cdots + a_0 p^n = 0
$$

입니다. $a_0 p^n$을 뺀 나머지 항은 모두 $q$의 배수이므로 $q$는 $a_0 p^n$의 약수이고, $p$와 $q$는 서로소이므로 $q$는 상수항 $a_0$의 약수입니다. 같은 방법으로 $p$는 최고차항의 계수 $a_n$의 약수입니다.
