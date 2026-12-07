---
title: 인수정리
level: high
grade: 공통수학1
category: 다항식
summary: 다항식 f(x)에서 f(a)=0이면 f(x)는 x−a로 나누어떨어지고, 거꾸로 x−a로 나누어떨어지면 f(a)=0입니다. 나머지정리에서 나머지가 0인 경우입니다.
formula: '\begin{aligned}&f(a) = 0 \\ &\iff f(x)\text{는 } x - a\text{로 나누어떨어짐}\end{aligned}'
formulas:
  - name: 인수정리
    tex: '\begin{aligned}&f(a) = 0 \\ &\iff f(x)\text{는 } x - a\text{로 나누어떨어짐}\end{aligned}'
  - name: 인수정리 (곱의 꼴)
    tex: 'f(a) = 0 \iff f(x) = (x - a)Q(x)'
points:
  - '**인수**: 하나의 다항식을 두 개 이상의 다항식의 곱으로 나타낼 때 각각의 식. $A = BC$($A$, $B$, $C$는 다항식)이면 $B$, $C$는 $A$의 인수'
  - '다음은 모두 $f(a) = 0$과 같은 뜻: $f(x)$를 $x - a$로 나눈 나머지가 $0$ / $f(x)$가 $x - a$로 나누어떨어짐 / $f(x)$가 $x - a$를 인수로 가짐 / $f(x) = (x - a)Q(x)$'
order: 1024
prerequisites: [high/remainder-theorem]
---

## 유도 과정

나머지정리에 의하여 $f(x)$를 $x - a$로 나눈 나머지는 $f(a)$이므로

$$
f(x) = (x - a)Q(x) + f(a)
$$

- $f(a) = 0$이면 $f(x) = (x - a)Q(x)$이므로 $f(x)$는 $x - a$로 나누어떨어집니다.
- 거꾸로 $f(x)$가 $x - a$로 나누어떨어지면 나머지 $f(a)$가 $0$입니다.

따라서 다항식의 나눗셈을 직접 하지 않아도 $f(a)$의 값만으로 $x - a$가 $f(x)$의 인수인지 알 수 있습니다.
