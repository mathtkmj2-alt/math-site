---
title: 삼각함수의 정의와 성질
level: high
grade: 대수
category: 삼각함수
summary: 원 위의 점의 좌표로 사인, 코사인, 탄젠트를 모든 각에 대해 정의합니다. 피타고라스 정리에서 sin²θ + cos²θ = 1이 나옵니다.
formula: '\begin{aligned}&\sin\theta = \frac{y}{r},\ \cos\theta = \frac{x}{r},\ \tan\theta = \frac{y}{x} \\ &\sin^2\theta + \cos^2\theta = 1,\quad \tan\theta = \frac{\sin\theta}{\cos\theta}\end{aligned}'
formulas:
  - name: 삼각함수의 정의
    tex: '\sin\theta = \frac{y}{r},\ \cos\theta = \frac{x}{r},\ \tan\theta = \frac{y}{x}'
  - name: 사인과 코사인의 관계
    tex: '\sin^2\theta + \cos^2\theta = 1'
  - name: 탄젠트와 사인·코사인의 관계
    tex: '\tan\theta = \frac{\sin\theta}{\cos\theta}'
points:
  - '$P(x, y)$는 반지름 $r$인 원과 각 $\theta$의 동경의 교점. $\tan\theta$는 $x \neq 0$일 때 정의'
  - '부호: 제1사분면 모두 $+$, 제2사분면 $\sin$만 $+$, 제3사분면 $\tan$만 $+$, 제4사분면 $\cos$만 $+$'
  - '$2n\pi + \theta$: 세 삼각함수 값이 모두 같음 ($n$은 정수)'
  - '$\sin(-\theta) = -\sin\theta$, $\cos(-\theta) = \cos\theta$, $\tan(-\theta) = -\tan\theta$'
  - '$\sin(\pi + \theta) = -\sin\theta$, $\cos(\pi + \theta) = -\cos\theta$, $\tan(\pi + \theta) = \tan\theta$'
order: 3018
prerequisites: [high/radian, middle/trig-ratios]
---

## 개념

중학교에서는 직각삼각형으로 삼각비를 정의했기 때문에 예각에서만 쓸 수 있었습니다. 이제 좌표평면의 원을 이용해 **모든 일반각**에 대해 정의합니다.

좌표평면에서 원점 $O$를 중심으로 하고 반지름이 $r$인 원을 그립니다. $x$축의 양의 방향을 시초선으로 하여 크기가 $\theta$인 각을 나타내는 동경이 원과 만나는 점을 $P(x,\ y)$라 할 때

$$
\sin\theta = \frac{y}{r},\quad \cos\theta = \frac{x}{r},\quad \tan\theta = \frac{y}{x}
$$

로 정의합니다. ($\tan\theta$는 $x \neq 0$일 때만 정의합니다.) 이 비의 값은 $r$에 관계없이 $\theta$만으로 정해지므로(닮음), 각각 $\theta$의 함수가 되고 이를 **삼각함수**라고 합니다.

$\theta$가 예각이면 $P$에서 $x$축에 내린 수선의 발을 $H$라 할 때 직각삼각형 $OHP$가 생기고, 위 정의는 중학교의 삼각비와 같아집니다.

## 사분면별 부호

$r > 0$이므로 부호는 $x$, $y$의 부호로 정해집니다.

| | 제1사분면 | 제2사분면 | 제3사분면 | 제4사분면 |
|---|---|---|---|---|
| $\sin\theta$ | $+$ | $+$ | $-$ | $-$ |
| $\cos\theta$ | $+$ | $-$ | $-$ | $+$ |
| $\tan\theta$ | $+$ | $-$ | $+$ | $-$ |

## 유도 과정: 기본 관계식

**1단계. 탄젠트와 사인·코사인.** $\cos\theta \neq 0$, 즉 $x \neq 0$일 때

$$
\frac{\sin\theta}{\cos\theta} = \frac{y/r}{x/r} = \frac{y}{x} = \tan\theta
$$

**2단계. 점 $P$가 원 위에 있다는 사실.** $P(x,\ y)$는 원점에서 거리가 $r$인 점이므로, 원점과 $P$ 사이의 거리를 구하는 식(피타고라스 정리)에 의해

$$
x^2 + y^2 = r^2
$$

**3단계. 양변을 $r^2$으로 나누기.** $r > 0$이므로 나눌 수 있습니다.

$$
\left(\frac{x}{r}\right)^2 + \left(\frac{y}{r}\right)^2 = 1
$$

**4단계. 정의를 대입.** $\dfrac{x}{r} = \cos\theta$, $\dfrac{y}{r} = \sin\theta$이므로

$$
\sin^2\theta + \cos^2\theta = 1
$$

여기서 $\sin^2\theta$는 $(\sin\theta)^2$을 뜻합니다. 이 식은 $\theta$가 어느 사분면에 있든 성립합니다. 2단계에서 $x, y$가 음수여도 제곱하면 같기 때문입니다.

특히 반지름이 $1$인 원(**단위원**)을 쓰면 $P(\cos\theta,\ \sin\theta)$가 되어 그림으로 보기 편합니다.

## 각을 바꿀 때의 성질

그래프를 이해하는 데 필요한 성질 몇 가지는 동경의 위치만 보면 알 수 있습니다.

- $2n\pi + \theta$ ($n$은 정수): 동경이 같으므로 세 삼각함수 값이 모두 같습니다.
- $-\theta$: 동경이 $x$축에 대하여 대칭이므로 $P(x,\ y)$가 $(x,\ -y)$로 바뀝니다. 따라서 $\sin(-\theta) = -\sin\theta$, $\cos(-\theta) = \cos\theta$, $\tan(-\theta) = -\tan\theta$입니다.
- $\pi + \theta$: 동경이 원점에 대하여 대칭이므로 $P(x,\ y)$가 $(-x,\ -y)$로 바뀝니다. 따라서 $\sin(\pi + \theta) = -\sin\theta$, $\cos(\pi + \theta) = -\cos\theta$, $\tan(\pi + \theta) = \tan\theta$입니다.

## 예시

**예 1.** $\theta = \dfrac{2}{3}\pi$일 때, 단위원 위의 점은 $P\left(-\dfrac{1}{2},\ \dfrac{\sqrt{3}}{2}\right)$이므로

$$
\sin\tfrac{2}{3}\pi = \tfrac{\sqrt{3}}{2},\ \cos\tfrac{2}{3}\pi = -\tfrac{1}{2},\ \tan\tfrac{2}{3}\pi = -\sqrt{3}
$$

**예 2.** $\theta$가 제2사분면의 각이고 $\sin\theta = \dfrac{3}{5}$일 때

$$
\cos^2\theta = 1 - \frac{9}{25} = \frac{16}{25}
$$

제2사분면에서 $\cos\theta < 0$이므로 $\cos\theta = -\dfrac{4}{5}$, $\tan\theta = \dfrac{3/5}{-4/5} = -\dfrac{3}{4}$입니다.

**예 3.** $\sin\theta + \cos\theta = \dfrac{1}{2}$일 때 양변을 제곱하면

$$
1 + 2\sin\theta\cos\theta = \frac{1}{4}
$$

이므로 $\sin\theta\cos\theta = -\dfrac{3}{8}$입니다.

## 자주 하는 실수

- $\sin^2\theta + \cos^2\theta = 1$로 값을 구한 뒤 **부호**를 사분면으로 정하는 것을 잊기 쉽습니다.
- $\sin^2\theta$와 $\sin\theta^2$은 다릅니다. 앞의 것은 $(\sin\theta)^2$, 뒤의 것은 $\sin(\theta^2)$입니다.
