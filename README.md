# markhm.github.io

The page at [markhm.github.io](https://markhm.github.io/), with links to:

- [Stevin Physics](https://markhm.github.io/stevin-physics/) ([code](https://github.com/markhm/stevin-physics))
- [Van 't Hoff Chemistry](https://markhm.github.io/vant-hoff-chemistry/) ([code](https://github.com/markhm/vant-hoff-chemistry))
- [Van Leeuwenhoek Biology](https://markhm.github.io/van-leeuwenhoek-biology/) ([code](https://github.com/markhm/van-leeuwenhoek-biology))
- [Huygens Maths](https://markhm.github.io/huygens-maths/) ([code](https://github.com/markhm/huygens-maths))

The pages that are the same for every subject are in `docs`: [Getting started](docs/getting_started.md) and [For teachers](docs/for_teachers.md). After changing one, `sh make-html.sh` makes the web page again.

## The design of the homepages

The four homepages share one design: [`shared/homepage.css`](shared/homepage.css) for how they look, and [`shared/homepage.js`](shared/homepage.js) for the tabs and the button for light or dark. The texts, and the colors of the picture at the top, are in the repository of each site.

A change in `shared` is visible on all sites at once, so look at all of them before you publish it. Put the repositories next to each other in one folder, and run:

```
python3 preview.py
```

Then open <http://localhost:8000/>. Publish this repository first, and the other ones after that.
