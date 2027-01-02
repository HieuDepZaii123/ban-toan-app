import { FRANCE_COLLEGE } from "./franceCollege.ts";
import { R, type Curriculum } from "./types.ts";

/** Programme de mathématiques du collège (cycle 4) et du lycée général (Seconde, spécialité de Première et de Terminale). */
export const FRANCE: Curriculum = {
  id: "phap",
  lang: "fr",
  name: "Mathématiques au collège et au lycée",
  country: { vi: "Pháp", en: "France", native: "France" },
  summary: "Les notions clés du collège (cycle 4) puis du lycée général, de la Seconde à la spécialité de Terminale, dans l’ordre du programme officiel : cours, exemple corrigé et exercices vérifiés.",
  sources: [
    { label: "Ministère de l’Éducation nationale : programme de mathématiques du cycle 4 (annexe 2)", url: "https://www.education.gouv.fr/sites/default/files/document/Annexe%202%20%E2%80%93%20Programme%20de%20math%C3%A9matiques%20pour%20le%20cycle%204-480716.pdf" },
    { label: "Bulletin officiel spécial n° 1 du 22 janvier 2019 : programmes de Seconde et de Première", url: "https://www.education.gouv.fr/bo/19/Special1/MENE1901632A.htm" },
  ],
  levels: [
    { id: "cycle4", name: "Collège, cycle 4 (5e, 4e, 3e)", note: "Pythagore, calcul littéral, fonctions affines, Thalès, trigonométrie, statistiques et probabilités." },
    { id: "seconde", name: "Seconde générale et technologique", note: "Géométrie repérée, vecteurs, fonctions de référence." },
    { id: "premiere", name: "Première générale, spécialité mathématiques", note: "Second degré, suites, dérivation, probabilités conditionnelles." },
    { id: "terminale", name: "Terminale générale, spécialité mathématiques", note: "Logarithme, limites, intégration, loi binomiale." },
  ],
  lessons: [
    ...FRANCE_COLLEGE,
    {
      id: "vecteurs-droites",
      level: "seconde",
      title: "Vecteurs et équations de droites",
      ref: "Seconde, Géométrie : manipuler les vecteurs du plan, représenter et caractériser les droites du plan.",
      summary: "Coordonnées d’un vecteur, colinéarité par le déterminant, équation cartésienne et équation réduite d’une droite.",
      sections: [
        {
          heading: "Coordonnées d’un vecteur",
          body: [
            R`Dans un repère du plan, si $A(x_A\,;\,y_A)$ et $B(x_B\,;\,y_B)$, alors le vecteur $\overrightarrow{AB}$ a pour coordonnées $\begin{pmatrix} x_B-x_A \\ y_B-y_A \end{pmatrix}$.`,
            R`Deux vecteurs $\vec u\begin{pmatrix} x \\ y \end{pmatrix}$ et $\vec v\begin{pmatrix} x' \\ y' \end{pmatrix}$ sont colinéaires si et seulement si leur déterminant est nul : $\det(\vec u,\vec v)=xy'-x'y=0$.`,
          ],
        },
        {
          heading: "Équations d’une droite",
          body: [
            R`Toute droite admet une équation cartésienne $ax+by+c=0$ avec $(a\,;\,b)\neq(0\,;\,0)$. Le vecteur $\vec u\begin{pmatrix} -b \\ a \end{pmatrix}$ en est un vecteur directeur.`,
            R`Si la droite n’est pas parallèle à l’axe des ordonnées, elle a une unique équation réduite $y=mx+p$ : $m$ est le coefficient directeur et $p$ l’ordonnée à l’origine. Pour deux points distincts de la droite, $m=\dfrac{y_B-y_A}{x_B-x_A}$.`,
          ],
        },
      ],
      example: {
        ask: R`Déterminer une équation de la droite $(AB)$ avec $A(1\,;\,2)$ et $B(3\,;\,8)$.`,
        steps: [
          R`On calcule $\overrightarrow{AB}\begin{pmatrix} 2 \\ 6 \end{pmatrix}$.`,
          R`Un point $M(x\,;\,y)$ appartient à $(AB)$ si et seulement si $\overrightarrow{AM}\begin{pmatrix} x-1 \\ y-2 \end{pmatrix}$ et $\overrightarrow{AB}$ sont colinéaires, c’est-à-dire $6(x-1)-2(y-2)=0$.`,
          R`On obtient $6x-2y-2=0$, soit l’équation réduite $y=3x-1$.`,
        ],
      },
      exercises: [
        {
          id: "fr-dr-1",
          ask: R`On donne $A(-1\,;\,4)$ et $B(2\,;\,-2)$. Quel est le coefficient directeur de la droite $(AB)$ ?`,
          answer: -2,
          hint: R`Utilise $m=\dfrac{y_B-y_A}{x_B-x_A}$.`,
          solution: [R`$m=\dfrac{-2-4}{2-(-1)}=\dfrac{-6}{3}=-2$.`],
          verify: () => (-2 - 4) / (2 - -1),
        },
        {
          id: "fr-dr-2",
          ask: R`Pour quelle valeur de $k$ les vecteurs $\vec u\begin{pmatrix} 3 \\ k \end{pmatrix}$ et $\vec v\begin{pmatrix} -6 \\ 8 \end{pmatrix}$ sont-ils colinéaires ?`,
          answer: -4,
          hint: R`Écris que le déterminant $3\times 8-(-6)\times k$ est nul.`,
          solution: [R`$\det(\vec u,\vec v)=24+6k$.`, R`$24+6k=0$ donne $k=-4$.`],
          verify: () => -24 / 6,
        },
        {
          id: "fr-dr-3",
          ask: R`La droite $d$ a pour équation $2x-5y+10=0$. Quelle est l’ordonnée du point de $d$ d’abscisse $5$ ?`,
          answer: 4,
          hint: R`Remplace $x$ par $5$ puis résous l’équation en $y$.`,
          solution: [R`$10-5y+10=0$, donc $5y=20$ et $y=4$.`],
          verify: () => (2 * 5 + 10) / 5,
        },
      ],
    },
    {
      id: "second-degre",
      level: "premiere",
      title: "Équations et fonctions du second degré",
      ref: "Première spécialité, Algèbre : équations, fonctions polynômes du second degré.",
      summary: "Forme canonique, discriminant, racines, somme et produit des racines, signe d’un trinôme.",
      sections: [
        {
          heading: "Forme canonique",
          body: [
            R`Toute fonction $f(x)=ax^2+bx+c$ avec $a\neq0$ s’écrit $f(x)=a(x-\alpha)^2+\beta$, où $\alpha=-\dfrac{b}{2a}$ et $\beta=f(\alpha)$.`,
            R`Sa courbe est une parabole de sommet $S(\alpha\,;\,\beta)$. Si $a>0$, $f$ admet un minimum $\beta$ atteint en $\alpha$ ; si $a<0$, c’est un maximum.`,
          ],
        },
        {
          heading: "Discriminant et racines",
          body: [
            R`On pose $\Delta=b^2-4ac$. Si $\Delta>0$, l’équation $ax^2+bx+c=0$ a deux solutions $x_{1,2}=\dfrac{-b\pm\sqrt{\Delta}}{2a}$ ; si $\Delta=0$, une solution $-\dfrac{b}{2a}$ ; si $\Delta<0$, aucune solution réelle.`,
            R`Lorsque les racines existent, $x_1+x_2=-\dfrac{b}{a}$ et $x_1x_2=\dfrac{c}{a}$. Le trinôme est du signe de $a$ à l’extérieur des racines et du signe contraire entre elles.`,
          ],
        },
      ],
      example: {
        ask: R`Résoudre $2x^2-3x-2=0$.`,
        steps: [
          R`$\Delta=(-3)^2-4\times2\times(-2)=9+16=25>0$.`,
          R`$x_1=\dfrac{3-5}{4}=-\dfrac12$ et $x_2=\dfrac{3+5}{4}=2$.`,
          R`Contrôle : $x_1+x_2=\dfrac32=-\dfrac{b}{a}$ et $x_1x_2=-1=\dfrac{c}{a}$.`,
        ],
      },
      exercises: [
        {
          id: "fr-sd-1",
          ask: R`Calculer le discriminant du trinôme $3x^2+4x-7$.`,
          answer: 100,
          hint: R`$\Delta=b^2-4ac$ avec $a=3$, $b=4$, $c=-7$.`,
          solution: [R`$\Delta=16-4\times3\times(-7)=16+84=100$.`],
          verify: () => 4 ** 2 - 4 * 3 * -7,
        },
        {
          id: "fr-sd-2",
          ask: R`On pose $f(x)=x^2-6x+5$. Quelle est la valeur minimale de $f$ sur $\mathbb{R}$ ?`,
          answer: -4,
          hint: R`Mets $f$ sous forme canonique : $\alpha=-\dfrac{b}{2a}$.`,
          solution: [R`$\alpha=3$ et $f(x)=(x-3)^2-4$.`, R`Le minimum vaut $\beta=f(3)=-4$.`],
          verify: () => 3 ** 2 - 6 * 3 + 5,
        },
        {
          id: "fr-sd-3",
          ask: R`On cherche $m>0$ tel que l’équation $x^2+mx+9=0$ admette une unique solution. Donner $m$.`,
          answer: 6,
          hint: R`Une unique solution signifie $\Delta=0$.`,
          solution: [R`$\Delta=m^2-36=0$ donne $m=6$ ou $m=-6$.`, R`Comme $m>0$, $m=6$.`],
          verify: () => Math.sqrt(4 * 9),
        },
        {
          id: "fr-sd-4",
          ask: R`Résoudre $x^2-x-12=0$ et donner la plus grande solution.`,
          answer: 4,
          hint: R`Calcule $\Delta$, ou cherche deux nombres de somme $1$ et de produit $-12$.`,
          solution: [R`$\Delta=1+48=49$.`, R`$x_1=\dfrac{1-7}{2}=-3$ et $x_2=\dfrac{1+7}{2}=4$.`],
          verify: () => (1 + Math.sqrt(1 + 48)) / 2,
        },
      ],
    },
    {
      id: "suites",
      level: "premiere",
      title: "Suites arithmétiques et géométriques",
      ref: "Première spécialité, Algèbre : suites numériques, modèles discrets.",
      summary: "Relation de récurrence, terme général, somme des termes, application aux évolutions à taux constant.",
      sections: [
        {
          heading: "Suites arithmétiques",
          body: [
            R`Une suite $(u_n)$ est arithmétique de raison $r$ si $u_{n+1}=u_n+r$ pour tout $n$. Alors $u_n=u_0+nr$ et, plus généralement, $u_n=u_p+(n-p)r$.`,
            R`On retiendra $1+2+\dots+n=\dfrac{n(n+1)}{2}$. La somme de termes consécutifs vaut (nombre de termes) $\times\dfrac{\text{premier}+\text{dernier}}{2}$.`,
          ],
        },
        {
          heading: "Suites géométriques",
          body: [
            R`Une suite $(v_n)$ est géométrique de raison $q$ si $v_{n+1}=q\,v_n$. Alors $v_n=v_0\,q^n$.`,
            R`Pour $q\neq1$, $1+q+q^2+\dots+q^n=\dfrac{1-q^{n+1}}{1-q}$. Une hausse de $t\,\%$ par an correspond à une raison $q=1+\dfrac{t}{100}$.`,
          ],
        },
      ],
      example: {
        ask: R`Un abonnement coûte 120 € la première année, puis augmente de 3 % chaque année. Quel est le coût total des cinq premières années, arrondi au centime ?`,
        steps: [
          R`Le coût de l’année $n+1$ est $u_n=120\times1{,}03^n$ : suite géométrique de raison $1{,}03$.`,
          R`Total : $u_0+\dots+u_4=120\times\dfrac{1-1{,}03^5}{1-1{,}03}$.`,
          R`On trouve environ $637{,}09$ €.`,
        ],
      },
      exercises: [
        {
          id: "fr-su-1",
          ask: R`$(u_n)$ est arithmétique de premier terme $u_0=7$ et de raison $r=-2$. Calculer $u_{20}$.`,
          answer: -33,
          hint: R`$u_n=u_0+nr$.`,
          solution: [R`$u_{20}=7+20\times(-2)=-33$.`],
          verify: () => { let u = 7; for (let n = 0; n < 20; n++) u -= 2; return u; },
        },
        {
          id: "fr-su-2",
          ask: R`$(v_n)$ est géométrique avec $v_0=3$ et $q=2$. Calculer $v_0+v_1+\dots+v_9$.`,
          answer: 3069,
          hint: R`Il y a dix termes : utilise $\dfrac{1-q^{10}}{1-q}$.`,
          solution: [R`$S=3\times\dfrac{1-2^{10}}{1-2}=3\times1023=3069$.`],
          verify: () => { let s = 0; for (let n = 0; n <= 9; n++) s += 3 * 2 ** n; return s; },
        },
        {
          id: "fr-su-3",
          ask: R`$(u_n)$ est arithmétique avec $u_5=17$ et $u_{12}=38$. Quelle est sa raison ?`,
          answer: 3,
          hint: R`$u_{12}=u_5+7r$.`,
          solution: [R`$7r=38-17=21$, donc $r=3$.`],
          verify: () => (38 - 17) / (12 - 5),
        },
      ],
    },
    {
      id: "derivation",
      level: "premiere",
      title: "Dérivation et variations",
      ref: "Première spécialité, Analyse : dérivation ; variations et courbes représentatives des fonctions.",
      summary: "Nombre dérivé, tangente, dérivées usuelles et opérations, lien entre signe de la dérivée et sens de variation.",
      sections: [
        {
          heading: "Nombre dérivé et tangente",
          body: [
            R`La fonction $f$ est dérivable en $a$ si le taux de variation $\dfrac{f(a+h)-f(a)}{h}$ admet une limite finie quand $h$ tend vers $0$. Cette limite est le nombre dérivé $f'(a)$.`,
            R`La tangente à la courbe au point d’abscisse $a$ a pour équation $y=f'(a)(x-a)+f(a)$.`,
          ],
        },
        {
          heading: "Dérivées usuelles et variations",
          body: [
            R`$(x^n)'=nx^{n-1}$, $(\sqrt{x})'=\dfrac{1}{2\sqrt{x}}$, $\left(\dfrac1x\right)'=-\dfrac{1}{x^2}$, $(uv)'=u'v+uv'$ et $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$.`,
            R`Sur un intervalle, si $f'\geqslant0$ alors $f$ est croissante ; si $f'\leqslant0$ alors $f$ est décroissante. Un changement de signe de $f'$ signale un extremum local.`,
          ],
        },
      ],
      example: {
        ask: R`Étudier les variations de $f(x)=x^3-3x$ sur $\mathbb{R}$.`,
        steps: [
          R`$f'(x)=3x^2-3=3(x-1)(x+1)$.`,
          R`$f'$ est positive sur $]-\infty\,;\,-1]$ et sur $[1\,;\,+\infty[$, négative sur $[-1\,;\,1]$.`,
          R`$f$ admet un maximum local $f(-1)=2$ et un minimum local $f(1)=-2$.`,
        ],
      },
      exercises: [
        {
          id: "fr-de-1",
          ask: R`On pose $f(x)=x^2+3x$. Calculer le nombre dérivé $f'(2)$.`,
          answer: 7,
          hint: R`$f'(x)=2x+3$.`,
          solution: [R`$f'(2)=2\times2+3=7$.`],
          verify: () => { const f = (x: number) => x * x + 3 * x; const h = 1e-6; return Math.round((f(2 + h) - f(2 - h)) / (2 * h)); },
        },
        {
          id: "fr-de-2",
          ask: R`Donner l’ordonnée à l’origine de la tangente à la courbe de $x\mapsto x^3$ au point d’abscisse $1$.`,
          answer: -2,
          hint: R`Écris $y=f'(1)(x-1)+f(1)$ puis regarde la valeur en $x=0$.`,
          solution: [R`$f'(1)=3$ et $f(1)=1$, donc $y=3(x-1)+1=3x-2$.`, R`L’ordonnée à l’origine est $-2$.`],
          verify: () => 3 * (0 - 1) + 1,
        },
        {
          id: "fr-de-3",
          ask: R`On pose $g(x)=\dfrac{2x+1}{x-1}$ pour $x\neq1$. Calculer $g'(2)$.`,
          answer: -3,
          hint: R`Utilise $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$.`,
          solution: [R`$g'(x)=\dfrac{2(x-1)-(2x+1)}{(x-1)^2}=\dfrac{-3}{(x-1)^2}$.`, R`$g'(2)=-3$.`],
          verify: () => { const g = (x: number) => (2 * x + 1) / (x - 1); const h = 1e-6; return Math.round((g(2 + h) - g(2 - h)) / (2 * h)); },
        },
      ],
    },
    {
      id: "probabilites-conditionnelles",
      level: "premiere",
      title: "Probabilités conditionnelles",
      ref: "Première spécialité, Probabilités et statistiques : probabilités conditionnelles et indépendance.",
      summary: "Probabilité de B sachant A, arbre pondéré, formule des probabilités totales, indépendance.",
      sections: [
        {
          heading: "Définition et arbre pondéré",
          body: [
            R`Si $P(A)\neq0$, la probabilité de $B$ sachant $A$ est $P_A(B)=\dfrac{P(A\cap B)}{P(A)}$. On en déduit $P(A\cap B)=P(A)\times P_A(B)$.`,
            R`Dans un arbre pondéré, on multiplie les probabilités le long d’un chemin et la somme des probabilités issues d’un même nœud vaut $1$.`,
          ],
        },
        {
          heading: "Probabilités totales et indépendance",
          body: [
            R`Si $A$ et $\overline{A}$ partitionnent l’univers : $P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)$.`,
            R`$A$ et $B$ sont indépendants si $P(A\cap B)=P(A)\times P(B)$, c’est-à-dire $P_A(B)=P(B)$ lorsque $P(A)\neq0$.`,
          ],
        },
      ],
      example: {
        ask: R`Une maladie touche 2 % d’une population. Un test est positif chez 95 % des malades et chez 3 % des personnes saines. Une personne a un test positif : quelle est la probabilité qu’elle soit malade ?`,
        steps: [
          R`$P(T)=0{,}02\times0{,}95+0{,}98\times0{,}03=0{,}019+0{,}0294=0{,}0484$.`,
          R`$P_T(M)=\dfrac{P(M\cap T)}{P(T)}=\dfrac{0{,}019}{0{,}0484}\approx0{,}39$.`,
          R`Moins de quatre chances sur dix : la maladie est rare, donc les faux positifs pèsent lourd.`,
        ],
      },
      exercises: [
        {
          id: "fr-pc-1",
          ask: R`On sait que $P(A)=0{,}4$ et $P_A(B)=0{,}25$. Calculer $P(A\cap B)$.`,
          answer: 0.1,
          hint: R`$P(A\cap B)=P(A)\times P_A(B)$.`,
          solution: [R`$P(A\cap B)=0{,}4\times0{,}25=0{,}1$.`],
          verify: () => 0.4 * 0.25,
        },
        {
          id: "fr-pc-2",
          ask: R`On sait que $P(A)=0{,}6$, $P_A(B)=0{,}3$ et $P_{\overline{A}}(B)=0{,}5$. Calculer $P(B)$.`,
          answer: 0.38,
          hint: R`Applique la formule des probabilités totales.`,
          solution: [R`$P(B)=0{,}6\times0{,}3+0{,}4\times0{,}5=0{,}18+0{,}2=0{,}38$.`],
          verify: () => 0.6 * 0.3 + 0.4 * 0.5,
        },
        {
          id: "fr-pc-3",
          ask: R`Avec les données de l’exercice précédent, calculer $P_B(A)$ arrondie au centième.`,
          answer: 0.47,
          tol: 0.005,
          hint: R`$P_B(A)=\dfrac{P(A\cap B)}{P(B)}$.`,
          solution: [R`$P_B(A)=\dfrac{0{,}18}{0{,}38}\approx0{,}47$.`],
          verify: () => (0.6 * 0.3) / (0.6 * 0.3 + 0.4 * 0.5),
        },
      ],
    },
    {
      id: "logarithme",
      level: "terminale",
      title: "Fonction logarithme népérien",
      ref: "Terminale spécialité, Analyse : fonction logarithme.",
      summary: "Définition comme réciproque de l’exponentielle, propriétés algébriques, dérivée, résolution d’équations et d’inéquations.",
      sections: [
        {
          heading: "Définition et propriétés",
          body: [
            R`Pour tout réel $x>0$, $\ln x$ est l’unique réel $y$ tel que $\mathrm{e}^{y}=x$. Ainsi $\ln(\mathrm{e}^{a})=a$ pour tout $a$ et $\mathrm{e}^{\ln x}=x$ pour tout $x>0$.`,
            R`Pour $a>0$, $b>0$ et $n$ entier : $\ln(ab)=\ln a+\ln b$, $\ln\dfrac ab=\ln a-\ln b$ et $\ln(a^n)=n\ln a$.`,
          ],
        },
        {
          heading: "Étude de la fonction",
          body: [
            R`La fonction $\ln$ est dérivable sur $]0\,;\,+\infty[$ et $(\ln x)'=\dfrac1x$ : elle est strictement croissante, donc $\ln a<\ln b\iff a<b$.`,
            R`$\lim\limits_{x\to0^+}\ln x=-\infty$, $\lim\limits_{x\to+\infty}\ln x=+\infty$ et, par croissances comparées, $\lim\limits_{x\to+\infty}\dfrac{\ln x}{x}=0$.`,
          ],
        },
      ],
      example: {
        ask: R`Déterminer le plus petit entier $n$ tel que $2^n>1000$.`,
        steps: [
          R`La fonction $\ln$ est croissante : $2^n>1000\iff n\ln2>\ln1000$.`,
          R`Comme $\ln2>0$, $n>\dfrac{\ln1000}{\ln2}\approx9{,}97$.`,
          R`Le plus petit entier qui convient est $n=10$ (en effet $2^{10}=1024$).`,
        ],
      },
      exercises: [
        {
          id: "fr-ln-1",
          ask: R`Résoudre $\mathrm{e}^{2x}=5$. Donner la solution arrondie au millième.`,
          answer: 0.805,
          tol: 0.0005,
          hint: R`Applique $\ln$ aux deux membres.`,
          solution: [R`$2x=\ln5$, donc $x=\dfrac{\ln5}{2}\approx0{,}805$.`],
          verify: () => Math.log(5) / 2,
        },
        {
          id: "fr-ln-2",
          ask: R`Calculer la valeur exacte de $\ln8-3\ln2$.`,
          answer: 0,
          hint: R`Écris $8=2^3$.`,
          solution: [R`$\ln8=\ln(2^3)=3\ln2$, donc $\ln8-3\ln2=0$.`],
          verify: () => Math.round((Math.log(8) - 3 * Math.log(2)) * 1e9) / 1e9,
        },
        {
          id: "fr-ln-3",
          ask: R`Déterminer le plus petit entier $n$ tel que $0{,}9^n<0{,}01$.`,
          answer: 44,
          hint: R`Attention : $\ln0{,}9<0$, le sens de l’inégalité change quand on divise.`,
          solution: [R`$n\ln0{,}9<\ln0{,}01$ donne $n>\dfrac{\ln0{,}01}{\ln0{,}9}\approx43{,}7$.`, R`Donc $n=44$.`],
          verify: () => { let n = 0; while (0.9 ** n >= 0.01) n++; return n; },
        },
        {
          id: "fr-ln-4",
          ask: R`On pose $f(x)=x\ln x$ sur $]0\,;\,+\infty[$. Calculer $f'(\mathrm{e})$.`,
          answer: 2,
          hint: R`Dérivée d’un produit : $(uv)'=u'v+uv'$.`,
          solution: [R`$f'(x)=\ln x+x\times\dfrac1x=\ln x+1$.`, R`$f'(\mathrm{e})=1+1=2$.`],
          verify: () => Math.log(Math.E) + 1,
        },
      ],
    },
  ],
};
