---
title: 삼각함수의 미분
level: high
grade: 미적분Ⅱ
category: 미분법
summary: 사인함수를 미분하면 코사인함수, 코사인함수를 미분하면 마이너스 사인함수가 됩니다. 덧셈정리와 sin x / x의 극한으로 유도합니다.
formula: '(\sin x)'' = \cos x, \quad (\cos x)'' = -\sin x'
formulas:
  - name: 사인함수의 도함수
    tex: '(\sin x)'' = \cos x'
  - name: 코사인함수의 도함수
    tex: '(\cos x)'' = -\sin x'
points:
  - '$x$의 단위는 라디안'
order: 6014
prerequisites: [high/trig-addition-formulas, high/sinx-over-x, high/derivative-definition]
---

## 공식

$x$가 라디안일 때

$$
(\sin x)' = \cos x,
\qquad
(\cos x)' = -\sin x
$$

## 유도 과정

준비물은 두 가지 극한입니다. (lim sin x / x = 1 참고)

$$
\lim_{h\to0}\frac{\sin h}{h} = 1,
\qquad
\lim_{h\to0}\frac{\cos h - 1}{h} = 0
$$

**1단계. 도함수의 정의를 씁니다.**

$$
(\sin x)' = \lim_{h\to0}\frac{\sin(x+h)-\sin x}{h}
$$

**2단계. 덧셈정리로 $\sin(x+h)$를 풉니다.** $\sin(x+h) = \sin x\cos h + \cos x\sin h$이므로, 분자를 $\sin x$가 있는 항과 $\cos x$가 있는 항으로 묶습니다.

$$
\begin{aligned}
&\sin(x+h)-\sin x \\
&= \sin x\cos h + \cos x\sin h - \sin x \\
&= \sin x(\cos h - 1) + \cos x\sin h
\end{aligned}
$$

**3단계. $h$로 나누고 극한을 취합니다.** $\sin x,\ \cos x$는 $h$와 무관한 값이므로 극한 밖으로 나옵니다.

$$
\begin{aligned}
(\sin x)'
&= \sin x\cdot\lim_{h\to0}\frac{\cos h-1}{h} \\
&\quad + \cos x\cdot\lim_{h\to0}\frac{\sin h}{h} \\
&= \sin x\cdot 0 + \cos x\cdot 1 = \cos x
\end{aligned}
$$

**4단계. 코사인도 같은 방법으로 구합니다.** $\cos(x+h) = \cos x\cos h - \sin x\sin h$이므로

$$
\begin{aligned}
&\cos(x+h)-\cos x \\
&= \cos x(\cos h - 1) - \sin x\sin h
\end{aligned}
$$

$h$로 나누고 극한을 취하면

$$
(\cos x)' = \cos x\cdot 0 - \sin x\cdot 1 = -\sin x
$$

## 그래프로 확인

$y = \sin x$의 그래프에서 $x = 0$일 때 접선의 기울기는 $\cos 0 = 1$로 가장 가파르게 올라가고, $x = \dfrac\pi2$에서는 꼭대기라서 기울기가 $\cos\dfrac\pi2 = 0$입니다. $x = \pi$에서는 기울기 $\cos\pi = -1$로 가장 가파르게 내려갑니다. 사인 그래프의 기울기 변화가 코사인 그래프와 정확히 같은 모양입니다.
