---
title: 평행선과 선분의 길이의 비의 응용
level: middle
grade: 중2
category: 닮음의 응용
summary: 평행한 두 선분 AB, DC의 양 끝을 엇갈려 이은 두 선분의 교점 E를 지나 평행선 EF를 그으면, EF의 길이는 ab/(a+b)이고 점 F는 선분 BC를 a대 b로 나눕니다.
formula: '\overline{EF} = \frac{ab}{a + b}, \quad \overline{BF} : \overline{FC} = a : b'
formulas:
  - name: 평행선 EF의 길이
    tex: '\overline{EF} = \frac{ab}{a + b}'
    note: '$\overline{AB} \parallel \overline{EF} \parallel \overline{DC}$, $\overline{AC}$와 $\overline{BD}$의 교점이 $E$, $\overline{AB} = a$, $\overline{DC} = b$'
  - name: 밑변을 나누는 비
    tex: '\overline{BF} : \overline{FC} = a : b'
  - name: 교점이 대각선을 나누는 비
    tex: '\overline{BE} : \overline{ED} = \overline{AE} : \overline{EC} = a : b'
  - name: 역수 꼴
    tex: '\frac{1}{\overline{EF}} = \frac{1}{a} + \frac{1}{b}'
points:
  - '$\triangle ABE \backsim \triangle CDE$ (AA 닮음, 엇각), 닮음비 $a : b$'
  - '$\triangle BFE \backsim \triangle BCD$, 닮음비 $a : (a + b)$'
  - '$\triangle CFE \backsim \triangle CBA$, 닮음비 $b : (a + b)$'
  - '$\overline{EF}$의 길이는 $\overline{BC}$의 길이와 관계없이 $a$, $b$만으로 정해짐'
order: 242
figure: |
  point A 0 4 nw
  point B 0 0 sw
  point C 10 0 se
  point D 10 6 ne
  point E 4 2.4 n
  point F 4 0 s
  seg A-B D-C B-C A-C B-D E-F
  label A-B "a"
  label D-C "b"
  point U 0 2.4 -
  point V 10 2.4 -
  para B-U E-F C-V
prerequisites: [middle/triangle-proportionality, middle/triangle-similarity]
---

## 개념

$\overline{AC}$와 $\overline{BD}$의 교점을 $E$라 하고, $\overline{AB} \parallel \overline{EF} \parallel \overline{DC}$가 되도록 $\overline{BC}$ 위에 점 $F$를 잡습니다. $\overline{AB} = a$, $\overline{DC} = b$이면

$$
\overline{EF} = \frac{ab}{a + b}, \quad \overline{BF} : \overline{FC} = a : b
$$

## 유도 과정

**1단계. $\triangle ABE \backsim \triangle CDE$**

```figure
caption △ABE ∽ △CDE (엇각)
size 260 170
point A 0 4 nw
point B 0 0 sw
point C 10 0 se
point D 10 6 ne
point E 4 2.4 n
fill A-B-E 1
fill C-D-E 2
seg A-B D-C A-C B-D
angle B A E 1
angle D C E 1
angle A B E 2
angle C D E 2
label A-B "a"
label D-C "b"
point U 0 1.6 -
point V 10 3.6 -
para A-U C-V
```

$\overline{AB} \parallel \overline{DC}$이므로 $\angle BAE = \angle DCE$, $\angle ABE = \angle CDE$ (엇각)입니다. 따라서 $\triangle ABE \backsim \triangle CDE$ (AA 닮음)이고 닮음비는 $a : b$이므로

$$
\overline{BE} : \overline{ED} = \overline{AE} : \overline{EC} = a : b
$$

**2단계. $\triangle BCD$에서 $\overline{EF}$의 길이**

```figure
caption △BCD에서 EF ∥ DC
size 260 170
point A 0 4 nw
point B 0 0 sw
point C 10 0 se
point D 10 6 ne
point E 4 2.4 n
point F 4 0 s
fill B-C-D 1
fill B-F-E 2
seg A-B A-C
poly B-C-D
seg E-F
label D-C "b"
point U 0 2.4 -
point V 10 2.4 -
para B-U E-F C-V
```

$\triangle BCD$에서 $\overline{EF} \parallel \overline{DC}$이고 1단계에서 $\overline{BE} : \overline{BD} = a : (a + b)$이므로

$$
\overline{EF} : b = a : (a + b), \quad \overline{EF} = \frac{ab}{a + b}
$$

**3단계. $\overline{BF} : \overline{FC}$**

같은 $\triangle BCD$에서 $\overline{EF} \parallel \overline{DC}$이므로

$$
\overline{BF} : \overline{FC} = \overline{BE} : \overline{ED} = a : b
$$

**4단계. 역수 꼴**

$\overline{EF} = \dfrac{ab}{a + b}$의 양변의 역수를 취하면 $\dfrac{1}{\overline{EF}} = \dfrac{a + b}{ab} = \dfrac{1}{a} + \dfrac{1}{b}$입니다.

> 참고: $\triangle CAB$에서 $\overline{EF} \parallel \overline{AB}$이고 $\overline{CE} : \overline{CA} = b : (a + b)$이므로 $\overline{EF} = a \times \dfrac{b}{a + b}$로 구해도 같은 결과가 나옵니다.
