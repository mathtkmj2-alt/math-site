---
title: 여러 가지 수열의 합
level: high
grade: 대수
category: 수열
summary: 분수 꼴의 항을 두 분수의 차(부분분수)로 쪼개면, 이웃한 항끼리 지워지고 처음과 끝만 남아 합을 쉽게 구할 수 있습니다.
formula: '\begin{aligned}&\frac{1}{AB} = \frac{1}{B - A}\left(\frac{1}{A} - \frac{1}{B}\right)\ (A \neq B) \\ &\frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}\end{aligned}'
formulas:
  - name: 부분분수로 나누기
    tex: '\frac{1}{AB} = \frac{1}{B - A}\left(\frac{1}{A} - \frac{1}{B}\right)'
    note: '$A \neq B$'
  - name: 자주 쓰는 부분분수
    tex: '\frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}'
points:
  - '분수를 두 분수의 차로 나누는 것(**부분분수**)으로 이웃한 항끼리 지워지게 함'
  - '$A \neq B$, $A \neq 0$, $B \neq 0$일 때'
order: 3042
prerequisites: [high/sigma-notation]
---

## 개념

$\dfrac{1}{1 \times 2} + \dfrac{1}{2 \times 3} + \cdots + \dfrac{1}{n(n+1)}$처럼 등차수열도 등비수열도 아닌 수열의 합은, 각 항을 **두 수의 차**로 바꾸어 이웃한 항끼리 지워지게 만들면 구할 수 있습니다.

핵심 식은 $A \neq B$이고 $A,\ B \neq 0$일 때

$$
\frac{1}{AB} = \frac{1}{B - A}\left(\frac{1}{A} - \frac{1}{B}\right)
$$

입니다. 이렇게 분수를 두 분수의 차로 나누는 것을 **부분분수로 나타낸다**고 합니다.

**확인.** 괄호 안을 통분하면 $\dfrac{1}{A} - \dfrac{1}{B} = \dfrac{B - A}{AB}$이므로, 앞의 $\dfrac{1}{B - A}$를 곱하면 $\dfrac{1}{AB}$가 됩니다.

## 유도 과정: $\displaystyle\sum_{k=1}^{n} \frac{1}{k(k+1)}$

**1단계. 부분분수로 나누기.** $A = k$, $B = k + 1$이면 $B - A = 1$이므로

$$
\frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}
$$

**2단계. 항을 나열하기.** $k = 1, 2, \cdots, n$을 차례로 넣어 씁니다.

$$
\begin{aligned}
&\left(1 - \tfrac{1}{2}\right) + \left(\tfrac{1}{2} - \tfrac{1}{3}\right) + \cdots \\
&\quad + \left(\tfrac{1}{n} - \tfrac{1}{n+1}\right)
\end{aligned}
$$

**3단계. 지워지는 항 찾기.** 각 괄호의 뒤쪽 $-\dfrac{1}{k+1}$은 다음 괄호의 앞쪽 $+\dfrac{1}{k+1}$과 지워집니다. 마치 망원경을 접듯이 가운데가 모두 사라지고 **맨 앞의 $1$과 맨 끝의 $-\dfrac{1}{n+1}$만** 남습니다.

**4단계. 정리.**

$$
\sum_{k=1}^{n} \frac{1}{k(k+1)} = 1 - \frac{1}{n+1} = \frac{n}{n+1}
$$
