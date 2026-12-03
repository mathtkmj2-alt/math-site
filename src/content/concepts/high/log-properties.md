---
title: 로그의 성질
level: high
grade: 대수
category: 지수함수와 로그함수
summary: 곱의 로그는 로그의 합, 몫의 로그는 로그의 차가 됩니다. 모두 지수법칙에서 바로 나옵니다.
formula: '\begin{aligned}&\log_a MN = \log_a M + \log_a N \\ &\log_a \frac{M}{N} = \log_a M - \log_a N \\ &\log_a M^k = k\log_a M \\ &\log_a b = \frac{\log_c b}{\log_c a}\end{aligned}'
formulas:
  - name: 곱의 로그
    tex: '\log_a MN = \log_a M + \log_a N'
  - name: 몫의 로그
    tex: '\log_a \frac{M}{N} = \log_a M - \log_a N'
  - name: 거듭제곱의 로그
    tex: '\log_a M^k = k\log_a M'
    note: '$k$는 실수'
  - name: 밑변환 공식
    tex: '\log_a b = \frac{\log_c b}{\log_c a}'
    note: '$b > 0$, $c > 0$, $c \neq 1$'
points:
  - '모든 공식은 $a > 0$, $a \neq 1$, $M > 0$, $N > 0$일 때 성립'
order: 3006
prerequisites: [high/logarithm-definition]
---

## 로그의 정의

$a > 0,\ a \neq 1,\ N > 0$일 때

$$
a^x = N \iff x = \log_a N
$$

아래 성질은 모두 $a > 0,\ a \neq 1,\ M > 0,\ N > 0$에서 성립합니다.

## 성질 1. 곱의 로그

$$
\log_a MN = \log_a M + \log_a N
$$

**유도.** $\log_a M = m,\ \log_a N = n$이라 하면 로그의 정의에 따라 $M = a^m,\ N = a^n$입니다. 지수법칙에 따라

$$
MN = a^m \cdot a^n = a^{m+n}
$$

이므로, 다시 로그의 정의에 따라

$$
\log_a MN = m + n = \log_a M + \log_a N
$$

## 성질 2. 몫의 로그

$$
\log_a \frac{M}{N} = \log_a M - \log_a N
$$

**유도.** 같은 방법으로 $\dfrac{M}{N} = \dfrac{a^m}{a^n} = a^{m-n}$이므로 $\log_a \dfrac{M}{N} = m - n$입니다.

## 성질 3. 거듭제곱의 로그

$$
\log_a M^k = k \log_a M \quad (k\text{는 실수})
$$

**유도.** $M^k = (a^m)^k = a^{mk}$이므로 $\log_a M^k = km = k\log_a M$입니다.

## 성질 4. 밑변환 공식

$$
\log_a b = \frac{\log_c b}{\log_c a} \quad (b > 0,\ c > 0,\ c \neq 1)
$$

**유도.** $\log_a b = x$라 하면 $a^x = b$입니다. 양변에 밑이 $c$인 로그를 취하고 성질 3을 쓰면

$$
\log_c a^x = \log_c b \quad\Rightarrow\quad x \log_c a = \log_c b
$$

$a \neq 1$이므로 $\log_c a \neq 0$이고, 양변을 $\log_c a$로 나누면

$$
x = \frac{\log_c b}{\log_c a}
$$

## 예시

**예 1.** $\log_2 12 - \log_2 3$의 값을 구해 봅시다. 성질 2에 따라

$$
\log_2 12 - \log_2 3 = \log_2 \frac{12}{3} = \log_2 4 = 2
$$

**예 2.** $\log_{10} 2 + \log_{10} 5$는 성질 1에 따라 $\log_{10} (2 \times 5) = \log_{10} 10 = 1$입니다.

**예 3.** $\log_4 8$의 값을 밑변환 공식으로 구해 봅시다. 밑을 2로 바꾸고 성질 3을 쓰면

$$
\log_4 8 = \frac{\log_2 8}{\log_2 4} = \frac{\log_2 2^3}{\log_2 2^2} = \frac{3}{2}
$$

실제로 $4^{3/2} = (2^2)^{3/2} = 2^3 = 8$이므로 맞습니다.

## 자주 하는 실수

$\log_a (M + N)$은 $\log_a M + \log_a N$과 **같지 않습니다**. 로그는 곱을 합으로 바꿔 줄 뿐, 합을 나눠 주지 않습니다.
