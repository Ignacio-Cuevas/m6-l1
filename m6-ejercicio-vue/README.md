# m6-ejercicio-vue

---

## 1. Explica qué ventajas ofrece Vue.js como framework progresivo frente a React y Angular.

Vue.js es "progresivo" porque lo puedo ir metiendo por partes en un proyecto, desde un simple widget hasta una SPA completa, sin tener que rehacer toda la arquitectura como pasaría con Angular o muchos setups de React.

Frente a React, me ofrece una estructura más guiada (templates, reactividad, router y estado oficiales) y una sintaxis muy cercana a HTML, lo que hace más suave la curva de aprendizaje y reduce las decisiones técnicas al inicio.

Frente a Angular, es más liviano, menos rígido y con una curva de entrada bastante más amable: con pocos conceptos ya puedo ser productivo, pero si el proyecto crece puedo sumar Router, Pinia/Vuex y otras piezas sin perder el control.

---

## 2. ¿Por qué puede ser útil para un equipo que recién comienza a adoptar un framework basado en componentes?

Vue.js es útil para un equipo que recién se mete en un framework de componentes porque permite empezar chico, con pocos cambios y bajo riesgo, e ir escalando solo si el equipo se siente cómodo.

La sintaxis se parece mucho a HTML + JS "normal", así que la curva de aprendizaje es suave y los devs pueden producir componentes funcionales rápido.

Además, la idea de componentes en Vue (Single File Components, props, eventos) ordena el trabajo: cada persona se encarga de piezas aisladas y reutilizables, lo que facilita la colaboración y reduce el miedo a "romper todo".

---

## 3. Explica brevemente cómo la arquitectura basada en componentes mejora la reutilización y mantenibilidad del código.

La arquitectura basada en componentes mejora la reutilización porque cada parte de la interfaz se construye como una pieza independiente (por ejemplo, un botón, una tarjeta de paciente o un modal) que se puede usar en muchas pantallas distintas sin duplicar código.

Al estar encapsulado el comportamiento y el estilo dentro de cada componente, mantener el sistema también se vuelve más sencillo: si hay que corregir un bug o cambiar el diseño, basta con actualizar ese componente y el cambio se propaga a todos los lugares donde se usa, reduciendo errores y esfuerzo de mantenimiento.

---

## 4. Cuadro comparativo entre Vue.js, React y Angular

| Aspecto | Vue.js | React | Angular |
|---------|--------|-------|---------|
| **Lenguaje base** | JavaScript/TypeScript, templates HTML con sintaxis propia de Vue (`v-if`, `v-for`). | JavaScript/TypeScript, JSX (JS + XML) para describir la UI dentro del código JS. | TypeScript como estándar, templates HTML con sintaxis y decoradores propios de Angular. |
| **Curva de aprendizaje** | Generalmente considerada la más suave: conceptos pocos y claros, parecido a trabajar con HTML + JS "clásico". | Moderada: los componentes se entienden rápido, pero JSX y el ecosistema (Router, Redux, etc.) añaden complejidad. | La más empinada: TypeScript, RxJS, DI, decorators y un marco muy opinado que exige aprender muchos conceptos. |
| **Configuración inicial** | Muy ligera, especialmente con Vite o la CLI de Vue; pocos archivos y estructura simple para empezar. | Necesita elegir y configurar librerías para routing, estado, etc.; la configuración inicial depende mucho de decisiones del equipo. | CLI muy completa (Angular CLI) que genera una estructura grande desde el inicio, con más archivos y convenciones. |
| **Vinculación de datos** | Soporta tanto unidireccional como bidireccional (por ejemplo, `v-model`), con un sistema de reactividad muy integrado. | Principalmente flujo de datos unidireccional: de padre a hijo, con gestión de estado explícita. | Unidireccional y bidireccional, con binding muy potente y formularios reactivos, pensado para apps grandes. |
| **Soporte oficial para enrutamiento y estado** | Router oficial (Vue Router) y estado global oficial (Vuex/Pinia), integrados y mantenidos por el core. | No hay router ni estado global oficiales: se usan librerías de terceros (React Router, Redux, Zustand, etc.). | Enrutador oficial incluido en el framework y soluciones de estado muy estandarizadas como NgRx (ecosistema "bendecido"). |

---

## 5. ¿Qué desafíos podría enfrentar FrontTech al migrar a Vue.js desde un enfoque tradicional HTML+JS?

Los principales desafíos para FrontTech serían tres: cambiar la forma de pensar el front, convivir con código legacy y adoptar tooling moderno.

> **Cambio de paradigma:** Pasar de manipular el DOM "a mano" (HTML+JS imperativo) a un enfoque declarativo y basado en estado, donde Vue controla la UI, puede generar confusión al inicio y tentación de mezclar ambos estilos.

> **Convivencia con legacy:** Durante la migración, parte del sitio seguirá en HTML+JS clásico y otra parte en Vue, y eso exige planificar bien qué se migra primero y cómo evitar conflictos tocando el DOM dentro de zonas manejadas por Vue.

> **Tooling moderno:** Adoptar componentes `.vue`, Vite/CLI, bundlers y una nueva organización de carpetas implica aprender herramientas y convenciones nuevas; si el equipo no se alinea en estándares mínimos, el riesgo es sustituir el "spaghetti" viejo por uno moderno.

---

## 6. ¿Consideras que Vue.js puede escalar adecuadamente para un sistema más complejo? Justifica.

Sí, Vue.js puede escalar perfectamente a sistemas complejos si se diseña con buenas prácticas.

Se apoya en una arquitectura basada en componentes, enrutamiento oficial (Vue Router) y gestión de estado centralizada (Vuex/Pinia), lo que permite organizar módulos, dividir el código (code splitting) y mantener la app manejable a medida que crece. Además, existen casos reales de aplicaciones grandes (por ejemplo, e‑commerce y dashboards empresariales) construidas con Vue + Vuex/Pinia que demuestran que rinde bien en escenarios de alta complejidad.