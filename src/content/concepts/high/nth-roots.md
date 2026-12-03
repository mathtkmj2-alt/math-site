---
title: 거듭제곱근
level: high
grade: 대수
category: 지수함수와 로그함수
summary: n제곱해서 a가 되는 수를 a의 n제곱근이라고 합니다. 실수 범위에서 몇 개가 있는지는 n이 짝수인지 홀수인지와 a의 부호로 정해집니다.
formula: '\begin{aligned}&(\sqrt[n]{a})^n = a,\quad \sqrt[n]{a}\sqrt[n]{b} = \sqrt[n]{ab} \\ &\frac{\sqrt[n]{a}}{\sqrt[n]{b}} = \sqrt[n]{\frac{a}{b}},\quad (\sqrt[n]{a})^m = \sqrt[n]{a^m} \\ &\sqrt[m]{\sqrt[n]{a}} = \sqrt[mn]{a},\quad \sqrt[np]{a^{mp}} = \sqrt[n]{a^m}\end{aligned}'
formulas:
  - name: 거듭제곱근의 정의
    tex: '(\sqrt[n]{a})^n = a'
  - name: 거듭제곱근의 곱
    tex: '\sqrt[n]{a}\sqrt[n]{b} = \sqrt[n]{ab}'
  - name: 거듭제곱근의 몫
    tex: '\frac{\sqrt[n]{a}}{\sqrt[n]{b}} = \sqrt[n]{\frac{a}{b}}'
  - name: 거듭제곱근의 거듭제곱
    tex: '(\sqrt[n]{a})^m = \sqrt[n]{a^m}'
  - name: 거듭제곱근의 거듭제곱근
    tex: '\sqrt[m]{\sqrt[n]{a}} = \sqrt[mn]{a}'
  - name: 근호의 지수 약분
    tex: '\sqrt[np]{a^{mp}} = \sqrt[n]{a^m}'
points:
  - '**$n$제곱근**: $x^n = a$를 만족하는 $x$ ($n \ge 2$인 자연수)'
  - '실수인 $n$제곱근: $n$이 홀수이면 항상 하나 $\sqrt[n]{a}$'
  - '$n$이 짝수이면 $a > 0$일 때 $\pm\sqrt[n]{a}$, $a = 0$일 때 $0$, $a < 0$일 때 없음'
  - '성질은 $a > 0,\ b > 0$이고 $m, n$이 2 이상의 자연수, $p$는 자연수일 때'
order: 3000
prerequisites: [middle/square-roots, middle/exponent-laws]
---

## 개념

$n$이 2 이상의 자연수일 때, $n$제곱하여 실수 $a$가 되는 수, 즉

$$
x^n = a
$$

를 만족하는 $x$를 $a$의 **$n$제곱근**이라고 합니다. 제곱근, 세제곱근, 네제곱근, …을 통틀어 **거듭제곱근**이라고 합니다.

> 참고: 복소수까지 생각하면 $a$의 $n$제곱근은 $n$개가 있습니다. 이 단원에서는 **실수인 것**만 다룹니다.

## 실수인 $n$제곱근의 개수

$x^n = a$의 실근은 곡선 $y = x^n$과 직선 $y = a$의 교점의 $x$좌표입니다.

- **$n$이 홀수**일 때: $y = x^n$은 계속 증가하며 모든 실수 값을 한 번씩 지나므로, 실수인 $n$제곱근은 **항상 하나**입니다. 이것을 $\sqrt[n]{a}$로 씁니다.
- **$n$이 짝수**일 때: $y = x^n$은 $y$축에 대칭이고 $y \ge 0$인 값만 가집니다.
  - $a > 0$이면 두 개: 양수인 것 $\sqrt[n]{a}$와 음수인 것 $-\sqrt[n]{a}$
  - $a = 0$이면 하나: $0$
  - $a < 0$이면 없습니다.

| | $a > 0$ | $a = 0$ | $a < 0$ |
|---|---|---|---|
| $n$이 홀수 | $\sqrt[n]{a}$ | $0$ | $\sqrt[n]{a}$ |
| $n$이 짝수 | $\pm\sqrt[n]{a}$ | $0$ | 없음 |

예를 들어 $-8$의 세제곱근 중 실수인 것은 $\sqrt[3]{-8} = -2$이고, $16$의 네제곱근 중 실수인 것은 $\pm 2$입니다. $-16$의 네제곱근 중 실수인 것은 없습니다.

## 거듭제곱근의 성질

$a > 0,\ b > 0$이고 $m, n$이 2 이상의 자연수일 때

$$
\begin{aligned}
&(1)\ (\sqrt[n]{a})^n = a \\
&(2)\ \sqrt[n]{a}\,\sqrt[n]{b} = \sqrt[n]{ab} \\
&(3)\ \frac{\sqrt[n]{a}}{\sqrt[n]{b}} = \sqrt[n]{\frac{a}{b}} \\
&(4)\ (\sqrt[n]{a})^m = \sqrt[n]{a^m} \\
&(5)\ \sqrt[m]{\sqrt[n]{a}} = \sqrt[mn]{a} \\
&(6)\ \sqrt[np]{a^{mp}} = \sqrt[n]{a^m}
\end{aligned}
$$

((6)에서 $p$는 자연수입니다. (4)와 (6)은 $m = 1$일 때도 성립합니다.)

## 왜 그럴까? (성질 (2)의 확인)

**1단계.** $\sqrt[n]{a}$는 "$n$제곱하면 $a$가 되는 양수"입니다. 그래서 어떤 양수가 $\sqrt[n]{ab}$와 같다는 것을 보이려면, 그 수가 양수이고 $n$제곱하면 $ab$가 된다는 것만 확인하면 됩니다.

**2단계.** $\sqrt[n]{a}\,\sqrt[n]{b}$는 양수끼리의 곱이므로 양수입니다.

**3단계.** 이 수를 $n$제곱하면 지수법칙 $(xy)^n = x^n y^n$에 의해

$$
(\sqrt[n]{a}\,\sqrt[n]{b})^n = (\sqrt[n]{a})^n(\sqrt[n]{b})^n = ab
$$

**4단계.** 양수이면서 $n$제곱하여 $ab$가 되는 수는 $\sqrt[n]{ab}$ 하나뿐이므로 $\sqrt[n]{a}\,\sqrt[n]{b} = \sqrt[n]{ab}$입니다.

나머지 성질도 같은 방법(양수인지 확인하고, 거듭제곱해서 비교하기)으로 확인할 수 있습니다. 예를 들어 (5)는 $\left(\sqrt[m]{\sqrt[n]{a}}\right)^{mn} = \left\{\left(\sqrt[m]{\sqrt[n]{a}}\right)^{m}\right\}^{n} = (\sqrt[n]{a})^n = a$에서 나옵니다.

## 예시

**예 1.** $\sqrt[3]{4} \times \sqrt[3]{16} = \sqrt[3]{64} = 4$

**예 2.** $\sqrt{\sqrt[3]{729}} = \sqrt[6]{729} = \sqrt[6]{3^6} = 3$

**예 3.** $\sqrt[6]{27} = \sqrt[6]{3^3} = \sqrt[2]{3^1} = \sqrt{3}$ (성질 (6)에서 $p = 3$)

## 자주 하는 실수

- "$16$의 네제곱근"과 "$\sqrt[4]{16}$"은 다릅니다. $16$의 네제곱근 중 실수는 $\pm 2$ 두 개이고, $\sqrt[4]{16}$은 그중 양수인 $2$ 하나만 뜻합니다.
- 위 성질들은 $a > 0,\ b > 0$일 때의 성질입니다. 밑이 음수이면 그대로 쓸 수 없는 경우가 있습니다.
