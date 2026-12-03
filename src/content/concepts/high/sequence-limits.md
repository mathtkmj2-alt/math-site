---
title: 수열의 극한
level: high
grade: 미적분Ⅱ
category: 수열의 극한
summary: n이 한없이 커질 때 수열의 항이 한 값에 가까워지면 수렴, 그렇지 않으면 발산이라고 합니다. 수렴하는 수열끼리는 사칙계산을 한 뒤 극한을 구해도 됩니다.
formula: '\begin{aligned}&\lim_{n\to\infty} (a_n \pm b_n) = \alpha \pm \beta \\ &\lim_{n\to\infty} a_n b_n = \alpha\beta \\ &\lim_{n\to\infty} \frac{a_n}{b_n} = \frac{\alpha}{\beta}\ \ (b_n \neq 0,\ \beta \neq 0)\end{aligned}'
formulas:
  - name: 합과 차의 극한
    tex: '\lim_{n\to\infty} (a_n \pm b_n) = \alpha \pm \beta'
  - name: 곱의 극한
    tex: '\lim_{n\to\infty} a_n b_n = \alpha\beta'
  - name: 몫의 극한
    tex: '\lim_{n\to\infty} \frac{a_n}{b_n} = \frac{\alpha}{\beta}'
    note: '$b_n \neq 0$, $\beta \neq 0$'
points:
  - '**수렴**: $n$이 한없이 커질 때 $a_n$이 일정한 값 $\alpha$에 가까워짐. 수렴하지 않으면 **발산**($\infty$, $-\infty$, 진동)'
  - '성질은 $\lim a_n = \alpha$, $\lim b_n = \beta$가 **모두 수렴할 때만** 사용. $\lim c\,a_n = c\alpha$'
  - '모든 $n$에 대해 $a_n \le b_n$이면 $\alpha \le \beta$'
  - '$a_n \le c_n \le b_n$이고 $\lim a_n = \lim b_n = \alpha$이면 $\lim c_n = \alpha$'
  - '$\frac{\infty}{\infty}$ 꼴은 분모의 최고차항으로 나누고, $\infty - \infty$ 꼴은 유리화'
order: 6000
prerequisites: [high/function-limits]
---

## 개념

### 수렴

수열 $\{a_n\}$에서 $n$이 한없이 커질 때 $a_n$이 일정한 값 $\alpha$에 한없이 가까워지면, 수열 $\{a_n\}$은 $\alpha$에 **수렴**한다고 하고 $\alpha$를 **극한값**(극한)이라고 합니다.

$$
\lim_{n \to \infty} a_n = \alpha
\quad \text{또는} \quad
a_n \to \alpha \ (n \to \infty)
$$

예를 들어 $a_n = \dfrac{1}{n}$이면 $1, \dfrac12, \dfrac13, \cdots$으로 0에 한없이 가까워지므로 $\displaystyle\lim_{n\to\infty}\frac1n = 0$입니다. 모든 항이 $c$인 수열도 $c$에 수렴합니다.

### 발산

수렴하지 않는 수열은 **발산**한다고 합니다. 발산에는 세 가지 모습이 있습니다.

- **양의 무한대로 발산**: $a_n$이 한없이 커집니다. $\displaystyle\lim_{n\to\infty} a_n = \infty$ (예: $a_n = n^2$)
- **음의 무한대로 발산**: $a_n$이 음수이면서 절댓값이 한없이 커집니다. $\displaystyle\lim_{n\to\infty} a_n = -\infty$ (예: $a_n = -2n$)
- **진동**: 위의 어느 것도 아닌 경우입니다. (예: $a_n = (-1)^n$은 $-1, 1, -1, 1, \cdots$을 반복합니다.)

$\infty$는 수가 아니라 '한없이 커지는 상태'를 나타내는 기호이므로, 극한값이 $\infty$라고 하지 않고 '양의 무한대로 발산한다'고 말합니다.

## 수열의 극한에 대한 성질

$\displaystyle\lim_{n\to\infty} a_n = \alpha,\ \lim_{n\to\infty} b_n = \beta$ ($\alpha, \beta$는 실수)이면

$$
\begin{aligned}
&\lim_{n\to\infty} c\,a_n = c\alpha \quad (c\text{는 상수}) \\
&\lim_{n\to\infty} (a_n \pm b_n) = \alpha \pm \beta \\
&\lim_{n\to\infty} a_n b_n = \alpha\beta \\
&\lim_{n\to\infty} \frac{a_n}{b_n} = \frac{\alpha}{\beta}
\end{aligned}
$$

마지막 식은 $b_n \neq 0,\ \beta \neq 0$일 때만 성립합니다. 이 성질은 **두 수열이 모두 수렴할 때만** 쓸 수 있다는 점이 중요합니다.

### 대소 관계

두 수열이 수렴하고 모든 $n$에 대해 $a_n \le b_n$이면 $\alpha \le \beta$입니다.

또 모든 $n$에 대해 $a_n \le c_n \le b_n$이고 $\displaystyle\lim_{n\to\infty} a_n = \lim_{n\to\infty} b_n = \alpha$이면 $\displaystyle\lim_{n\to\infty} c_n = \alpha$입니다. 양쪽에서 같은 값으로 조여 오므로 가운데 수열도 그 값으로 갈 수밖에 없습니다.

## 왜 그렇게 계산할까?

$\dfrac{\infty}{\infty}$ 꼴은 위의 몫의 성질을 바로 쓸 수 없습니다. 분자, 분모가 모두 발산하기 때문입니다. 그래서 **분모의 최고차항으로 분자와 분모를 나누어** 수렴하는 수열들의 몫으로 바꿉니다. 이때 $\dfrac{1}{n},\ \dfrac{1}{n^2}$처럼 0으로 가는 항이 생깁니다.

$\infty - \infty$ 꼴(특히 근호가 있을 때)은 분모 또는 분자를 **유리화**해서 $\dfrac{\infty}{\infty}$ 꼴이나 수렴하는 꼴로 바꿉니다.

## 예시

**예 1.** $\displaystyle\lim_{n\to\infty}\frac{3n^2+n}{n^2-2}$

분자와 분모를 $n^2$으로 나누면

$$
\lim_{n\to\infty}\frac{3+\frac{1}{n}}{1-\frac{2}{n^2}}
= \frac{3+0}{1-0} = 3
$$

**예 2.** $\displaystyle\lim_{n\to\infty}(\sqrt{n^2+4n}-n)$

분자를 유리화합니다.

$$
\begin{aligned}
\sqrt{n^2+4n}-n
&= \frac{(n^2+4n)-n^2}{\sqrt{n^2+4n}+n} \\
&= \frac{4n}{\sqrt{n^2+4n}+n}
\end{aligned}
$$

분자와 분모를 $n$으로 나누면

$$
\frac{4}{\sqrt{1+\frac{4}{n}}+1} \to \frac{4}{1+1} = 2
$$

## 자주 하는 실수

- $\infty - \infty = 0$, $\dfrac{\infty}{\infty} = 1$로 계산하는 실수. 이런 꼴은 식을 변형해야 값을 알 수 있습니다. 예 2에서 답은 0이 아니라 2입니다.
- 발산하는 수열에 극한의 성질을 쓰는 실수. 예를 들어 $a_n = n,\ b_n = -n$은 각각 발산하지만 $a_n + b_n = 0$은 수렴합니다.
