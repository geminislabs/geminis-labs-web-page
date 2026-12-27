# Documentos legales — Geminis Labs Latam

Las páginas de `src/routes/legal/` publican el **Paquete Jurídico v1.5** que preparó el despacho
Legaltech, S.C. para Geminis Labs Latam, S.A.P.I de C.V. (25 de agosto de 2026). Sustituye al juego
del 6 de agosto, que se publicó con la razón social, el R.F.C. y el domicilio sin rellenar.

## Dónde está la fuente

Los documentos originales (.docx) **no viven en este repo**. Están en el repo privado
`geminislabs-legal`, junto con el script que genera las páginas. Aquí solo queda lo que se publica.

## Qué se publica

| Ruta                       | Documento del paquete                              | Módulo                 |
| -------------------------- | -------------------------------------------------- | ---------------------- |
| `/legal/privacidad`        | 01 Corporativo · Aviso de privacidad integral      | `privacidad.js`        |
| `/legal/terminos`          | 01 Corporativo · Términos de uso generales (sitio) | `terminos.js`          |
| `/legal/aviso-legal`       | 01 Corporativo · Aviso legal                       | `aviso-legal.js`       |
| `/legal/cookies`           | 02 NEXUS · Política de cookies (declara esta ruta) | `cookies.js`           |
| `/legal/nexus/privacidad`  | 02 NEXUS · Aviso de privacidad                     | `nexus-privacidad.js`  |
| `/legal/nexus/terminos`    | 02 NEXUS · Términos y condiciones                  | `nexus-terminos.js`    |
| `/legal/orion/condiciones` | 03 ORION · Condiciones de uso de la API            | `orion-condiciones.js` |

No se publican aquí:

- **Signum**: sus documentos los sirve su propia app (consentimiento versionado de datos sensibles).
- **Convenio de tratamiento de datos de NEXUS**: es el Anexo E del contrato; se firma con cada
  cliente.

## Reglas

- `src/routes/legal/content/*.js` y `fuente.json` son **generados**. No se editan a mano: se cambia
  el .docx (lo revisa el despacho) y se vuelve a generar. Por eso están en `.prettierignore`.
- `fuente.json` guarda la versión y la huella sha256 de cada .docx usado. Con él se puede demostrar
  qué original produjo cada publicación, y el historial de git de `content/` es la evidencia de qué
  texto estuvo publicado y cuándo.
- Todo cambio de fondo (un proveedor nuevo, una finalidad nueva, una función como Teams) pasa por
  el despacho antes de publicarse.

## Pendientes conocidos

- Las apps de NEXUS (iOS y Android) enlazan a `/legal/privacidad` y `/legal/terminos`, que ahora
  son los documentos corporativos. Deberían apuntar a `/legal/nexus/privacidad` y
  `/legal/nexus/terminos` en su siguiente versión.
- Los plazos de conservación declarados (`retencion-plazos-declarados.md`) se escribieron sobre el
  juego del 6 de agosto; hay que contrastarlos con el apartado de conservación de la v1.5.
