---
title: 삼각형의 각의 이등분선과 선분의 길이의 비
level: middle
grade: 중2
category: 닮음의 응용
summary: 삼각형의 한 내각 또는 외각의 이등분선은 대변(또는 그 연장선)을 그 각을 낀 두 변의 길이의 비로 나눕니다. 높이가 같은 두 삼각형의 넓이의 비에도 그대로 쓰입니다.
formula: '\begin{aligned}&\overline{AB} : \overline{AC} = \overline{BD} : \overline{CD} \\ &\text{(내각·외각의 이등분선 모두)}\end{aligned}'
formulas:
  - name: 내각의 이등분선
    tex: '\overline{AB} : \overline{AC} = \overline{BD} : \overline{CD}'
    note: '$\overline{AD}$가 $\angle A$의 이등분선이고 $D$는 $\overline{BC}$ 위의 점 (왼쪽 그림)'
  - name: 외각의 이등분선
    tex: '\overline{AB} : \overline{AC} = \overline{BD} : \overline{CD}'
    note: '$\overline{AD}$가 $\angle A$의 외각의 이등분선이고 $D$는 $\overline{BC}$의 연장선 위의 점 (오른쪽 그림)'
  - name: 내각의 이등분선과 넓이의 비
    tex: '\begin{aligned}\triangle ABD : \triangle ADC &= \overline{BD} : \overline{DC} \\ &= \overline{AB} : \overline{AC}\end{aligned}'
  - name: 외각의 이등분선과 넓이의 비
    tex: '\triangle ABC : \triangle ACD = \overline{BC} : \overline{CD}'
    note: '$\overline{BC} = \overline{BD} - \overline{CD}$'
points:
  - '두 식의 모양은 같지만 $D$의 위치가 다름: 내각이면 $D$는 변 $\overline{BC}$ 위, 외각이면 $\overline{BC}$의 **연장선** 위'
  - '외각의 이등분선: $\overline{AB} > \overline{AC}$이면 $D$는 $C$ 쪽 연장선 위, $\overline{AB} < \overline{AC}$이면 $B$ 쪽 연장선 위 ($\overline{AB} = \overline{AC}$이면 외각의 이등분선은 $\overline{BC}$와 평행해서 만나지 않음)'
  - '증명은 $C$를 지나 $\overline{AD}$에 평행한 보조선을 그어 이등변삼각형을 만든 뒤 [삼각형에서 평행선과 선분의 길이의 비](../triangle-proportionality/)를 씀'
  - '높이가 같은 두 삼각형의 넓이의 비는 밑변의 길이의 비와 같음'
order: 439
figure: |
  size 340 140
  point A 4.5 3.969 n
  point B 0 0 sw
  point C 5 0 se
  point D 3 0 s
  poly A-B-C
  seg A-D
  angle B A D 1
  angle D A C 1
  point A2 14.500 3.969 n "A"
  point B2 10.000 0 sw "B"
  point C2 15.000 0 s "C"
  point D2 25.000 0 se "D"
  point F2 16.750 5.954 -
  poly A2-B2-C2
  seg A2-F2 C2-D2 A2-D2
  angle F2 A2 D2 2
  angle D2 A2 C2 2
prerequisites: [middle/triangle-proportionality, middle/isosceles-triangle]
---

## 내각의 이등분선

$\triangle ABC$에서 $\angle A$의 이등분선이 $\overline{BC}$와 만나는 점을 $D$라 하면

$$
\overline{AB} : \overline{AC} = \overline{BD} : \overline{CD}
$$

즉 내각의 이등분선은 대변 $\overline{BC}$를 이웃한 두 변의 길이의 비로 나눕니다.

### 유도 과정

```figure
caption C를 지나 AD에 평행한 직선이 BA의 연장선과 만나는 점 E
size 240 200
point A 4.5 3.969 w
point B 0 0 sw
point C 5 0 se
point D 3 0 s
point E 7.5 6.614 n
fill A-C-E 2
poly A-B-C
seg A-D A-E
dash C-E
angle B A D 1
angle D A C 1
angle A E C 1
angle A C E 1
ticks 1 A-E A-C
para A-D C-E
```

**1단계. 보조선을 긋습니다.** 점 $C$를 지나 $\overline{AD}$에 평행한 직선을 긋고, $\overline{BA}$의 연장선과 만나는 점을 $E$라고 합니다.

**2단계. 이등변삼각형을 찾습니다.** $\overline{AD} \parallel \overline{EC}$이므로

$$
\begin{aligned}
\angle BAD &= \angle AEC \ (\text{동위각}) \\
\angle DAC &= \angle ACE \ (\text{엇각})
\end{aligned}
$$

$\angle BAD = \angle DAC$이므로 $\angle AEC = \angle ACE$이고, $\triangle ACE$는 이등변삼각형입니다. 따라서 $\overline{AE} = \overline{AC}$입니다.

**3단계. 평행선과 선분의 비를 씁니다.** $\triangle BCE$에서 $\overline{AD} \parallel \overline{EC}$이므로

$$
\overline{BA} : \overline{AE} = \overline{BD} : \overline{DC}
$$

2단계의 $\overline{AE} = \overline{AC}$를 넣으면 $\overline{AB} : \overline{AC} = \overline{BD} : \overline{CD}$입니다.

## 외각의 이등분선

$\triangle ABC$에서 $\angle A$의 외각의 이등분선이 $\overline{BC}$의 연장선과 만나는 점을 $D$라 하면

$$
\overline{AB} : \overline{AC} = \overline{BD} : \overline{CD}
$$

내각일 때와 식은 같지만, $\overline{BD}$와 $\overline{CD}$가 겹쳐 있어 $\overline{BD} = \overline{BC} + \overline{CD}$입니다.

### 유도 과정

```figure
caption C를 지나 AD에 평행한 직선이 AB와 만나는 점 E (F는 BA의 연장선 위의 점)
size 320 150
point A 4.5 3.969 n
point B 0 0 sw
point C 5 0 s
point D 15 0 se
point E 1.5 1.323 nw
point F 6.75 5.954 ne
fill A-E-C 2
poly A-B-C
seg A-F C-D A-D
dash E-C
angle F A D 1
angle D A C 1
angle A E C 1
angle E C A 1
ticks 1 A-E A-C
para A-D E-C
```

**1단계. 보조선을 긋습니다.** 점 $C$를 지나 $\overline{AD}$에 평행한 직선을 긋고, $\overline{AB}$와 만나는 점을 $E$라고 합니다. $F$는 $\overline{BA}$의 연장선 위의 점으로, $\angle FAC$가 $\angle A$의 외각입니다.

**2단계. 이등변삼각형을 찾습니다.** $\overline{AD} \parallel \overline{EC}$이므로

$$
\begin{aligned}
\angle FAD &= \angle AEC \ (\text{동위각}) \\
\angle DAC &= \angle ACE \ (\text{엇각})
\end{aligned}
$$

$\angle FAD = \angle DAC$이므로 $\angle AEC = \angle ACE$이고, $\overline{AE} = \overline{AC}$입니다.

**3단계. 평행선과 선분의 비를 씁니다.** $\triangle BDA$에서 $\overline{EC} \parallel \overline{AD}$이므로

$$
\overline{BA} : \overline{AE} = \overline{BD} : \overline{DC}
$$

$\overline{AE} = \overline{AC}$를 넣으면 $\overline{AB} : \overline{AC} = \overline{BD} : \overline{CD}$입니다.

## 넓이의 비에 쓰기

```figure
caption △ABD와 △ADC는 높이 AH가 같다
size 240 160
point A 4.5 3.969 n
point B 0 0 sw
point C 5 0 se
point D 3 0 s
point H 4.5 0 s
fill A-B-D 1
fill A-D-C 2
poly A-B-C
seg A-D
dash A-H
right A H B
```

$\triangle ABD$와 $\triangle ADC$는 밑변이 같은 직선 $BC$ 위에 있고 꼭짓점 $A$를 공유하므로 높이가 같습니다. 높이가 같은 두 삼각형의 넓이의 비는 밑변의 길이의 비와 같으므로

$$
\begin{aligned}
\triangle ABD : \triangle ADC &= \overline{BD} : \overline{DC} \\
&= \overline{AB} : \overline{AC}
\end{aligned}
$$

외각의 이등분선에서도 $\triangle ABC$와 $\triangle ACD$는 높이가 같으므로 $\triangle ABC : \triangle ACD = \overline{BC} : \overline{CD}$이고, $\overline{CD}$는 위의 비례식으로 구합니다.
