📘 Adweb Online – Gestión de Cursos con Vue 3 + Firebase
Aplicación web desarrollada en Vue 3 que permite a usuarios registrarse, iniciar sesión y visualizar cursos disponibles. Los administradores pueden agregar, editar y eliminar cursos mediante un panel de administración protegido. Toda la información se sincroniza en tiempo real con Firebase Authentication + Firestore.

🚀 Características principales
👤 Autenticación (Firebase Auth)
	•	Registro de usuarios con email + contraseña.
	•	Inicio de sesión de usuarios registrados.
	•	Redirección automática de rutas protegidas.
	•	Detección en tiempo real del estado de autenticación (onAuthStateChanged).
	•	Cierre de sesión desde la barra de navegación.
	•	Rol Administrador protegido (basado en email).
    email: admin@adweb.cl
    contraseña: Admin!

📚 Cursos (Firestore)
	•	Lectura en tiempo real mediante onSnapshot.
	•	Agregar cursos (admin).
	•	Editar cursos (admin).
	•	Eliminar cursos (admin).
	•	Mostrar listado de cursos con filtros y buscador.
	•	Detalle del curso en modal.
	•	Inscripción de usuarios con actualización automática del contador.

🧩 Interfaz
	•	Diseño con Bootstrap 5.
	•	Modales personalizados (no alert()/confirm()).
	•	Vista Home con filtros: disponibles, pronto a llenarse, llenos.
	•	Vista Admin con tabla dinámica + CRUD completo.

📦 Tecnologías utilizadas
Vue 3 (Composition API): Arquitectura y vistas
Vite / Vue-CLI: Entorno de desarrollo
Pinia: Gestión de estado global
Vue Router: Control de rutas protegidas
Firebase Authentication: Login / Registro / Logout
Cloud Firestore: Base de datos en tiempo real
Bootstrap 5: UI profesional
Bootstrap Modals: Modales de confirmación, edición y detalles

🛠️ Requisitos previos
Asegúrate de tener instalado:
	•	Node.js 18+
	•	NPM 8+
	•	Cuenta de Firebase
	•	Proyecto creado en Firebase con:
	◦	Authentication habilitado (Email/Password)
	◦	Firestore Database (modo production o test)
	◦	Reglas configuradas

🔧 Instalación del proyecto
1. Clonar el repositorio

git clone https://github.com/tu-usuario/adweb-online.git
cd adweb-online
2. Instalar dependencias

npm install
3. Configurar Firebase
Crea un archivo:

src/fireBaseConfig.js
Con tu configuración:

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "XXXXX",
  authDomain: "XXXXX",
  projectId: "XXXXX",
  storageBucket: "XXXXX",
  messagingSenderId: "XXXXX",
  appId: "XXXXX"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };

🔥 Reglas de Firestore recomendadas

rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    // Colección de cursos
    match /cursos/{id} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }

    // Perfiles de usuarios
    match /usuarios/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}

▶️ Correr la aplicación en modo desarrollo

npm run dev
La app estará disponible en:

http://localhost:5173
(o el puerto que indique Vite)

🏗️ Compilar para producción

npm run build
Los archivos finales quedarán en:

dist/

📁 Estructura del proyecto

src/
 ├─ assets/
 ├─ components/
 │   ├─ UI/
 │   │   ├─ Navbar.vue
 │   │   └─ BaseModal.vue
 │   └─ modals/
 │       ├─ CursoDetalleModal.vue
 │       └─ CursoFormModal.vue
 ├─ stores/
 │   ├─ user.js
 │   └─ database.js
 ├─ views/
 │   ├─ HomeView.vue
 │   ├─ AdminView.vue
 │   ├─ LoginView.vue
 │   └─ RegisterView.vue
 ├─ router/
 │   └─ index.js
 ├─ fireBaseConfig.js
 ├─ App.vue
 └─ main.js


👨‍💼 Rol administrador
Se determina por:

firebaseUser.email === "admin@adweb.cl"
Puedes modificarlo desde user.js.

🧪 Testing E2E sugerido
Pruebas requeridas:
	•	Iniciar sesión con email/contraseña válido
	•	Intento fallido de login
	•	Agregar un curso desde admin
	•	Eliminar un curso desde admin
	•	Editar curso desde admin
	•	Inscribirse en un curso desde Home
	•	Protección de rutas:
	◦	Usuario común no puede entrar a /admin
	◦	Usuario no autenticado no puede entrar a /
Recomendado usar Cypress.

🎯 Estado del proyecto
✔ Autenticación ✔ CRUD de cursos ✔ Inscripción de usuarios ✔ Modales personalizados ✔ Rutas protegidas ✔ Firestore en tiempo real ✔ Diseño responsivo ✔ Uso profesional de Pinia y Vue Router