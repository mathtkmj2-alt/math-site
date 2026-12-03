---
title: 급수와 등비급수
level: high
grade: 미적분Ⅱ
category: 수열의 극한
summary: 급수의 합은 부분합 Sₙ의 극한으로 정의합니다. 등비급수는 |r| < 1일 때만 수렴하고, 그 합은 a/(1-r)입니다.
formula: '\begin{aligned}&\sum_{n=1}^{\infty} ar^{n-1} = \frac{a}{1-r} \ (|r|<1) \\ &|r| \ge 1\text{이면 발산} \\ &\sum_{n=1}^{\infty} a_n\text{이 수렴} \Rightarrow \lim_{n\to\infty} a_n = 0\end{aligned}'
formulas:
  - name: 등비급수의 합
    tex: '\sum_{n=1}^{\infty} ar^{n-1} = \frac{a}{1-r}'
    note: '$|r| < 1$'
  - name: 등비급수의 발산
    tex: '|r| \ge 1\text{이면 발산}'
  - name: 급수와 일반항의 관계
    tex: '\sum_{n=1}^{\infty} a_n\text{이 수렴} \Rightarrow \lim_{n\to\infty} a_n = 0'
points:
  - '**급수**: 수열의 각 항을 덧셈 기호로 연결한 식. 급수의 합은 부분합 $S_n$의 극한'
  - '$\lim S_n = S$ (실수)이면 **수렴**, 수열 $\{S_n\}$이 발산하면 **발산**'
  - '등비급수는 첫째항 $a \neq 0$일 때'
  - '$\lim a_n \neq 0$이면 급수는 발산. 단, $a_n \to 0$이어도 수렴한다는 보장은 없음'
order: 6004
prerequisites: [high/geometric-sequence-limit, high/geometric-series-sum]
---

## 개념

### 급수와 부분합

수열 $\{a_n\}$의 각 항을 차례로 덧셈 기호로 연결한 식

$$
a_1 + a_2 + a_3 + \cdots + a_n + \cdots
= \sum_{n=1}^{\infty} a_n
$$

을 **급수**라고 합니다. 첫째항부터 제$n$항까지의 합 $S_n = \displaystyle\sum_{k=1}^{n} a_k$를 **부분합**이라고 합니다.

무한히 많은 수를 '직접' 더할 수는 없으므로, 급수의 합은 부분합의 극한으로 정의합니다.

- $\displaystyle\lim_{n\to\infty} S_n = S$ ($S$는 실수)이면 급수가 **수렴**한다고 하고, $S$를 **급수의 합**이라고 합니다.
- 수열 $\{S_n\}$이 발산하면 급수가 **발산**한다고 합니다.

### 급수와 일반항의 관계

급수 $\displaystyle\sum_{n=1}^{\infty} a_n$이 수렴하면 $\displaystyle\lim_{n\to\infty} a_n = 0$입니다.

**이유.** $n \ge 2$일 때 $a_n = S_n - S_{n-1}$이고, $S_n$과 $S_{n-1}$은 모두 같은 값 $S$로 수렴하므로 $a_n \to S - S = 0$입니다.

이것의 대우인 "$\displaystyle\lim_{n\to\infty} a_n \neq 0$이면 급수는 발산한다"를 발산 판정에 씁니다. 하지만 거꾸로 $a_n \to 0$이라고 해서 급수가 수렴하는 것은 **아닙니다**. (아래 '자주 하는 실수' 참고)

## 등비급수의 합

첫째항이 $a\ (a \neq 0)$, 공비가 $r$인 등비급수 $\displaystyle\sum_{n=1}^{\infty} ar^{n-1}$은

$$
\begin{cases}
|r| < 1 \text{이면 수렴, 합은 } \dfrac{a}{1-r} \\[1ex]
|r| \ge 1 \text{이면 발산}
\end{cases}
$$

## 유도 과정

**1단계. 부분합을 구합니다.** 등비수열의 합 공식에서 $r \neq 1$이면

$$
S_n = \frac{a(1-r^n)}{1-r}
$$

이고, $r = 1$이면 $S_n = na$입니다.

**2단계. $|r| < 1$인 경우.** 등비수열의 극한에서 $\displaystyle\lim_{n\to\infty} r^n = 0$이므로

$$
\lim_{n\to\infty} S_n
= \frac{a(1-0)}{1-r} = \frac{a}{1-r}
$$

로 수렴합니다.

**3단계. $r = 1$인 경우.** $S_n = na$이고 $a \neq 0$이므로 $n$이 커지면 $S_n$은 양 또는 음의 무한대로 발산합니다.

**4단계. $r > 1$ 또는 $r \le -1$인 경우.** 이때 $\{r^n\}$은 발산합니다. $S_n = \dfrac{a}{1-r} - \dfrac{a}{1-r}r^n$에서 $\dfrac{a}{1-r} \neq 0$인 상수를 $r^n$에 곱하고 상수를 더한 것이므로 $\{S_n\}$도 발산합니다.

(또는 더 간단히, $|r| \ge 1$이면 $|ar^{n-1}| \ge |a| > 0$이라 일반항이 0으로 가지 않으므로 발산한다고 판정할 수도 있습니다.)

## 예시

**예 1.** $\displaystyle\sum_{n=1}^{\infty} 3\left(\frac{1}{4}\right)^{n-1}$

$a = 3,\ r = \dfrac14$이고 $|r| < 1$이므로

$$
\frac{3}{1-\frac14} = \frac{3}{\frac34} = 4
$$

**예 2.** 순환소수 $0.\dot{3}\dot{6}$을 분수로 나타내기

$$
\begin{aligned}
0.\dot{3}\dot{6} &= 0.36 + 0.0036 + \cdots \\
&= \frac{0.36}{1-0.01} = \frac{36}{99} = \frac{4}{11}
\end{aligned}
$$

첫째항 $0.36$, 공비 $0.01$인 등비급수입니다. 검산하면 $4 \div 11 = 0.3636\cdots$입니다.

**예 3.** 급수 $\displaystyle\sum_{n=1}^{\infty}\frac{1}{n(n+1)}$ (등비급수가 아닌 경우)

$\dfrac{1}{k(k+1)} = \dfrac1k - \dfrac{1}{k+1}$이므로 부분합은 가운데 항이 지워져

$$
S_n = 1 - \frac{1}{n+1} \to 1
$$

따라서 급수의 합은 1입니다.

## 자주 하는 실수

- 일반항이 0으로 가면 급수가 수렴한다고 생각하는 실수. 예를 들어 $a_n = \sqrt{n+1}-\sqrt{n}$은 0으로 가지만, 부분합이 $S_n = \sqrt{n+1}-1$이 되어 발산합니다.
- 공비를 확인하지 않고 $\dfrac{a}{1-r}$을 쓰는 실수. 이 공식은 $|r| < 1$일 때만 성립합니다. 예를 들어 $1 + 2 + 4 + \cdots$에 대입한 $\dfrac{1}{1-2} = -1$은 의미가 없습니다.
- 첫째항을 잘못 읽는 실수. $\displaystyle\sum_{n=1}^{\infty}\left(\frac12\right)^n$의 첫째항은 1이 아니라 $\dfrac12$이고, 합은 1입니다.
