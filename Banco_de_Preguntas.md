# CURSO 01: Diseño y Desarrollo de Aplicaciones Móviles

## I. Android Studio, emulador y Gradle

### 1. ¿Cuál es la función principal de Android Studio?
A. Administrar exclusivamente bases de datos remotas.  
B. Diseñar y desarrollar aplicaciones para dispositivos Android.  
C. Reemplazar el sistema operativo Android.  
D. Crear únicamente páginas web.  
E. Administrar redes inalámbricas.

### 2. Durante la instalación de Android Studio en macOS, ¿qué acción indica el material para instalar la aplicación?
A. Copiar el archivo a la carpeta Documents.  
B. Ejecutar el archivo desde la terminal con permisos de administrador.  
C. Arrastrar el ícono de Android Studio a la carpeta Applications.  
D. Instalar primero un emulador de Windows.  
E. Mover la aplicación a la papelera y reiniciar.

### 3. En Windows, si aparece el cuadro User Account Control para permitir cambios durante la instalación, ¿qué opción se debe seleccionar?
A. No.  
B. Cancel.  
C. Later.  
D. Yes.  
E. Ignore.

### 4. ¿Qué ocurre durante el asistente de configuración inicial de Android Studio?
A. Se descargan e instalan componentes y herramientas adicionales necesarios para desarrollar aplicaciones Android.  
B. Se eliminan todos los proyectos anteriores del equipo.  
C. Se instala automáticamente una cuenta de Google Play Console.  
D. Se compilan todas las aplicaciones del usuario.  
E. Se reemplaza Java por SQL.

### 5. ¿Para qué sirve principalmente el emulador de Android?
A. Para publicar aplicaciones en Google Play.  
B. Para convertir código Java en código HTML.  
C. Para administrar dependencias de Gradle.  
D. Para diseñar tablas SQL.  
E. Para mostrar cómo se ven las aplicaciones y probar su comportamiento sin depender necesariamente de un dispositivo físico.

### 6. Según el procedimiento descrito en el material, ¿desde qué herramienta se accede al administrador de dispositivos virtuales AVD?
A. Google Play Console.  
B. SDK Manager, mediante la opción Tools/Herramientas > AVD Manager.  
C. SQLite CLI.  
D. File Manager de Windows.  
E. Android Manifest.

### 7. ¿Qué es Gradle en un proyecto Android?
A. Un lenguaje para diseñar imágenes.  
B. Una base de datos integrada.  
C. El sistema de compilación que organiza y ejecuta tareas para transformar el código en una aplicación.  
D. Un emulador de teléfonos.  
E. Una tienda de aplicaciones.

### 8. ¿Cuál es el objetivo de un sistema de compilación?
A. Transformar el código fuente en una aplicación ejecutable, realizando tareas como analizar, compilar, vincular y empaquetar.  
B. Cambiar el diseño físico del dispositivo.  
C. Administrar los contactos del teléfono.  
D. Crear cuentas de desarrollador.  
E. Sustituir el código fuente por imágenes.

### 9. ¿Cuál es el orden correcto de las tres fases de una compilación Gradle?
A. Ejecución, inicialización y configuración.  
B. Configuración, ejecución e inicialización.  
C. Compilación, publicación y depuración.  
D. Inicialización, configuración y ejecución.  
E. Instalación, descarga y publicación.

### 10. ¿Qué sucede durante la fase de inicialización de Gradle?
A. Se ejecutan todas las tareas que generan el APK.  
B. Se determina qué proyectos y subproyectos participan en la compilación y se preparan sus classpaths.  
C. Se publica la aplicación en Google Play.  
D. Se eliminan las dependencias externas.  
E. Se ejecuta la interfaz gráfica de la aplicación.

### 11. ¿Qué caracteriza a la fase de configuración de Gradle?
A. Instala la aplicación en un teléfono.  
B. Crea la ficha de Google Play.  
C. Registra las tareas de cada proyecto y ejecuta los archivos de compilación para aplicar la configuración.  
D. Convierte imágenes en archivos XML.  
E. Ejecuta únicamente pruebas manuales.

### 12. ¿Qué ocurre en la fase de ejecución de Gradle?
A. Se selecciona el tema claro u oscuro del IDE.  
B. Se crean las cuentas de usuario.  
C. Se descargan fotografías para la interfaz.  
D. Se define el nombre comercial de la aplicación.  
E. Se ejecutan las tareas de compilación necesarias siguiendo sus dependencias.

### 13. ¿Qué significa DSL en la configuración de Gradle?
A. Lenguaje específico del dominio, usado para declarar la configuración de la compilación.  
B. Dispositivo de seguridad local.  
C. Directorio de servicios Linux.  
D. Diseño secuencial de layouts.  
E. Documento de sincronización de librerías.

### 14. ¿Cómo se identifica habitualmente un artefacto de Maven?
A. proyecto/archivo/fecha.  
B. usuario:contraseña:servidor.  
C. aplicación/dispositivo/versión.  
D. group:artifact:version.  
E. paquete:actividad:permiso.

### 15. ¿Cuál es una diferencia entre las variantes `debug` y `release` descritas en el material?
A. `debug` se usa solo para publicar y `release` solo para editar XML.  
B. `debug` facilita la depuración y conserva símbolos, mientras que `release` optimiza y firma la aplicación para su distribución.  
C. Ambas son exactamente iguales.  
D. `release` permite explorar libremente los archivos privados de la aplicación.  
E. `debug` elimina el código fuente.

## II. Arquitectura y componentes de Android

### 16. ¿Sobre qué núcleo está construida la arquitectura de Android, según el material?
A. Kernel de Windows.  
B. Kernel de BSD exclusivamente.  
C. Kernel de Linux.  
D. Kernel de macOS.  
E. Un núcleo creado por Java.

### 17. ¿Cuántas capas o niveles principales presenta el modelo de arquitectura Android explicado en el documento?
A. Dos.  
B. Tres.  
C. Cinco.  
D. Seis.  
E. Cuatro.

### 18. ¿Cuál es la función principal de la capa HAL (Hardware Abstraction Layer)?
A. Permitir la independencia respecto a las particularidades del hardware de cada dispositivo.  
B. Diseñar botones y campos de texto.  
C. Administrar las cuentas de Google.  
D. Almacenar contraseñas de usuario.  
E. Crear consultas SQL.

### 19. ¿Qué biblioteca nativa se menciona para la gestión de bases de datos?
A. WebKit.  
B. OpenGL.  
C. SSL.  
D. SQLite.  
E. FreeType.

### 20. ¿Qué es un demonio o daemon en el contexto explicado por el material?
A. Una pantalla de configuración.  
B. Un proceso que se ejecuta para apoyar un servicio del sistema.  
C. Un tipo de base de datos.  
D. Una variante de compilación.  
E. Un componente visual XML.

### 21. ¿Qué función cumple `adbd` según el documento?
A. Administrar la apariencia de los botones.  
B. Crear archivos APK.  
C. Ayudar en el proceso de depuración del dispositivo desde una computadora mediante Android Debug Bridge.  
D. Ejecutar consultas de SQLite.  
E. Gestionar las publicaciones en Play Store.

### 22. ¿Qué máquina virtual se describe en el material como la utilizada históricamente por Android para ejecutar bytecodes convertidos?
A. VirtualBox.  
B. JVM exclusivamente.  
C. Hyper-V.  
D. Dalvik VM.  
E. VMware.

### 23. ¿Qué archivo contiene la definición de características principales de una aplicación, como componentes, permisos y versión?
A. AndroidManifest.xml.  
B. README.txt.  
C. build-output.log.  
D. usuario.json.  
E. styles.css.

### 24. ¿Cuál es el formato del paquete de instalación de una aplicación Android mencionado en el documento?
A. JAR.  
B. DOCX.  
C. APK.  
D. EXE.  
E. PSD.

### 25. ¿Qué representa una `View` en Android?
A. Una conexión con un servidor remoto.  
B. Un elemento gráfico de la interfaz, como un botón o un campo de texto.  
C. Una tabla de base de datos.  
D. Un archivo de firma digital.  
E. Un proceso que funciona siempre en segundo plano.

### 26. ¿Qué es una `Activity`?
A. Una biblioteca para convertir JSON.  
B. Una tabla de SQLite.  
C. Una herramienta para descargar dependencias.  
D. Una pantalla de la aplicación que participa en la creación de su interfaz.  
E. Un permiso especial del sistema.

### 27. ¿Cuál es la función de un `Service`?
A. Organizar vistas en una cuadrícula.  
B. Mostrar exclusivamente imágenes.  
C. Ejecutar una tarea en segundo plano sin necesitar interacción directa y constante con el usuario.  
D. Definir colores de Material Design.  
E. Crear una cuenta de desarrollador.

### 28. ¿Para qué se utiliza principalmente un `Intent`?
A. Para solicitar o comunicar una acción, como iniciar otra actividad, lanzar un servicio o intercambiar información entre componentes.  
B. Para crear tablas automáticamente en SQLite.  
C. Para configurar el tema del editor.  
D. Para reemplazar el AndroidManifest.  
E. Para comprimir imágenes.

## III. Programación Java para Android

### 29. ¿Qué tipo de operadores se utiliza para realizar operaciones matemáticas básicas como suma, resta y multiplicación?
A. Relacionales.  
B. Lógicos.  
C. De asignación.  
D. Bit a bit.  
E. Aritméticos.

### 30. ¿Qué operador representa la comparación de igualdad en Java?
A. `=`  
B. `==`  
C. `!=`  
D. `&&`  
E. `++`

### 31. ¿Qué resultado produce la expresión lógica `true && false`?
A. `true`.  
B. `1`.  
C. `false`.  
D. `null`.  
E. Genera necesariamente un error de compilación.

### 32. ¿Qué hace el operador `+=`?
A. Compara dos variables.  
B. Incrementa siempre una variable en dos unidades.  
C. Niega una condición lógica.  
D. Suma un valor a una variable y asigna el resultado a esa misma variable.  
E. Divide una variable entre otra.

### 33. ¿Qué operador de Java permite expresar una condición abreviada equivalente a una estructura `if-else`?
A. `?:`  
B. `&&`  
C. `==`  
D. `--`  
E. `<<`

### 34. ¿Cuál es la finalidad de la estructura `switch`?
A. Crear una clase abstracta.  
B. Ejecutar diferentes bloques de código según el valor de una expresión o variable.  
C. Repetir un bloque indefinidamente.  
D. Declarar una base de datos.  
E. Dibujar elementos de una interfaz.

### 35. ¿Qué función cumple `break` dentro de un caso de `switch`?
A. Reinicia la aplicación.  
B. Declara una variable.  
C. Salta al primer caso.  
D. Convierte un valor en texto.  
E. Sale de la estructura `switch` para evitar continuar con los siguientes casos.

### 36. ¿Qué sucede cuando ningún caso de un `switch` coincide y existe una sección `default`?
A. El programa se cierra automáticamente.  
B. Se ejecuta siempre el primer caso.  
C. Se ejecuta el bloque `default`.  
D. Se repite el último caso.  
E. Se ignora toda la estructura.

### 37. ¿Qué es un método en Java?
A. Una subrutina que forma parte de una clase y permite organizar y reutilizar código.  
B. Un archivo de imagen.  
C. Una base de datos local.  
D. Una herramienta de publicación.  
E. Un tipo de permiso Android.

### 38. ¿Qué caracteriza a un procedimiento en Java, según la clasificación del material?
A. Siempre devuelve un número entero.  
B. No puede recibir parámetros.  
C. Solo se ejecuta desde XML.  
D. Es un método que no devuelve un valor y utiliza `void` como tipo de retorno.  
E. Debe tener obligatoriamente un valor booleano.

## IV. Diseño de interfaces y ciclo de vida

### 39. ¿Qué significa UI en el desarrollo de aplicaciones Android?
A. Universal Internet.  
B. User Interface o interfaz de usuario.  
C. User Installation.  
D. Unified Input.  
E. Universal Integration.

### 40. ¿Para qué se utiliza XML en el diseño de aplicaciones Android?
A. Para sustituir el sistema operativo.  
B. Para ejecutar consultas SQL directamente.  
C. Para administrar los permisos de Google Play.  
D. Para compilar código Java.  
E. Para declarar la estructura y el diseño visual de la interfaz.

### 41. ¿Cuál es una ventaja de separar el diseño XML de la lógica Java/Kotlin?
A. Evita que la aplicación necesite pruebas.  
B. Elimina la necesidad de componentes visuales.  
C. Facilita la organización, el mantenimiento y la modificación de la interfaz.  
D. Convierte automáticamente la app en una página web.  
E. Impide modificar la interfaz desde Android Studio.

### 42. ¿Qué tipo de organización ofrece `LinearLayout`?
A. Coloca las vistas en una sola dirección, vertical u horizontal.  
B. Posiciona las vistas exclusivamente mediante coordenadas geográficas.  
C. Almacena datos en tablas.  
D. Ejecuta tareas en segundo plano.  
E. Administra rutas de navegación.

### 43. ¿Qué característica corresponde a `ConstraintLayout`?
A. Solo permite colocar elementos en una columna.  
B. Está destinado exclusivamente a mostrar imágenes.  
C. No permite relacionar unas vistas con otras.  
D. Permite posicionar vistas mediante restricciones y crear interfaces complejas con menos anidamiento.  
E. Reemplaza la actividad principal.

### 44. ¿Qué componente visual se utiliza para mostrar texto en una interfaz Android?
A. ImageView.  
B. TextView.  
C. Intent.  
D. Service.  
E. Room.

### 45. ¿Qué componente se utiliza para mostrar imágenes desde recursos de la aplicación?
A. TextView.  
B. Button.  
C. LinearLayout.  
D. AlertDialog.  
E. ImageView.

### 46. ¿En qué carpeta se ubican habitualmente los archivos XML de diseño de las pantallas?
A. `res/drawable`.  
B. `src/database`.  
C. `res/layout`.  
D. `assets/sql`.  
E. `META-INF`.

### 47. ¿Qué método del ciclo de vida de una Activity se llama cuando se crea por primera vez?
A. `onCreate()`.  
B. `onResume()`.  
C. `onStop()`.  
D. `onDestroy()`.  
E. `onPause()`.

### 48. ¿Qué método indica que la actividad está en primer plano y comienza la interacción con el usuario?
A. `onDestroy()`.  
B. `onStop()`.  
C. `onCreate()`.  
D. `onResume()`.  
E. `onPause()`.

### 49. ¿Qué tarea se asocia principalmente con `onPause()`?
A. Instalar la aplicación.  
B. Guardar datos temporales y pausar animaciones cuando otra actividad está por aparecer.  
C. Crear la base de datos por primera vez obligatoriamente.  
D. Publicar una nueva versión.  
E. Eliminar el proyecto de Android Studio.

### 50. ¿Qué método se ejecuta cuando la actividad deja de ser visible?
A. `onCreate()`.  
B. `onResume()`.  
C. `onStart()`.  
D. `onClick()`.  
E. `onStop()`.

### 51. ¿Qué es un tema (*theme*) en Android?
A. Un conjunto de consultas SQL.  
B. Una lista de actividades.  
C. Un conjunto de atributos que define la apariencia y el comportamiento visual de las vistas de la aplicación.  
D. Un método para recibir eventos táctiles.  
E. Una herramienta para crear APK.

### 52. ¿Qué diferencia presenta un estilo (*style*) respecto a un tema?
A. Un estilo reúne atributos aplicables a una vista o grupo de vistas, mientras que el tema define características visuales más generales de la aplicación.  
B. Un estilo solo se utiliza para bases de datos.  
C. Un tema solo puede modificar el nombre del paquete.  
D. No existe ninguna diferencia en el material.  
E. Un estilo reemplaza el ciclo de vida de una actividad.

### 53. ¿Qué función cumple el color de error en Material Design?
A. Identificar el nombre del desarrollador.  
B. Establecer el fondo de todas las pantallas obligatoriamente.  
C. Reemplazar los colores primarios y secundarios.  
D. Comunicar estados de error o advertencia.  
E. Indicar que una actividad está en segundo plano.

### 54. ¿Qué propósito tienen las sombras y la elevación en una interfaz?
A. Reducir el tamaño del APK.  
B. Comunicar profundidad, jerarquía espacial y relación entre elementos.  
C. Cifrar los datos del usuario.  
D. Acelerar las consultas SQL.  
E. Sustituir las restricciones de ConstraintLayout.

## V. Eventos, diálogos y alertas

### 55. ¿Qué es un `AlertDialog`?
A. Una base de datos temporal.  
B. Un componente para conectarse a una API REST.  
C. Un administrador de actividades.  
D. Una herramienta para compilar el proyecto.  
E. Un diálogo que puede mostrar título, mensaje y botones de acción para solicitar una decisión al usuario.

### 56. ¿Qué método de `AlertDialog.Builder` permite establecer el título del diálogo?
A. `setMessage()`.  
B. `setPositiveButton()`.  
C. `setTitle()`.  
D. `setNegativeButton()`.  
E. `createLayout()`.

### 57. ¿Qué representa el botón positivo de un diálogo de alerta?
A. La aceptación o confirmación de la acción propuesta.  
B. La eliminación automática de la actividad.  
C. La ejecución de una consulta SQL.  
D. La apertura obligatoria de la configuración del teléfono.  
E. La cancelación de todas las operaciones.

### 58. ¿Cuándo se ejecuta normalmente `onClick()`?
A. Cuando se destruye la actividad.  
B. Cuando se instala una dependencia.  
C. Cuando cambia el tamaño de la base de datos.  
D. Cuando el usuario toca o activa el elemento asociado al listener.  
E. Cuando se publica una aplicación.

### 59. ¿Qué caracteriza a `onLongClick()`?
A. Se ejecuta al iniciar Android Studio.  
B. Se activa cuando el usuario mantiene presionado un elemento y devuelve un booleano para indicar si el evento fue procesado.  
C. Solo se utiliza para conexiones HTTP.  
D. Se ejecuta cuando una aplicación se actualiza en Play Store.  
E. Se utiliza exclusivamente para mostrar imágenes.

## VI. SQLite, persistencia y manejo de estados

### 60. ¿Qué significa CRUD en el manejo de bases de datos?
A. Compilar, Reiniciar, Utilizar y Depurar.  
B. Crear, Repetir, Unir y Desplegar.  
C. Consultar, Recuperar, Unificar y Diseñar.  
D. Conectar, Registrar, Usar y Descargar.  
E. Create, Read, Update y Delete: crear, leer, actualizar y eliminar.

### 61. ¿Qué sentencia SQL se utiliza para insertar nuevos registros en una tabla?
A. `SELECT`.  
B. `UPDATE`.  
C. `INSERT INTO`.  
D. `DELETE FROM`.  
E. `ORDER BY`.

### 62. ¿Qué sentencia SQL permite consultar registros de una tabla?
A. `SELECT`.  
B. `INSERT INTO`.  
C. `UPDATE`.  
D. `DROP`.  
E. `ALTER`.

### 63. ¿Qué cláusula se utiliza normalmente para limitar una actualización o eliminación a registros que cumplen una condición?
A. `ORDER BY`.  
B. `VALUES`.  
C. `CREATE`.  
D. `WHERE`.  
E. `JOIN`.

### 64. ¿Qué permite una clave primaria (`PRIMARY KEY`) en una tabla?
A. Guardar imágenes dentro de una vista.  
B. Identificar de manera única cada registro de la tabla.  
C. Ejecutar una solicitud HTTP.  
D. Crear automáticamente una interfaz XML.  
E. Evitar que existan consultas SQL.

### 65. ¿Qué es `SharedPreferences`?
A. Una biblioteca para dibujar gráficos 3D.  
B. Un sistema para publicar aplicaciones.  
C. Una herramienta para crear emuladores.  
D. Un cliente HTTP.  
E. Un mecanismo para guardar pequeños datos en pares clave-valor, como preferencias o estados de inicio de sesión.

### 66. ¿Qué es Room Database?
A. Un sustituto del sistema operativo Android.  
B. Un formato de imágenes.  
C. Una capa de abstracción sobre SQLite que facilita el almacenamiento y consulta de datos estructurados.  
D. Un método del ciclo de vida de una Activity.  
E. Un servicio para mostrar notificaciones.

### 67. En Room, ¿qué anotación se utiliza para definir una entidad que representa una tabla?
A. `@Entity`.  
B. `@Dao`.  
C. `@Database`.  
D. `@QueryOnly`.  
E. `@Activity`.

### 68. ¿Cuál es la función principal de LiveData?
A. Crear archivos APK.  
B. Administrar las dependencias de Gradle.  
C. Reemplazar las actividades.  
D. Mantener datos observables y notificar a observadores activos cuando cambian.  
E. Diseñar las tablas de SQLite.

### 69. ¿Qué ventaja principal ofrece ViewModel?
A. Elimina la necesidad de usar una interfaz gráfica.  
B. Conserva y administra datos relacionados con la UI durante cambios de configuración, como la rotación de pantalla.  
C. Publica automáticamente la aplicación.  
D. Reemplaza las solicitudes HTTP.  
E. Convierte todos los datos en archivos APK.

## VII. APIs REST, JSON, seguridad y publicación

### 70. ¿Cuál de las siguientes afirmaciones reúne correctamente conceptos de consumo de APIs, seguridad y publicación Android?
A. GET elimina registros, HTTPS no cifra la comunicación y Google Play Console solo sirve para diseñar botones.  
B. JSON es un sistema operativo, Retrofit es una base de datos y los permisos peligrosos se conceden siempre sin intervención del usuario.  
C. `SharedPreferences` reemplaza a HTTP y una aplicación puede solicitar cualquier permiso sin justificarlo.  
D. Google Play Console se utiliza únicamente para crear emuladores y no participa en la distribución de aplicaciones.  
E. HTTP permite la comunicación cliente-servidor; GET obtiene datos, POST envía datos, PUT actualiza y DELETE elimina; HTTPS protege la comunicación, y Google Play Console permite gestionar la publicación y distribución de aplicaciones.

---

## Clave de respuestas

| N.º | Respuesta | N.º | Respuesta | N.º | Respuesta | N.º | Respuesta | N.º | Respuesta |
|---:|:---:|---:|:---:|---:|:---:|---:|:---:|---:|:---:|
| 1 | B | 15 | B | 29 | E | 43 | D | 57 | A |
| 2 | C | 16 | C | 30 | B | 44 | B | 58 | D |
| 3 | D | 17 | E | 31 | C | 45 | E | 59 | B |
| 4 | A | 18 | A | 32 | D | 46 | C | 60 | E |
| 5 | E | 19 | D | 33 | A | 47 | A | 61 | C |
| 6 | B | 20 | B | 34 | B | 48 | D | 62 | A |
| 7 | C | 21 | C | 35 | E | 49 | B | 63 | D |
| 8 | A | 22 | D | 36 | C | 50 | E | 64 | B |
| 9 | D | 23 | A | 37 | A | 51 | C | 65 | E |
| 10 | B | 24 | C | 38 | D | 52 | A | 66 | C |
| 11 | C | 25 | B | 39 | B | 53 | D | 67 | A |
| 12 | E | 26 | D | 40 | E | 54 | B | 68 | D |
| 13 | A | 27 | C | 41 | C | 55 | E | 69 | B |
| 14 | D | 28 | A | 42 | A | 56 | C | 70 | E |

---

---

# CURSO 02: Diseño y Desarrollo de Soluciones IoT

## I. Fundamentos de electrónica digital y electricidad

**1. ¿Qué caracteriza principalmente a la electrónica digital?**

A) Trabaja únicamente con señales de temperatura.  
B) Codifica la información mediante estados discretos.  
C) Utiliza exclusivamente voltajes alternos.  
D) Procesa solo valores continuos.  
E) No requiere componentes electrónicos.

**2. ¿Cuál es la unidad básica de información digital?**

A) Byte.  
B) Voltio.  
C) Bit.  
D) Amperio.  
E) Ohmio.

**3. ¿Qué valores puede representar un bit?**

A) 1 y 2.  
B) 0 y 1.  
C) 0 y 10.  
D) -1 y 1.  
E) Cualquier valor decimal.

**4. ¿Qué operadores utiliza la lógica booleana?**

A) SUM, AVG y COUNT.  
B) AND, OR y NOT.  
C) START, STOP y RESET.  
D) HIGH, LOW y FLOAT.  
E) INPUT, OUTPUT y PRINT.

**5. ¿Cuál es la función de una puerta lógica?**

A) Almacenar energía mecánica.  
B) Medir la temperatura ambiente.  
C) Implementar operaciones lógicas en circuitos digitales.  
D) Convertir corriente alterna en continua siempre.  
E) Aumentar físicamente la memoria de una placa.

**6. ¿Qué componente puede almacenar un bit de información?**

A) Protoboard.  
B) Flip-Flop.  
C) Resistencia fija.  
D) LED.  
E) Potenciómetro.

**7. ¿Qué hacen los microprocesadores y microcontroladores?**

A) Solo generan luz.  
B) Procesan datos y ejecutan instrucciones.  
C) Limitan exclusivamente la corriente.  
D) Funcionan sin instrucciones.  
E) Almacenan únicamente señales analógicas.

**8. ¿Qué es el voltaje?**

A) La cantidad de carga que fluye por segundo.  
B) La oposición al paso de la corriente.  
C) La diferencia de potencial eléctrico entre dos puntos.  
D) La potencia disipada por un LED.  
E) La frecuencia de una señal digital.

**9. ¿Qué sucede cuando un circuito con diferencia de potencial se cierra?**

A) Se elimina toda resistencia.  
B) Se produce un flujo de corriente eléctrica.  
C) El voltaje se convierte necesariamente en luz.  
D) El circuito deja de tener energía.  
E) La corriente cambia siempre a alterna.

**10. ¿Qué característica tiene el voltaje alterno?**

A) Mantiene siempre un único valor positivo.  
B) No cambia con el tiempo.  
C) Sus valores alternan y puede representarse como una onda sinusoidal.  
D) Solo se encuentra en microprocesadores.  
E) No puede transportarse.

**11. ¿Dónde se encuentra comúnmente el voltaje continuo según el material?**

A) En baterías y motores.  
B) Únicamente en tomas de corriente domésticas.  
C) Solo en cables de comunicación paralela.  
D) En puertas lógicas sin alimentación.  
E) Exclusivamente en impresoras antiguas.

**12. ¿Qué describe al voltaje continuo VCC?**

A) Una tensión que cambia de polaridad periódicamente.  
B) Una tensión constante, sin fluctuaciones.  
C) Una señal que solo representa texto.  
D) Una corriente que siempre se interrumpe.  
E) Una señal que no alimenta chips.

**13. ¿Cuál es la función principal de una resistencia?**

A) Amplificar automáticamente todas las señales.  
B) Limitar o regular la corriente eléctrica.  
C) Convertir datos seriales en paralelos.  
D) Emitir luz al recibir corriente.  
E) Almacenar programas de Arduino.

**14. ¿Cuál es la expresión de la Ley de Ohm presentada en el material?**

A) V = I × R.  
B) V = I + R.  
C) R = V × I.  
D) I = V × R.  
E) V = R / I.

**15. ¿En qué unidad se mide la resistencia?**

A) Voltios.  
B) Amperios.  
C) Vatios.  
D) Ohmios.  
E) Coulombios por hora.

**16. ¿Qué indica la tolerancia de una resistencia?**

A) La cantidad de luz que emite.  
B) El margen de error de su valor, expresado en porcentaje.  
C) La cantidad de pines de la placa.  
D) Su velocidad de comunicación.  
E) El voltaje alterno de la red.

**17. ¿Qué característica expresa la potencia de una resistencia?**

A) La cantidad de energía que puede disipar sin dañarse.  
B) El número de bits que almacena.  
C) La frecuencia de su señal de reloj.  
D) El número de colores que posee.  
E) La cantidad de datos que transmite.

**18. ¿Qué tipo de resistencia permite ajustar manualmente su valor?**

A) Resistencia fija.  
B) Potenciómetro.  
C) Resistencia de código binario.  
D) Flip-Flop.  
E) LED.

**19. ¿Qué significa amperaje o corriente eléctrica?**

A) Diferencia de potencial entre dos puntos.  
B) Carga eléctrica que fluye por un conductor por unidad de tiempo.  
C) Energía almacenada en un condensador.  
D) Oposición que ofrece un material a la corriente.  
E) Cantidad de bits transmitidos por segundo.

**20. ¿Cuál es la unidad del amperaje?**

A) Ohmio.  
B) Voltio.  
C) Amperio.  
D) Vatio.  
E) Hertz.

## II. Hardware libre y comunicación

**21. ¿Qué se entiende por hardware libre?**

A) Dispositivos físicos cuyas especificaciones de diseño son públicas.  
B) Equipos que no pueden modificarse.  
C) Hardware que funciona sin electricidad.  
D) Componentes cuya documentación es siempre secreta.  
E) Programas informáticos sin circuitos físicos.

**22. ¿Qué permite el diseño abierto del hardware?**

A) Impedir que otras personas reproduzcan el dispositivo.  
B) Acceder a la información necesaria para reproducirlo.  
C) Eliminar todos los componentes electrónicos.  
D) Usarlo únicamente en empresas fabricantes.  
E) Evitar la documentación técnica.

**23. ¿Qué ventaja aporta una licencia abierta?**

A) Prohíbe distribuir los diseños.  
B) Permite el uso, modificación y distribución según sus términos.  
C) Impide estudiar el firmware.  
D) Obliga a mantener todos los planos ocultos.  
E) Elimina la colaboración comunitaria.

**24. ¿Qué permite la colaboración en hardware libre?**

A) Mantener los diseños sin mejoras.  
B) Mejorar diseños originales y adaptarlos a nuevas necesidades.  
C) Evitar la publicación de esquemas.  
D) Reducir el acceso al conocimiento.  
E) Sustituir todos los microcontroladores por sensores.

**25. ¿Qué tipo de hardware se usa para crear prototipos electrónicos?**

A) Placas de desarrollo.  
B) Cables de alimentación doméstica únicamente.  
C) Transformadores de distribución.  
D) Interruptores mecánicos exclusivamente.  
E) Memorias ópticas.

**26. ¿Qué es una computadora de placa única (SBC)?**

A) Un equipo compuesto solo por una resistencia.  
B) Un dispositivo completo en una placa con procesador, memoria y almacenamiento integrados.  
C) Una red que transmite únicamente señales analógicas.  
D) Una impresora que no tiene procesador.  
E) Un circuito sin capacidad de procesamiento.

**27. ¿Cuál es un ejemplo de plataforma de hardware libre basada en microcontroladores?**

A) Arduino.  
B) Microsoft Word.  
C) HTML.  
D) Centronics.  
E) CoAP.

**28. ¿Qué afirmación sobre Raspberry Pi coincide con el material?**

A) Es completamente libre en todos sus componentes.  
B) No puede utilizarse en proyectos educativos.  
C) Su procesador es propietario, aunque gran parte de su software y hardware es abierto.  
D) Es solamente una resistencia programable.  
E) No sirve para prototipado.

**29. ¿Qué ventaja del hardware libre se relaciona con el bajo costo?**

A) Accesibilidad.  
B) Opacidad.  
C) Restricción.  
D) Exclusividad.  
E) Incompatibilidad.

**30. ¿Cómo transmite información la comunicación serial?**

A) Varios bytes por cables separados siempre.  
B) Bit a bit, en secuencia, por un canal o cable.  
C) Todos los bits simultáneamente por múltiples líneas.  
D) Solo mediante ondas de luz visibles.  
E) Sin enviar datos entre dispositivos.

**31. ¿Por qué la comunicación serial suele ser más simple y económica para largas distancias?**

A) Porque utiliza menos cables.  
B) Porque necesita un cable por cada bit.  
C) Porque no requiere dispositivos.  
D) Porque transmite únicamente energía.  
E) Porque elimina la sincronización en todos los casos.

**32. ¿Qué caracteriza a la comunicación serial asíncrona?**

A) Usa una señal de reloj continua compartida como requisito central.  
B) Emplea bits de inicio y parada para delimitar los datos.  
C) Transmite siempre ocho líneas paralelas.  
D) No puede enviar datos.  
E) Utiliza exclusivamente Wi-Fi.

**33. ¿Cuál es un ejemplo de comunicación serial asíncrona?**

A) UART.  
B) Bus paralelo de memoria RAM.  
C) Centronics.  
D) Bus de direcciones del procesador.  
E) Conexión de filas de protoboard.

**34. ¿Qué caracteriza a la comunicación serial síncrona?**

A) Envía datos junto con una señal de reloj que sincroniza emisor y receptor.  
B) No necesita sincronización.  
C) Usa un canal por cada bit.  
D) Solo funciona con impresoras antiguas.  
E) No transmite información digital.

**35. ¿Cuáles son ejemplos de comunicación serial síncrona mencionados en el material?**

A) I2C y SPI.  
B) Centronics y RAM.  
C) AND y OR.  
D) NTC y PTC.  
E) ADC y DAC.

**36. ¿Cómo funciona la comunicación paralela?**

A) Envía un solo bit por un único canal en secuencia.  
B) Envía varios bits simultáneamente por múltiples líneas.  
C) Transmite únicamente señales de reloj.  
D) No utiliza cables.  
E) Convierte toda señal digital en analógica.

**37. ¿Qué ventaja ofrece la comunicación paralela a corta distancia?**

A) Menor cantidad de líneas físicas.  
B) Puede transmitir varios bits en un ciclo y ser más rápida.  
C) No necesita coordinación.  
D) No presenta ningún costo.  
E) Funciona únicamente con baterías.

**38. ¿Cuál es una desventaja de la comunicación paralela a largas distancias?**

A) No puede transmitir bits.  
B) Puede presentar problemas de sincronización y mayores costos por cables.  
C) Siempre es más lenta que cualquier comunicación serial.  
D) No puede utilizarse en computadoras.  
E) No necesita líneas físicas.

**39. ¿Cuál es un ejemplo de comunicación paralela?**

A) UART.  
B) I2C.  
C) SPI.  
D) Puerto Centronics de impresoras antiguas.  
E) Bluetooth.

**40. ¿Qué tecnologías seriales de alta velocidad han sustituido en muchas aplicaciones a la comunicación paralela?**

A) USB y SATA.  
B) NTC y PTC.  
C) AND y XOR.  
D) ADC y DAC.  
E) VCC y GND.

## III. Componentes de electrónica básica

**41. ¿Para qué puede utilizarse una resistencia en un circuito con LED?**

A) Para limitar la corriente y proteger el componente.  
B) Para convertirlo en un sensor de temperatura.  
C) Para almacenar imágenes.  
D) Para aumentar su polaridad.  
E) Para transmitir datos por Wi-Fi.

**42. ¿Qué aplicación tiene un divisor de tensión?**

A) Distribuir el voltaje de acuerdo con los valores de las resistencias.  
B) Almacenar un bit de información.  
C) Emitir luz ultravioleta obligatoriamente.  
D) Crear una red inalámbrica.  
E) Convertir un microcontrolador en SBC.

**43. ¿Qué permite conocer el código de colores de una resistencia?**

A) El modelo del microprocesador.  
B) El valor de resistencia, la tolerancia y, en algunos casos, el coeficiente de temperatura.  
C) El protocolo de internet.  
D) El número de segmentos de un display.  
E) La velocidad de una placa Arduino.

**44. ¿Cuántas bandas de colores suelen tener las resistencias descritas en el material?**

A) 1, 2 o 3.  
B) 2, 3 o 7.  
C) 4, 5 o 6.  
D) 8, 9 o 10.  
E) Siempre 12.

**45. ¿Qué significa LED?**

A) Línea electrónica de datos.  
B) Diodo emisor de luz.  
C) Dispositivo de entrada digital.  
D) Detector eléctrico de distancia.  
E) Dato electrónico lógico.

**46. ¿Cómo emite luz un LED?**

A) Cuando se combina un filamento con un motor.  
B) Cuando pasa corriente y los electrones se combinan con huecos en el semiconductor, liberando fotones.  
C) Cuando recibe únicamente corriente alterna de alta tensión.  
D) Cuando se conecta sin polaridad.  
E) Cuando almacena carga sin circulación de corriente.

**47. ¿Qué sucede si un LED se conecta al revés?**

A) Emite siempre más luz.  
B) Cambia automáticamente a corriente alterna.  
C) No emitirá luz en la conexión descrita.  
D) Se convierte en potenciómetro.  
E) Aumenta el voltaje del circuito.

**48. ¿Cuál es una característica de los LED frente a las bombillas incandescentes?**

A) Consumen mucha más energía.  
B) Tienen menor eficiencia.  
C) Consumen menos energía y son más eficientes.  
D) No pueden emitir diferentes colores.  
E) Poseen necesariamente un filamento.

**49. ¿Qué permite visualizar un display de 7 segmentos?**

A) Números del 0 al 9.  
B) Solo letras minúsculas.  
C) Datos exclusivamente por Wi-Fi.  
D) Temperaturas sin circuitos.  
E) Únicamente valores analógicos continuos.

**50. ¿Cuáles son los dos tipos de display de 7 segmentos mencionados?**

A) Serial y paralelo.  
B) Analógico y digital.  
C) NTC y PTC.  
D) Cátodo común y ánodo común.  
E) UART y SPI.

**51. ¿Por qué un display de 7 segmentos necesita resistencias?**

A) Para aumentar el número de segmentos.  
B) Para limitar la corriente que reciben sus LED.  
C) Para almacenar su programación.  
D) Para conectarse directamente a internet.  
E) Para convertir señales seriales en paralelas.

**52. ¿Qué es un protoboard?**

A) Una herramienta para construir y probar circuitos temporalmente sin soldar.  
B) Un microprocesador con sistema operativo.  
C) Un sensor de movimiento inalámbrico.  
D) Un protocolo de comunicación.  
E) Un dispositivo que solo almacena energía.

**53. ¿Para qué sirven los buses o regletas de alimentación del protoboard?**

A) Para mostrar números del 0 al 9.  
B) Para conectar la alimentación, voltaje positivo y tierra o negativo.  
C) Para programar directamente el microcontrolador.  
D) Para convertir corriente alterna en datos.  
E) Para transmitir señales de video.

**54. ¿Cómo se conectan internamente los agujeros del área central del protoboard?**

A) Todos están aislados entre sí.  
B) Se conectan en grupos de cinco agujeros por fila.  
C) Cada agujero tiene conexión directa a internet.  
D) Se conectan únicamente en grupos de veinte.  
E) Solo se conectan de forma vertical.

## IV. Algoritmos y programación con Arduino

**55. ¿Qué es un algoritmo en programación?**

A) Un componente físico que limita corriente.  
B) Un conjunto de pasos definidos y secuenciales para resolver un problema o realizar una tarea.  
C) Un tipo de señal alterna.  
D) Una placa de circuito sin instrucciones.  
E) Un protocolo de comunicación inalámbrica.

**56. ¿Qué significa que un algoritmo sea finito?**

A) Que nunca termine.  
B) Que tenga un número limitado de pasos y termine en un tiempo razonable.  
C) Que no reciba datos.  
D) Que use únicamente números decimales.  
E) Que no genere resultados.

**57. ¿Qué característica exige que las instrucciones de un algoritmo sean claras y no ambiguas?**

A) Precisión.  
B) Accesibilidad.  
C) Polaridad.  
D) Sincronización.  
E) Tolerancia.

**58. ¿Qué característica de un algoritmo busca optimizar tiempo, memoria y otros recursos?**

A) Finito.  
B) Definido.  
C) Eficiente.  
D) Analógico.  
E) Abierto.

**59. ¿Qué debe tener un algoritmo respecto a los datos?**

A) Solo salidas, nunca entradas.  
B) Una o más entradas y una o más salidas.  
C) Únicamente señales de reloj.  
D) Solo datos de temperatura.  
E) Ninguna entrada ni resultado.

**60. ¿Para qué se utiliza el tipo de dato `int`?**

A) Para almacenar números enteros positivos o negativos.  
B) Para representar exclusivamente texto largo.  
C) Para almacenar imágenes.  
D) Para controlar únicamente señales Wi-Fi.  
E) Para representar valores true y false.

**61. Según el material, ¿cuál es el tamaño y rango de `int` en la referencia presentada?**

A) 1 byte; 0 a 255.  
B) 4 bytes; 0 a 4,294,967,295.  
C) 2 bytes (16 bits); -32,768 a 32,767.  
D) 8 bytes; solo valores positivos.  
E) 1 bit; true o false.

**62. ¿Qué diferencia principal tiene `unsigned int` respecto a `int` en el material?**

A) Solo almacena texto.  
B) Almacena valores de 0 a 65,535, sin negativos.  
C) Siempre ocupa 8 bytes.  
D) Representa exclusivamente decimales.  
E) Tiene rango de -32,768 a 32,767.

**63. ¿Para qué se utiliza el tipo `float`?**

A) Para representar números reales o decimales.  
B) Para almacenar únicamente un bit.  
C) Para identificar el pin de tierra.  
D) Para transmitir datos seriales.  
E) Para representar solo caracteres ASCII.

**64. ¿Qué tipo de dato se utiliza para representar un solo carácter?**

A) bool.  
B) long.  
C) char.  
D) float.  
E) unsigned int.

**65. ¿Qué valores lógicos representa el tipo `bool`?**

A) 0 a 255.  
B) -32,768 a 32,767.  
C) true y false.  
D) Letras de la A a la Z.  
E) Decimales positivos y negativos.

## V. Raspberry Pi, señales y comunicación IoT

**66. ¿Qué es Raspberry Pi según el documento?**

A) Una resistencia variable.  
B) Una computadora de placa única económica, compacta y orientada al aprendizaje y desarrollo.  
C) Un protocolo de comunicación serial.  
D) Un display de 7 segmentos.  
E) Un sensor que solo mide temperatura.

**67. ¿Qué función puede cumplir Raspberry Pi en un proyecto IoT?**

A) Controlador y centro de procesamiento de datos que se integra con sensores y actuadores.  
B) Únicamente resistencia para limitar corriente.  
C) Solo display para mostrar números.  
D) Reemplazo de todos los sensores sin procesamiento.  
E) Dispositivo exclusivo para comunicación paralela antigua.

**68. ¿Qué diferencia se señala entre Raspberry Pi Pico y otros modelos Raspberry Pi descritos?**

A) La Pico está basada en microcontrolador y orientada al control de hardware y bajo consumo.  
B) La Pico es la única que ejecuta sistemas operativos completos.  
C) La Pico incluye siempre dos pantallas 4K.  
D) La Pico es una impresora 3D.  
E) La Pico no puede controlar hardware.

**69. ¿Qué hace un conversor ADC?**

A) Convierte una señal digital en analógica.  
B) Convierte una señal analógica en digital para que pueda procesarla un microcontrolador.  
C) Convierte una resistencia en LED.  
D) Transmite datos sin sensores.  
E) Cambia corriente continua en comunicación paralela.

**70. ¿Qué ventaja del NodeMCU ESP8266 sobre Arduino Uno se destaca para proyectos IoT?**

A) No requiere programación.  
B) Tiene conectividad Wi-Fi integrada, evitando un módulo externo.  
C) No consume energía.  
D) Solo funciona con comunicación paralela.  
E) No puede utilizar Arduino IDE.

---

## Clave de respuestas

| N.º | Respuesta | N.º | Respuesta | N.º | Respuesta | N.º | Respuesta | N.º | Respuesta |
|---:|:---:|---:|:---:|---:|:---:|---:|:---:|---:|
| 1 | B | 15 | D | 29 | A | 43 | B | 57 | A |
| 2 | C | 16 | B | 30 | B | 44 | C | 58 | C |
| 3 | B | 17 | A | 31 | A | 45 | B | 59 | B |
| 4 | B | 18 | B | 32 | B | 46 | B | 60 | A |
| 5 | C | 19 | B | 33 | A | 47 | C | 61 | C |
| 6 | B | 20 | C | 34 | A | 48 | C | 62 | B |
| 7 | B | 21 | A | 35 | A | 49 | A | 63 | A |
| 8 | C | 22 | B | 36 | B | 50 | D | 64 | C |
| 9 | B | 23 | B | 37 | B | 51 | B | 65 | C |
| 10 | C | 24 | B | 38 | B | 52 | A | 66 | B |
| 11 | A | 25 | A | 39 | D | 53 | B | 67 | A |
| 12 | B | 26 | B | 40 | A | 54 | B | 68 | A |
| 13 | B | 27 | A | 41 | A | 55 | B | 69 | B |
| 14 | A | 28 | C | 42 | A | 56 | B | 70 | B |

---

---

# CURSO 03: Fullstack Developer Software

## I. Git, GitHub y desarrollo colaborativo

**1. ¿Cuál es la función principal de Git en un proyecto de software?**

A) Diseñar interfaces gráficas para páginas web.  
B) Administrar bases de datos relacionales.  
C) Llevar un historial de cambios y facilitar el control de versiones.  
D) Ejecutar aplicaciones JavaScript en el navegador.  
E) Publicar automáticamente una aplicación en internet.

**2. ¿Quién creó Git y en qué año, según el material?**

A) Brendan Eich, en 1995.  
B) Linus Torvalds, en 2005.  
C) Guido van Rossum, en 2001.  
D) James Gosling, en 1998.  
E) Dennis Ritchie, en 2000.

**3. ¿Qué diferencia fundamental existe entre Git y GitHub?**

A) Git es una base de datos y GitHub es un lenguaje de programación.  
B) Git solo funciona en línea y GitHub solo funciona localmente.  
C) Git es un editor de código y GitHub un sistema operativo.  
D) Git es una herramienta local de control de versiones y GitHub es una plataforma en línea para alojar repositorios y colaborar.  
E) Ambos son exactamente el mismo programa.

**4. ¿Qué comando inicia un repositorio Git local?**

A) `git init`  
B) `git start`  
C) `git begin`  
D) `git create`  
E) `git open`

**5. ¿Qué comando permite copiar un repositorio remoto a la computadora?**

A) `git push`  
B) `git status`  
C) `git merge`  
D) `git add`  
E) `git clone <URL>`

**6. ¿Para qué se utiliza `git status`?**

A) Para eliminar ramas remotas.  
B) Para mostrar el estado de los archivos del repositorio.  
C) Para subir cambios a GitHub.  
D) Para crear un commit automáticamente.  
E) Para instalar GitHub.

**7. ¿Qué función cumple `git add .`?**

A) Descarga todos los repositorios de GitHub.  
B) Fusiona la rama actual con `main`.  
C) Agrega todos los cambios al área de preparación o *staging*.  
D) Elimina los archivos que no están versionados.  
E) Publica la aplicación en un servidor.

**8. ¿Qué hace el comando `git commit -m "mensaje"`?**

A) Descarga los cambios del repositorio remoto.  
B) Crea una rama nueva.  
C) Abre el editor de código.  
D) Guarda los cambios preparados en el historial con un mensaje.  
E) Borra el historial anterior.

**9. En el flujo local descrito en el PDF, ¿cuál es el orden de trabajo?**

A) Working directory → staging area → commit.  
B) Commit → GitHub → working directory.  
C) Staging area → push → instalación.  
D) GitHub → commit → working directory.  
E) Pull → merge → instalación.

**10. ¿Qué comando envía los commits al repositorio remoto?**

A) `git pull`  
B) `git clone`  
C) `git status`  
D) `git rebase`  
E) `git push`

**11. ¿Qué hace `git pull`?**

A) Elimina los cambios locales.  
B) Descarga y fusiona cambios del repositorio remoto.  
C) Crea una copia independiente de otro repositorio.  
D) Inicia un repositorio nuevo.  
E) Cambia el nombre de la rama principal.

**12. ¿Cuál es el propósito de `git merge`?**

A) Descargar un repositorio por primera vez.  
B) Revisar el estado de los archivos.  
C) Unir los cambios de una rama con otra.  
D) Crear una clave SSH.  
E) Eliminar todos los commits.

**13. ¿Para qué se utiliza `git rebase`, de acuerdo con el material?**

A) Para convertir JavaScript en JSON.  
B) Para crear repositorios privados.  
C) Para ejecutar pruebas automáticas.  
D) Para reorganizar commits y mantener un historial más limpio.  
E) Para instalar dependencias.

**14. ¿Qué característica corresponde a un repositorio público de GitHub?**

A) Es visible para todos.  
B) Solo puede verlo quien lo creó.  
C) No permite trabajar con ramas.  
D) Solo puede contener archivos de texto.  
E) No admite colaboración.

**15. ¿Qué representa un *fork*?**

A) Una copia de seguridad automática del disco duro.  
B) Una rama temporal que siempre se elimina.  
C) Una solicitud para revisar código.  
D) Una herramienta para ejecutar pruebas.  
E) Una copia de un repositorio ajeno que puede modificarse sin afectar al original.

## II. Backend con Node.js, Express, bases de datos y seguridad

**16. ¿Qué es Node.js?**

A) Un gestor de bases de datos relacionales.  
B) Un entorno de ejecución para JavaScript del lado del servidor.  
C) Un framework exclusivo para CSS.  
D) Una plataforma de control de versiones.  
E) Un lenguaje distinto de JavaScript.

**17. ¿Qué característica de Node.js destaca el material?**

A) Es síncrono y utiliza múltiples hilos obligatoriamente.  
B) Solo puede ejecutarse dentro de un navegador.  
C) Es asíncrono, basado en eventos y *single-threaded*.  
D) No permite crear servidores web.  
E) Solo sirve para aplicaciones de escritorio.

**18. ¿Qué administrador de paquetes se incluye al instalar Node.js?**

A) npm  
B) pip  
C) composer  
D) gem  
E) Maven

**19. ¿Qué comandos permiten verificar las versiones instaladas de Node.js y npm?**

A) `node start` y `npm start`  
B) `node check` y `npm check`  
C) `node install` y `npm install`  
D) `node -v` y `npm -v`  
E) `git -v` y `github -v`

**20. ¿Qué archivo genera el comando `npm init -y` y cuál es su utilidad?**

A) `index.html`, para diseñar la interfaz.  
B) `server.js`, para iniciar MySQL.  
C) `README.md`, para almacenar contraseñas.  
D) `node_modules`, para guardar el historial Git.  
E) `package.json`, para guardar información del proyecto y gestionar dependencias y scripts.

**21. ¿Qué comando instala un paquete, por ejemplo Express?**

A) `git install express`  
B) `npm install express`  
C) `node add express`  
D) `npm create express`  
E) `express init`

**22. ¿Para qué se utiliza Nodemon en el proyecto backend?**

A) Para diseñar tablas de MySQL.  
B) Para cifrar contraseñas de usuarios.  
C) Para reiniciar automáticamente la aplicación cuando se detectan cambios.  
D) Para crear ramas en Git.  
E) Para convertir una API REST en SOAP.

**23. ¿Qué función cumple la librería dotenv?**

A) Facilita el manejo de variables de entorno.  
B) Permite crear componentes React.  
C) Administra los commits de Git.  
D) Sustituye a Express.  
E) Genera tokens JWT automáticamente.

**24. ¿Qué es Express.js?**

A) Un sistema operativo para servidores.  
B) Un ORM para bases de datos.  
C) Un editor de código para JavaScript.  
D) Un framework minimalista para Node.js que facilita la creación de servidores y APIs.  
E) Un protocolo de autenticación.

**25. En Express, ¿qué hace `app.listen(3000, ...)`?**

A) Conecta la aplicación a GitHub.  
B) Crea una tabla llamada `usuarios`.  
C) Instala el paquete Express.  
D) Ejecuta una consulta SQL.  
E) Pone el servidor a escuchar en el puerto 3000.

**26. ¿Qué son las rutas o *endpoints* de una API?**

A) Archivos que almacenan imágenes.  
B) Direcciones y métodos que definen las operaciones que la API maneja.  
C) Contraseñas para ingresar a GitHub.  
D) Componentes visuales de React.  
E) Contenedores de Docker.

**27. ¿Qué función cumple el middleware `express.json()`?**

A) Cifra las contraseñas de la base de datos.  
B) Crea automáticamente rutas CRUD.  
C) Permite procesar el cuerpo de las peticiones que llegan en formato JSON.  
D) Publica la API en internet.  
E) Genera un repositorio Git.

**28. ¿Qué debe hacer un middleware personalizado para permitir que la petición continúe hacia la siguiente función?**

A) Ejecutar `next()`.  
B) Ejecutar `git push`.  
C) Llamar a `npm init`.  
D) Crear un nuevo servidor.  
E) Ejecutar `res.end()` obligatoriamente.

**29. ¿Por qué es importante el orden de los middlewares en Express?**

A) Porque determina el nombre de la base de datos.  
B) Porque cambia el lenguaje de programación.  
C) Porque decide qué rama de Git se utiliza.  
D) Porque un middleware colocado después de las rutas puede no ejecutarse para esas rutas.  
E) Porque modifica el diseño de los componentes React.

**30. ¿Qué tipo de base de datos es MySQL?**

A) Una base de datos exclusivamente documental.  
B) Un sistema de base de datos relacional.  
C) Un framework frontend.  
D) Un gestor de paquetes.  
E) Un servicio de control de versiones.

**31. ¿Qué librería se menciona para conectar Node.js con MySQL mediante código JavaScript?**

A) React Router  
B) Formik  
C) Mongoose  
D) Helmet  
E) mysql2

**32. ¿Qué significa ORM en el contexto de Sequelize?**

A) Object Request Method.  
B) Online Repository Manager.  
C) Object Relational Mapper.  
D) Operational Runtime Module.  
E) Open React Middleware.

**33. ¿Cuál es la principal utilidad de Sequelize?**

A) Trabajar con bases de datos mediante objetos y modelos, en lugar de escribir directamente todas las consultas SQL.  
B) Crear estilos visuales para páginas web.  
C) Gestionar ramas remotas de Git.  
D) Ejecutar el navegador.  
E) Reemplazar el servidor Node.js.

**34. En Sequelize, ¿qué representan los modelos?**

A) Los archivos de configuración de Docker.  
B) Las rutas de navegación de React.  
C) Los mensajes de los commits.  
D) Las tablas de la base de datos representadas como clases u objetos.  
E) Los usuarios que revisan el código.

**35. ¿Para qué sirven las migraciones de bases de datos?**

A) Para subir el código a GitHub.  
B) Para crear o modificar la estructura de las tablas mediante scripts.  
C) Para mostrar páginas sin recargarlas.  
D) Para validar formularios de React.  
E) Para generar claves SSH.

**36. ¿Qué es un JSON Web Token (JWT) según el material?**

A) Un archivo de configuración de Vite.  
B) Una herramienta de control de versiones.  
C) Un tipo de base de datos NoSQL.  
D) Un método para comprimir imágenes.  
E) Un token utilizado para autenticar usuarios y enviarlo en las peticiones posteriores al inicio de sesión.

**37. ¿Cuál es el flujo básico de autenticación JWT descrito en el PDF?**

A) El cliente crea una tabla, el servidor la elimina y GitHub genera el token.  
B) El servidor envía una contraseña al navegador sin verificarla.  
C) El usuario envía email y contraseña, el servidor verifica y genera el token, y el cliente lo usa en cada petición.  
D) El usuario crea un repositorio y el token se genera al hacer `git push`.  
E) El navegador descarga un archivo Docker para iniciar sesión.

**38. ¿Qué función cumple `jwt.verify()` en una ruta protegida?**

A) Comprueba la validez del token recibido.  
B) Crea una nueva base de datos.  
C) Convierte un objeto JavaScript en HTML.  
D) Actualiza el perfil del usuario sin autenticación.  
E) Genera una rama nueva.

**39. ¿Qué permite controlar CORS?**

A) Los permisos para crear commits locales.  
B) El tamaño de las tablas de MySQL.  
C) La navegación entre componentes React.  
D) Qué dominios pueden consumir una API.  
E) La versión de Node.js instalada.

**40. ¿Para qué se utiliza Helmet en Express?**

A) Para administrar rutas dinámicas.  
B) Para proteger las cabeceras HTTP de la aplicación.  
C) Para sincronizar modelos de Sequelize.  
D) Para crear contenedores.  
E) Para almacenar los tokens en Git.

**41. ¿Qué medida ayuda a mitigar ataques XSS, de acuerdo con el PDF?**

A) Desactivar todas las rutas HTTP.  
B) Usar únicamente repositorios privados.  
C) Evitar el uso de JSON.  
D) Cambiar MySQL por GitHub.  
E) Validar y limpiar los datos que introduce el usuario.

**42. ¿Qué práctica ayuda a evitar SQL Injection según el material?**

A) Utilizar etiquetas HTML.  
B) Deshabilitar los métodos GET y POST.  
C) Utilizar un ORM como Sequelize para realizar consultas seguras.  
D) Guardar las consultas dentro de archivos CSS.  
E) Crear una rama `hotfix`.

## III. Frontend con React

**43. ¿Qué es una SPA?**

A) Una aplicación web que carga una página HTML y actualiza dinámicamente el contenido sin recargar toda la página.  
B) Una base de datos que almacena documentos.  
C) Un servidor que ejecuta consultas SQL.  
D) Un sistema para administrar ramas Git.  
E) Un contenedor para aplicaciones backend.

**44. ¿Cuál es una ventaja de una SPA mencionada en el documento?**

A) Obliga a recargar toda la página en cada interacción.  
B) Elimina la necesidad de JavaScript.  
C) Impide reutilizar componentes.  
D) Ofrece mayor velocidad y mejor experiencia de usuario, con menor carga del servidor.  
E) Solo funciona sin conexión a internet.

**45. ¿Qué característica de React ayuda a mejorar el rendimiento al actualizar interfaces?**

A) El uso obligatorio de SOAP.  
B) El DOM virtual, que permite actualizar solo los componentes necesarios.  
C) La ejecución de consultas SQL en el navegador.  
D) La creación automática de contenedores Docker.  
E) La eliminación del estado de los componentes.

**46. ¿Qué diferencia entre SPA y MPA presenta el PDF?**

A) SPA utiliza MySQL y MPA utiliza MongoDB.  
B) SPA no permite navegación y MPA sí.  
C) Ambas recargan siempre toda la página.  
D) MPA carga una sola página y SPA realiza una petición completa por cada navegación.  
E) SPA navega sin recargar la página completa, mientras que MPA genera una nueva petición y recarga completa en cada navegación.

**47. ¿Qué es Vite en el desarrollo con React?**

A) Un ORM para MySQL.  
B) Un protocolo de seguridad.  
C) Una herramienta moderna para crear proyectos React de forma rápida y ligera.  
D) Un sistema de control de versiones.  
E) Una librería de autenticación JWT.

**48. ¿Qué comando crea un proyecto React con Vite usando la plantilla React?**

A) `npm create vite@latest nombre-proyecto -- --template react`  
B) `git init react nombre-proyecto`  
C) `node install react --vite`  
D) `npm run react-create`  
E) `vite start --mysql`

**49. ¿Cuál es una ventaja de Vite frente a Create React App (CRA) señalada en el material?**

A) No necesita instalar dependencias.  
B) No utiliza JavaScript.  
C) Reemplaza a React Router.  
D) Tiene un arranque más rápido y una compilación más liviana.  
E) Solo permite crear aplicaciones backend.

**50. En la estructura recomendada de React, ¿para qué sirve la carpeta `components`?**

A) Para guardar contraseñas de la base de datos.  
B) Para almacenar componentes reutilizables.  
C) Para guardar migraciones SQL.  
D) Para registrar commits.  
E) Para guardar archivos Docker exclusivamente.

**51. ¿Qué función cumple `main.jsx` en la estructura mostrada?**

A) Es la carpeta de imágenes.  
B) Es el archivo de rutas de Express.  
C) Es el modelo principal de MySQL.  
D) Es el archivo donde se guardan las variables de entorno.  
E) Es el punto de entrada de la aplicación React.

**52. ¿Qué es JSX?**

A) Un sistema de consultas para MongoDB.  
B) Un formato para almacenar tokens.  
C) Una sintaxis que permite escribir estructuras similares a HTML dentro de JavaScript.  
D) Un comando de Git.  
E) Un protocolo de comunicación entre servidores.

**53. ¿Cuál de las siguientes reglas corresponde a JSX?**

A) Se debe utilizar `className` en lugar de `class`.  
B) Siempre debe contener varios nodos padre.  
C) Los eventos deben escribirse obligatoriamente en mayúsculas.  
D) No permite insertar expresiones JavaScript.  
E) No permite utilizar componentes.

**54. ¿Qué es el estado (`state`) de un componente React?**

A) Una dirección URL del servidor.  
B) Una tabla de base de datos.  
C) Un archivo de configuración de Git.  
D) Un conjunto de datos que pueden cambiar por la interacción del usuario.  
E) Una regla de seguridad de Docker.

**55. ¿Para qué sirve el Hook `useState`?**

A) Para crear una conexión con MySQL.  
B) Para crear y actualizar el estado local de un componente.  
C) Para administrar las ramas de Git.  
D) Para validar tokens JWT en Express.  
E) Para desplegar una API.

**56. ¿Qué función cumple `useEffect`?**

A) Permite crear modelos de datos.  
B) Instala paquetes npm.  
C) Ejecuta funciones cuando el componente se monta o cuando cambian determinadas dependencias.  
D) Reemplaza a JSX.  
E) Define los métodos HTTP de una API.

**57. Si `useEffect` tiene un arreglo de dependencias vacío (`[]`), ¿cuándo se ejecuta según el ejemplo del material?**

A) Una sola vez al montarse el componente.  
B) Cada vez que cambia cualquier variable global.  
C) Únicamente cuando se elimina el componente.  
D) Antes de instalar React.  
E) Cada vez que el usuario cambia de ruta obligatoriamente.

**58. ¿Qué herramienta permite manejar múltiples vistas o páginas dentro de una SPA desarrollada con React?**

A) Sequelize  
B) Nodemon  
C) Docker Compose  
D) mysql2  
E) React Router

**59. ¿Qué componente de React Router se utiliza para definir una ruta y el componente que debe mostrarse?**

A) `useState`  
B) `Route`  
C) `useEffect`  
D) `Formik`  
E) `Schema`

**60. En una ruta como `/usuario/:id`, ¿qué representa `:id`?**

A) El nombre de la base de datos.  
B) El puerto del servidor.  
C) Una variable de entorno obligatoria.  
D) Un parámetro dinámico de la ruta.  
E) El nombre de un componente CSS.

**61. ¿Qué Hook permite acceder a los parámetros dinámicos de una ruta en React Router?**

A) `useState`  
B) `useEffect`  
C) `useParams`  
D) `useRef`  
E) `useNavigate`

**62. ¿Qué diferencia existe entre un formulario controlado y uno no controlado en React?**

A) El controlado administra sus valores con estado; el no controlado puede acceder a ellos mediante una referencia (`ref`).  
B) El controlado solo funciona con MySQL y el no controlado con MongoDB.  
C) El controlado no permite validación.  
D) El no controlado requiere obligatoriamente Redux.  
E) No existe ninguna diferencia.

**63. ¿Para qué se utiliza Formik?**

A) Para desplegar aplicaciones en Docker.  
B) Para administrar repositorios remotos.  
C) Para crear tokens JWT.  
D) Para conectar React directamente con MySQL.  
E) Para facilitar el manejo de formularios, especialmente los complejos.

**64. ¿Qué función cumple Yup en la validación de formularios?**

A) Gestiona rutas de navegación.  
B) Define reglas o esquemas de validación de los datos.  
C) Ejecuta el servidor Express.  
D) Crea tablas relacionales.  
E) Realiza revisiones de código en GitHub.

## IV. Diseño de APIs REST, manejo de datos y Docker

**65. ¿Qué diferencia principal entre REST y SOAP presenta el material?**

A) REST utiliza XML obligatoriamente y SOAP utiliza JSON.  
B) REST solo funciona con bases de datos y SOAP solo con interfaces.  
C) REST es un sistema operativo y SOAP un lenguaje de programación.  
D) REST es un estilo arquitectónico web más ligero y flexible que suele usar HTTP y JSON; SOAP es un protocolo que utiliza XML y reglas más estrictas.  
E) No existe ninguna diferencia entre ambos.

**66. ¿Qué método HTTP se utiliza normalmente para obtener datos de un recurso?**

A) GET  
B) POST  
C) PUT  
D) DELETE  
E) PATCH

**67. ¿Qué correspondencia entre método HTTP y operación es correcta?**

A) GET–eliminar; POST–consultar; PUT–crear; DELETE–actualizar.  
B) GET–crear; POST–eliminar; PUT–consultar; DELETE–actualizar.  
C) GET–obtener; POST–crear; PUT–actualizar; DELETE–eliminar.  
D) GET–actualizar; POST–obtener; PUT–eliminar; DELETE–crear.  
E) Todos los métodos realizan la misma operación.

**68. ¿Qué significa que una API REST sea *stateless*?**

A) Que solo puede atender una petición durante toda su ejecución.  
B) Que no puede utilizar JSON.  
C) Que debe guardar una sesión permanente en el servidor para cada cliente.  
D) Que no puede conectarse a una base de datos.  
E) Que cada solicitud debe contener la información necesaria y el servidor no guarda estado entre llamadas.

**69. ¿Qué código HTTP representa normalmente una creación exitosa de un recurso, según el PDF?**

A) 200 (OK)  
B) 201 (CREATED)  
C) 400 (BAD REQUEST)  
D) 404 (NOT FOUND)  
E) 500 (ERROR INTERNO)

**70. ¿Cuál es la finalidad principal de Docker y los contenedores descrita en el material?**

A) Reemplazar JavaScript por otro lenguaje.  
B) Crear ramas de desarrollo automáticamente.  
C) Diseñar formularios controlados en React.  
D) Empaquetar una aplicación con sus dependencias para que funcione de manera consistente en distintas máquinas.  
E) Convertir una base de datos relacional en una hoja de cálculo.

---

## Clave de respuestas

| N.º | Respuesta | N.º | Respuesta | N.º | Respuesta | N.º | Respuesta |
|---:|:---:|---:|:---:|---:|:---:|---:|:---:|
| 1 | C | 19 | D | 37 | C | 55 | B |
| 2 | B | 20 | E | 38 | A | 56 | C |
| 3 | D | 21 | B | 39 | D | 57 | A |
| 4 | A | 22 | C | 40 | B | 58 | E |
| 5 | E | 23 | A | 41 | E | 59 | B |
| 6 | B | 24 | D | 42 | C | 60 | D |
| 7 | C | 25 | E | 43 | A | 61 | C |
| 8 | D | 26 | B | 44 | D | 62 | A |
| 9 | A | 27 | C | 45 | B | 63 | E |
| 10 | E | 28 | A | 46 | E | 64 | B |
| 11 | B | 29 | D | 47 | C | 65 | D |
| 12 | C | 30 | B | 48 | A | 66 | A |
| 13 | D | 31 | E | 49 | D | 67 | C |
| 14 | A | 32 | C | 50 | B | 68 | E |
| 15 | E | 33 | A | 51 | E | 69 | B |
| 16 | B | 34 | D | 52 | C | 70 | D |
| 17 | C | 35 | B | 53 | A |  |  |
| 18 | A | 36 | E | 54 | D |  |  |

---

---

# CURSO 04: Desarrollo de Aplicaciones con Machine Learning

## Preguntas

### 1. ¿Qué es Google Colab?
- **A)** Un editor de imágenes de Google
- **B)** Una plataforma en la nube para escribir y ejecutar Python desde el navegador
- **C)** Un sistema operativo para servidores
- **D)** Un lenguaje de programación
- **E)** Una base de datos relacional

### 2. ¿En qué entorno está basado Google Colab?
- **A)** Visual Studio Code
- **B)** Apache Spark
- **C)** Jupyter Notebooks
- **D)** Android Studio
- **E)** Arduino IDE

### 3. ¿Con qué servicio de Google se integra Colab para almacenar notebooks?
- **A)** Google Maps
- **B)** Google Drive
- **C)** Google Photos
- **D)** Google Meet
- **E)** Google Calendar

### 4. ¿Qué comando permite instalar bibliotecas personalizadas en Colab?
- **A)** install.pip
- **B)** python install
- **C)** !pip install
- **D)** import install
- **E)** !library add

### 5. ¿Cuál es una característica de Google Colab indicada en el material?
- **A)** Requiere instalar Python localmente
- **B)** Solo funciona sin internet
- **C)** Es compatible con notebooks .ipynb
- **D)** No admite GPU
- **E)** Solo ejecuta JavaScript

### 6. ¿Qué ventaja ofrece la colaboración en la nube?
- **A)** Impide compartir archivos
- **B)** Permite que varias personas editen el mismo notebook en tiempo real
- **C)** Elimina la necesidad de guardar
- **D)** Desactiva el código Python
- **E)** Evita toda conexión a internet

### 7. ¿Para qué se utilizan las celdas de código en Colab?
- **A)** Para redactar únicamente títulos
- **B)** Para ejecutar instrucciones Python y mostrar el resultado debajo
- **C)** Para almacenar imágenes exclusivamente
- **D)** Para cambiar el hardware
- **E)** Para crear carpetas en Drive

### 8. ¿Cuál es el propósito principal de las celdas Markdown?
- **A)** Ejecutar operaciones matriciales
- **B)** Documentar el proyecto con títulos, listas, ecuaciones y descripciones
- **C)** Entrenar redes neuronales automáticamente
- **D)** Instalar controladores
- **E)** Medir la memoria RAM

### 9. ¿Qué biblioteca se emplea principalmente para cálculos numéricos eficientes con matrices?
- **A)** Pandas
- **B)** Matplotlib
- **C)** NumPy
- **D)** OpenCV
- **E)** Keras

### 10. ¿Qué biblioteca facilita la manipulación de datos mediante estructuras como DataFrames?
- **A)** Pandas
- **B)** TensorFlow.js
- **C)** Arduino
- **D)** Seaborn
- **E)** TensorFlow Lite

### 11. ¿Qué biblioteca se utiliza para crear gráficos lineales, de barras e histogramas?
- **A)** NumPy
- **B)** Matplotlib
- **C)** Pandas
- **D)** OpenCV
- **E)** Edge Impulse

### 12. ¿Qué expresión selecciona una columna llamada edad de un DataFrame df?
- **A)** df(edad)
- **B)** df.edad()
- **C)** df['edad']
- **D)** edad[df]
- **E)** df->edad

### 13. ¿Qué instrucción filtra las filas donde la edad es mayor que 30?
- **A)** df['edad'] > 30
- **B)** df[df['edad'] > 30]
- **C)** df.filter(30)
- **D)** df.groupby('edad')
- **E)** df.dropna('edad')

### 14. ¿Qué método permite agrupar datos por una columna?
- **A)** df.describe()
- **B)** df.fillna()
- **C)** df.groupby()
- **D)** df.dropna()
- **E)** df.plotline()

### 15. ¿Qué tipo de procesador ejecuta tareas generales y es adecuado para códigos ligeros?
- **A)** GPU
- **B)** TPU
- **C)** CPU
- **D)** NPU exclusivamente
- **E)** DSP

### 16. ¿Cuál es la principal ventaja de una GPU para Machine Learning según el documento?
- **A)** Almacenar notebooks
- **B)** Procesar miles de operaciones en paralelo y acelerar cálculos matriciales
- **C)** Sustituir los datos de entrenamiento
- **D)** Crear páginas HTML
- **E)** Convertir Python a C++

### 17. ¿En el aprendizaje supervisado, con qué tipo de datos aprende el modelo?
- **A)** Datos sin ninguna etiqueta
- **B)** Datos etiquetados con la respuesta esperada
- **C)** Solo imágenes sin clasificar
- **D)** Datos generados al azar
- **E)** Únicamente recompensas

### 18. ¿Cuál es un ejemplo de aprendizaje supervisado mencionado en el PDF?
- **A)** Agrupar clientes sin etiquetas
- **B)** Clasificar correos como spam o no spam usando ejemplos etiquetados
- **C)** Reducir dimensiones sin etiquetas
- **D)** Controlar un LED mediante un sensor
- **E)** Detectar bordes con Canny

### 19. ¿Qué caracteriza al aprendizaje no supervisado?
- **A)** Conoce la respuesta correcta de cada ejemplo
- **B)** Explora datos sin etiquetas para encontrar patrones
- **C)** Solo trabaja con datos de audio
- **D)** Necesita recompensas en cada paso
- **E)** No requiere datos

### 20. ¿Qué tarea es un ejemplo de aprendizaje no supervisado?
- **A)** Predecir precios con etiquetas
- **B)** Clasificar correos etiquetados
- **C)** Agrupar clientes por comportamiento de compra sin conocer sus grupos
- **D)** Calcular el RMSE
- **E)** Convertir un modelo a HDF5

### 21. ¿Cómo aprende un modelo por refuerzo?
- **A)** Mediante interacción con un entorno y recompensas
- **B)** Solo leyendo etiquetas
- **C)** Agrupando columnas de Pandas
- **D)** Con reglas fijas sin interacción
- **E)** Con imágenes en Markdown

### 22. ¿Qué combina el aprendizaje semisupervisado?
- **A)** Datos numéricos y gráficos
- **B)** Datos etiquetados y no etiquetados
- **C)** CPU y GPU
- **D)** HTML y CSS
- **E)** Modelos HDF5 y TFLite

### 23. ¿Cuál es el primer paso del flujo básico de desarrollo de modelos ML?
- **A)** Evaluación
- **B)** Entrenamiento
- **C)** Recolección de datos
- **D)** Definición del modelo
- **E)** División del dataset

### 24. ¿Qué actividad corresponde al preprocesamiento?
- **A)** Limpiar, normalizar y preparar los datos
- **B)** Exportar el modelo a JavaScript
- **C)** Conectar un LED
- **D)** Elegir el sistema operativo
- **E)** Crear la interfaz HTML

### 25. ¿Para qué se divide el dataset en conjuntos de entrenamiento y prueba?
- **A)** Para separar datos destinados al ajuste y a la comprobación del modelo
- **B)** Para duplicar todas las filas
- **C)** Para convertir imágenes a grises
- **D)** Para aumentar la memoria RAM
- **E)** Para guardar archivos en Drive

### 26. ¿Qué se realiza durante el entrenamiento de un modelo?
- **A)** Se ajustan los pesos del modelo usando los datos
- **B)** Se cambia el nombre del notebook
- **C)** Se convierte el navegador en servidor
- **D)** Se instalan sensores
- **E)** Se dibuja una gráfica sin datos

### 27. ¿Qué ventaja aporta Scikit-learn Pipeline en proyectos de ML?
- **A)** Garantiza que no existan errores de hardware
- **B)** Automatiza pasos de preprocesamiento y favorece la reproducibilidad
- **C)** Sustituye cualquier algoritmo
- **D)** Convierte modelos a Arduino automáticamente
- **E)** Crea páginas web

### 28. ¿Qué es Keras según el documento?
- **A)** Un sistema operativo
- **B)** Una API de alto nivel integrada en TensorFlow para crear modelos
- **C)** Una biblioteca para editar imágenes
- **D)** Un lenguaje de marcado
- **E)** Un microcontrolador

### 29. ¿Qué característica define al modelo Sequential de Keras?
- **A)** Tiene múltiples ramas obligatorias
- **B)** Organiza las capas de forma lineal, una tras otra
- **C)** Solo acepta audio
- **D)** No permite capas Dense
- **E)** Se ejecuta únicamente en Arduino

### 30. ¿Cuándo resulta especialmente útil el modelo funcional de Keras?
- **A)** Cuando se necesitan arquitecturas flexibles, como múltiples entradas o salidas
- **B)** Cuando solo se redacta documentación
- **C)** Para reemplazar NumPy
- **D)** Para leer archivos CSV exclusivamente
- **E)** Para cambiar el acelerador de Colab

### 31. ¿Qué función cumple Dense en el ejemplo de Keras?
- **A)** Define una capa neuronal densa
- **B)** Carga imágenes desde una cámara
- **C)** Convierte el modelo a TFLite
- **D)** Calcula el uso de disco
- **E)** Grafica predicciones

### 32. ¿Qué optimizador aparece en los ejemplos de compilación de Keras?
- **A)** SGD exclusivamente
- **B)** adam
- **C)** Canny
- **D)** MobileNet
- **E)** HDF5

### 33. ¿Qué función tienen callbacks como EarlyStopping y ModelCheckpoint?
- **A)** Monitorear el entrenamiento y guardar mejores versiones del modelo
- **B)** Instalar TensorFlow en Colab
- **C)** Limpiar valores nulos
- **D)** Crear gráficos de barras
- **E)** Convertir HTML a Python

### 34. ¿Qué modela la regresión lineal?
- **A)** La relación entre variables predictoras y una variable de respuesta mediante una línea recta
- **B)** La relación entre sensores y puertos USB únicamente
- **C)** La agrupación de datos sin etiquetas
- **D)** La conversión de imágenes a audio
- **E)** La estructura de un documento Markdown

### 35. ¿Qué diferencia existe entre regresión lineal simple y múltiple?
- **A)** La simple usa una variable independiente y la múltiple varias
- **B)** La simple usa varias variables y la múltiple una
- **C)** La simple no predice valores
- **D)** La múltiple solo trabaja con imágenes
- **E)** No existe diferencia

### 36. En la fórmula y = mx + b, ¿qué representa m?
- **A)** La variable dependiente
- **B)** La variable independiente
- **C)** La pendiente
- **D)** El intercepto
- **E)** El error cuadrático

### 37. En la fórmula y = mx + b, ¿qué representa b?
- **A)** La pendiente
- **B)** El intercepto
- **C)** La variable de entrada
- **D)** La predicción
- **E)** El conjunto de prueba

### 38. ¿Cuál es una aplicación práctica de la regresión lineal citada en el material?
- **A)** Predecir precios de casas a partir de su tamaño
- **B)** Reconocer gestos con un acelerómetro únicamente
- **C)** Detectar bordes en imágenes
- **D)** Instalar Raspberry Pi OS
- **E)** Crear clases de audio

### 39. ¿Qué técnica se menciona para minimizar el error durante el entrenamiento de regresión?
- **A)** Gradiente descendente
- **B)** Detección de bordes
- **C)** Transfer learning
- **D)** Cuantización
- **E)** Debounce

### 40. ¿Qué mide el MSE?
- **A)** El promedio de los errores al cuadrado
- **B)** La raíz del error promedio
- **C)** El porcentaje de memoria usada
- **D)** La cantidad de capas
- **E)** La velocidad de la GPU

### 41. ¿Qué función de Matplotlib se usa para representar los datos reales como puntos?
- **A)** plt.plot()
- **B)** plt.scatter()
- **C)** plt.title()
- **D)** plt.legend()
- **E)** plt.savefig()

### 42. ¿Qué es Teachable Machine?
- **A)** Una herramienta web gratuita de Google para crear modelos ML sin programar
- **B)** Un lenguaje de programación para microcontroladores
- **C)** Una base de datos de imágenes
- **D)** Un sistema operativo móvil
- **E)** Un editor exclusivo de Python

### 43. ¿Qué tipos de modelos permite entrenar Teachable Machine?
- **A)** Texto, hojas de cálculo y video
- **B)** Imagen, audio y poses
- **C)** Solo imágenes médicas
- **D)** Solo datos numéricos
- **E)** Sensores de temperatura exclusivamente

### 44. ¿Cuál es el orden básico del entrenamiento en Teachable Machine?
- **A)** Exportar, etiquetar, subir ejemplos y entrenar
- **B)** Subir ejemplos, asignar etiquetas, entrenar y exportar
- **C)** Entrenar, borrar etiquetas, exportar y subir datos
- **D)** Instalar Python, crear GPU y ejecutar
- **E)** Crear HTML, convertir a C++ y compilar

### 45. ¿Qué técnica utiliza Teachable Machine con modelos preentrenados como MobileNet?
- **A)** Cuantización dinámica
- **B)** Transfer learning
- **C)** Gradiente descendente manual
- **D)** Clustering jerárquico
- **E)** Edge computing

### 46. ¿Qué formato se recomienda para integrar modelos en páginas web con JavaScript?
- **A)** Keras HDF5 (.h5)
- **B)** TensorFlow.js (.json y archivos binarios)
- **C)** CSV
- **D)** PNG
- **E)** Markdown

### 47. ¿Para qué se utiliza comúnmente Keras HDF5 (.h5)?
- **A)** Para reutilizar modelos en Python, Colab y TensorFlow/Keras
- **B)** Para ejecutar modelos directamente en cualquier navegador sin librerías
- **C)** Para almacenar hojas de cálculo
- **D)** Para programar sensores sin conversión
- **E)** Para crear archivos CSS

### 48. ¿Qué formato está optimizado para aplicaciones móviles con recursos limitados?
- **A)** TensorFlow Lite
- **B)** TensorFlow.js
- **C)** Jupyter .ipynb
- **D)** HDF5 exclusivamente
- **E)** HTML

### 49. ¿Qué lenguaje se asocia con TensorFlow.js en la comparación del documento?
- **A)** Python
- **B)** Java
- **C)** JavaScript
- **D)** C#
- **E)** C

### 50. ¿Qué biblioteca permite ejecutar modelos ML directamente en el navegador?
- **A)** OpenCV
- **B)** TensorFlow.js
- **C)** Pandas
- **D)** NumPy
- **E)** psutil

### 51. ¿Qué función de TensorFlow.js aparece para cargar un modelo de capas?
- **A)** tf.loadLayersModel()
- **B)** tf.readImage()
- **C)** tf.keras.load()
- **D)** tf.openModel()
- **E)** tf.importH5()

### 52. ¿Qué es OpenCV?
- **A)** Una biblioteca para procesamiento de imágenes y visión por computadora
- **B)** Una API para crear modelos secuenciales
- **C)** Un formato de exportación móvil
- **D)** Un servicio de almacenamiento en la nube
- **E)** Un entorno para programar páginas web

### 53. ¿Qué comando instala OpenCV en Google Colab según el documento?
- **A)** !pip install opencv-python
- **B)** !pip install tensorflow-lite-only
- **C)** apt install cv2
- **D)** import opencv
- **E)** !opencv install

### 54. ¿Qué módulo se importa para utilizar OpenCV desde Python?
- **A)** opencv
- **B)** cv2
- **C)** vision
- **D)** imagepy
- **E)** tf.image

### 55. ¿Qué función de OpenCV convierte una imagen a escala de grises?
- **A)** cv2.resize()
- **B)** cv2.Canny()
- **C)** cv2.cvtColor() con COLOR_BGR2GRAY
- **D)** cv2.rectangle()
- **E)** cv2.imread()

### 56. ¿Qué función de OpenCV se menciona para la detección de bordes?
- **A)** cv2.Canny
- **B)** cv2.circle
- **C)** cv2.imread
- **D)** cv2.resize
- **E)** cv2.imshow

### 57. ¿Cuál es una diferencia principal entre TensorFlow y TensorFlow Lite?
- **A)** TensorFlow Lite es ligero y optimizado para inferencia en dispositivos móviles o embebidos
- **B)** TensorFlow Lite solo sirve para entrenar modelos grandes en servidores
- **C)** TensorFlow no admite GPU
- **D)** TensorFlow Lite requiere siempre conexión a internet
- **E)** No tienen diferencias

### 58. ¿Qué técnica puede reducir el tamaño del modelo TFLite con una posible pérdida mínima de precisión?
- **A)** Cuantización
- **B)** Agrupamiento de Pandas
- **C)** Markdown
- **D)** Regresión múltiple
- **E)** Transferencia de archivos

### 59. ¿Qué archivo se genera en el ejemplo de conversión de Keras a TensorFlow Lite?
- **A)** modelo.json
- **B)** modelo.tflite
- **C)** modelo.csv
- **D)** modelo.py
- **E)** modelo.ipynb

### 60. ¿Qué es TinyML?
- **A)** Una rama enfocada en ejecutar modelos ML en dispositivos con muy bajos recursos
- **B)** Un editor de código para páginas web
- **C)** Una técnica exclusiva de visualización
- **D)** Un sistema de almacenamiento en Drive
- **E)** Un formato de imagen comprimida

### 61. ¿Cuál es una característica clave de TinyML?
- **A)** Necesita conexión permanente a internet
- **B)** Alto consumo energético
- **C)** Ejecución local y bajo consumo de energía
- **D)** Solo funciona en servidores GPU
- **E)** No puede integrarse con sensores

### 62. ¿Qué sensores integrados se mencionan para Arduino Nano 33 BLE Sense?
- **A)** Acelerómetro, micrófono y temperatura
- **B)** GPS, radar y lector de huellas exclusivamente
- **C)** Solo cámara web
- **D)** Teclado y mouse
- **E)** Sensor satelital

### 63. ¿Cuál es el flujo correcto de despliegue con Arduino y TinyML?
- **A)** Capturar datos, entrenar, convertir a TFLite, convertir a C++ e implementar en el dispositivo
- **B)** Entrenar en Arduino, exportar a HTML y cargar en navegador
- **C)** Convertir a PNG, etiquetar en Colab y ejecutar SQL
- **D)** Instalar Raspberry Pi OS, crear HDF5 y usar JavaScript
- **E)** Crear un DataFrame, graficar y guardar en Drive

### 64. ¿Qué herramienta facilita captura de datos, entrenamiento en la nube y exportación C++ para Arduino?
- **A)** Edge Impulse Studio
- **B)** Matplotlib
- **C)** Google Drive
- **D)** Bootstrap
- **E)** psutil

### 65. En el flujo de interacción de sensores con ML, ¿qué ocurre después de que el sensor entrega datos?
- **A)** El modelo analiza los datos y el microcontrolador responde según la predicción
- **B)** Los datos se eliminan automáticamente
- **C)** Se convierten siempre en archivos HTML
- **D)** El sensor entrena por sí solo una red neuronal
- **E)** Se envían obligatoriamente a Google Drive

### 66. ¿Qué sistema operativo se recomienda elegir en el procedimiento de instalación de Raspberry Pi?
- **A)** Windows 11
- **B)** Raspberry Pi OS (32-bit recomendado)
- **C)** Ubuntu Server exclusivamente
- **D)** Android
- **E)** ChromeOS

### 67. ¿Qué herramienta se utiliza para grabar Raspberry Pi OS en la tarjeta microSD?
- **A)** Raspberry Pi Imager
- **B)** TensorBoard
- **C)** Teachable Machine
- **D)** Keras Model
- **E)** OpenCV

### 68. ¿Qué es Edge Computing en el contexto del documento?
- **A)** Procesar los datos en el propio dispositivo, sin depender necesariamente de la nube
- **B)** Enviar todos los datos a un servidor remoto
- **C)** Guardar modelos únicamente en Google Drive
- **D)** Entrenar solo con CPU
- **E)** Crear páginas web responsivas

### 69. ¿Cuál es un caso de uso de IA en Raspberry Pi citado en el PDF?
- **A)** Clasificación de imágenes o sonidos
- **B)** Edición de documentos Markdown
- **C)** Gestión de calendarios
- **D)** Compilación de hojas de cálculo
- **E)** Diseño de diapositivas

### 70. ¿Qué método del intérprete TFLite ejecuta la inferencia?
- **A)** interpreter.invoke()
- **B)** interpreter.fit()
- **C)** interpreter.train()
- **D)** interpreter.compile()
- **E)** interpreter.export()

---
## Clave de respuestas

 1. B · 2. C · 3. B · 4. C · 5. C · 6. B · 7. B · 8. B · 9. C · 10. A · 11. B · 12. C · 13. B · 14. C · 15. C · 16. B · 17. B · 18. B · 19. B · 20. C · 21. A · 22. B · 23. C · 24. A · 25. A · 26. A · 27. B · 28. B · 29. B · 30. A · 31. A · 32. B · 33. A · 34. A · 35. A · 36. C · 37. B · 38. A · 39. A · 40. A · 41. B · 42. A · 43. B · 44. B · 45. B · 46. B · 47. A · 48. A · 49. C · 50. B · 51. A · 52. A · 53. A · 54. B · 55. C · 56. A · 57. A · 58. A · 59. B · 60. A · 61. C · 62. A · 63. A · 64. A · 65. A · 66. B · 67. A · 68. A · 69. A · 70. A

---