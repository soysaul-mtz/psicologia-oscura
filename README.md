# Psicología oscura · motor de videos

Videos verticales de 30 a 40 segundos para una cuenta de psicología oscura: cómo te manipulan, poder en el trabajo y cómo salir ganando de un conflicto. Cada video cuenta una historia o un experimento real con gráficos 3D de línea sobre fondo negro con estrellitas, lleva subtítulos y cambia de color: rojo de tensión al inicio y azul de confianza al final.

Se hace todo por código en una Mac, con Claude: guion → voz (ElevenLabs) → animación → video final.

## Para empezar en otra Mac

Abre Claude Code en la Mac y pégale esto:

```
Lee https://raw.githubusercontent.com/soysaul-mtz/psicologia-oscura/main/INSTALAR.md y sigue sus instrucciones al pie de la letra.
```

Claude instala todo (unos 200 MB, sin contraseña de administrador, sin Homebrew) y te pide dos cosas:
1. Tu llave de ElevenLabs (sale una ventanita para pegarla).
2. La canción de fondo, si Saúl te la pasó.

Después ya le puedes decir: «hazme el video 2 del plan» o «hazme un video sobre por qué tu pareja te hace sentir que exageras».

## Requisitos

- Mac con chip Apple (M1 o más nuevo) y macOS 13 o más nuevo.
- Cuenta de ElevenLabs propia, con créditos (cada video de 35 s gasta ≈600 créditos).
- Claude Code.

## Qué hay aquí

| Archivo | Para qué |
|---|---|
| `INSTALAR.md` | Instrucciones para Claude (instalar y probar) |
| `CLAUDE.md` | Reglas permanentes: cómo se escribe el guion y cómo se arma cada video |
| `docs/PLAN.md` | La cuenta: idea, línea roja, pilares, ideas de video y la regla del arranque |
| `docs/LIBROS.md` | Investigación: ~150 libros de psicología oscura, guerra, poder y manipulación |
| `GUIA-DE-ANIMACION.md` · `PROMPT-ANIMADOR.md` | Cómo se anima (para el agente que dibuja) |
| `videos/po01-pie-en-la-puerta/` | El video de ejemplo que aprobó Saúl (guion, voz ya pagada y animación) |
| `v` | Los comandos: voz, cuadros, partes y video final |
