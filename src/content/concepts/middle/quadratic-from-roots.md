---
title: 두 근이 주어질 때 이차방정식 구하기
level: middle
grade: 중3
category: 이차방정식
summary: 두 근이 α, β이고 x²의 계수가 a인 이차방정식은 a(x−α)(x−β)=0입니다. 두 근의 합과 곱으로도 만들 수 있고, 계수가 유리수일 때 한 근이 p+q√m이면 다른 한 근은 p−q√m입니다.
formula: '\begin{aligned}&a(x-\alpha)(x-\beta) = 0 \\ &a\{x^2 - (\alpha+\beta)x + \alpha\beta\} = 0\end{aligned}'
formulas:
  - name: 두 근이 α, β인 이차방정식
    tex: 'a(x - \alpha)(x - \beta) = 0'
    note: '$x^2$의 계수가 $a$'
  - name: 중근이 α인 이차방정식
    tex: 'a(x - \alpha)^2 = 0'
  - name: 두 근의 합이 m, 곱이 n인 이차방정식
    tex: 'a(x^2 - mx + n) = 0'
  - name: 무리수 근이 짝으로 나옴
    tex: 'p + q\sqrt{m} \text{이 근} \Rightarrow p - q\sqrt{m} \text{도 근}'
    note: '$a$, $b$, $c$가 유리수, $p$, $q$는 유리수 ($q \ne 0$), $\sqrt{m}$은 무리수'
points:
  - '전개하면 $a(x-\alpha)(x-\beta) = a\{x^2 - (\alpha+\beta)x + \alpha\beta\}$ → $x$의 계수에 두 근의 합, 상수항에 두 근의 곱'
  - '$x^2$의 계수가 주어지지 않으면 보통 1로 놓음'
  - '계수가 유리수라는 조건이 없으면 무리수 근이 짝으로 나온다고 할 수 없음'
order: 570
prerequisites: [middle/quadratic-root-coefficient]
---

## 개념

두 근이 $\alpha$, $\beta$이고 $x^2$의 계수가 $a$인 이차방정식은

$$
a(x - \alpha)(x - \beta) = 0
$$

입니다. $x = \alpha$나 $x = \beta$를 넣으면 좌변이 0이 되기 때문입니다. 중근이 $\alpha$이면 $\beta = \alpha$이므로 $a(x - \alpha)^2 = 0$입니다.

- 두 근이 $-1$, 4이고 $x^2$의 계수가 2: $2(x+1)(x-4) = 0$, 즉 $2x^2 - 6x - 8 = 0$
- 중근이 3이고 $x^2$의 계수가 $-1$: $-(x-3)^2 = 0$, 즉 $-x^2 + 6x - 9 = 0$

## 유도 과정 (합과 곱으로 만들기)

$a(x - \alpha)(x - \beta)$를 전개하면

$$
a\{x^2 - (\alpha + \beta)x + \alpha\beta\} = 0
$$

이므로 두 근의 합이 $m$, 곱이 $n$이면 $a(x^2 - mx + n) = 0$입니다. 예를 들어 합이 5, 곱이 3이고 $x^2$의 계수가 1이면 $x^2 - 5x + 3 = 0$입니다.

## 무리수 근이 짝으로 나오는 이유

$a$, $b$, $c$가 유리수일 때 근의 공식의 두 근은

$$
x = \frac{-b}{2a} \pm \frac{\sqrt{b^2 - 4ac}}{2a}
$$

로, 근호 앞의 부호만 다릅니다. 그래서 한 근이 $p + q\sqrt{m}$ ($p$, $q$는 유리수, $\sqrt{m}$은 무리수)이면 다른 한 근은 $p - q\sqrt{m}$입니다.

예를 들어 계수가 유리수인 $x^2 + kx + 1 = 0$의 한 근이 $3 - 2\sqrt{2}$이면 다른 한 근은 $3 + 2\sqrt{2}$이고, 두 근의 합 $6 = -k$에서 $k = -6$입니다. (두 근의 곱 $9 - 8 = 1$도 맞습니다.)

이 성질은 계수가 유리수일 때만 성립합니다. 예를 들어 $x^2 - 2\sqrt{3}x - 1 = 0$의 두 근은 $\sqrt{3} \pm 2$이므로, 한 근이 $\sqrt{3} + 2$일 때 다른 한 근은 $\sqrt{3} - 2$이지 $-\sqrt{3} + 2$가 아닙니다.
