---
title: 직선, 반직선, 선분
level: middle
grade: 중1
category: 기본 도형
summary: 두 점 A, B로 직선 AB, 반직선 AB, 선분 AB를 정합니다. 직선 AB와 직선 BA, 선분 AB와 선분 BA는 같지만, 반직선 AB와 반직선 BA는 시작점과 방향이 달라 서로 다릅니다.
formula: '\overleftrightarrow{AB} = \overleftrightarrow{BA},\ \ \overrightarrow{AB} \neq \overrightarrow{BA},\ \ \overline{AB} = \overline{BA}'
formulas:
  - name: 직선 AB
    tex: '\overleftrightarrow{AB} = \overleftrightarrow{BA}'
    note: '두 점 A, B를 지나 양쪽으로 한없이 곧게 뻗은 선'
  - name: 반직선 AB
    tex: '\overrightarrow{AB} \neq \overrightarrow{BA}'
    note: '점 A에서 시작하여 점 B 쪽으로 한없이 뻗은 직선의 일부분'
  - name: 선분 AB
    tex: '\overline{AB} = \overline{BA}'
    note: '직선 AB 위에서 점 A부터 점 B까지의 부분 (두 점 포함)'
points:
  - '두 반직선이 같으려면 **시작점과 방향이 모두 같아야** 함'
  - '선분은 길이가 있지만, 직선과 반직선은 길이를 생각할 수 없음'
order: 201
figure: |
  size 300 150
  point A1 1.5 2 n dot "A"
  point B1 4 2 n dot "B"
  point A2 1.5 1 n dot "A"
  point B2 4 1 n dot "B"
  point R2 5.25 1 -
  point A3 1.5 0 n dot "A"
  point B3 4 0 n dot "B"
  line A1-B1 0.5
  seg A2-R2 A3-B3
  point Z1 -2.3 2 -
  text -1.1 2 "직선 AB"
  text -1.1 1 "반직선 AB"
  text -1.1 0 "선분 AB"
prerequisites: [middle/points-lines-planes]
---

## 개념

서로 다른 두 점 A, B가 있을 때

- **직선 AB** $\overleftrightarrow{AB}$: 양쪽 끝이 없습니다. 어느 점부터 읽어도 같은 직선이므로 $\overleftrightarrow{AB} = \overleftrightarrow{BA}$입니다.
- **반직선 AB** $\overrightarrow{AB}$: 시작점 A가 있고 B 쪽으로만 끝없이 뻗습니다. 앞에 쓴 글자가 시작점, 뒤에 쓴 글자가 방향입니다.
- **선분 AB** $\overline{AB}$: 양 끝점 A, B가 있는 부분입니다. $\overline{AB} = \overline{BA}$입니다.

## 반직선 AB와 반직선 BA가 다른 이유

```figure
caption 시작점과 방향이 모두 다르다
size 300 120
point A1 1 1 n dot "A"
point B1 4 1 n dot "B"
point R1 6 1 -
point A2 1 0 n dot "A"
point B2 4 0 n dot "B"
point R2 -1 0 -
seg A1-R1 B2-R2
point Z2 8.4 1 -
text 7.2 1 "반직선 AB"
text 7.2 0 "반직선 BA"
```

$\overrightarrow{AB}$는 A에서 시작해 오른쪽으로, $\overrightarrow{BA}$는 B에서 시작해 왼쪽으로 뻗습니다. 두 반직선은 시작점도 방향도 다르므로 $\overrightarrow{AB} \neq \overrightarrow{BA}$입니다. 반면 직선과 선분은 시작점·방향이 없으므로 두 글자의 순서를 바꾸어도 같습니다.
