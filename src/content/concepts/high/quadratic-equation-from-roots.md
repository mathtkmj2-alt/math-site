---
title: 두 수를 근으로 하는 이차방정식
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 두 수 α, β를 근으로 하고 x²의 계수가 1인 이차방정식은 x²−(α+β)x+αβ=0입니다. 두 근의 합과 곱만 알면 이차방정식을 만들 수 있습니다.
formula: 'x^2 - (\alpha + \beta)x + \alpha\beta = 0'
formulas:
  - name: '$x^2$의 계수가 $1$일 때'
    tex: 'x^2 - (\alpha + \beta)x + \alpha\beta = 0'
    note: '$x^2 - (\text{두 근의 합})x + (\text{두 근의 곱}) = 0$'
  - name: '$x^2$의 계수가 $a$일 때'
    tex: 'a\{x^2 - (\alpha + \beta)x + \alpha\beta\} = 0'
points:
  - '두 수 $\alpha$, $\beta$를 근으로 하는 이차방정식은 $(x - \alpha)(x - \beta) = 0$을 전개한 것'
order: 1126
prerequisites: [high/vieta]
---

## 왜 그럴까?

$\alpha$, $\beta$를 근으로 하고 $x^2$의 계수가 $1$인 이차방정식은 $(x - \alpha)(x - \beta) = 0$입니다. 좌변을 전개하면

$$
(x - \alpha)(x - \beta) = x^2 - (\alpha + \beta)x + \alpha\beta
$$

이므로 $x^2 - (\alpha + \beta)x + \alpha\beta = 0$입니다. $x^2$의 계수가 $a$이면 양변에 $a$를 곱합니다.
