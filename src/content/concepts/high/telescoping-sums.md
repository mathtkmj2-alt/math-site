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

## 예시

**예 1.** 분모의 두 수의 차가 $2$인 경우

$$
\frac{1}{(2k-1)(2k+1)} = \frac{1}{2}\left(\frac{1}{2k-1} - \frac{1}{2k+1}\right)
$$

이므로 앞에서처럼 가운데가 지워져

$$
\begin{aligned}
&\sum_{k=1}^{n} \frac{1}{(2k-1)(2k+1)} \\
&= \frac{1}{2}\left(1 - \frac{1}{2n+1}\right) = \frac{n}{2n+1}
\end{aligned}
$$

$n = 1$로 확인하면 $\dfrac{1}{1 \times 3} = \dfrac{1}{3}$이고 $\dfrac{1}{2 + 1} = \dfrac{1}{3}$로 맞습니다.

**예 2.** 한 칸 건너 지워지는 경우

$$
\frac{1}{k(k+2)} = \frac{1}{2}\left(\frac{1}{k} - \frac{1}{k+2}\right)
$$

이번에는 $-\dfrac{1}{k+2}$가 **두 칸 뒤**의 항과 지워집니다. 그래서 앞에서 두 개($1$, $\dfrac{1}{2}$), 뒤에서 두 개($-\dfrac{1}{n+1}$, $-\dfrac{1}{n+2}$)가 남습니다.

$$
\sum_{k=1}^{n} \frac{1}{k(k+2)} = \frac{1}{2}\left(\frac{3}{2} - \frac{1}{n+1} - \frac{1}{n+2}\right)
$$

**예 3.** 근호가 있는 경우. 분모를 유리화하면

$$
\frac{1}{\sqrt{k+1} + \sqrt{k}} = \sqrt{k+1} - \sqrt{k}
$$

이므로

$$
\sum_{k=1}^{n} \frac{1}{\sqrt{k+1} + \sqrt{k}} = \sqrt{n+1} - 1
$$

예를 들어 $n = 99$이면 $\sqrt{100} - 1 = 9$입니다.

## 자주 하는 실수

- 부분분수로 나눌 때 앞의 계수 $\dfrac{1}{B - A}$를 빠뜨리기 쉽습니다. 나눈 결과를 다시 통분해서 원래 식이 나오는지 확인합니다.
- 몇 칸 건너 지워지는지에 따라 남는 항의 개수가 달라집니다. 처음 몇 항과 마지막 몇 항을 직접 써 보고 남는 항을 확인합니다.
