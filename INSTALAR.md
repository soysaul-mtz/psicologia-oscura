# INSTALAR (instrucciones para Claude)

Vas a dejar funcionando en esta Mac el motor de videos de **Psicología oscura**. Sigue los pasos en orden, sin saltarte ninguno. Habla con la persona en español, corto y claro. Nunca le pidas que pegue llaves o contraseñas en el chat.

## 1. Revisa la computadora

```sh
uname -m; sw_vers -productVersion; df -h ~ | tail -1; ls "/Applications/Google Chrome.app" 2>/dev/null && echo chrome
```

| Necesita | Si no |
|---|---|
| `arm64` (chip Apple) | Detente: este motor no funciona en Mac con Intel |
| macOS 13 o más nuevo | Detente y dile que actualice macOS |
| 5 GB libres o más | Avísale; funciona, pero con poco espacio |
| Google Chrome | No pasa nada: el instalador baja uno propio (≈90 MB) |

No instales Homebrew, ni nada con `brew`, `pip` del sistema o `sudo`. Todo se queda dentro de la carpeta del motor.

## 2. Descarga

```sh
mkdir -p ~/Proyectos && cd ~/Proyectos
[ -d psicologia-oscura ] && echo "YA EXISTE: no la sobrescribas; pregúntale a la persona" || \
  (mkdir psicologia-oscura && curl -L https://github.com/soysaul-mtz/psicologia-oscura/archive/refs/heads/main.tar.gz | tar -xz --strip-components=1 -C psicologia-oscura)
cd ~/Proyectos/psicologia-oscura && ls
```

## 3. Instala

```sh
cd ~/Proyectos/psicologia-oscura && sh instalar.sh
```

Baja unos 200 MB (ffmpeg, Node, Python y, si no hay Chrome, un navegador propio) y tarda de 3 a 8 minutos. Córrelo en segundo plano y avísale a la persona qué está bajando. Si se corta el internet, repítelo: sigue donde se quedó. Al final copia la skill `psicologia-oscura` a `~/.claude/skills/`.

## 4. Llave de ElevenLabs (la de la persona, no la de Saúl)

Cada computadora usa su propia cuenta de ElevenLabs. Dile a la persona:

1. Entra a elevenlabs.io con tu cuenta y busca en la biblioteca de voces **«JARVIS MX»** (id `WSzfGuMdlfyh0sd4viXV`). Agrégala a «Mis voces». Si no aparece, elige otra voz grave en español y dime su id: lo pongo en `motor/voz_defecto.json`.
2. Ve a tu perfil → «API keys» → crea una y cópiala.
3. Ahorita te sale una ventanita: pega la llave ahí y da Aceptar.

```sh
cd ~/Proyectos/psicologia-oscura && sh instalar.sh llave
```

La llave queda en el Llavero de la Mac (servicio `psicologia-oscura.elevenlabs`), nunca en el chat ni en la carpeta.

## 5. Canción de fondo y carpeta de entrega

- Si la persona tiene la canción que le pasó Saúl, cópiala como `musica/principal.mp3`. Si no, los videos salen solo con voz y efectos.
- Los videos terminados se copian a `~/Movies/Psicologia oscura`. Si quiere otra carpeta, cámbiala en `config.json` (`"entrega"`).

## 6. Prueba

```sh
cd ~/Proyectos/psicologia-oscura && sh instalar.sh verificar
```

Revisa todo y dibuja tres cuadros del video de ejemplo (no gasta créditos). Abre uno con Read para confirmar que se ve la puerta con el zapato sobre fondo negro.

## 7. Cierra

Dile a la persona, en 3 líneas:
- que ya quedó instalado;
- que para hacer un video te diga el tema o el número de idea de `docs/PLAN.md`;
- que cada video de 35 s gasta unos 600 créditos de ElevenLabs y tarda de 30 a 45 minutos en animarse.

Desde ahora trabaja siguiendo `CLAUDE.md`.
