---
title: 등비수열의 극한
level: high
grade: 미적분Ⅱ
category: 수열의 극한
summary: 등비수열 rⁿ은 -1 < r ≤ 1일 때만 수렴합니다. |r| < 1이면 0, r = 1이면 1로 수렴하고, 나머지는 발산합니다.
formula: '\begin{aligned}&\lim_{n\to\infty} r^n = 0 \quad (-1 < r < 1) \\ &\lim_{n\to\infty} r^n = 1 \quad (r = 1) \\ &r > 1\text{이면 } \infty\text{로 발산, } r \le -1\text{이면 진동}\end{aligned}'
formulas:
  - name: 0으로 수렴
    tex: '\lim_{n\to\infty} r^n = 0'
    note: '$-1 < r < 1$'
  - name: 1로 수렴
    tex: '\lim_{n\to\infty} r^n = 1'
    note: '$r = 1$'
  - name: 발산
    tex: 'r > 1\text{이면 } \infty\text{로 발산, } r \le -1\text{이면 진동}'
points:
  - '$\{r^n\}$이 수렴하기 위한 필요충분조건은 $-1 < r \le 1$'
  - '$\{ar^{n-1}\}$은 $a = 0$이면 0으로 수렴, $a \neq 0$이면 $-1 < r \le 1$일 때만 수렴'
order: 6002
prerequisites: [high/sequence-limits, high/geometric-sequence]
---

## 공식

등비수열 $\{r^n\}$의 수렴, 발산은 공비 $r$의 값에 따라 다음과 같이 정해집니다.

$$
\lim_{n\to\infty} r^n =
\begin{cases}
\infty\ (\text{발산}) & (r > 1) \\
1 & (r = 1) \\
0 & (-1 < r < 1) \\
\text{발산(진동)} & (r \le -1)
\end{cases}
$$

따라서 $\{r^n\}$이 수렴하기 위한 필요충분조건은 $-1 < r \le 1$입니다.

첫째항이 $a$인 등비수열 $\{ar^{n-1}\}$은 $a = 0$이면 항상 0으로 수렴하고, $a \neq 0$이면 $-1 < r \le 1$일 때만 수렴합니다.

## 유도 과정

**1단계. $r > 1$인 경우.** $r = 1 + h\ (h > 0)$로 놓습니다. 이항정리로 $(1+h)^n$을 전개하면 모든 항이 양수이므로(이항정리를 배우지 않았다면 수학적 귀납법으로도 보일 수 있습니다), 앞의 두 항만 남겨도 원래 값보다 작거나 같습니다.

$$
\begin{aligned}
r^n = (1+h)^n
&= 1 + nh + {}_n\mathrm{C}_2 h^2 + \cdots \\
&\ge 1 + nh
\end{aligned}
$$

$h > 0$이므로 $n$이 한없이 커지면 $1 + nh$는 한없이 커집니다. $r^n$은 이보다 크거나 같으므로 역시 양의 무한대로 발산합니다.

**2단계. $r = 1$인 경우.** 모든 항이 $1^n = 1$이므로 1에 수렴합니다.

**3단계. $-1 < r < 1$인 경우.** $r = 0$이면 모든 항이 0입니다. $r \neq 0$이면 $0 < |r| < 1$이므로 $\dfrac{1}{|r|} > 1$입니다. 1단계에 따라

$$
\lim_{n\to\infty}\left(\frac{1}{|r|}\right)^n = \infty
$$

이고, 그 역수인 $|r|^n$은 0에 한없이 가까워집니다. 또 모든 $n$에 대해

$$
-|r|^n \le r^n \le |r|^n
$$

이고 양쪽이 모두 0으로 수렴하므로, 수열의 극한의 대소 관계에 따라 $\displaystyle\lim_{n\to\infty} r^n = 0$입니다.

**4단계. $r = -1$인 경우.** $r^n$은 $-1, 1, -1, 1, \cdots$로 두 값을 번갈아 가지므로 한 값에 가까워지지 않습니다. 진동합니다.

**5단계. $r < -1$인 경우.** $|r| > 1$이므로 1단계에 따라 $|r^n| = |r|^n$은 한없이 커집니다. 그런데 $r^n$의 부호는 $n$이 홀수이면 음, 짝수이면 양으로 번갈아 바뀝니다. 그래서 양의 무한대로도, 음의 무한대로도 가지 않고 진동합니다.

## 예시

**예 1.** $\displaystyle\lim_{n\to\infty}\frac{3^{n+1}+2^n}{3^n-2^n}$

가장 빨리 커지는 $3^n$으로 분자와 분모를 나눕니다.

$$
\lim_{n\to\infty}\frac{3+\left(\frac{2}{3}\right)^n}{1-\left(\frac{2}{3}\right)^n}
= \frac{3+0}{1-0} = 3
$$

$\left|\dfrac23\right| < 1$이므로 $\left(\dfrac23\right)^n \to 0$을 썼습니다.

**예 2.** 수열 $\left\{\left(\dfrac{x-1}{2}\right)^n\right\}$이 수렴하도록 하는 $x$의 범위

공비가 $\dfrac{x-1}{2}$이므로 $-1 < \dfrac{x-1}{2} \le 1$이어야 합니다. 각 변에 2를 곱하고 1을 더하면 $-1 < x \le 3$입니다.

## 자주 하는 실수

- 수렴 조건을 $-1 < r < 1$로 쓰는 실수. $r = 1$일 때도 1로 수렴하므로 등호가 들어갑니다.
- $r = -1$이면 $(-1)^n$의 극한이 0이라고 생각하는 실수. 절댓값이 항상 1이므로 진동합니다.
- $\dfrac{a^n}{b^n}$ 꼴에서 밑의 크기를 비교하지 않고 아무 항으로나 나누는 실수. 절댓값이 가장 큰 밑의 거듭제곱으로 나누어야 나머지가 0으로 갑니다.
