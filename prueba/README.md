# 📋 Plataforma de Feedback – Alegra

Sistema de recolección, clasificación automática y visualización de feedback para los productos de Alegra (POS, Contabilidad y Nómina).

---

##  Arquitectura del Sistema
```
Formulario Web → Apps Script (Google) → Google Sheets → Looker Studio
                        ↓
                   API de Gemini
                 (Análisis de sentimiento
                  y resumen automático)
```

---

##  Estructura del Repositorio
```
feedback-alegra/
├── README.md
├── frontend/
│   ├── index.html        # Interfaz de recolección de feedback
│   ├── style.css         # Estilos del formulario
│   └── script.js         # Lógica de envío al Apps Script
└── apps-script/
    └── Code.gs           # Script de Google Apps Script
```

---

##  Requisitos Previos

- Cuenta de Google
- API Key de Gemini (ver sección de configuración)
- Acceso a Google Sheets y Google Apps Script
- Acceso a Looker Studio

---

##  Cómo Obtener la API Key de Gemini

1. Ve a [aistudio.google.com](https://aistudio.google.com)
2. Inicia sesión con tu cuenta de Google
3. Haz clic en **"Get API Key"**
4. Selecciona **"Create API Key in new project"**
5. Copia la clave generada

---

##  Instalación y Configuración

### 1. Configurar Google Sheets

1. Crea un nuevo Google Sheets
2. Renombra la hoja por defecto como **"Hoja 1"**
3. Agrega los siguientes encabezados en la fila 1:

| A | B | C | D | E | F |
|---|---|---|---|---|---|
| Marca de Tiempo | Producto | Comentario | Nombre | Categoría de Sentimiento | Resumen IA |

### 2. Configurar Apps Script

1. Dentro del Google Sheets ve a **Extensiones → Apps Script**
2. Borra el contenido por defecto del editor
3. Copia y pega el contenido del archivo `apps-script/Code.gs`
4. Configura la API Key de forma segura:
   - Ve a **Configuración del proyecto** (ícono de engranaje)
   - Abre la sección **"Propiedades del script"**
   - Haz clic en **"Agregar propiedad"**
   - Nombre: `GEMINI_API_KEY` / Valor: tu API key
5. Guarda el proyecto con **Ctrl + S**

### 3. Desplegar el Apps Script como Web App

1. Haz clic en **"Implementar" → "Nueva implementación"**
2. Selecciona tipo: **Aplicación web**
3. Configura:
   - Descripción: `Feedback Alegra v1`
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
4. Haz clic en **"Implementar"**
5. Autoriza los permisos solicitados
6. Copia la **URL de la aplicación web** generada

### 4. Conectar el Formulario Web

1. Abre el archivo `frontend/script.js`
2. Reemplaza la URL del fetch con la URL copiada en el paso anterior:
```javascript
const respuesta = await fetch('TU_URL_DE_APPS_SCRIPT_AQUÍ', {
    method: "post",
    body: JSON.stringify(data)
});
```

### 5. Hostear el Formulario con GitHub Pages

1. Sube el repositorio a GitHub
2. Ve a **Settings → Pages**
3. En "Branch" selecciona `main` y carpeta `/frontend`
4. Haz clic en **Save**
5. GitHub generará una URL pública tipo:
   `https://tuusuario.github.io/feedback-alegra`

---

##  Configurar el Dashboard en Looker Studio

1. Ve a [lookerstudio.google.com](https://lookerstudio.google.com)
2. Haz clic en **"Crear" → "Informe"**
3. Selecciona **Google Sheets** como fuente de datos
4. Elige tu hoja de cálculo y la hoja **"Hoja 1"**
5. Agrega los siguientes elementos al dashboard:

| Elemento | Configuración |
|---|---|
| Gráfico de barras | Dimensión: Producto — Métrica: Conteo de registros |
| Gráfico de pie | Dimensión: Categoría de Sentimiento |
| Tabla de datos | Todas las columnas |
| Tarjeta de puntuación | Métrica: Total de feedbacks recibidos |

6. Agrega los siguientes filtros interactivos:
   - **Control de rango de fechas** → campo `Marca de Tiempo`
   - **Lista desplegable** → campo `Categoría de Sentimiento`
   - **Lista desplegable** → campo `Producto`

---

##  Uso del Sistema

1. El usuario accede al formulario web
2. Completa los campos: nombre (opcional), producto y comentario
3. Al enviar, el formulario hace un POST al Apps Script
4. El script llama a la API de Gemini para clasificar el sentimiento y generar un resumen
5. Los datos se almacenan automáticamente en Google Sheets
6. El dashboard de Looker Studio refleja los datos en tiempo real

---

##  Links del Proyecto

| Recurso | URL |
|---|---|
| Formulario web | [Ver formulario](#) |
| Google Sheets | [Ver hoja de datos](#) |
| Dashboard Looker Studio | [Ver dashboard](#) |

---

##  Tecnologías Utilizadas

- HTML / CSS / JavaScript
- Google Apps Script
- Google Sheets
- Gemini API (gemini-1.5-flash)
- Looker Studio
- GitHub Pages