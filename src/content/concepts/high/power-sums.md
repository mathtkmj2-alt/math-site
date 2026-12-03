---
title: 자연수 거듭제곱의 합
level: high
grade: 대수
category: 수열
summary: 1부터 n까지 자연수의 합, 제곱의 합, 세제곱의 합 공식입니다. (k+1)³ - k³처럼 한 차수 높은 식의 차를 더하면 가운데 항이 지워져 유도됩니다.
formula: '\begin{aligned}&\sum_{k=1}^{n} k = \frac{n(n+1)}{2} \\ &\sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6} \\ &\sum_{k=1}^{n} k^3 = \left\{\frac{n(n+1)}{2}\right\}^2\end{aligned}'
formulas:
  - name: 자연수의 합
    tex: '\sum_{k=1}^{n} k = \frac{n(n+1)}{2}'
  - name: 자연수의 제곱의 합
    tex: '\sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6}'
  - name: 자연수의 세제곱의 합
    tex: '\sum_{k=1}^{n} k^3 = \left\{\frac{n(n+1)}{2}\right\}^2'
points:
  - '자연수의 합은 첫째항 $1$, 공차 $1$인 등차수열의 합'
order: 3040
prerequisites: [high/sigma-notation, high/arithmetic-series-sum]
---

## 공식

$$
\begin{aligned}
\sum_{k=1}^{n} k &= \frac{n(n+1)}{2} \\
\sum_{k=1}^{n} k^2 &= \frac{n(n+1)(2n+1)}{6} \\
\sum_{k=1}^{n} k^3 &= \left\{\frac{n(n+1)}{2}\right\}^2
\end{aligned}
$$

첫 번째 식은 첫째항 $1$, 공차 $1$인 등차수열의 합입니다. 나머지 두 식을 유도해 봅시다.

## 유도 과정: $\sum k^2$

**1단계. 항등식 준비.** 모든 $k$에 대하여 다음이 성립합니다.

$$
(k+1)^3 - k^3 = 3k^2 + 3k + 1
$$

($(k+1)^3 = k^3 + 3k^2 + 3k + 1$을 전개한 것입니다.)

**2단계. $k = 1, 2, \cdots, n$을 넣고 모두 더하기.** 좌변을 나열하면

$$
\begin{aligned}
&(2^3 - 1^3) + (3^3 - 2^3) + \cdots \\
&\quad + \{(n+1)^3 - n^3\}
\end{aligned}
$$

인데, $2^3$, $3^3$, $\cdots$, $n^3$이 한 번은 $+$, 한 번은 $-$로 나와 모두 지워집니다. 맨 끝의 $(n+1)^3$과 맨 앞의 $-1^3$만 남으므로 좌변의 합은 $(n+1)^3 - 1$입니다.

**3단계. 우변의 합을 Σ의 성질로 나누기.** $S = \displaystyle\sum_{k=1}^{n} k^2$이라 하면

$$
(n+1)^3 - 1 = 3S + 3 \cdot \frac{n(n+1)}{2} + n
$$

**4단계. $S$에 대해 풀기.** $-1 - n = -(n+1)$이므로

$$
\begin{aligned}
3S &= (n+1)^3 - (n+1) - \frac{3n(n+1)}{2} \\
&= (n+1)\left\{(n+1)^2 - 1 - \frac{3n}{2}\right\} \\
&= (n+1)\left(n^2 + \frac{n}{2}\right) \\
&= \frac{n(n+1)(2n+1)}{2}
\end{aligned}
$$

양변을 $3$으로 나누면 $S = \dfrac{n(n+1)(2n+1)}{6}$입니다.

## 유도 과정: $\sum k^3$

**1단계.** 한 차수 높여 같은 방법을 씁니다.

$$
(k+1)^4 - k^4 = 4k^3 + 6k^2 + 4k + 1
$$

**2단계.** $k = 1$부터 $n$까지 더하면 좌변은 앞에서처럼 지워져 $(n+1)^4 - 1$이 됩니다. $T = \displaystyle\sum_{k=1}^{n} k^3$이라 하고, 앞에서 구한 공식을 넣으면

$$
\begin{aligned}
(n+1)^4 - 1 &= 4T + n(n+1)(2n+1) \\
&\quad + 2n(n+1) + n
\end{aligned}
$$

**3단계.** $T$에 대해 풀고 $(n+1)$로 묶습니다.

$$
\begin{aligned}
4T &= (n+1)^4 - (n+1) \\
&\quad - n(n+1)(2n+1) - 2n(n+1) \\
&= (n+1)\{(n+1)^3 - 1 - 2n^2 - 3n\} \\
&= (n+1)(n^3 + n^2) = n^2(n+1)^2
\end{aligned}
$$

따라서 $T = \dfrac{n^2(n+1)^2}{4} = \left\{\dfrac{n(n+1)}{2}\right\}^2$입니다. 세제곱의 합은 **자연수의 합의 제곱**과 같습니다.

## 예시

**예 1.**

$$
\begin{aligned}
\sum_{k=1}^{10} k^2 &= \frac{10 \times 11 \times 21}{6} = 385 \\
\sum_{k=1}^{10} k^3 &= 55^2 = 3025
\end{aligned}
$$

**예 2.** Σ의 성질과 함께 씁니다.

$$
\begin{aligned}
\sum_{k=1}^{10} (2k^2 - 3k) &= 2 \times 385 - 3 \times 55 \\
&= 770 - 165 = 605
\end{aligned}
$$

**예 3.** $1 \times 2 + 2 \times 3 + \cdots + n(n+1)$을 구하면

$$
\begin{aligned}
&\sum_{k=1}^{n} (k^2 + k) \\
&= \frac{n(n+1)(2n+1)}{6} + \frac{n(n+1)}{2} \\
&= \frac{n(n+1)(2n+4)}{6} \\
&= \frac{n(n+1)(n+2)}{3}
\end{aligned}
$$

$n = 2$로 확인하면 $2 + 6 = 8$이고 $\dfrac{2 \times 3 \times 4}{3} = 8$로 맞습니다.

## 자주 하는 실수

- $\displaystyle\sum_{k=1}^{n} k^2 \neq \left(\sum_{k=1}^{n} k\right)^2$입니다. 제곱의 합과 합의 제곱은 다릅니다. (세제곱의 합이 합의 제곱과 같은 것과 헷갈리지 않도록 합니다.)
- 시작 번호가 $1$이 아니면 공식을 바로 쓸 수 없습니다. $\displaystyle\sum_{k=5}^{10} k^2 = \sum_{k=1}^{10} k^2 - \sum_{k=1}^{4} k^2$처럼 바꾸어 씁니다.
