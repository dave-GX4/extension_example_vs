# Derrallo de Extensiónes para Visual Studio Comienzo

## Introducción
## Estructura General
## API VSCode
## Comandos de VSCode
Las extensiones con tienen comandos, estos re registran a trabes del __pakage.json__. __VSCode__ permite poder registrar tus comandos de forma libre o personalizado, sin restricciones.

_NOTA: Al ser completamente libre en como crear los comandos, puede llegarse dar problemas o conflictos entre otras extensiones si coinciden en el comando de activación_

Ante esto el __pakage.json__ solo es una pizarra para __VSCode__ que nos proporciona para que pueda leer y ejecutar diversas acciones de nuestra extensión. Para poder registrar los comandos se crea una sección llamado contributes, dentro de este pueden ir diferentes acciones de los comandos dependiendo nuestra construcción o uso de la extensión.

En caso de no haber comprendido, piensa de esta forma, el __package.json__ es solo un registro, un pizarrón o un cuaderno donde tu le dices a __VSCode__ de cierta manera las reglas y las funciones que tiene tu extensión aun que solo es una parte ya que estos registros de comandos para que funcionen se añaden en la programación así __VS__ puede saber si existe tal comando para tal acción.
### Registro de comandos
Para registrar los comandos de tu extensión es en el __pakage.json__, dentro de __command__ aquí podrás registrar los comandos. Antes de mostrar, se debe conocer, cada comando contiene sus propiedades:
* __command__
* __title__
* __category__
* __enablement__
Cada uno tiene su razón de existir, aunque los más usados son __command__ y __title__, en todas las extensiones. Aun así no esta mal revisar que hacen para poder ayudarte a entender mejor:
__command__ esta propiedad es la que usa __VSCode__, este le sirve para poder saber que hacer y que funciones tiene en cierta manera. Aquí puedes registrar el comando de forma libre.
__title__ esta propiedad es mas para el el usuario, contiene el titulo del comando que le ayudara a identificar el usuario y una forma de describir que hace.
__enablement__ sirve para mostrar o ocultar los comandos pero este es deforma global, debe agregar un valor tipo comando, dentro del código de la extensión es donde ocurre la magia para activar y mostrar o desactivar y ocultar.

No es estrictamente necesario usar la propiedad __category__ y __enablement__, pero no esta demás hablar de estos, en caso haber oído de ello o tener dudas de este.
#### Ejemplo con _enablement_
````json
"contributes": {
  "commands": [
    {
      "command": "ponch.extension.activate",
      "title": "Activar extensión",
      "category": "Ponch",
      "enablement": "!ponch.isActivated"
    },
    {
      "command": "ponch.extension.deactivate",
      "title": "Desactivar extensión",
      "category": "Ponch",
      "enablement": "ponchisActivated"
    },
    {
      "command": "ponch.notification.show",
      "title": "Mostrar notificación",
      "category": "Ponch",
      "enablement": "ponch.isActivated"
    }
  ]
}
````
Otra forma de agregar la restricción de ocultamiento es más personalizado dado que este no es global. La propiedad nueva es __when__ este solo se puede usar dentro de __menus__, para esto debes agregar la propiedad y escribir el valor personalizado o condición como __enablement__.
#### Ejemplo con _when_
````json
"contributes": {
  "commands": [
    {
      "command": "ponch.extension.activate",
      "title": "Activar extensión",
      "category": "Ponch",
      "enablement": "!ponch.isActivate"
    },
    {
      "command": "ponch.extension.deactivate",
      "title": "Desactivar extensión",
      "category": "Ponch",
      "enablement": "ponch.isActivate"
    },
    {
      "command": "ponch.message.info.modal.show",
      "title": "Mostrar mensaje informativo modal",
      "category": "Ponch",
      "enablement": "ponch.isActivate"
    },
    {
      "command": "ponch.message.info.show",
      "title": "Mostrar mensaje informativo normal",
      "category": "Ponch",
      "enablement": "ponch.isActivate"
    },
    {
      "command": "ponch.message.warning.show",
      "title": "Mostrar mensaje de advertencia",
      "category": "Ponch",
      "enablement": "ponch.isActivate"
    },
    {
      "command": "ponch.message.error.show",
      "title": "Mostrar mensaje de error",
      "category": "Ponch",
      "enablement": "ponch.isActivate"
    }
  ]
},
````
## Notificaciones de VSCode