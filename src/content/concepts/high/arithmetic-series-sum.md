---
title: 등차수열의 합
level: high
grade: 대수
category: 수열
summary: 등차수열의 첫째항부터 제n항까지의 합은 (항의 개수) × (첫째항 + 끝항) ÷ 2입니다. 순서를 뒤집어 더하면 바로 보입니다.
formula: 'S_n = \frac{n(a_1 + a_n)}{2} = \frac{n\{2a_1 + (n-1)d\}}{2}'
formulas:
  - name: 등차수열의 합 (첫째항과 끝항을 알 때)
    tex: 'S_n = \frac{n(a_1 + a_n)}{2}'
  - name: 등차수열의 합 (첫째항과 공차를 알 때)
    tex: 'S_n = \frac{n\{2a_1 + (n-1)d\}}{2}'
points:
  - '$a_1$은 첫째항, $a_n$은 제$n$항(끝항), $d$는 공차'
order: 3030
prerequisites: [high/arithmetic-sequence]
---

## 공식

첫째항이 $a_1$, 공차가 $d$인 등차수열의 첫째항부터 제$n$항까지의 합 $S_n$은

$$
S_n = \frac{n(a_1 + a_n)}{2} = \frac{n\{2a_1 + (n-1)d\}}{2}
$$

## 유도 과정 (거꾸로 더하기)

**1단계.** $S_n$을 앞에서부터 쓴 식과 뒤에서부터 쓴 식을 나란히 놓습니다.

$$
\begin{aligned}
S_n &= a_1 + (a_1 + d) + (a_1 + 2d) + \cdots + a_n \\
S_n &= a_n + (a_n - d) + (a_n - 2d) + \cdots + a_1
\end{aligned}
$$

**2단계.** 두 식을 같은 위치끼리 더합니다. 위의 항은 $d$씩 커지고 아래 항은 $d$씩 작아지므로, 각 자리의 합은 모두 $a_1 + a_n$으로 같습니다.

$$
\begin{aligned}
2S_n &= \underbrace{(a_1 + a_n) + \cdots + (a_1 + a_n)}_{n\text{개}} \\
&= n(a_1 + a_n)
\end{aligned}
$$

**3단계.** 양변을 2로 나누면

$$
S_n = \frac{n(a_1 + a_n)}{2}
$$

**4단계.** 일반항 $a_n = a_1 + (n-1)d$를 대입하면 끝항을 몰라도 쓸 수 있는 형태가 됩니다.

$$
S_n = \frac{n\{2a_1 + (n-1)d\}}{2}
$$

## 예시

$1 + 2 + 3 + \cdots + 100$은 $a_1 = 1,\ a_{100} = 100,\ n = 100$이므로

$$
S_{100} = \frac{100 \times (1 + 100)}{2} = 5050
$$
