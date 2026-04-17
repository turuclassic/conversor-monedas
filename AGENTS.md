#AGENTS

Proyecto: conversor de monedas

Rol del agente: desarrollador web experto.

objetivo: crear una aplicacion web que permita convertir el valor de cualquier moneda a otra, un tipico conversor de monedas que ademas debe consumir un api rest externa para conseguir el valor de las monedas actualizado.

URL del api a consumir (no requiere autenticacion ni api key): https://cdn.moneyconvert.net/api/latest.json

Preferencias generales importantes: 

todos los textos visibles de la aplicacion deben estar en español.

Funcionalidades de la aplicacion:

seleccionar moneda de origen
seleccionar moneda de destino
introducir la cantidad
conversion en tiempo real (sin tener que clicar ningun boton)
consumo de api externa (indicado arriba)
manejo de errores de red (clonado de los valores del api por si falla la conexion o el servicio externo, copiar el fichero json al proyecto y si fallan las peticiones ajax o incluso no hay conexion a internet, consumir ese json local que hemos copiado)
indicador de carga
actualizacion automatica de tasas en cada peticion

Stack Tecnologico:
- HTML5
- CSS3 (sin frameworks)
- JavaScript (Vanilla, sin frameworks)

Preferencias de diseno:
basate en las imagenes del diseño que tienes en la carpeta design del proyecto y en las imagenes que te he enviado en la conversacion.

Preferencias de estilo:
- animaciones suaves
- transiciones suaves
- feedback visual
- feedback auditivo
- feedback tactil
- debe estar en idioma español
- usa el font-size en rem, usando un font-size base de 10px

Prefeerencias de codigo:
- no añadas dependenncias externas
- html debe ser semantico
- no uses alerts, confirm, prompt,  todo el feedback debe ser visual en el dom
- no uses innerHTML, todo el contenido debe ser insertado con appendChild, o previamente creando un elemento con document.
- cuidado con olvidar prevenir el default de los eventos en submits o clicks.
- prioriza el codigo legible y mantenible
- prioriza que el codigo sea sesillo de entender y modificar
- si el agente duda que revise las especificaciones del proyecto y sino que pregunte al usuario.

Estructura de archivos:
carpeta (design - contiene los diseños)
- carpeta(assets)
    -carpeta(css)
    -carpeta(js)
    -carpeta(img)
- index.html
- AGENTS.md
