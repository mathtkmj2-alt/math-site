---
title: 삼각형이 하나로 정해지는 경우
level: middle
grade: 중1
category: 기본 도형
summary: 세 변의 길이, 두 변의 길이와 그 끼인각의 크기, 한 변의 길이와 그 양 끝 각의 크기가 주어지면 삼각형의 모양과 크기가 하나로 정해집니다. 끼인각이 아닌 각이나 세 각만 주어지면 하나로 정해지지 않습니다.
formula: '\begin{aligned}&\text{(1)\  세 변의 길이} \\ &\text{(2)\  두 변의 길이와 그 끼인각의 크기} \\ &\text{(3)\  한 변의 길이와 그 양 끝 각의 크기}\end{aligned}'
formulas:
  - name: ① 세 변의 길이가 주어질 때
    tex: '\begin{aligned}&(\text{가장 긴 변의 길이}) \\ &< (\text{나머지 두 변의 길이의 합})\end{aligned}'
    note: '이 조건을 만족해야 삼각형이 만들어짐'
  - name: ② 두 변의 길이와 그 끼인각의 크기가 주어질 때
    tex: '0^\circ < (\text{끼인각의 크기}) < 180^\circ'
  - name: ③ 한 변의 길이와 그 양 끝 각의 크기가 주어질 때
    tex: '(\text{양 끝 각의 크기의 합}) < 180^\circ'
points:
  - '위 세 경우에만 삼각형의 **모양과 크기가 하나로** 정해짐'
  - '하나로 정해지지 않는 경우 ① (가장 긴 변의 길이) $\ge$ (나머지 두 변의 길이의 합): 삼각형을 만들 수 없음'
  - '하나로 정해지지 않는 경우 ② 두 변의 길이와 **끼인각이 아닌** 다른 한 각의 크기: 삼각형을 만들 수 없거나 2개가 만들어짐'
  - '하나로 정해지지 않는 경우 ③ 한 변의 길이와 양 끝 각인데 두 각의 크기의 합이 $180^\circ$ 이상: 삼각형을 만들 수 없음'
  - '하나로 정해지지 않는 경우 ④ 세 각의 크기만 주어질 때: 모양은 같고 크기가 다른 삼각형이 무수히 많음'
order: 218
figure: |
  caption 주어진 것(굵은 변, 표시한 각)으로 삼각형이 하나로 정해진다
  size 340 140
  point B1 0 0 -
  point C1 3 0 -
  point A1 1 2 -
  poly A1-B1-C1
  thick A1-B1 B1-C1 C1-A1
  point B2 4 0 -
  point C2 7 0 -
  point A2 5 2 -
  poly A2-B2-C2
  thick A2-B2 B2-C2
  angle C2 B2 A2 1
  point B3 8 0 -
  point C3 11 0 -
  point A3 9 2 -
  poly A3-B3-C3
  thick B3-C3
  angle C3 B3 A3 1
  angle A3 C3 B3 2
  text 1.5 -0.6 "①"
  text 5.5 -0.6 "②"
  text 9.5 -0.6 "③"
prerequisites: [middle/triangle-construction]
---

## 하나로 정해지지 않는 경우

**① 가장 긴 변이 나머지 두 변의 합보다 크거나 같을 때**

```figure
caption 길이 2, 2.5, 5: 두 원이 만나지 않아 꼭짓점 A가 생기지 않는다
size 300 150
point B 0 0 sw dot
point C 5 0 se dot
seg B-C
circle B 2 dash
circle C 2.5 dash
text 2.5 -0.4 "5"
text 0.9 1.25 "2"
text 4.1 1.6 "2.5"
```

$2 + 2.5 < 5$이므로 B를 중심으로 한 원과 C를 중심으로 한 원이 만나지 않습니다.

**② 두 변의 길이와 끼인각이 아닌 각이 주어질 때**

```figure
caption AB = 6, AC = 4, ∠B = 35°: 삼각형이 2개
size 300 190
point B 0 0 sw
point A 4.915 3.441 n
point C1 2.876 0 s "C"
point C2 6.954 0 s "C"
fill A-B-C2 2
fill A-B-C1 1
poly A-B-C2
seg A-C1
circle A through C1 dash
angle C2 B A 1 "35°"
label A-B "6"
```

점 A를 중심으로 반지름이 4인 원이 $\angle B$의 다른 변과 두 점에서 만나므로 모양이 다른 삼각형이 2개 생깁니다. (원이 변과 만나지 않으면 삼각형이 생기지 않습니다.)

**③ 양 끝 각의 크기의 합이 $180^\circ$ 이상일 때**

```figure
caption ∠B = 100°, ∠C = 95°: 두 반직선이 만나지 않는다
size 260 170
point B 0 0 sw
point C 4 0 se
point P -0.521 2.954 -
point R 4.261 2.989 -
seg B-C B-P C-R
angle C B P 1 "100°"
angle R C B 1 "95°"
```

$100^\circ + 95^\circ > 180^\circ$이면 두 반직선이 위쪽에서 벌어져 만나지 않습니다.

**④ 세 각의 크기만 주어질 때**

```figure
caption 세 각이 60°, 40°, 80°로 같지만 크기가 다르다
size 300 150
point B 0 0 sw
point C 2 0 se
point A 0.6527 1.1305 n
point E 3 0 sw
point F 6.5 0 se
point D 4.1423 1.9784 n
poly A-B-C
poly D-E-F
angle C B A 1
angle A C B 2
angle B A C 3
angle F E D 1
angle D F E 2
angle E D F 3
```

세 각의 크기가 같아도 변의 길이를 늘이거나 줄일 수 있으므로 크기가 다른 삼각형이 무수히 많습니다.
