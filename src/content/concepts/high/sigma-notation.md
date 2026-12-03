---
title: 합의 기호 Σ와 성질
level: high
grade: 대수
category: 수열
summary: 수열의 합 a_1 + a_2 + … + a_n을 기호 Σ를 써서 짧게 나타냅니다. 합과 상수배는 Σ 밖으로 나눌 수 있지만 곱은 나눌 수 없습니다.
formula: '\begin{aligned}&\sum_{k=1}^{n} a_k = a_1 + a_2 + \cdots + a_n \\ &\sum_{k=1}^{n} (a_k \pm b_k) = \sum_{k=1}^{n} a_k \pm \sum_{k=1}^{n} b_k \\ &\sum_{k=1}^{n} c\,a_k = c\sum_{k=1}^{n} a_k \\ &\sum_{k=1}^{n} c = cn\end{aligned}'
formulas:
  - name: '합의 기호 $\Sigma$의 뜻'
    tex: '\sum_{k=1}^{n} a_k = a_1 + a_2 + \cdots + a_n'
  - name: '$\Sigma$의 성질 (합과 차)'
    tex: '\sum_{k=1}^{n} (a_k \pm b_k) = \sum_{k=1}^{n} a_k \pm \sum_{k=1}^{n} b_k'
  - name: '$\Sigma$의 성질 (상수배)'
    tex: '\sum_{k=1}^{n} c\,a_k = c\sum_{k=1}^{n} a_k'
  - name: '$\Sigma$의 성질 (상수의 합)'
    tex: '\sum_{k=1}^{n} c = cn'
points:
  - '$c$는 상수. $k$ 대신 다른 문자를 써도 값은 같음'
  - '항의 개수는 (끝 번호) − (시작 번호) + 1'
  - '$\sum a_k b_k \neq \left(\sum a_k\right)\left(\sum b_k\right)$: 곱과 몫은 Σ 밖으로 나눌 수 없음'
order: 3038
prerequisites: [high/arithmetic-series-sum]
---

## 개념

수열 $\{a_n\}$의 첫째항부터 제$n$항까지의 합을 그리스 문자 $\Sigma$(시그마)를 써서

$$
\sum_{k=1}^{n} a_k = a_1 + a_2 + a_3 + \cdots + a_n
$$

으로 나타냅니다. "$a_k$의 $k$에 $1$부터 $n$까지 차례로 넣어 모두 더한다"는 뜻입니다.

- $k$는 단지 자리를 표시하는 문자라서 $i$, $j$ 등 다른 문자로 바꿔도 값은 같습니다. $\displaystyle\sum_{k=1}^{n} a_k = \sum_{i=1}^{n} a_i$
- 시작이 $1$이 아니어도 됩니다. $\displaystyle\sum_{k=3}^{6} k^2 = 9 + 16 + 25 + 36 = 86$
- 더하는 항의 개수는 (끝 번호) $-$ (시작 번호) $+ 1$입니다.

## 성질

$$
\begin{aligned}
&(1)\ \sum_{k=1}^{n} (a_k + b_k) = \sum_{k=1}^{n} a_k + \sum_{k=1}^{n} b_k \\
&(2)\ \sum_{k=1}^{n} (a_k - b_k) = \sum_{k=1}^{n} a_k - \sum_{k=1}^{n} b_k \\
&(3)\ \sum_{k=1}^{n} c\,a_k = c\sum_{k=1}^{n} a_k \\
&(4)\ \sum_{k=1}^{n} c = cn
\end{aligned}
$$

($c$는 $k$와 관계없는 상수)

## 왜 그럴까?

**(1)** 덧셈은 순서를 바꾸어 더해도 결과가 같으므로(교환·결합법칙), $a$끼리 $b$끼리 모아서 더할 수 있습니다.

$$
\begin{aligned}
&(a_1 + b_1) + \cdots + (a_n + b_n) \\
&= (a_1 + \cdots + a_n) + (b_1 + \cdots + b_n)
\end{aligned}
$$

**(3)** 모든 항에 공통으로 곱해진 $c$를 분배법칙으로 묶어 냅니다. $ca_1 + ca_2 + \cdots + ca_n = c(a_1 + a_2 + \cdots + a_n)$

**(4)** $a_k = c$로 일정하면 $c$를 $n$번 더하므로 $cn$입니다.

## 주의: 성립하지 않는 것

곱과 몫은 Σ 밖으로 나눌 수 **없습니다**.

$$
\sum_{k=1}^{n} a_k b_k \neq \left(\sum_{k=1}^{n} a_k\right)\left(\sum_{k=1}^{n} b_k\right)
$$

예를 들어 $n = 2$, $a_k = b_k = k$이면 왼쪽은 $1 + 4 = 5$, 오른쪽은 $3 \times 3 = 9$입니다.

## 예시

**예 1.** $\displaystyle\sum_{k=1}^{10} a_k = 5$, $\displaystyle\sum_{k=1}^{10} b_k = 3$일 때

$$
\begin{aligned}
&\sum_{k=1}^{10} (2a_k - 3b_k + 1) \\
&= 2 \times 5 - 3 \times 3 + 10 = 11
\end{aligned}
$$

마지막의 $10$은 성질 (4)로 $\displaystyle\sum_{k=1}^{10} 1 = 10$입니다.

**예 2.** 합을 Σ로 나타내기: $2 + 5 + 8 + \cdots + 29$는 일반항이 $3k - 1$이고 $3k - 1 = 29$에서 $k = 10$이므로

$$
2 + 5 + \cdots + 29 = \sum_{k=1}^{10} (3k - 1)
$$

## 자주 하는 실수

- $\displaystyle\sum_{k=1}^{n} 3 = 3$이 아니라 $3n$입니다.
- 상수가 아닌 것은 밖으로 꺼낼 수 없습니다. $\displaystyle\sum_{k=1}^{n} k\,a_k \neq k\sum_{k=1}^{n} a_k$입니다.
