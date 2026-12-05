---
title: 인수분해
level: middle
grade: 중3
category: 다항식의 곱셈과 인수분해
summary: 하나의 다항식을 두 개 이상의 다항식의 곱으로 나타내는 것을 인수분해라고 합니다. 곱셈 공식을 거꾸로 읽으면 인수분해 공식이 됩니다.
formula: '\begin{aligned}&ma + mb = m(a+b) \\ &a^2 \pm 2ab + b^2 = (a \pm b)^2 \\ &a^2 - b^2 = (a+b)(a-b) \\ &x^2 + (a+b)x + ab = (x+a)(x+b) \\ &acx^2 + (ad+bc)x + bd \\ &\quad = (ax+b)(cx+d)\end{aligned}'
formulas:
  - name: 공통인수로 묶기
    tex: 'ma + mb = m(a+b)'
  - name: 완전제곱식
    tex: 'a^2 \pm 2ab + b^2 = (a \pm b)^2'
  - name: 제곱의 차
    tex: 'a^2 - b^2 = (a+b)(a-b)'
  - name: 합과 곱 (x²의 계수가 1)
    tex: 'x^2 + (a+b)x + ab = (x+a)(x+b)'
  - name: 십자 모양 (x²의 계수가 1이 아닐 때)
    tex: '\begin{aligned}&acx^2 + (ad+bc)x + bd \\ &\quad = (ax+b)(cx+d)\end{aligned}'
points:
  - '**인수분해**: 다항식을 두 개 이상의 다항식의 곱으로 나타내는 것 (전개의 반대)'
  - '**인수**: 인수분해했을 때 곱해진 각각의 식'
  - '순서: 공통인수로 묶기 → 제곱의 차 → 완전제곱식 → 곱과 합 → 십자 모양'
  - '$x^2 + px + q$: 곱이 $q$, 합이 $p$인 두 수 $a$, $b$를 찾으면 $(x+a)(x+b)$'
order: 308
prerequisites: [middle/multiplication-formulas]
---

## 개념

다항식을 두 개 이상의 다항식의 곱으로 나타내는 것을 **인수분해**한다고 하고, 곱해진 각각의 식을 처음 식의 **인수**라고 합니다.

$$
\begin{aligned}
x^2 + 5x + 6 \;&\xrightarrow{\text{인수분해}}\; (x+2)(x+3) \\
(x+2)(x+3) \;&\xrightarrow{\text{전개}}\; x^2 + 5x + 6
\end{aligned}
$$

인수분해는 전개의 반대 방향입니다. 그래서 곱셈 공식의 좌변과 우변을 바꾸면 인수분해 공식이 됩니다.

## 공식

**공통인수로 묶기**

$$
ma + mb = m(a+b)
$$

**곱셈 공식을 거꾸로 이용하기**

$$
\begin{aligned}
a^2 + 2ab + b^2 &= (a+b)^2 \\
a^2 - 2ab + b^2 &= (a-b)^2 \\
a^2 - b^2 &= (a+b)(a-b)
\end{aligned}
$$

$$
x^2 + (a+b)x + ab = (x+a)(x+b)
$$

$$
\begin{aligned}
&acx^2 + (ad+bc)x + bd \\
&= (ax+b)(cx+d)
\end{aligned}
$$

## 인수분해하는 방법 (단계별)

**1단계. 공통인수부터 묶습니다.** 모든 항에 공통으로 들어 있는 수나 문자를 분배법칙을 거꾸로 써서 괄호 밖으로 꺼냅니다. 예) $3x^2 - 6x = 3x(x - 2)$

**2단계. 항이 두 개이고 제곱의 차 꼴인지 봅니다.** $\square^2 - \triangle^2$ 꼴이면 $(\square + \triangle)(\square - \triangle)$입니다. 예) $x^2 - 49 = (x+7)(x-7)$

**3단계. 완전제곱식인지 봅니다.** 처음 항과 끝 항이 각각 $a^2$, $b^2$ 꼴이고, 가운데 항이 $\pm 2ab$이면 $(a \pm b)^2$입니다. 예) $x^2 + 6x + 9$는 $x^2$, $3^2$이고 가운데가 $2 \times x \times 3$이므로 $(x+3)^2$입니다.

**4단계. $x^2$의 계수가 1인 이차식은 "곱과 합"을 찾습니다.** $x^2 + px + q$에서 **곱이 $q$, 합이 $p$**인 두 수 $a$, $b$를 찾으면 $(x+a)(x+b)$입니다. 곱셈 공식 $(x+a)(x+b) = x^2 + (a+b)x + ab$에서 상수항이 곱, $x$의 계수가 합이기 때문입니다.

**5단계. $x^2$의 계수가 1이 아니면 "십자 모양"으로 찾습니다.** $Ax^2 + Bx + C$에서

- 곱해서 $A$가 되는 두 수 $a$, $c$와 곱해서 $C$가 되는 두 수 $b$, $d$를 고르고,
- 엇갈려 곱한 $ad$와 $bc$의 합이 $B$가 되는 조합을 찾습니다.

그러면 $(ax+b)(cx+d)$입니다. 이것은 곱셈 공식 $(ax+b)(cx+d) = acx^2 + (ad+bc)x + bd$를 거꾸로 읽은 것입니다.

**6단계. 전개해서 검산합니다.** 인수분해한 결과를 다시 전개해 처음 식이 나오는지 확인합니다.
