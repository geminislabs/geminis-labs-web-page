// GENERADO AUTOMÁTICAMENTE — NO EDITAR A MANO.
//
// Fuente: 02 NEXUS/01 Aviso de privacidad NEXUS v1.5.docx
// Paquete jurídico de Geminis Labs Latam (repo privado geminislabs-legal).
// sha256 de la fuente: 95526a34462f5496f65bd67edbf8f4b24b8ebb0735d0d9950e9a014488a5ad3d
//
// Cualquier cambio se hace en el .docx (lo revisa el despacho) y se vuelve a
// generar con scripts/generar.py. Editar aquí hace que la página publicada y el
// documento revisado digan cosas distintas.

export const doc = {
	"slug": "nexus-privacidad",
	"titulo": "Aviso de Privacidad de NEXUS",
	"subtitulo": "NEXUS · Plataforma de monitoreo y gestión de flotas",
	"descripcion": "Aviso de Privacidad Integral de NEXUS, la plataforma de monitoreo y gestión de flotas de Geminis Labs Latam.",
	"version": "1.5",
	"actualizado": "25 de agosto de 2026",
	"intro": [],
	"secciones": [
		{
			"id": "responsable",
			"num": "01",
			"titulo": "Responsable",
			"blocks": [
				{
					"t": "p",
					"text": "Geminis Labs Latam, S.A.P.I de C.V., en adelante “Geminis Labs Latam” y/o “GLL”, con RFC GLL2608048D4 y domicilio en Calle Rigel número 85, Colonia Real Solare, C.P. 76246, El Marqués, Querétaro, México, es responsable de los datos personales de representantes, administradores y usuarios con cuenta en NEXUS."
				},
				{
					"t": "p",
					"text": "Respecto de la información que un cliente incorpora o genera en NEXUS para el monitoreo de sus unidades, incluyendo geolocalización, telemetría, vehículos y, en su caso, identificación de conductores, el cliente actúa como responsable y Geminis Labs Latam como persona encargada. El cliente determina las finalidades y el alcance del tratamiento y Geminis Labs Latam lo realiza conforme a sus instrucciones documentadas."
				}
			]
		},
		{
			"id": "finalidades",
			"num": "02",
			"titulo": "Finalidades",
			"blocks": [
				{
					"t": "p",
					"text": "Como responsable, Geminis Labs Latam trata los datos para alta y administración de cuentas; autenticación y control de acceso; asignación de roles y permisos; soporte; facturación y cobranza; seguridad, auditoría y prevención de fraude; envío de alertas y notificaciones; cumplimiento legal; y atención de derechos en materia de datos personales."
				},
				{
					"t": "p",
					"text": "Como persona encargada, Geminis Labs Latam trata la información de unidades y conductores únicamente para prestar las funciones contratadas por el cliente, tales como recepción y almacenamiento de telemetría, visualización cartográfica, histórico, recorridos, geocercas, eventos, alertas, reportes e integraciones."
				},
				{
					"t": "p",
					"text": "Las comunicaciones informativas, encuestas o invitaciones que no sean necesarias para la relación pueden ser rechazadas mediante los mecanismos indicados en el apartado de Derechos ARCO."
				}
			]
		},
		{
			"id": "datos-personales",
			"num": "03",
			"titulo": "Datos personales",
			"blocks": [
				{
					"t": "p",
					"text": "Como responsable, GLL podrá tratar los siguientes datos personales:"
				},
				{
					"t": "ul",
					"items": [
						"Nombre y datos de contacto, incluyendo correo electrónico y teléfono cuando resulte aplicable.",
						"Empresa u organización, cargo, rol, espacio de trabajo y permisos asignados.",
						"Credenciales protegidas, tokens de sesión y datos de autenticación.",
						"Dirección IP, navegador, sistema operativo, identificadores técnicos y datos del dispositivo.",
						"Registros de acceso, actividad y auditoría.",
						"Token o identificador de notificaciones push.",
						"Datos fiscales y de facturación.",
						"Referencias tokenizadas del medio de pago, últimos dígitos, marca y vencimiento cuando resulte aplicable."
					]
				},
				{
					"t": "p",
					"text": "Como persona encargada y conforme a las instrucciones documentadas del cliente, GLL podrá tratar en NEXUS:"
				},
				{
					"t": "ul",
					"items": [
						"Identificación de unidades, placas, VIN e identificadores de dispositivos telemáticos.",
						"Latitud, longitud y demás datos de geolocalización.",
						"Velocidad, rumbo, estado de encendido, odómetro, batería, calidad de señal, fecha y hora de comunicación.",
						"Recorridos, eventos, geocercas, alertas y registros de telemetría.",
						"Identificación del conductor cuando el cliente decida incorporarla."
					]
				},
				{
					"t": "p",
					"text": "NEXUS no solicita datos personales sensibles como parte ordinaria de su funcionamiento. La geolocalización recibe controles reforzados por su capacidad de revelar patrones de desplazamiento."
				}
			]
		},
		{
			"id": "proveedores",
			"num": "04",
			"titulo": "Proveedores",
			"blocks": [
				{
					"t": "p",
					"text": "La infraestructura principal de NEXUS se aloja en Amazon Web Services, Estados Unidos de América, región us-east-1, Virginia. Geminis Labs Latam utiliza AWS EC2 para cómputo, AWS S3 para respaldos, AWS SES para correo transaccional y Amazon Web Services —servicio de infraestructura para administración y despacho de notificaciones push—. Stripe procesa pagos. Google Maps Platform presta cartografía. Google Firebase Cloud Messaging y Apple Push Notification service se utilizan exclusivamente para entregar notificaciones a las aplicaciones móviles."
				},
				{
					"t": "p",
					"text": "Google Maps puede recibir la dirección IP y datos técnicos al cargar un mapa. Google Fonts no se utiliza. Firebase Analytics no se utiliza y en iOS la analítica se encuentra desactivada."
				},
				{
					"t": "p",
					"text": "En las notificaciones push se transmite únicamente el token o identificador del dispositivo, el título de la alerta y el nombre o alias de la unidad. No se transmiten coordenadas, número de serie del GPS, nombre, correo electrónico ni teléfono de la persona titular."
				}
			]
		},
		{
			"id": "conservacion",
			"num": "05",
			"titulo": "Conservación",
			"blocks": [
				{
					"t": "p",
					"text": "La geolocalización y telemetría en crudo se conservan durante tres meses. Los datos de cuenta y perfil pueden conservarse durante la relación y hasta tres meses después; las métricas vinculadas a dispositivo y los registros de acceso y auditoría, hasta doce meses; y la documentación fiscal y los registros necesarios para acreditar el cumplimiento de obligaciones legales, durante los plazos aplicables. Cuando el cliente instruya por escrito un plazo distinto respecto de datos tratados por su cuenta, se atenderá conforme al convenio de tratamiento de datos personales y a las obligaciones legales aplicables."
				}
			]
		},
		{
			"id": "derechos-arco",
			"num": "06",
			"titulo": "Derechos ARCO",
			"blocks": [
				{
					"t": "p",
					"text": "Las solicitudes relacionadas con datos respecto de los cuales Geminis Labs Latam actúa como responsable pueden presentarse en privacidad@geminislabs.com. Se deberá acreditar identidad y, en su caso, representación, e indicar el derecho o solicitud, los datos relacionados y los elementos que faciliten su localización."
				},
				{
					"t": "p",
					"text": "Geminis Labs Latam comunicará la determinación dentro de un máximo de veinte días hábiles y, si procede, la hará efectiva dentro de los quince días hábiles siguientes, sin perjuicio de la ampliación legalmente permitida. Las solicitudes relacionadas con tratamientos en los que el cliente sea responsable deberán dirigirse al cliente; Geminis Labs Latam prestará la asistencia técnica que corresponda."
				}
			]
		},
		{
			"id": "monitoreo",
			"num": "07",
			"titulo": "Monitoreo",
			"blocks": [
				{
					"t": "p",
					"text": "El cliente es responsable de informar a las personas afectadas por el monitoreo, contar con la base jurídica o consentimiento exigible, limitar el tratamiento a finalidades legítimas y proporcionales y atender los derechos ARCO. El monitoreo no deberá utilizarse para acoso, violencia, persecución, vigilancia ilícita o cualquier finalidad contraria a derecho."
				},
				{
					"t": "p",
					"text": "Los enlaces temporales para compartir ubicación deben dirigirse únicamente a destinatarios autorizados. El usuario que los genera es responsable de contar con base legítima para su divulgación y de revocarlos cuando dejen de ser necesarios."
				}
			]
		},
		{
			"id": "cambios",
			"num": "08",
			"titulo": "Cambios",
			"blocks": [
				{
					"t": "p",
					"text": "La versión vigente se publicará en los medios de NEXUS o en el sitio de Geminis Labs Latam. Los cambios sustanciales se comunicarán por correo electrónico, dentro de la plataforma u otro medio disponible."
				},
				{
					"t": "p",
					"text": "Asuntos de privacidad: privacidad@geminislabs.com."
				},
				{
					"t": "p",
					"text": "Última actualización: 25 de agosto de 2026."
				}
			]
		}
	]
};
