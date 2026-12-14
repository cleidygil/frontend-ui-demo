# Panel de Gestión de Transacciones Bancarias

Interfaz web desarrollada con **Next.js**, **React** y **TypeScript**, enfocada en componentes reutilizables, tipado estricto y una experiencia de usuario fluida y responsiva.

🔗 **Demo en vivo:** https://frontend-ui-demo-puce.vercel.app/

---

## ✨ Características principales

* **Arquitectura modular en Next.js:** Vistas y componentes organizados de forma limpia y reutilizable.
* **Tipado estricto con TypeScript:** Interfaces y tipos definidos para modelos de datos, props y respuestas de servicios.
* **Capa de servicios aislada (Mock Data):** Simulación de peticiones asíncronas con manejo de estados de carga (*loading*), errores y navegación/filtrado sin depender de entornos externos.
* **Diseño responsivo:** Adaptado para pantallas de escritorio y dispositivos móviles.

---

## 🛠️ Stack Tecnológico

* **Next.js** (React + TypeScript)
* **React** (Hooks, gestión de estado y renderizado de interfaz)
* **TypeScript**
* **[Tailwind CSS / CSS Modules]** 

---

## 📂 Estructura del proyecto

```text
├── public/         # Recursos estáticos
├── src/
│   ├── app/        # Rutas y vistas (App Router) o `pages/` si usa Pages Router
│   ├── components/ # Componentes reutilizables de la interfaz
│   ├── mocks/      # Datos simulados tipados para demostración
│   ├── services/   # Capa de acceso a datos con simulación de latencia
│   └── types/      # Definiciones e interfaces de TypeScript
├── next.config.*   # Configuración de Next.js
└── tsconfig.json   # Configuración de TypeScript
