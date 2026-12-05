---
title: 수열의 합과 일반항의 관계
level: high
grade: 대수
category: 수열
summary: 첫째항부터 제n항까지의 합 S_n을 알면 a_n = S_n - S_(n-1)로 일반항을 구할 수 있습니다. 단, 이 식은 n ≥ 2에서만 쓸 수 있고 첫째항은 a_1 = S_1로 따로 구합니다.
formula: 'a_1 = S_1,\quad a_n = S_n - S_{n-1}\ (n \ge 2)'
formulas:
  - name: 첫째항
    tex: 'a_1 = S_1'
  - name: 수열의 합과 일반항의 관계
    tex: 'a_n = S_n - S_{n-1}'
    note: '$n \ge 2$'
points:
  - '$S_n$은 첫째항부터 제$n$항까지의 합'
  - '$a_1 = S_1$이 $S_n - S_{n-1}$에 $n = 1$을 넣은 값과 다를 수 있으니 따로 확인'
order: 3036
prerequisites: [high/arithmetic-series-sum, high/geometric-series-sum]
---

## 공식

수열 $\{a_n\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하면

$$
\begin{cases}
a_1 = S_1 \\[1ex]
a_n = S_n - S_{n-1} & (n \ge 2)
\end{cases}
$$

## 유도 과정

**1단계. $S_n$과 $S_{n-1}$을 나란히 씁니다.** $n \ge 2$일 때

$$
\begin{aligned}
S_n &= a_1 + a_2 + \cdots + a_{n-1} + a_n \\
S_{n-1} &= a_1 + a_2 + \cdots + a_{n-1}
\end{aligned}
$$

**2단계. 뺍니다.** $a_1$부터 $a_{n-1}$까지는 두 식에 모두 있으므로 지워지고, $S_n$에만 있는 $a_n$이 남습니다.

$$
S_n - S_{n-1} = a_n
$$

**3단계. 왜 $n \ge 2$일까?** $n = 1$이면 $S_{n-1} = S_0$이 되는데, "첫째항부터 제$0$항까지의 합"은 정의하지 않았습니다. 그래서 이 식은 $n \ge 2$에서만 쓰고, 첫째항은 정의 그대로 $a_1 = S_1$로 구합니다.

**4단계. 마지막 확인.** $n \ge 2$에서 구한 식에 $n = 1$을 넣은 값이 $S_1$과 같으면, 그 식 하나로 모든 항을 나타낼 수 있습니다. 다르면 $a_1$과 $a_n\ (n \ge 2)$을 **따로** 써야 합니다.
