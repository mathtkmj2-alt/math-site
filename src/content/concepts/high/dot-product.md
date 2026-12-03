---
title: 벡터의 내적
level: high
grade: 기하
category: 벡터
summary: 두 벡터의 내적은 크기의 곱에 사잇각의 코사인을 곱한 실수입니다. 코사인법칙으로 성분을 이용한 계산 공식을 얻고, 내적이 0이면 두 벡터는 수직입니다.
formula: '\begin{aligned}&\vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}|\cos\theta \\ &\vec{a} \cdot \vec{b} = a_1b_1 + a_2b_2 + a_3b_3 \\ &\cos\theta = \frac{\vec{a} \cdot \vec{b}}{|\vec{a}||\vec{b}|} \\ &\vec{a} \perp \vec{b} \iff \vec{a} \cdot \vec{b} = 0\end{aligned}'
formulas:
  - name: 내적의 정의
    tex: '\vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}|\cos\theta'
  - name: 성분으로 나타낸 내적
    tex: '\vec{a} \cdot \vec{b} = a_1b_1 + a_2b_2 + a_3b_3'
  - name: 두 벡터가 이루는 각
    tex: '\cos\theta = \frac{\vec{a} \cdot \vec{b}}{|\vec{a}||\vec{b}|}'
  - name: 두 벡터의 수직 조건
    tex: '\vec{a} \perp \vec{b} \iff \vec{a} \cdot \vec{b} = 0'
points:
  - '$\theta$ ($0 \le \theta \le \pi$)는 두 벡터가 이루는 각. 영벡터와의 내적은 $0$'
  - '내적의 결과는 **실수**. $\vec{a} \cdot \vec{a} = |\vec{a}|^2$'
  - '평면벡터는 $\vec{a} \cdot \vec{b} = a_1b_1 + a_2b_2$'
  - '$\vec{a} \parallel \vec{b} \iff \vec{a} \cdot \vec{b} = \pm|\vec{a}||\vec{b}|$ (영벡터가 아닐 때)'
  - '교환법칙, 분배법칙, $(k\vec{a}) \cdot \vec{b} = k(\vec{a} \cdot \vec{b})$가 성립'
order: 7022
prerequisites: [high/position-vectors, high/law-of-cosines]
---

## 개념

영벡터가 아닌 두 벡터 $\vec{a} = \overrightarrow{OA}$, $\vec{b} = \overrightarrow{OB}$의 시점을 같게 놓았을 때 $\angle AOB = \theta$ ($0 \le \theta \le \pi$)를 두 벡터가 이루는 각이라고 합니다. 이때 두 벡터의 **내적**을

$$
\vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}|\cos\theta
$$

로 정합니다. $\vec{a} = \vec{0}$ 또는 $\vec{b} = \vec{0}$이면 $\vec{a} \cdot \vec{b} = 0$으로 정합니다.

- 내적의 결과는 벡터가 아니라 **실수**입니다.
- $\vec{a} \cdot \vec{a} = |\vec{a}|^2$입니다. ($\theta = 0$, $\cos 0 = 1$)
- $\theta$가 예각이면 내적은 양수, 직각이면 0, 둔각이면 음수입니다.

## 공식

$\vec{a} = (a_1, a_2, a_3)$, $\vec{b} = (b_1, b_2, b_3)$이면

$$
\vec{a} \cdot \vec{b} = a_1b_1 + a_2b_2 + a_3b_3
$$

평면벡터 $\vec{a} = (a_1, a_2)$, $\vec{b} = (b_1, b_2)$이면 $\vec{a} \cdot \vec{b} = a_1b_1 + a_2b_2$입니다.

## 유도 과정 (코사인법칙)

**1단계.** $\vec{a}$, $\vec{b}$가 영벡터가 아니고 평행하지 않다고 합시다. 원점 $O$, 점 $A(a_1, a_2, a_3)$, $B(b_1, b_2, b_3)$로 삼각형 $OAB$를 만들면 $\angle AOB = \theta$입니다.

**2단계.** 삼각형 $OAB$에서 코사인법칙을 씁니다.

$$
\overline{AB}^2 = |\vec{a}|^2 + |\vec{b}|^2 - 2|\vec{a}||\vec{b}|\cos\theta
$$

**3단계.** 좌변을 성분으로 계산합니다. $\overrightarrow{AB} = (b_1 - a_1, b_2 - a_2, b_3 - a_3)$이므로

$$
\begin{aligned}
\overline{AB}^2 &= \sum (b_i - a_i)^2 \\
&= |\vec{a}|^2 + |\vec{b}|^2 \\
&\quad - 2(a_1b_1 + a_2b_2 + a_3b_3)
\end{aligned}
$$

(각 성분에서 $(b_i - a_i)^2 = a_i^2 + b_i^2 - 2a_ib_i$이고, $a_i^2$끼리 모으면 $|\vec{a}|^2$, $b_i^2$끼리 모으면 $|\vec{b}|^2$입니다.)

**4단계.** 2단계와 3단계의 우변을 비교하면 $|\vec{a}|^2 + |\vec{b}|^2$이 공통이므로

$$
|\vec{a}||\vec{b}|\cos\theta = a_1b_1 + a_2b_2 + a_3b_3
$$

**5단계.** 두 벡터가 평행하거나($\theta = 0$ 또는 $\pi$) 영벡터인 경우에도 직접 계산하면 같은 식이 성립합니다. 예를 들어 $\vec{b} = k\vec{a}$ ($k < 0$)이면 $\theta = \pi$이고 양쪽 모두 $k|\vec{a}|^2$입니다.

## 성질과 활용

$$
\begin{aligned}
\vec{a} \cdot \vec{b} &= \vec{b} \cdot \vec{a} \\
\vec{a} \cdot (\vec{b} + \vec{c}) &= \vec{a} \cdot \vec{b} + \vec{a} \cdot \vec{c} \\
(k\vec{a}) \cdot \vec{b} &= k(\vec{a} \cdot \vec{b})
\end{aligned}
$$

성분 공식을 쓰면 이 성질들을 쉽게 확인할 수 있습니다.

**두 벡터가 이루는 각.** 영벡터가 아닌 두 벡터에 대하여

$$
\cos\theta = \frac{\vec{a} \cdot \vec{b}}{|\vec{a}||\vec{b}|}
$$

**수직 조건과 평행 조건.** 영벡터가 아닌 두 벡터에 대하여

$$
\begin{aligned}
\vec{a} \perp \vec{b} &\iff \vec{a} \cdot \vec{b} = 0 \\
\vec{a} \parallel \vec{b} &\iff \vec{a} \cdot \vec{b} = \pm|\vec{a}||\vec{b}|
\end{aligned}
$$

수직이면 $\theta = \dfrac{\pi}{2}$이고 $\cos\dfrac{\pi}{2} = 0$이기 때문입니다. 거꾸로 내적이 0이면 $|\vec{a}||\vec{b}| \neq 0$이므로 $\cos\theta = 0$, 즉 $\theta = \dfrac{\pi}{2}$입니다.

## 예시

**예 1.** $\vec{a} = (1, 0, 1)$, $\vec{b} = (1, 1, 0)$이 이루는 각을 구해 봅시다.

$$
\cos\theta = \frac{1 + 0 + 0}{\sqrt{2}\sqrt{2}} = \frac{1}{2}
$$

이므로 $\theta = \dfrac{\pi}{3}$ ($60^\circ$)입니다.

**예 2.** $\vec{a} = (k, 2, 1)$과 $\vec{b} = (1, 3, -2)$가 수직이 되는 $k$를 구해 봅시다.

$$
\vec{a} \cdot \vec{b} = k + 6 - 2 = k + 4 = 0
$$

이므로 $k = -4$입니다.

**예 3.** $|\vec{a}| = 2$, $|\vec{b}| = 3$, $\vec{a} \cdot \vec{b} = 3$일 때 $|\vec{a} + \vec{b}|$를 구해 봅시다. 크기는 제곱해서 내적으로 바꿉니다.

$$
\begin{aligned}
|\vec{a} + \vec{b}|^2 &= |\vec{a}|^2 + 2\vec{a} \cdot \vec{b} + |\vec{b}|^2 \\
&= 4 + 6 + 9 = 19
\end{aligned}
$$

따라서 $|\vec{a} + \vec{b}| = \sqrt{19}$입니다.

## 자주 하는 실수

- 내적의 결과를 벡터로 씁니다. $\vec{a} \cdot \vec{b}$는 실수입니다. 그래서 $(\vec{a} \cdot \vec{b})\vec{c}$와 $\vec{a}(\vec{b} \cdot \vec{c})$는 일반적으로 다릅니다.
- 두 벡터가 이루는 각을 잴 때 시점을 맞추지 않습니다. 예를 들어 정삼각형 $ABC$에서 $\overrightarrow{AB}$와 $\overrightarrow{BC}$가 이루는 각은 $60^\circ$가 아니라 $120^\circ$입니다.
- $|\vec{a} + \vec{b}|$를 구할 때 제곱하지 않고 $|\vec{a}| + |\vec{b}|$로 계산합니다.
