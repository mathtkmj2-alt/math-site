---
title: 등비수열의 합
level: high
grade: 대수
category: 수열
summary: 등비수열의 합은 원래 합에서 공비를 곱한 합을 빼서 구합니다. 가운데 항들이 모두 지워지기 때문입니다.
formula: '\begin{aligned}&S_n = \frac{a(r^n - 1)}{r - 1} = \frac{a(1 - r^n)}{1 - r}\ \ (r \neq 1) \\ &S_n = na\ \ (r = 1)\end{aligned}'
formulas:
  - name: 등비수열의 합
    tex: 'S_n = \frac{a(r^n - 1)}{r - 1} = \frac{a(1 - r^n)}{1 - r}'
    note: '$r \neq 1$'
  - name: 등비수열의 합 (공비가 1일 때)
    tex: 'S_n = na'
    note: '$r = 1$'
points:
  - '첫째항 $a$, 공비 $r$인 등비수열의 첫째항부터 제$n$항까지의 합'
  - '$r > 1$이면 앞의 식, $r < 1$이면 뒤의 식이 계산하기 편함'
order: 3034
prerequisites: [high/geometric-sequence]
---

## 공식

첫째항이 $a$, 공비가 $r$인 등비수열의 첫째항부터 제$n$항까지의 합 $S_n$은

$$
S_n =
\begin{cases}
\dfrac{a(r^n - 1)}{r - 1} = \dfrac{a(1 - r^n)}{1 - r} & (r \neq 1) \\[2ex]
na & (r = 1)
\end{cases}
$$

## 유도 과정 ($S_n - rS_n$)

**1단계.** $S_n$을 쓰고, 양변에 공비 $r$을 곱한 식을 한 칸씩 밀어서 아래에 씁니다.

$$
\begin{aligned}
S_n &= a + ar + ar^2 + \cdots + ar^{n-1} \\
rS_n &= \phantom{a + {}} ar + ar^2 + \cdots + ar^{n-1} + ar^n
\end{aligned}
$$

**2단계.** 위 식에서 아래 식을 빼면, $ar$부터 $ar^{n-1}$까지 겹치는 항이 모두 지워집니다.

$$
S_n - rS_n = a - ar^n
$$

**3단계.** 좌변을 $S_n$으로 묶습니다.

$$
(1 - r)S_n = a(1 - r^n)
$$

**4단계.** $r \neq 1$이면 $1 - r \neq 0$이므로 양변을 나눌 수 있습니다.

$$
S_n = \frac{a(1 - r^n)}{1 - r}
$$

분자와 분모에 각각 $-1$을 곱하면 $\dfrac{a(r^n - 1)}{r - 1}$이 됩니다. 보통 $r > 1$일 때는 이 꼴을, $r < 1$일 때는 앞의 꼴을 쓰면 계산이 편합니다.

**5단계.** $r = 1$이면 모든 항이 $a$이므로 $S_n = na$입니다. (이 경우 4단계에서 0으로 나누게 되므로 따로 다룹니다.)

## 예시

$1 + 2 + 4 + \cdots + 2^9$는 $a = 1,\ r = 2,\ n = 10$이므로

$$
S_{10} = \frac{1 \times (2^{10} - 1)}{2 - 1} = 1023
$$
