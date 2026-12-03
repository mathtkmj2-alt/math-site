---
title: 함수의 극한과 성질
level: high
grade: 미적분Ⅰ
category: 함수의 극한과 연속
summary: x가 a에 한없이 가까워질 때 f(x)가 일정한 값에 한없이 가까워지면 그 값을 극한값이라고 합니다. 극한의 성질과 0/0 꼴을 처리하는 방법을 익힙니다.
formula: '\begin{aligned}&\lim_{x \to a} f(x) = L \\ &\iff \lim_{x \to a+} f(x) = \lim_{x \to a-} f(x) = L \\ &\lim_{x \to a} \{f(x) \pm g(x)\} = \alpha \pm \beta \\ &\lim_{x \to a} f(x)g(x) = \alpha\beta \\ &\lim_{x \to a} \frac{f(x)}{g(x)} = \frac{\alpha}{\beta}\ \ (\beta \neq 0)\end{aligned}'
formulas:
  - name: 극한값이 존재할 조건
    tex: '\begin{aligned}&\lim_{x \to a} f(x) = L \\ &\iff \lim_{x \to a+} f(x) = \lim_{x \to a-} f(x) = L\end{aligned}'
  - name: 합과 차의 극한
    tex: '\lim_{x \to a} \{f(x) \pm g(x)\} = \alpha \pm \beta'
  - name: 곱의 극한
    tex: '\lim_{x \to a} f(x)g(x) = \alpha\beta'
  - name: 몫의 극한
    tex: '\lim_{x \to a} \frac{f(x)}{g(x)} = \frac{\alpha}{\beta}'
    note: '$\beta \neq 0$'
points:
  - '$x \to a$는 $x$가 $a$가 아닌 값으로 $a$에 가까워진다는 뜻. $f(a)$가 없어도 극한값은 있을 수 있음'
  - '어떤 실수에도 수렴하지 않으면 **발산** ($\infty$, $-\infty$ 포함)'
  - '극한의 성질은 $\lim f(x) = \alpha$, $\lim g(x) = \beta$가 **모두 실수로 존재할 때만** 사용'
  - '$f(x) \le h(x) \le g(x)$이고 $\lim f(x) = \lim g(x) = L$이면 $\lim h(x) = L$'
  - '$\frac{0}{0}$ 꼴은 인수분해·유리화, $\frac{\infty}{\infty}$ 꼴은 분모의 최고차항으로 나눔'
order: 4000
prerequisites: [high/functions, high/rational-functions, high/irrational-functions]
---

## 개념

### 수렴과 극한값

함수 $f(x)$에서 $x$가 $a$가 아닌 값을 가지면서 $a$에 한없이 가까워질 때, $f(x)$의 값이 일정한 실수 $L$에 한없이 가까워지면 $f(x)$는 $L$에 **수렴**한다고 하고

$$
\lim_{x \to a} f(x) = L \quad \text{또는} \quad f(x) \to L\ (x \to a)
$$

로 씁니다. $L$을 $x = a$에서의 **극한값**(극한)이라고 합니다.

- $x \to a$는 "$x$가 $a$에 가까워진다"는 뜻일 뿐, $x = a$가 되는 것은 아닙니다. 그래서 $f(a)$가 정의되지 않아도 극한값은 있을 수 있습니다.
- $x$가 한없이 커지는 것은 $x \to \infty$, 음수이면서 절댓값이 한없이 커지는 것은 $x \to -\infty$로 씁니다.

### 발산

$f(x)$가 어떤 실수에도 수렴하지 않으면 **발산**한다고 합니다. 특히 $f(x)$의 값이 한없이 커지면 $\displaystyle\lim_{x \to a} f(x) = \infty$ (양의 무한대로 발산), 음수이면서 절댓값이 한없이 커지면 $-\infty$로 씁니다. $\infty$는 수가 아니라 "한없이 커지는 상태"를 나타내는 기호입니다.

### 좌극한과 우극한

$x$가 $a$보다 큰 쪽에서 $a$에 가까워질 때의 극한을 **우극한** $\displaystyle\lim_{x \to a+} f(x)$, 작은 쪽에서 가까워질 때의 극한을 **좌극한** $\displaystyle\lim_{x \to a-} f(x)$라고 합니다. 그리고

$$
\begin{aligned}
&\lim_{x \to a} f(x) = L \\
&\iff \lim_{x \to a+} f(x) = \lim_{x \to a-} f(x) = L
\end{aligned}
$$

즉 극한값이 존재하려면 좌극한과 우극한이 모두 존재하고 같아야 합니다.

## 극한의 성질

$\displaystyle\lim_{x \to a} f(x) = \alpha$, $\displaystyle\lim_{x \to a} g(x) = \beta$ ($\alpha, \beta$는 실수)일 때

$$
\begin{aligned}
&\lim_{x \to a} cf(x) = c\alpha \quad (c\text{는 상수}) \\
&\lim_{x \to a} \{f(x) \pm g(x)\} = \alpha \pm \beta \\
&\lim_{x \to a} f(x)g(x) = \alpha\beta \\
&\lim_{x \to a} \frac{f(x)}{g(x)} = \frac{\alpha}{\beta} \quad (\beta \neq 0)
\end{aligned}
$$

$x \to a+$, $x \to a-$, $x \to \infty$, $x \to -\infty$일 때도 똑같이 성립합니다. 단, **두 극한값이 모두 실수로 존재할 때만** 쓸 수 있습니다.

또 $a$ 가까이에서 $f(x) \le h(x) \le g(x)$이고 $\displaystyle\lim_{x \to a} f(x) = \lim_{x \to a} g(x) = L$이면 $\displaystyle\lim_{x \to a} h(x) = L$입니다. (가운데 끼인 함수도 같은 값으로 갑니다.)

## 극한값 구하는 방법

**1. 그냥 대입해도 되는 경우.** 다항함수는 $x = a$를 대입한 값이 극한값입니다. 예) $\displaystyle\lim_{x \to 2}(x^2 + 3x) = 10$

**2. $\dfrac{0}{0}$ 꼴: 인수분해 후 약분.** $x \neq a$이므로 $x - a$로 약분할 수 있습니다.

$$
\lim_{x \to 1} \frac{x^2 - 1}{x - 1} = \lim_{x \to 1} (x + 1) = 2
$$

**3. $\dfrac{0}{0}$ 꼴: 근호가 있으면 유리화.**

$$
\begin{aligned}
&\lim_{x \to 0} \frac{\sqrt{x+4} - 2}{x} \\
&= \lim_{x \to 0} \frac{(x+4) - 4}{x(\sqrt{x+4} + 2)} \\
&= \lim_{x \to 0} \frac{1}{\sqrt{x+4} + 2} = \frac{1}{4}
\end{aligned}
$$

**4. $\dfrac{\infty}{\infty}$ 꼴: 분모의 최고차항으로 나누기.** $x \to \infty$일 때 $\dfrac{1}{x} \to 0$을 이용합니다.

$$
\lim_{x \to \infty} \frac{2x^2 + 1}{x^2 - 3x}
= \lim_{x \to \infty} \frac{2 + \frac{1}{x^2}}{1 - \frac{3}{x}} = 2
$$

## 예시

**좌극한과 우극한이 다른 경우.** $f(x) = \dfrac{|x|}{x}$는 $x > 0$이면 $1$, $x < 0$이면 $-1$입니다. 따라서 $\displaystyle\lim_{x \to 0+} f(x) = 1$, $\displaystyle\lim_{x \to 0-} f(x) = -1$로 서로 달라서 $\displaystyle\lim_{x \to 0} f(x)$는 존재하지 않습니다.

**미정계수 구하기.** $\displaystyle\lim_{x \to 2} \frac{x^2 + ax + b}{x - 2} = 5$일 때 $a, b$를 구해 봅니다.

**1단계.** 분모가 $0$으로 가는데 극한값이 실수이므로 분자도 $0$으로 가야 합니다. (분자가 $0$이 아닌 수로 가면 분수의 절댓값이 한없이 커져 수렴하지 않기 때문입니다.) 그래서 $4 + 2a + b = 0$, 즉 $b = -2a - 4$입니다.

**2단계.** 대입하면 분자가 $x - 2$로 인수분해됩니다.

$$
x^2 + ax - 2a - 4 = (x - 2)(x + a + 2)
$$

**3단계.** 약분한 뒤 극한을 구하면 $2 + a + 2 = 5$이므로 $a = 1$, $b = -6$입니다. (검산: $\dfrac{x^2 + x - 6}{x - 2} = x + 3 \to 5$)

## 자주 하는 실수

- 극한값과 함숫값을 같은 것으로 생각하는 것. $\displaystyle\lim_{x \to a} f(x)$는 $f(a)$와 관계없이 $a$ 근처의 값으로 정해집니다.
- $\infty - \infty$, $\dfrac{\infty}{\infty}$, $0 \times \infty$를 계산할 수 있는 수처럼 다루는 것. 이런 꼴은 식을 변형한 뒤 극한을 구해야 합니다.
