# Biblia de Auditoría de Sistemas

Aplicación web para auditoría de sistemas bajo NIA/ISA e ISAE, para auditar empresas reales.
Consulta rápida de controles, numerales, técnicas de auditoría, evidencias esperadas y riesgos asociados a un marco normativo, técnico o legal específico.

## 1. Qué incluye
- Consulta Rápida - Biblia: buscador por numeral, control, técnica o riesgo. Filtros por marco normativo (NIA, ISAE 3000, ISAE 3402, ISAE 3410, ISAE 3420, Ley 1952, Ley 2094, ISO 27001), tipo y área.
- Fichas con objetivo, control, procedimiento paso a paso, evidencia esperada, riesgo si falla y papel de trabajo sugerido.
- Desde cada ficha: Crear Hallazgo, Crear Procedimiento y Crear Plan de Acción directo en un encargo.
- Favoritas con estrella, filtro Solo Favoritos, contadores Favoritas y Total de notas.
- Notas rápidas por ficha, buscador de notas y botón Copiar.
- Empresas, Encargos, Hallazgos, Planes de Acción, Matriz de Riesgos 5x5, Horas del equipo, Rentabilidad, Cierre NIA 230.
- Login por rol Auditor / Cliente, creación de usuarios y contraseñas, cambio obligatorio en primer ingreso, recuperación por código, bloqueo 15 min tras 3 intentos fallidos.
- Vista Cliente (portal solo con sus planes), Bitácora con Antes y Después, notificaciones auditor <-> cliente, comentarios por plan.

## 2. Archivos del repositorio
- `index.html` — Código fuente completo de la aplicación. Un solo archivo HTML, CSS y JavaScript.
- `README.md` — Este archivo, con el manual de ejecución.

## 3. Requisitos
- Navegador moderno: Chrome, Edge o Firefox.
- No necesita instalar programas, ni base de datos, ni servidor para usar en local.
- Conexión a internet solo para abrir el enlace de GitHub Pages.

## 4. Manual de ejecución

### Opción A - En local (recomendada para exponer sin internet)
1. Descarga `index.html` de este repositorio.
2. Haz doble clic en `index.html`.
3. Se abre en el navegador y ya puedes usarla.

### Opción B - En línea con GitHub Pages
1. Sube `index.html` y `README.md` a la rama `main` del repositorio.
2. En GitHub: Settings > Pages > Deploy from a branch > Branch: `main` / `/ (root)` > Save.
3. Abre el enlace que GitHub genera, ejemplo:
   `https://tu-usuario.github.io/biblia-auditoria-sistemas/`

### Opción C - Desde el enlace de despliegue
1. Abre el enlace de GitHub Pages del repositorio.
2. No descargues nada, úsala directo en el navegador.

## 5. Primer inicio - Cómo entrar
1. En la pantalla de Login elige Rol.
2. Usa una cuenta demo:
   - Auditor: `auditor@biblia.com` / Contraseña: `demo`
   - Cliente: `cliente@andina.com` / Contraseña: `demo` / Empresa: Comercializadora Andina S.A.S.
3. Si es primer ingreso, la app pedirá cambiar la contraseña. Escribe mínimo 8 caracteres, confirma y entra.
4. Si olvidas la contraseña, usa `¿Olvidaste tu contraseña?`, copia el Código demo que muestra en pantalla y crea una nueva.

## 6. Flujo básico del auditor (paso a paso)
1. **Empresas:** Crea la empresa cliente.
2. **Encargos:** Crea el encargo de auditoría para esa empresa.
3. **Consulta Rápida - Biblia:** Busca el numeral, ejemplo `NIA 315` o `control de acceso`.
4. Abre la ficha, revisa control, técnica, evidencia y riesgo.
5. Pulsa `Crear Hallazgo en Encargo` o `Crear Procedimiento en Encargo` o `Crear Plan de Acción` y elige Empresa y Encargo.
6. En **Hallazgos** y **Planes de Acción** verifica lo creado, edita avance y comentarios.
7. En **Matriz de Riesgos** revisa el riesgo 5x5.
8. En **Cierre** revisa la lista NIA 230 antes de cerrar el encargo.

## 7. Flujo del cliente (portal)
1. Entra como Cliente con su correo, contraseña y su empresa.
2. Ve solo sus encargos, hallazgos y planes.
3. Actualiza % Avance, comentario y evidencia en su plan.
4. El auditor recibe alerta y verifica el plan. El cliente recibe notificación de Verificado o Devuelto.
5. Usa Comentarios del Plan para escribirle al auditor.

## 8. Solución a errores comunes
- **Solo deja escribir 1 dígito en contraseña:** recarga la página y usa la versión más reciente del `index.html` del repo.
- **Cuenta bloqueada:** espera 15 minutos o usa Recuperar contraseña, que desbloquea.
- **Usuario inactivo:** un Auditor debe activarlo en Equipo Auditor > Usuarios y Accesos.
- **No abre en local:** abre con Chrome o Edge, no desde un visor de archivos comprimidos. Debe ser el archivo `index.html` suelto, no dentro de un .zip.

## 9. Licencia
Uso académico y profesional.
