---
title: 나머지정리와 인수정리
level: high
grade: 공통수학1
category: 다항식
summary: 다항식 P(x)를 x−a로 나눈 나머지는 P(a)입니다(나머지정리). 특히 P(a)=0이면 P(x)는 x−a로 나누어떨어집니다(인수정리). 직접 나누지 않고 값만 넣어 나머지를 구할 수 있습니다.
formula: '\begin{aligned}&P(x) = (x-a)Q(x) + R \;\Rightarrow\; R = P(a) \\ &P(a) = 0 \iff x - a\text{로 나누어떨어짐}\end{aligned}'
formulas:
  - name: 나머지정리
    tex: 'P(x) = (x-a)Q(x) + R \;\Rightarrow\; R = P(a)'
  - name: 인수정리
    tex: 'P(a) = 0 \iff x - a\text{로 나누어떨어짐}'
points:
  - '**나머지정리**: $P(x)$를 $x - a$로 나눈 나머지는 $P(a)$'
  - '$ax + b$ ($a \neq 0$)로 나눈 나머지는 $P\left(-\frac{b}{a}\right)$'
  - '**인수정리**: $P(a) = 0$이면 $x - a$는 $P(x)$의 **인수**'
order: 1004
prerequisites: [high/polynomial-arithmetic, high/identities]
---

## 개념

**나머지정리**: 다항식 $P(x)$를 일차식 $x - a$로 나눈 나머지를 $R$이라 하면

$$
R = P(a)
$$

일차식 $ax + b$ ($a \neq 0$)로 나눈 나머지는 $P\left(-\dfrac{b}{a}\right)$입니다.

**인수정리**: 다항식 $P(x)$에 대하여

$$
P(a) = 0 \Leftrightarrow P(x)\text{는 } x - a\text{로 나누어떨어짐}
$$

$P(x)$가 $x - a$로 나누어떨어진다는 것은 $x - a$가 $P(x)$의 **인수**라는 뜻입니다.

## 유도 과정

**1단계. 나눗셈을 등식으로 씁니다.** $P(x)$를 $x - a$로 나눈 몫을 $Q(x)$, 나머지를 $R$이라 하면

$$
P(x) = (x - a)Q(x) + R
$$

나머지의 차수는 나누는 식 $x - a$(일차)보다 낮아야 하므로 $R$은 **상수**입니다.

**2단계. 이 등식은 항등식입니다.** 나눗셈의 결과를 등식으로 쓴 것이므로 모든 $x$에서 성립합니다. 따라서 아무 값이나 넣어도 됩니다.

**3단계. $x = a$를 넣습니다.** $x - a$가 $0$이 되는 값을 고르면 몫 $Q(x)$를 몰라도 그 항이 사라집니다.

$$
P(a) = 0 \cdot Q(a) + R = R
$$

이것이 나머지정리입니다.

**4단계. 일차식 $ax + b$로 나누는 경우.** $P(x) = (ax + b)Q(x) + R$에서 $ax + b = 0$이 되는 $x = -\dfrac{b}{a}$를 넣으면 $R = P\left(-\dfrac{b}{a}\right)$입니다.

**5단계. 인수정리.** 나머지정리에서 $R = P(a)$이므로

- $P(a) = 0$이면 $R = 0$이고, $P(x) = (x-a)Q(x)$로 나누어떨어집니다.
- 거꾸로 $P(x) = (x-a)Q(x)$이면 $x = a$를 넣어 $P(a) = 0$입니다.
