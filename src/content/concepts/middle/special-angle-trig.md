---
title: 30°, 45°, 60°의 삼각비의 값
level: middle
grade: 중3
category: 삼각비
summary: 30°, 45°, 60°의 삼각비는 세 변의 길이의 비가 1, 1, √2인 직각이등변삼각형과 1, √3, 2인 직각삼각형(정삼각형의 절반)에서 정확한 값으로 구합니다.
formula: '\begin{array}{c|ccc} & 30^\circ & 45^\circ & 60^\circ \\ \hline \sin & \dfrac{1}{2} & \dfrac{\sqrt{2}}{2} & \dfrac{\sqrt{3}}{2} \\[6pt] \cos & \dfrac{\sqrt{3}}{2} & \dfrac{\sqrt{2}}{2} & \dfrac{1}{2} \\[6pt] \tan & \dfrac{\sqrt{3}}{3} & 1 & \sqrt{3} \end{array}'
formulas:
  - name: 30°, 45°, 60°의 삼각비의 값
    tex: '\begin{array}{c|ccc} & 30^\circ & 45^\circ & 60^\circ \\ \hline \sin & \dfrac{1}{2} & \dfrac{\sqrt{2}}{2} & \dfrac{\sqrt{3}}{2} \\[6pt] \cos & \dfrac{\sqrt{3}}{2} & \dfrac{\sqrt{2}}{2} & \dfrac{1}{2} \\[6pt] \tan & \dfrac{\sqrt{3}}{3} & 1 & \sqrt{3} \end{array}'
  - name: 45°인 직각삼각형의 세 변의 비
    tex: '1 : 1 : \sqrt{2}'
    note: '한 변의 길이가 1인 정사각형의 대각선의 길이는 $\sqrt{1^2 + 1^2} = \sqrt{2}$'
  - name: 30°, 60°인 직각삼각형의 세 변의 비
    tex: '1 : \sqrt{3} : 2'
    note: '한 변의 길이가 2인 정삼각형의 높이는 $\sqrt{2^2 - 1^2} = \sqrt{3}$'
points:
  - '$\sin 30^\circ = \cos 60^\circ$, $\cos 30^\circ = \sin 60^\circ$, $\sin 45^\circ = \cos 45^\circ$'
  - '$\tan 30^\circ = \dfrac{1}{\tan 60^\circ}$'
order: 601
figure: |
  size 320 170
  point P 0 0 -
  point Q 3 0 -
  point R 3 3 -
  point S 5 0 -
  point T 10.196 0 -
  point U 10.196 3 -
  poly P-Q-R
  poly S-T-U
  right P Q R
  right S T U
  angle Q P R 1 "45°"
  angle P R Q 1 "45°"
  angle T S U 1 "30°"
  angle S U T 2 "60°"
  text 1.5 -0.5 "1"
  text 3.45 1.5 "1"
  text 1.15 1.9 "√2"
  text 7.6 -0.5 "√3"
  text 10.65 1.5 "1"
  text 7.35 2.0 "2"
prerequisites: [middle/trig-ratios, middle/pythagorean-theorem, middle/rationalizing-denominator]
---

## 개념

특수한 각 $30^\circ$, $45^\circ$, $60^\circ$의 삼각비는 세 변의 길이의 비를 정확히 아는 두 직각삼각형에서 구합니다.

- $45^\circ$: 직각이등변삼각형, 세 변의 비 $1 : 1 : \sqrt{2}$
- $30^\circ$, $60^\circ$: 정삼각형을 반으로 자른 직각삼각형, 세 변의 비 $1 : \sqrt{3} : 2$

## 유도 과정 (45°)

```figure
caption 한 변이 1인 정사각형을 대각선으로 자른 삼각형
point A 0 0 sw
point C 4 0 se
point B 4 4 ne
point D 0 4 nw
polydash A-C-B-D
fill A-C-B 1
poly A-C-B
right A C B
angle C A B 1 "45°"
angle A B C 1 "45°"
label A-C "1"
label C-B "1"
text 1.75 2.35 "√2"
```

**1단계.** 한 변의 길이가 1인 정사각형을 대각선으로 자르면 $\angle C = 90^\circ$, $\overline{AC} = \overline{BC} = 1$인 직각이등변삼각형이 되고, $\angle A = \angle B = 45^\circ$입니다.

**2단계.** 피타고라스 정리로 $\overline{AB} = \sqrt{1^2 + 1^2} = \sqrt{2}$입니다.

**3단계.** $\angle A = 45^\circ$를 기준으로 높이 1, 밑변 1, 빗변 $\sqrt{2}$이므로

$$
\begin{aligned}
&\sin 45^\circ = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2} \\
&\cos 45^\circ = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2} \\
&\tan 45^\circ = \frac{1}{1} = 1
\end{aligned}
$$

## 유도 과정 (30°, 60°)

```figure
caption 한 변이 2인 정삼각형을 높이로 자른 삼각형
point A 2 3.4641 n
point B 0 0 sw
point D 4 0 se
point C 2 0 s
fill A-B-C 1
poly A-B-D
seg A-C
right A C B
ticks 1 B-C C-D
angle C B A 2 "60°"
angle B A C 1 "30°"
label A-B "2"
text 0.6 -0.35 "1"
label A-C "√3" in
```

**1단계.** 한 변의 길이가 2인 정삼각형 $ABD$에서 꼭짓점 $A$에서 $\overline{BD}$에 수선 $\overline{AC}$를 그으면 $\overline{BC} = \overline{CD} = 1$이고 $\angle B = 60^\circ$, $\angle BAC = 30^\circ$입니다.

**2단계.** 피타고라스 정리로 높이는 $\overline{AC} = \sqrt{2^2 - 1^2} = \sqrt{3}$입니다.

**3단계.** $\angle B = 60^\circ$를 기준으로 높이 $\sqrt{3}$, 밑변 1, 빗변 2이므로

$$
\begin{aligned}&\sin 60^\circ = \frac{\sqrt{3}}{2}, \quad \cos 60^\circ = \frac{1}{2} \\ &\tan 60^\circ = \sqrt{3}\end{aligned}
$$

**4단계.** $\angle BAC = 30^\circ$를 기준으로 높이 1, 밑변 $\sqrt{3}$, 빗변 2이므로

$$
\begin{aligned}
&\sin 30^\circ = \frac{1}{2}, \quad \cos 30^\circ = \frac{\sqrt{3}}{2} \\
&\tan 30^\circ = \frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}
\end{aligned}
$$
