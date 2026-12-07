---
title: 인수정리를 이용한 인수분해
level: high
grade: 공통수학1
category: 다항식
summary: 삼차 이상의 다항식 f(x)는 f(α)=0인 α를 찾아 조립제법으로 f(x)=(x−α)Q(x)로 나타낸 뒤, Q(x)를 다시 인수분해합니다. α는 ±(상수항의 약수)/(최고차항의 계수의 약수) 중에서 찾습니다.
formula: '\begin{aligned}&f(\alpha) = 0 \Rightarrow f(x) = (x - \alpha)Q(x) \\ &\alpha = \pm\frac{(\text{상수항의 약수})}{(\text{최고차항의 계수의 약수})}\end{aligned}'
formulas:
  - name: 인수정리를 이용한 인수분해
    tex: 'f(\alpha) = 0 \Rightarrow f(x) = (x - \alpha)Q(x)'
    note: '$Q(x)$는 조립제법으로 구함'
  - name: '$f(\alpha) = 0$인 $\alpha$의 후보'
    tex: '\alpha = \pm\frac{(f(x)\text{의 상수항의 약수})}{(f(x)\text{의 최고차항의 계수의 약수})}'
    note: '$f(x)$의 계수가 모두 정수일 때'
points:
  - '(ⅰ) 다항식 $f(x)$에서 $f(\alpha) = 0$을 만족시키는 상수 $\alpha$의 값을 구함'
  - '(ⅱ) 조립제법을 이용하여 $f(x)$를 $x - \alpha$로 나눈 몫 $Q(x)$를 구하여 $f(x) = (x - \alpha)Q(x)$로 나타냄'
  - '(ⅲ) $Q(x)$가 더 이상 인수분해되지 않을 때까지 인수분해'
order: 1036
prerequisites: [high/factor-theorem, high/synthetic-division, high/factoring-formulas]
---

## 개념

삼차 이상의 다항식은 인수분해 공식이 바로 보이지 않는 경우가 많습니다. 이때 인수정리로 일차식 인수 $x - \alpha$를 하나 찾으면, 조립제법으로 나눈 몫 $Q(x)$는 차수가 하나 낮아지므로 다시 인수분해하기 쉬워집니다.

## 왜 그럴까?

**인수가 되는 까닭.** 인수정리에 의하여 $f(\alpha) = 0$이면 $f(x)$는 $x - \alpha$로 나누어떨어지므로 $f(x) = (x - \alpha)Q(x)$입니다.

**후보가 정해지는 까닭.** 계수가 정수인 $f(x) = a_nx^n + \cdots + a_1x + a_0$에서 기약분수 $\alpha = \dfrac{p}{q}$가 $f(\alpha) = 0$을 만족시킨다고 합시다. 양변에 $q^n$을 곱하면

$$
a_np^n + a_{n-1}p^{n-1}q + \cdots + a_0q^n = 0
$$

$a_0q^n$을 뺀 나머지 항은 모두 $p$의 배수이므로 $a_0q^n$도 $p$의 배수이고, $p$와 $q$는 서로소이므로 $p$는 $a_0$의 약수입니다. 같은 방법으로 $a_np^n$을 뺀 나머지 항이 모두 $q$의 배수이므로 $q$는 $a_n$의 약수입니다.
