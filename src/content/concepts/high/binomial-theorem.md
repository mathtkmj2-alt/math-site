---
title: 이항정리와 파스칼의 삼각형
level: high
grade: 확률과 통계
category: 경우의 수
summary: (a+b)^n을 전개하면 a^(n−r)b^r의 계수는 n개의 인수 중 b를 고를 r개를 정하는 경우의 수 nCr입니다. 이 계수들을 삼각형 모양으로 늘어놓은 것이 파스칼의 삼각형입니다.
formula: '\begin{aligned}&(a+b)^n = \sum_{r=0}^{n} {}_n\mathrm{C}_r\, a^{n-r} b^r \\ &{}_{n-1}\mathrm{C}_{r-1} + {}_{n-1}\mathrm{C}_r = {}_n\mathrm{C}_r \\ &{}_n\mathrm{C}_0 + {}_n\mathrm{C}_1 + \cdots + {}_n\mathrm{C}_n = 2^n \\ &{}_n\mathrm{C}_0 - {}_n\mathrm{C}_1 + \cdots + (-1)^n\,{}_n\mathrm{C}_n = 0\end{aligned}'
formulas:
  - name: 이항정리
    tex: '(a+b)^n = \sum_{r=0}^{n} {}_n\mathrm{C}_r\, a^{n-r} b^r'
  - name: 파스칼의 삼각형의 성질
    tex: '{}_{n-1}\mathrm{C}_{r-1} + {}_{n-1}\mathrm{C}_r = {}_n\mathrm{C}_r'
  - name: 이항계수의 합
    tex: '{}_n\mathrm{C}_0 + {}_n\mathrm{C}_1 + \cdots + {}_n\mathrm{C}_n = 2^n'
  - name: 이항계수의 교대합
    tex: '{}_n\mathrm{C}_0 - {}_n\mathrm{C}_1 + \cdots + (-1)^n\,{}_n\mathrm{C}_n = 0'
points:
  - '$n$은 자연수. ${}_n\mathrm{C}_r\, a^{n-r}b^r$을 **일반항**, ${}_n\mathrm{C}_r$를 **이항계수**라 함'
  - '각 항에서 $a$와 $b$의 지수의 합은 항상 $n$'
  - '**파스칼의 삼각형**: 이항계수를 늘어놓은 배열. 이웃한 두 수의 합이 바로 아래의 수'
order: 5006
prerequisites: [high/combinations, middle/multiplication-formulas]
---

## 이항정리

자연수 $n$에 대하여

$$
\begin{aligned}
(a+b)^n &= {}_n\mathrm{C}_0\, a^n + {}_n\mathrm{C}_1\, a^{n-1}b \\
&\quad + {}_n\mathrm{C}_2\, a^{n-2}b^2 + \cdots \\
&\quad + {}_n\mathrm{C}_r\, a^{n-r}b^r + \cdots \\
&\quad + {}_n\mathrm{C}_n\, b^n
\end{aligned}
$$

이것을 **이항정리**라 합니다.

- ${}_n\mathrm{C}_r\, a^{n-r}b^r$을 **일반항**, 계수 ${}_n\mathrm{C}_0, {}_n\mathrm{C}_1, \cdots, {}_n\mathrm{C}_n$을 **이항계수**라 합니다.
- 합의 기호를 쓰면 $(a+b)^n = \displaystyle\sum_{r=0}^{n} {}_n\mathrm{C}_r\, a^{n-r}b^r$입니다.
- 각 항에서 $a$와 $b$의 지수의 합은 항상 $n$입니다.

## 유도 과정 (어느 인수에서 b를 고를까)

**1단계. 곱을 인수 $n$개로 풉니다.**

$$
(a+b)^n = \underbrace{(a+b)(a+b)\cdots(a+b)}_{n\text{개}}
$$

전개한다는 것은 $n$개의 인수 각각에서 $a$ 또는 $b$ 중 하나씩을 골라 곱하고, 그렇게 나온 결과를 모두 더하는 것입니다.

**2단계. $a^{n-r}b^r$이 나오는 경우를 찾습니다.** $n$개의 인수 중 $r$개에서 $b$를, 나머지 $n - r$개에서 $a$를 고르면 $a^{n-r}b^r$이 됩니다.

**3단계. 그런 경우의 수를 셉니다.** $b$를 고를 인수 $r$개를 $n$개 중에서 정하는 방법은 ${}_n\mathrm{C}_r$가지이고, 정하고 나면 나머지 인수에서는 모두 $a$를 고르므로 고르는 방법이 하나로 정해집니다. 따라서 $a^{n-r}b^r$이 ${}_n\mathrm{C}_r$번 나오고, 그 계수는 ${}_n\mathrm{C}_r$입니다.

**4단계. $n = 3$으로 확인합니다.** $(a+b)^3$에서 $b$를 하나만 고르는 방법은 첫째, 둘째, 셋째 인수 중 하나이므로 ${}_3\mathrm{C}_1 = 3$가지입니다.

$$
(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3
$$

이는 중학교에서 배운 곱셈 공식과 일치합니다.

## 파스칼의 삼각형

$n = 0, 1, 2, \cdots$일 때 $(a+b)^n$의 이항계수를 차례로 늘어놓으면 다음과 같습니다.

```text
n=0:          1
n=1:         1 1
n=2:        1 2 1
n=3:       1 3 3 1
n=4:      1 4 6 4 1
n=5:    1 5 10 10 5 1
```

이 배열을 **파스칼의 삼각형**이라 합니다. 각 줄의 양 끝은 1이고, 이웃한 두 수의 합이 그 사이 바로 아래의 수가 됩니다. 예를 들어 $n = 4$ 줄의 $4$와 $6$을 더하면 $n = 5$ 줄의 $10$이 됩니다. 식으로 쓰면 ($1 \le r \le n-1$)

$$
{}_{n-1}\mathrm{C}_{r-1} + {}_{n-1}\mathrm{C}_r = {}_n\mathrm{C}_r
$$

### 왜 그럴까?

**1단계.** ${}_n\mathrm{C}_r$은 $n$명 중에서 $r$명을 뽑는 방법의 수입니다. $n$명 중 한 사람을 '갑'이라 정합니다.

**2단계.** 뽑힌 $r$명에 갑이 **들어 있는** 경우: 갑을 빼고 남은 $n - 1$명 중에서 $r - 1$명을 더 뽑으면 되므로 ${}_{n-1}\mathrm{C}_{r-1}$가지입니다.

**3단계.** 갑이 **들어 있지 않은** 경우: 갑을 뺀 $n - 1$명 중에서 $r$명을 모두 뽑아야 하므로 ${}_{n-1}\mathrm{C}_r$가지입니다.

**4단계.** 모든 뽑는 방법은 2단계와 3단계 중 정확히 하나에 속하므로 합의 법칙에 의해 두 수를 더한 것이 ${}_n\mathrm{C}_r$입니다.

## 이항계수의 성질

이항정리에 $a = 1$, $b = 1$을 넣으면

$$
{}_n\mathrm{C}_0 + {}_n\mathrm{C}_1 + \cdots + {}_n\mathrm{C}_n = 2^n
$$

$a = 1$, $b = -1$을 넣으면

$$
{}_n\mathrm{C}_0 - {}_n\mathrm{C}_1 + \cdots + (-1)^n\,{}_n\mathrm{C}_n = 0
$$

첫째 식은 "$n$개의 원소를 가진 집합의 부분집합은 $2^n$개"라는 사실과도 같은 뜻입니다.

## 예시

**예 1.** $(x+2)^5$의 전개식에서 $x^3$의 계수를 구합니다. 일반항은 ${}_5\mathrm{C}_r\, x^{5-r}\, 2^r$이고, $5 - r = 3$에서 $r = 2$이므로

$$
{}_5\mathrm{C}_2 \times 2^2 = 10 \times 4 = 40
$$

**예 2.** $\left(2x - \dfrac{1}{x}\right)^6$의 전개식에서 상수항을 구합니다. 일반항은

$$
\begin{aligned}
&{}_6\mathrm{C}_r\,(2x)^{6-r}\left(-\frac{1}{x}\right)^r \\
&= {}_6\mathrm{C}_r\, 2^{6-r}(-1)^r\, x^{6-2r}
\end{aligned}
$$

상수항은 $6 - 2r = 0$, 즉 $r = 3$일 때이므로

$$
{}_6\mathrm{C}_3 \times 2^3 \times (-1)^3 = 20 \times 8 \times (-1) = -160
$$

## 자주 하는 실수

- **부호와 계수를 빠뜨리기**: $(2x)^{6-r}$에서 $2$도 거듭제곱해야 하고, $\left(-\dfrac{1}{x}\right)^r$에서 $(-1)^r$을 빠뜨리면 안 됩니다.
- **"$r$번째 항"과 $r$을 혼동하기**: 일반항 ${}_n\mathrm{C}_r\,a^{n-r}b^r$은 $r = 0$부터 시작하므로 $(r+1)$번째 항입니다.

> 참고: 항이 세 개 이상인 $(a+b+c)^n$의 전개(다항정리)는 교육과정에서 다루지 않습니다.
