import { R, type Lesson } from "./types.ts";

/** Collège, cycle 4 (5e, 4e, 3e) : les notions qui préparent le lycée et le brevet. */
export const FRANCE_COLLEGE: Lesson[] = [
  {
    id: "pythagore",
    level: "cycle4",
    title: "Le théorème de Pythagore",
    ref: "Cycle 4, Espace et géométrie (4e) : théorème de Pythagore, sa réciproque et sa contraposée.",
    summary: "Calculer une longueur dans un triangle rectangle et prouver qu’un triangle est rectangle, ou qu’il ne l’est pas.",
    sections: [
      {
        heading: "Le théorème",
        body: [
          R`Si le triangle $ABC$ est rectangle en $A$, alors $BC^2=AB^2+AC^2$. Le côté $[BC]$, opposé à l’angle droit, est l’hypoténuse : c’est le plus long côté.`,
          R`On s’en sert pour calculer une longueur : si l’on connaît deux côtés d’un triangle rectangle, on trouve le troisième, puis on prend la racine carrée.`,
        ],
      },
      {
        heading: "Réciproque et contraposée",
        body: [
          R`Réciproque : si, dans un triangle $ABC$, on a $BC^2=AB^2+AC^2$, alors le triangle est rectangle en $A$.`,
          R`Contraposée : si $BC^2\neq AB^2+AC^2$ où $[BC]$ est le plus long côté, alors le triangle n’est pas rectangle. On calcule toujours séparément $BC^2$ d’une part et $AB^2+AC^2$ d’autre part.`,
        ],
      },
    ],
    example: {
      ask: R`Une échelle de 5 m est posée contre un mur vertical ; son pied est à 1,4 m du mur. À quelle hauteur arrive-t-elle ?`,
      steps: [
        R`Le mur, le sol et l’échelle forment un triangle rectangle d’hypoténuse $5$ m.`,
        R`$h^2=5^2-1{,}4^2=25-1{,}96=23{,}04$.`,
        R`$h=\sqrt{23{,}04}=4{,}8$ : l’échelle arrive à $4{,}8$ m de hauteur.`,
      ],
    },
    exercises: [
      {
        id: "fr-py-1",
        ask: R`$ABC$ est rectangle en $A$ avec $AB=6$ cm et $AC=8$ cm. Calculer $BC$ en cm.`,
        answer: 10,
        hint: R`$BC^2=AB^2+AC^2$.`,
        solution: [R`$BC^2=36+64=100$, donc $BC=10$ cm.`],
        verify: () => Math.hypot(6, 8),
      },
      {
        id: "fr-py-2",
        ask: R`$EFG$ est rectangle en $F$ avec $EG=13$ cm et $EF=5$ cm. Calculer $FG$ en cm.`,
        answer: 12,
        hint: R`L’hypoténuse est $[EG]$ : $FG^2=EG^2-EF^2$.`,
        solution: [R`$FG^2=169-25=144$, donc $FG=12$ cm.`],
        verify: () => Math.sqrt(13 ** 2 - 5 ** 2),
      },
      {
        id: "fr-py-3",
        ask: R`Un triangle a pour côtés $7$, $24$ et $x$ cm, et il est rectangle, $x$ étant le plus long côté. Calculer $x$.`,
        answer: 25,
        hint: R`Le plus long côté est l’hypoténuse.`,
        solution: [R`$x^2=49+576=625$, donc $x=25$ cm.`],
        verify: () => Math.hypot(7, 24),
      },
    ],
  },
  {
    id: "calcul-litteral",
    level: "cycle4",
    title: "Calcul littéral et identités remarquables",
    ref: "Cycle 4, Nombres et calculs (3e) : développer, factoriser, identités remarquables, équations produit nul.",
    summary: "Développer et factoriser avec les identités remarquables, puis résoudre une équation produit nul.",
    sections: [
      {
        heading: "Identités remarquables",
        body: [
          R`Pour tous nombres $a$ et $b$ : $(a+b)^2=a^2+2ab+b^2$, $(a-b)^2=a^2-2ab+b^2$ et $(a+b)(a-b)=a^2-b^2$.`,
          R`Lues de gauche à droite, elles développent ; lues de droite à gauche, elles factorisent. Par exemple $x^2-9=(x+3)(x-3)$.`,
        ],
      },
      {
        heading: "Équation produit nul",
        body: [
          R`Un produit est nul si et seulement si l’un au moins de ses facteurs est nul : $A\times B=0\iff A=0$ ou $B=0$.`,
          R`Pour résoudre une équation comme $x^2=4x$, on ramène tout d’un côté, on factorise, $x(x-4)=0$, puis on résout chaque facteur.`,
        ],
      },
    ],
    example: {
      ask: R`Résoudre $(2x-1)^2-9=0$.`,
      steps: [
        R`On reconnaît $a^2-b^2$ avec $a=2x-1$ et $b=3$ : $(2x-1-3)(2x-1+3)=0$.`,
        R`Soit $(2x-4)(2x+2)=0$.`,
        R`Donc $x=2$ ou $x=-1$.`,
      ],
    },
    exercises: [
      {
        id: "fr-cl-1",
        ask: R`Sans calculatrice, calculer $101^2$ en écrivant $101=100+1$.`,
        answer: 10201,
        hint: R`$(a+b)^2=a^2+2ab+b^2$.`,
        solution: [R`$101^2=100^2+2\times100\times1+1^2=10\,000+200+1=10\,201$.`],
        verify: () => 101 * 101,
      },
      {
        id: "fr-cl-2",
        ask: R`On développe $(x-5)^2$ sous la forme $x^2+bx+c$. Donner $b$.`,
        answer: -10,
        hint: R`$(a-b)^2=a^2-2ab+b^2$.`,
        solution: [R`$(x-5)^2=x^2-10x+25$, donc $b=-10$.`],
        verify: () => { const f = (x: number) => (x - 5) ** 2; return (f(1) - f(-1)) / 2; },
      },
      {
        id: "fr-cl-3",
        ask: R`Résoudre $x^2=7x$ et donner la solution non nulle.`,
        answer: 7,
        hint: R`Écris $x^2-7x=0$ puis factorise par $x$.`,
        solution: [R`$x(x-7)=0$, donc $x=0$ ou $x=7$.`],
        verify: () => (7 + Math.sqrt(49)) / 2,
      },
    ],
  },
  {
    id: "fonctions-affines",
    level: "cycle4",
    title: "Fonctions linéaires et affines",
    ref: "Cycle 4, Proportionnalité et fonctions (3e) : fonctions linéaires, fonctions affines, pourcentages d’évolution.",
    summary: "Coefficient directeur, ordonnée à l’origine, lecture graphique, et lien avec la proportionnalité et les pourcentages.",
    sections: [
      {
        heading: "Fonctions linéaires",
        body: [
          R`Une fonction linéaire s’écrit $f(x)=ax$ : elle traduit une situation de proportionnalité de coefficient $a$, et sa représentation graphique est une droite qui passe par l’origine.`,
          R`Augmenter de $t\,\%$ revient à multiplier par $1+\dfrac{t}{100}$ ; diminuer de $t\,\%$, à multiplier par $1-\dfrac{t}{100}$.`,
        ],
      },
      {
        heading: "Fonctions affines",
        body: [
          R`Une fonction affine s’écrit $f(x)=ax+b$. Sa représentation graphique est une droite : $a$ est le coefficient directeur et $b$ l’ordonnée à l’origine.`,
          R`Si $f(x_1)$ et $f(x_2)$ sont connus, alors $a=\dfrac{f(x_2)-f(x_1)}{x_2-x_1}$, puis on obtient $b$ en remplaçant.`,
        ],
      },
    ],
    example: {
      ask: R`Un taxi facture 3 € de prise en charge puis 1,20 € par kilomètre. Combien coûte une course de 15 km ?`,
      steps: [
        R`Le prix est une fonction affine de la distance : $p(x)=1{,}2x+3$.`,
        R`$p(15)=1{,}2\times15+3=18+3$.`,
        R`La course coûte $21$ €.`,
      ],
    },
    exercises: [
      {
        id: "fr-fa-1",
        ask: R`$f$ est affine avec $f(1)=5$ et $f(4)=14$. Quel est son coefficient directeur $a$ ?`,
        answer: 3,
        hint: R`$a=\dfrac{f(4)-f(1)}{4-1}$.`,
        solution: [R`$a=\dfrac{14-5}{3}=3$.`],
        verify: () => (14 - 5) / (4 - 1),
      },
      {
        id: "fr-fa-2",
        ask: R`Avec la même fonction, calculer l’ordonnée à l’origine $b=f(0)$.`,
        answer: 2,
        hint: R`$f(1)=a\times1+b$.`,
        solution: [R`$5=3+b$, donc $b=2$.`],
        verify: () => 5 - (14 - 5) / 3,
      },
      {
        id: "fr-fa-3",
        ask: R`Un article à 80 € baisse de 15 %. Quel est son nouveau prix en euros ?`,
        answer: 68,
        hint: R`On multiplie par $1-\dfrac{15}{100}=0{,}85$.`,
        solution: [R`$80\times0{,}85=68$ €.`],
        verify: () => 80 * (1 - 15 / 100),
      },
    ],
  },
  {
    id: "thales-trigonometrie",
    level: "cycle4",
    title: "Théorème de Thalès et trigonométrie",
    ref: "Cycle 4, Espace et géométrie (3e) : théorème de Thalès et sa réciproque, trigonométrie dans le triangle rectangle.",
    summary: "Calculer des longueurs avec des droites parallèles, puis des angles et des côtés avec le sinus, le cosinus et la tangente.",
    sections: [
      {
        heading: "Le théorème de Thalès",
        body: [
          R`Soient deux droites sécantes en $A$, avec $B$ et $M$ sur l’une, $C$ et $N$ sur l’autre. Si $(MN)\parallel(BC)$, alors $\dfrac{AM}{AB}=\dfrac{AN}{AC}=\dfrac{MN}{BC}$.`,
          R`La réciproque permet de prouver que deux droites sont parallèles lorsque $\dfrac{AM}{AB}=\dfrac{AN}{AC}$ et que les points sont dans le même ordre.`,
        ],
      },
      {
        heading: "Trigonométrie",
        body: [
          R`Dans un triangle rectangle, pour un angle aigu $\widehat{A}$ : $\cos\widehat{A}=\dfrac{\text{côté adjacent}}{\text{hypoténuse}}$, $\sin\widehat{A}=\dfrac{\text{côté opposé}}{\text{hypoténuse}}$ et $\tan\widehat{A}=\dfrac{\text{côté opposé}}{\text{côté adjacent}}$.`,
          R`Pour retrouver un angle, on utilise les touches $\cos^{-1}$, $\sin^{-1}$ ou $\tan^{-1}$ de la calculatrice, réglée en degrés.`,
        ],
      },
    ],
    example: {
      ask: R`Dans le triangle $ABC$, $M\in[AB]$ et $N\in[AC]$ avec $(MN)\parallel(BC)$. On a $AM=3$, $AB=5$ et $BC=8$. Calculer $MN$.`,
      steps: [
        R`D’après le théorème de Thalès, $\dfrac{AM}{AB}=\dfrac{MN}{BC}$.`,
        R`$\dfrac35=\dfrac{MN}{8}$.`,
        R`$MN=\dfrac{3\times8}{5}=4{,}8$.`,
      ],
    },
    exercises: [
      {
        id: "fr-th-1",
        ask: R`Avec $(MN)\parallel(BC)$, $AM=4$, $AB=10$ et $AC=15$, calculer $AN$.`,
        answer: 6,
        hint: R`$\dfrac{AM}{AB}=\dfrac{AN}{AC}$.`,
        solution: [R`$AN=\dfrac{4\times15}{10}=6$.`],
        verify: () => (4 * 15) / 10,
      },
      {
        id: "fr-th-2",
        ask: R`$ABC$ est rectangle en $B$ avec $AC=12$ cm et $\widehat{A}=30^\circ$. Calculer $BC$ en cm.`,
        answer: 6,
        hint: R`$[BC]$ est le côté opposé à $\widehat{A}$ : utilise le sinus.`,
        solution: [R`$BC=AC\times\sin30^\circ=12\times0{,}5=6$ cm.`],
        verify: () => 12 * Math.sin(Math.PI / 6),
      },
      {
        id: "fr-th-3",
        ask: R`Une rampe monte de 1 m pour 4 m parcourus à l’horizontale. Quel angle fait-elle avec le sol ? Arrondir au degré.`,
        answer: 14,
        tol: 0.5,
        hint: R`Utilise $\tan^{-1}\left(\dfrac14\right)$.`,
        solution: [R`$\tan\alpha=\dfrac14=0{,}25$, donc $\alpha\approx14^\circ$.`],
        verify: () => (Math.atan(1 / 4) * 180) / Math.PI,
      },
    ],
  },
  {
    id: "statistiques-probabilites",
    level: "cycle4",
    title: "Statistiques et probabilités",
    ref: "Cycle 4, Organisation et gestion de données, probabilités (4e, 3e) : moyenne, médiane, étendue, probabilités.",
    summary: "Résumer une série par sa moyenne, sa médiane et son étendue ; calculer une probabilité dans une situation d’équiprobabilité.",
    sections: [
      {
        heading: "Indicateurs statistiques",
        body: [
          R`La moyenne est la somme des valeurs divisée par l’effectif total ; si les valeurs ont des effectifs différents, on calcule une moyenne pondérée.`,
          R`La médiane partage la série rangée dans l’ordre croissant en deux parties de même effectif. L’étendue est l’écart entre la plus grande et la plus petite valeur.`,
        ],
      },
      {
        heading: "Probabilités",
        body: [
          R`Lorsque toutes les issues ont la même probabilité, la probabilité d’un évènement est $\dfrac{\text{nombre d’issues favorables}}{\text{nombre d’issues possibles}}$.`,
          R`La probabilité de l’évènement contraire de $A$ est $1-P(A)$. Une probabilité est toujours comprise entre $0$ et $1$.`,
        ],
      },
    ],
    example: {
      ask: R`Voici des notes : 8, 12, 15, 9, 11, 14, 12. Donner la moyenne, la médiane et l’étendue.`,
      steps: [
        R`Rangées : 8, 9, 11, 12, 12, 14, 15. La somme vaut $81$ pour $7$ notes, donc la moyenne est $\dfrac{81}{7}\approx11{,}6$.`,
        R`La médiane est la 4e valeur : $12$.`,
        R`L’étendue vaut $15-8=7$.`,
      ],
    },
    exercises: [
      {
        id: "fr-sp-1",
        ask: R`Un élève a obtenu 12, 15 et 9. Quelle note doit-il avoir au quatrième contrôle pour que sa moyenne soit 13 ?`,
        answer: 16,
        hint: R`Le total des quatre notes doit être $4\times13$.`,
        solution: [R`$4\times13=52$ et $12+15+9=36$, donc il faut $52-36=16$.`],
        verify: () => 4 * 13 - (12 + 15 + 9),
      },
      {
        id: "fr-sp-2",
        ask: R`Quelle est la médiane de la série 3, 7, 8, 10, 14, 20 ?`,
        answer: 9,
        hint: R`Il y a six valeurs : la médiane est la moyenne des 3e et 4e valeurs.`,
        solution: [R`$\dfrac{8+10}{2}=9$.`],
        verify: () => { const s = [3, 7, 8, 10, 14, 20]; return (s[2]! + s[3]!) / 2; },
      },
      {
        id: "fr-sp-3",
        ask: R`On lance un dé équilibré à six faces. Quelle est la probabilité d’obtenir un multiple de 3 ? Une fraction convient.`,
        answer: 1 / 3,
        tol: 0.005,
        hint: R`Les multiples de 3 entre 1 et 6 sont 3 et 6.`,
        solution: [R`$P=\dfrac26=\dfrac13$.`],
        verify: () => [1, 2, 3, 4, 5, 6].filter((n) => n % 3 === 0).length / 6,
      },
    ],
  },
];
