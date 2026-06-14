# 🚀 Negociador de Facturas con IA

Herramienta gratuita que genera en segundos el email y guión exacto para negociar facturas de luz, móvil e internet.

---

## ⚡ Despliegue en Vercel (gratis, 15 minutos)

### Paso 1 — Consigue tu API Key de Anthropic
1. Ve a https://console.anthropic.com
2. Crea una cuenta gratuita
3. Ve a "API Keys" y crea una clave nueva
4. Cópiala (empieza por `sk-ant-...`)

### Paso 2 — Sube el proyecto a GitHub
1. Ve a https://github.com y crea una cuenta si no tienes
2. Crea un nuevo repositorio (botón verde "New")
3. Ponle nombre: `negociador-facturas`
4. Arrastra todos los archivos de esta carpeta al repositorio
5. Haz clic en "Commit changes"

### Paso 3 — Conecta con Vercel
1. Ve a https://vercel.com y entra con tu cuenta de GitHub
2. Haz clic en "Add New Project"
3. Selecciona tu repositorio `negociador-facturas`
4. Haz clic en "Deploy" (Vercel detecta Next.js automáticamente)

### Paso 4 — Añade la API Key en Vercel
1. En tu proyecto de Vercel, ve a Settings → Environment Variables
2. Añade una variable:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** tu clave `sk-ant-...`
3. Haz clic en "Save"
4. Ve a Deployments → haz clic en los tres puntos → "Redeploy"

### ¡Listo! 🎉
Tu app estará en: `https://negociador-facturas-xxxx.vercel.app`

---

## 💻 Desarrollo local

```bash
# Instala dependencias
npm install

# Copia el archivo de ejemplo y añade tu API key
cp .env.local.example .env.local

# Arranca el servidor local
npm run dev
```

Abre http://localhost:3000

---

## 💸 Cómo ganar dinero con esto

1. **Freemium:** 3 negociaciones gratis → 4,99€/mes ilimitado (añadir Stripe)
2. **Afiliados:** Recomienda compañías y cobra comisión por cliente nuevo
3. **B2B:** Vende el servicio a empresas para sus empleados

---

## 🛠️ Stack técnico
- **Frontend:** Next.js + React
- **IA:** Anthropic Claude (claude-sonnet-4-6)
- **Hosting:** Vercel (gratis)
- **Coste mensual:** 0€ hasta escalar
