# Tienda Librería - Aplicación web y móvil

## 1. Descripción del proyecto

El presente proyecto fue desarrollado como parte del examen de la asignatura Programación de Componentes. Consiste en una aplicación de librería que permite visualizar un catálogo de libros y agregar productos a un carrito de compras. Asimismo, registrar nuevos libros mediante un formulario de administración para que el es necesario iniciar sesión.

La aplicación fue desarrollada con React e integra servicios de Firebase para el almacenamiento de datos, la autenticación de usuarios y la gestión local de imágenes. Asimismo, se utilizó Bootstrap para implementar una interfaz adaptable a distintos tamaños de pantalla.

A partir de la aplicación web, se generó una versión móvil para Android mediante Apache Cordova.

## 2. Objetivo

Desarrollar una aplicación web y móvil que integre componentes de React, comunicación entre componentes, manejo de estados, validación de formularios y servicios de Firebase, aplicando los conocimientos adquiridos durante la asignatura.

## 3. Tecnologías utilizadas

 React: Desarrollo de la interfaz mediante componentes funcionales y de clase. 
 JavaScript: Implementación de la lógica de la aplicación. 
 Vite: Configuración del entorno de desarrollo y compilación del proyecto. 
 Bootstrap: Diseño de la interfaz y adaptación a distintos tamaños de pantalla. 
Simple React Validator: Validación de los campos del formulario. 
Firebase Firestore: Almacenamiento y recuperación de los libros registrados. 
Firebase Authentication: Autenticación del usuario administrador. 
Firebase Storage Emulator: Almacenamiento de imágenes en el entorno local de desarrollo. 
Apache Cordova: Generación de la aplicación móvil a partir del proyecto web. 
Android Studio: Configuración del entorno Android y pruebas mediante un emulador. 
Gradle: Compilación de la aplicación Android. 
Keytool: Generación del almacén de claves para la firma digital. 
Zipalign: Alineación del archivo APK.
Apksigner: Firma y verificación del APK.

## 4. Funcionalidades de la aplicación

Visualización de un catálogo de libros con sus respectivos precios.

Incorporación de libros al carrito de compras.

Actualización dinámica de la cantidad de productos en el carrito.

Inicio y cierre de sesión del usuario administrador.

Registro de nuevos libros mediante un formulario.

Validación de los campos obligatorios y del precio de los libros.

Almacenamiento y recuperación de información mediante Firebase Firestore.

Carga y visualización de portadas mediante Firebase Storage en el entorno local.

Interfaz adaptable a dispositivos móviles y computadores.

Instalación y ejecución de la aplicación en Android mediante un APK firmado.

## 5. Descripción de los archivos principales


Producto.jsx: Componente hijo encargado de mostrar la información de cada libro y el botón para agregarlo al carrito.

ListaProductos.jsx: Componente padre encargado de gestionar el catálogo, recuperar los libros de Firestore y actualizar el carrito.

FormularioLibro.jsx: Formulario de registro de libros, validación de campos y almacenamiento de información.

Login.jsx: Formulario de inicio de sesión mediante Firebase Authentication.

App.jsx: Componente principal encargado de gestionar la navegación entre la tienda y la sección de administración, así como el estado de autenticación.

firebase.js: Inicialización y configuración de los servicios de Firebase.

main.jsx: Punto de entrada de la aplicación React.

firebase.json: Configuración del emulador de Firebase Storage.

storage.rules: Reglas de acceso al almacenamiento de imágenes en el entorno local.

vite.config.js: Configuración de Vite y de las rutas relativas necesarias para la integración con Cordova.

## 6. Requisitos previos

Para ejecutar el proyecto en un entorno local se requiere:
Node.js y npm.
Git.
Visual Studio Code.
Una cuenta y un proyecto en Firebase, en caso de utilizar una configuración propia.
Firebase CLI y Java JDK para ejecutar el emulador de Firebase Storage.

Durante el desarrollo se utilizó Node.js 24, Firebase CLI y Java JDK 21.

## 7. Instalación y ejecución

7.1. Instalación de dependencias

Desde una terminal, ingresar a la carpeta raíz del proyecto y ejecutar:

npm install

Este comando instala las dependencias especificadas en el archivo package.json.

7.2. Ejecución de la aplicación

Para iniciar el servidor de desarrollo de Vite, ejecutar:

npm run dev

7.3. Ejecución del emulador de Firebase Storage

En caso de no contar con Firebase CLI, instalarlo mediante el siguiente comando:

npm install -g firebase-tools

Desde una segunda terminal, ubicada en la carpeta raíz del proyecto, ejecutar:

firebase emulators:start --only storage

Para probar la carga de imágenes, tanto el servidor de desarrollo de Vite como el emulador de Firebase Storage deben permanecer en ejecución.

7.4. Compilación para producción

Para generar los archivos de producción, ejecutar:

npm run build

Los archivos compilados se almacenan en la carpeta dist. Estos archivos se utilizan tanto para el despliegue web como para la integración con Apache Cordova.

## 8. Configuración de Firebase

8.1. Firebase Firestore
La configuración de Firebase se encuentra centralizada en el archivo src/firebase.js.

Se utiliza una base de datos Firestore con una colección denominada libros. 

8.2. Firebase Authentication

Se utiliza el proveedor de autenticación mediante correo electrónico y contraseña.

El usuario administrador fue creado previamente desde la consola de Firebase. Su identificador único (UID) se utiliza para controlar el acceso al formulario de registro de libros.


8.3. Firebase Storage

La configuración del emulador se encuentra en el archivo firebase.json, mientras que las reglas de acceso se encuentran en storage.rules.

Las imágenes se almacenan en la carpeta portadas del emulador mediante la función uploadBytes(). Posteriormente, se obtiene su dirección mediante getDownloadURL() y se guarda la referencia en localStorage para permitir su visualización en el catálogo desde el mismo navegador.

## 9. Despliegue y repositorios

La aplicación web fue desplegada en Netlify mediante la vinculación del repositorio de GitHub. Se configuró el comando de compilación npm run build y la carpeta dist como directorio de publicación.
## Enlaces

Repositorio tienda-react: https://github.com/Tamimv96/tienda-react.git 

Repositorio tienda-android: https://github.com/Tamimv96/tienda-android.git

En el archivo libreria-release.apk se puede revisar la firma.

Netlify: https://tienda-book-react.netlify.app/