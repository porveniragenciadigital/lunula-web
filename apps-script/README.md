# Script de la lista de espera

Guarda cada inscripción del formulario en la hoja «Lúnula - lista de espera» y envía un aviso por correo.

## Cómo instalarlo (una sola vez, unos 5 minutos)

1. Abre la hoja «Lúnula - lista de espera» con la cuenta trd.desarrollos@gmail.com.
2. Menú **Extensiones → Apps Script**.
3. Borra lo que haya en `Código.gs` y pega el contenido de `Codigo.gs`. Guarda.
4. **Implementar → Nueva implementación**. En el engranaje elige **Aplicación web**.
   - Descripción: Lista de espera Lúnula
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
5. Pulsa **Implementar** y acepta los permisos que pide Google (hoja de cálculo y correo).
6. Copia la **URL de la aplicación web** (termina en `/exec`) y pásasela a Claude para ponerla en `index.html` (`var ENDPOINT = '...'`).

Si cambias el script, usa **Implementar → Gestionar implementaciones → Editar → Nueva versión** para que la URL siga siendo la misma.
