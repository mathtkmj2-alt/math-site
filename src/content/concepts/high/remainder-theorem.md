---
title: 나머지정리
level: high
grade: 공통수학1
category: 다항식
summary: 다항식 f(x)를 일차식 x−a로 나눈 나머지는 f(a), ax+b로 나눈 나머지는 f(−b/a)입니다. 직접 나누지 않고 값을 대입하여 나머지를 구합니다.
formula: '\begin{aligned}&f(x) \div (x - a) \text{의 나머지} = f(a) \\ &f(x) \div (ax + b) \text{의 나머지} = f\left(-\frac{b}{a}\right)\end{aligned}'
formulas:
  - name: '나머지정리 ($x - a$로 나눌 때)'
    tex: 'R = f(a)'
    note: '$f(x)$를 $x - a$로 나눈 나머지가 $R$. $x - a = 0$을 만족시키는 $x$의 값을 대입'
  - name: '나머지정리 ($ax + b$로 나눌 때)'
    tex: 'R = f\left(-\frac{b}{a}\right)'
    note: '$a \neq 0$. $ax + b = 0$을 만족시키는 $x$의 값을 대입'
points:
  - '**나머지정리**: 다항식을 일차식으로 나눈 나머지를, 직접 나눗셈을 하지 않고 항등식의 성질을 이용하여 구하는 방법'
  - '다항식을 일차식으로 나눈 나머지는 상수이므로 $R$로 놓을 수 있음'
order: 1022
prerequisites: [high/identities, high/synthetic-division]
---

## 유도 과정

**1단계. 나눗셈을 등식으로 씁니다.** $f(x)$를 $x - a$로 나눈 몫을 $Q(x)$, 나머지를 $R$이라 하면

$$
f(x) = (x - a)Q(x) + R
$$

나머지의 차수는 나누는 식(일차)보다 낮아야 하므로 $R$은 상수입니다.

**2단계. 이 등식은 $x$에 대한 항등식입니다.** 따라서 어떤 값을 넣어도 성립합니다.

**3단계. $x = a$를 넣습니다.** $x - a$가 $0$이 되므로 몫 $Q(x)$를 몰라도 그 항이 사라집니다.

$$
f(a) = 0 \times Q(a) + R = R
$$

**4단계. $ax + b$로 나누는 경우.** $f(x) = (ax + b)Q(x) + R$에 $ax + b = 0$이 되는 $x = -\dfrac{b}{a}$를 넣으면

$$
f\left(-\frac{b}{a}\right) = 0 \times Q\left(-\frac{b}{a}\right) + R = R
$$
