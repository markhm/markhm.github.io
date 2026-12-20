# For teachers

**Exercises in which students discover physics, chemistry, biology and maths by programming. This page tells you what is the same for every subject.**

They work for science and maths lessons in which students can program a little, and for programming lessons that need a real question. If you help somebody at home, this page is for you as well.

## Choose your subject

| Subject | Exercises | For teachers |
|---|---|---|
| [Stevin Physics](https://markhm.github.io/stevin-physics/) | 25 | [Choose a physics exercise](https://markhm.github.io/stevin-physics/docs/for_teachers.html) |
| [Van 't Hoff Chemistry](https://markhm.github.io/vant-hoff-chemistry/) | 10 | [Choose a chemistry exercise](https://markhm.github.io/vant-hoff-chemistry/docs/for_teachers.html) |
| [Van Leeuwenhoek Biology](https://markhm.github.io/van-leeuwenhoek-biology/) | 9, just started | [Choose a biology exercise](https://markhm.github.io/van-leeuwenhoek-biology/docs/for_teachers.html) |
| [Huygens Maths](https://markhm.github.io/huygens-maths/) | 12, just started | [Choose a maths exercise](https://markhm.github.io/huygens-maths/docs/for_teachers.html) |

Those pages show what students learn in each exercise, what they can try for real, and which questions you can discuss.

## How an exercise works

Every exercise begins with a question, and is divided into steps. Hints and answers are folded, so students decide for themselves when they need one. Let them write down a guess before they calculate anything. A wrong guess makes the answer much more interesting.

There are three levels. The ages are a hint, not a rule:

- **Level 1, from about 13 years old:** with many hints, and often with a program to start from.
- **Level 2, from about 15 years old:** students combine several formulas, and get fewer hints.
- **Level 3, from about 17 years old:** students design the whole program themselves.

This is not a complete Java course. Somebody who has never programmed needs help with the first exercise.

## Why Java checks the units

In physics, chemistry and biology, a speed or a mass is not just a number. Every quantity has its own type, such as `Length`, `Mass` and `Speed`. Programmers call that *strongly typed*. Students who multiply a distance by a time, and call the answer a speed, get an error right away:

```text
error: incompatible types: SIQuantity cannot be converted to Speed
```

That is the same check as working out the units on paper, but nobody can skip it. It doesn't find everything: if you forget the ½ in ½ × m × v², the unit is still right, and the answer is not. So it is still worth asking whether an answer makes sense.

The types come from [DJUnits](https://djunits.org/manual/), by Alexander Verbraeck and colleagues at Delft University of Technology.

Maths mostly has no units. There, students make their own types, and decide what can't exist, such as a chance of 120%.

## The computers

[Getting started](./getting_started.md) explains the installation step by step. For a school, this is important:

- **Installing:** students need IntelliJ IDEA and Java 25 or newer. Ask in time if they are not allowed to install programs.
- **The computer:** Windows, Mac or Linux, with at least 8 GB of memory. It doesn't work on a tablet, a phone or a Chromebook without Linux.
- **Internet:** the first time, the project downloads what it needs from Maven Central. Check that your school network allows this.
- **Accounts:** students don't need an account to download or use the projects.

Try it on one of the school computers first: do Getting started, and then the first step of an exercise. Then you have had all the downloads, and you know what your students will see.

## Answers and solutions

**The answers are on the exercise pages**, folded, where every student can open them. So the number at the end says little about what somebody understands. Better ask them to explain their program, or to change it. The extra challenges are useful for this too.

**The complete programs** are public as well, so a curious student can find them. The page of each subject tells you where they are. They show one way to do it. A program that looks very different can be just as good.

## Use and change it

Everything is free, under the BSD 3-Clause license. You may use, change, translate and share it, as long as you keep the copyright notice. Each exercise page is a single file with its pictures inside, so you can also save it and hand it out.

The formulas are simple models, and the exercises say what they leave out.

We have not measured how long the exercises take in a class, so try one yourself before you plan a lesson. Did you use one? We would love to hear how long it took, and where your students got stuck. Tell us on GitHub, at [physics](https://github.com/markhm/stevin-physics/issues), [chemistry](https://github.com/markhm/vant-hoff-chemistry/issues), [biology](https://github.com/markhm/van-leeuwenhoek-biology/issues) or [maths](https://github.com/markhm/huygens-maths/issues). You need a GitHub account for that.
