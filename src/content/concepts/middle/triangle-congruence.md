---
title: 삼각형의 합동 조건
level: middle
grade: 중1
category: 기본 도형
summary: 두 삼각형은 대응하는 세 변의 길이가 각각 같거나(SSS), 두 변의 길이와 그 끼인각의 크기가 각각 같거나(SAS), 한 변의 길이와 그 양 끝 각의 크기가 각각 같으면(ASA) 합동입니다.
formula: '\triangle ABC \equiv \triangle DEF\ \ (\text{SSS, SAS, ASA 합동})'
formulas:
  - name: SSS 합동 (세 변의 길이가 각각 같다)
    tex: '\overline{AB} = \overline{DE},\ \ \overline{BC} = \overline{EF},\ \ \overline{CA} = \overline{FD}'
  - name: SAS 합동 (두 변의 길이와 그 끼인각의 크기가 각각 같다)
    tex: '\overline{AB} = \overline{DE},\ \ \angle B = \angle E,\ \ \overline{BC} = \overline{EF}'
  - name: ASA 합동 (한 변의 길이와 그 양 끝 각의 크기가 각각 같다)
    tex: '\angle B = \angle E,\ \ \overline{BC} = \overline{EF},\ \ \angle C = \angle F'
points:
  - '세 조건 중 하나만 만족하면 $\triangle ABC \equiv \triangle DEF$'
  - 'S는 변, A는 각을 뜻하는 기호'
  - '세 각의 크기만 같거나, 두 변과 **끼인각이 아닌** 각이 같은 것은 합동 조건이 아님'
order: 220
figure: |
  caption 두 삼각형의 합동 조건
  size 320 150
  point B 0 0 sw
  point C 4 0 se
  point A 1.2 2.6 n
  point E 5.5 0 sw
  point F 9.5 0 se
  point D 6.7 2.6 n
  fill A-B-C 1
  fill D-E-F 2
  poly A-B-C
  poly D-E-F
prerequisites: [middle/congruent-figures, middle/triangle-determination]
---

## 세 가지 합동 조건

```figure
caption SSS 합동: 대응하는 세 변의 길이가 각각 같다
size 320 150
point B 0 0 sw
point C 4 0 se
point A 1.2 2.6 n
point E 5.5 0 sw
point F 9.5 0 se
point D 6.7 2.6 n
fill A-B-C 1
fill D-E-F 2
poly A-B-C
poly D-E-F
ticks 1 A-B D-E
ticks 2 B-C E-F
ticks 3 C-A F-D
```

```figure
caption SAS 합동: 두 변의 길이와 그 끼인각의 크기가 각각 같다
size 320 150
point B 0 0 sw
point C 4 0 se
point A 1.2 2.6 n
point E 5.5 0 sw
point F 9.5 0 se
point D 6.7 2.6 n
fill A-B-C 1
fill D-E-F 2
poly A-B-C
poly D-E-F
ticks 1 A-B D-E
ticks 2 B-C E-F
angle C B A 1
angle F E D 1
```

```figure
caption ASA 합동: 한 변의 길이와 그 양 끝 각의 크기가 각각 같다
size 320 150
point B 0 0 sw
point C 4 0 se
point A 1.2 2.6 n
point E 5.5 0 sw
point F 9.5 0 se
point D 6.7 2.6 n
fill A-B-C 1
fill D-E-F 2
poly A-B-C
poly D-E-F
ticks 2 B-C E-F
angle C B A 1
angle F E D 1
angle A C B 2
angle D F E 2
```

## 왜 그럴까?

세 조건은 [삼각형이 하나로 정해지는 경우](../triangle-determination/)와 같습니다. 예를 들어 $\overline{BC} = \overline{EF}$, $\angle B = \angle E$, $\angle C = \angle F$이면 $\overline{BC}$를 $\overline{EF}$에 포갤 때 B에서 나가는 반직선과 E에서 나가는 반직선, C에서 나가는 반직선과 F에서 나가는 반직선이 각각 겹칩니다. 두 반직선의 교점은 하나뿐이므로 A와 D도 겹쳐 두 삼각형이 완전히 포개어집니다. SSS, SAS도 같은 이유로, 주어진 조건으로 그릴 수 있는 삼각형이 하나뿐이므로 조건이 같은 두 삼각형은 포개어집니다.

반면 세 각만 같으면 크기가 다를 수 있고, 두 변과 끼인각이 아닌 각이 같으면 모양이 다른 삼각형이 2개 생길 수 있으므로 합동 조건이 아닙니다.
