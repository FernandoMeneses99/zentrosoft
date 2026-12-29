# Correo @zentrosoft.dev (opción ligera: Zoho Mail Free)

Objetivo: **enviar y recibir** con `nombre@zentrosoft.dev`.

> Esta opción no requiere cambios en el código de la landing. La configuración se hace en Zoho + Cloudflare DNS.

## 1) Crear cuenta en Zoho Mail (plan Free)
1. Entra a https://www.zoho.com/es-xl/mail/zohomail-pricing.html y elige **Forever Free Plan** (hasta 5 usuarios, 1 dominio).
2. Regístrate y selecciona **Agregar un dominio existente**: `zentrosoft.dev`.
3. Completa el registro con un admin (ej. `contacto@zentrosoft.dev`).

## 2) Verificar dominio (Cloudflare DNS)
Zoho te mostrará un registro TXT de verificación. En Cloudflare:
- DNS → **Add record**
- Type: `TXT`
- Name: `@` (o `zb...` según te indique Zoho)
- Content: (el valor que te dé Zoho)
- Proxy: **DNS only**

Vuelve a Zoho y pulsa **Verify**.

## 3) Registros MX (recepción)
En Cloudflare DNS, agrega (y elimina cualquier MX previo de otro proveedor / Email Routing):

| Type | Name | Mail server | Priority | Proxy |
|---|---|---|---|---|
| MX | `@` | `mx.zoho.com` | 10 | DNS only |
| MX | `@` | `mx2.zoho.com` | 20 | DNS only |
| MX | `@` | `mx3.zoho.com` | 50 | DNS only |

## 4) SPF (envío autorizado)
- Type: `TXT`
- Name: `@`
- Content: `v=spf1 include:zoho.com ~all`

> Si ya existe un TXT SPF, no crees otro: edita el existente para incluir `include:zoho.com`.

## 5) DKIM (firma)
1. En Zoho Admin Console → Domains → `zentrosoft.dev` → **Email Configuration** → **DKIM**.
2. Copia el selector/registro TXT que te muestre.
3. Crea el TXT en Cloudflare (Name suele ser `zoho._domainkey`, Content la clave DKIM).
4. Vuelve a Zoho y valida DKIM.

## 6) DMARC (política)
- Type: `TXT`
- Name: `_dmarc`
- Content: `v=DMARC1; p=none; rua=mailto:contacto@zentrosoft.dev`

Cuando confirmes que todo funciona, puedes endurecer `p=quarantine` o `p=reject`.

## 7) Crear buzón y probar
- En Zoho Admin crea el usuario (ej. `contacto@zentrosoft.dev`).
- Entra a https://mail.zoho.com/ y envía/recibe un correo de prueba.

## 8) Configurar cliente de correo (móvil / Outlook / Apple Mail)
Usa IMAP + SMTP (con contraseña de Zoho; si tienes 2FA, crea una “App Password”):

**Entrada (IMAP)**
- Servidor: `imap.zoho.com`
- Puerto: `993`
- Seguridad: `SSL/TLS`
- Usuario: `contacto@zentrosoft.dev`

**Salida (SMTP)**
- Servidor: `smtp.zoho.com`
- Puerto: `465` (SSL) o `587` (STARTTLS)
- Seguridad: `SSL/TLS`
- Usuario: `contacto@zentrosoft.dev`
- Autenticación: activada

> Si tu cuenta queda en otra región de Zoho, los hosts pueden variar (ej. `imap.zoho.eu`). Confirma en Zoho: Configuración → Cuentas → Configuración IMAP/POP.

## Checklist rápido
- [ ] Dominio verificado en Zoho
- [ ] MX de Zoho activos (sin MX de otro proveedor)
- [ ] SPF publicado
- [ ] DKIM validado
- [ ] DMARC publicado
- [ ] Prueba de envío y recepción OK
- [ ] Cliente móvil/desktop configurado
