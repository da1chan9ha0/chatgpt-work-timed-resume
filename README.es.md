# ChatGPT Work Reanudación programada

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **Español** · [Deutsch](README.de.md) · [Français](README.fr.md)

[Versión preliminar v1.3.0](https://github.com/da1chan9ha0/chatgpt-work-timed-resume/releases/tag/v1.3.0) · Extensión para Chrome y Edge (Manifest V3)

**Una alternativa en el navegador cuando Codex Auto Resume deja en pausa una tarea interrumpida por el límite de uso.** Úsala si puedes abrir la misma conversación de Work en la web de ChatGPT y continuar la tarea allí.

## Cuándo usarla

**Caso observado el 2 de diciembre de 2026.** Codex Auto Resume detectó primero Codex CLI `0.167.0-alpha.4.1`. El diagnóstico mostró después que la aplicación de escritorio ejecutaba el servidor de Codex con `0.171.0-alpha.13.2`. Esa segunda compilación superó las comprobaciones locales de compatibilidad. En ese momento aún faltaba validar la recuperación en una sesión real y seguía sin determinarse por qué no se había reanudado la tarea.

Por ejemplo, programa un mensaje como «Continúa» para la hora prevista de restablecimiento del cupo. Si a esa hora el botón Enviar sigue deshabilitado, la extensión conserva el borrador y vuelve a comprobarlo con el intervalo que elijas. Cuando el botón se habilita, envía el mensaje para intentar reanudar la tarea en la conversación original.

Esta extensión independiente espera al restablecimiento normal del cupo y utiliza el cuadro de mensaje de la web de ChatGPT. Después del envío, comprueba en la conversación si la tarea se reanudó. El restablecimiento del cupo en una sesión real de Work sigue pendiente de validación.

## Funciones

- Un plan activo a la vez. Intervalo de comprobación de 1 a 30 minutos (1 por defecto) y espera máxima de 1 a 48 horas (12 por defecto).
- Rellena el mensaje una sola vez. Después de pulsar Enviar, solo reintenta si aparece un rechazo explícito por el límite de uso y se mantienen el borrador y el historial. Se detiene cuando confirma el envío, cuando el resultado es incierto, cuando cambian el borrador o el historial, o cuando termina el plazo.
- Guarda el plan localmente en el navegador. La interfaz está disponible en siete idiomas y permite seguir el idioma del navegador o elegirlo manualmente.

## Instalación y uso

1. Descarga y descomprime el ZIP de la versión preliminar enlazada arriba.
2. Abre `chrome://extensions/` o `edge://extensions/`, activa el modo de desarrollador y carga la carpeta descomprimida `extension/`, que contiene `manifest.json`.
3. Abre la conversación elegida en una sola pestaña y pulsa **Usar pestaña actual**. También puedes pegar la URL de la conversación.
4. Indica la hora local de inicio, el mensaje, el intervalo y la espera máxima. Pulsa **Comprobar (sin enviar)** y luego **Programar**. Comprueba que el estado sea **Programado**.
5. Mantén abiertos el navegador y la pestaña elegida. Evita que el equipo o esa pestaña entren en suspensión.

**Iniciar ahora** realiza un intento real de envío. Cancelar el plan detiene las comprobaciones posteriores y conserva el borrador.

## Compatibilidad y pruebas

La extensión funciona en conversaciones web. Las conversaciones locales que solo existen en Codex de escritorio quedan fuera de su alcance. El envío puede fallar si la web no actualiza el estado del cupo, si se suspende la pestaña o si cambia la interfaz. Las pruebas sin conexión usan páginas simuladas. Aún queda por validar el restablecimiento del cupo en una sesión real de Work.

[Privacidad](PRIVACY.md) · [Pruebas](TESTING.md) · [Licencia MIT](LICENSE)
