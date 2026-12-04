// T: temas. s: [título, puntos[], nota opcional]. q: [pregunta, [opciones], índice correcto]
const T=[
{id:"evo",p:1,t:"Evolucionismo",pg:"Antología pp. 7-18",e:["Lewis Henry Morgan (EE. UU.)","Edward B. Tylor (Inglaterra)","Herbert Spencer","James Frazer"],s:[
["Teoría en general",["Corriente de finales del siglo XIX: los primeros antropólogos.","Recibe influencia de la Ilustración y del positivismo de Spencer. La idea de evolución ya circulaba antes de Darwin (1859).","Explica las diferencias entre pueblos como etapas distintas de un mismo proceso."]],
["Postulados",["Unidad psíquica y biológica: una sola especie con las mismas capacidades mentales.","La diversidad refleja fases de evolución: salvajismo, barbarie y civilización.","Evolución unilineal: todos siguen el mismo camino, a distinta velocidad.","Cada grupo inventa por sí mismo sus técnicas e ideas (invención independiente).","Se avanza de lo simple a lo complejo y de lo homogéneo a lo heterogéneo."]],
["Fases de Morgan (Ancient Society, 1877)",["Salvajismo: recolección; luego fuego y pesca; luego arco y flecha.","Barbarie: cerámica; luego domesticación y agricultura; luego hierro.","Civilización: escritura.","Familia: consanguínea, punalúa, sindiásmica, patriarcal y monógama."]],
["Tylor",["Primitive Culture (1871): cultura es el todo complejo de conocimientos, creencias, arte, moral, leyes, costumbres y hábitos adquiridos como miembro de la sociedad.","La religión evoluciona: animismo, politeísmo, monoteísmo."]],
["Críticas",["Etnocentrismo: pone a Europa en la cima.","Justificó ideológicamente la expansión colonial.","Casi no explicaba los contactos y préstamos entre pueblos."]]],
q:[["¿Cuál es el orden de las fases de Morgan?",["Barbarie, salvajismo, civilización","Salvajismo, barbarie, civilización","Civilización, barbarie, salvajismo"],1],["Evolución unilineal significa que…",["cada cultura tiene su propio camino","todos recorren el mismo camino","no hay cambio"],1],["¿Qué marca el inicio de la civilización para Morgan?",["La escritura","El hierro","El fuego"],0],["¿Quién escribió Primitive Culture?",["Morgan","Boas","Tylor"],2]]},
{id:"par",p:1,t:"Particularismo histórico",pg:"Antología pp. 18-22",e:["Franz Boas (1858-1942)","Alumnos: Margaret Mead, Ruth Benedict, Sapir, Lowie, Kroeber, Herskovits"],s:[
["Teoría en general",["Surge en EE. UU. en las primeras dos décadas del siglo XX.","Pasa de estudiar la Cultura (en singular) a las culturas (en plural), cada una con su historia.","Critica al evolucionismo y al difusionismo."]],
["Postulados",["Singularidad histórica: cada cultura se comprende en sus propios términos.","Cada cultura es una totalidad; no se estudian elementos aislados.","Raza, lengua y cultura no se corresponden entre sí.","Relativismo cultural: no hay culturas superiores, sino diferentes."]],
["Método",["Trabajo de campo intensivo, relatos y biografías de informantes clave.","Comparar solo dentro de un área cultural (zona con similitud relativa)."]],
["Aportes de Boas",["Fundó el primer departamento universitario de antropología de EE. UU. (Columbia).","Modelo de las cuatro ramas: arqueología, lingüística, antropología física y cultural.","Combatió el racismo científico."]],
["Críticas",["Demasiado énfasis en lo subjetivo (culturalismo).","Empirismo: renuncia a teorías generales."]]],
q:[["¿Quién es la figura principal?",["Franz Boas","Malinowski","Lévi-Strauss"],0],["Según Boas, raza, lengua y cultura…",["van siempre juntas","no se corresponden necesariamente","son lo mismo"],1],["Un postulado central es…",["la trayectoria unilineal","el relativismo cultural","los pares opuestos"],1]]},
{id:"fun",p:1,t:"Funcionalismo",pg:"Antología pp. 22-27",e:["Bronislaw Malinowski (1884-1942)","A. R. Radcliffe-Brown (1881-1955)","Alumnos: Evans-Pritchard, Raymond Firth, Edmund Leach"],s:[
["Teoría en general",["Domina la antropología británica de fines de 1920 a la década de 1960.","Estudia el presente: cómo se relacionan las partes de una sociedad y qué función cumplen.","Rechaza la «historia conjetural» de evolucionistas y difusionistas."]],
["Postulados",["Totalidad integral: las partes están interrelacionadas.","Universalidad funcional: los componentes existen porque cumplen una función.","Unidad funcional: las partes mantienen el equilibrio y la reproducción del sistema.","Analogía organicista: la sociedad se estudia como un organismo."]],
["Malinowski: necesidades",["La cultura es la respuesta organizada para satisfacer necesidades.","Básicas: nutrición, reproducción, cuidados corporales, seguridad, relajación, movimiento y crecimiento.","Las instituciones existen para satisfacerlas.","Trabajo de campo en las islas Trobriand; Los argonautas del Pacífico occidental (1922)."]],
["Radcliffe-Brown: estructura",["Función es la contribución de una actividad a la continuidad de la estructura social.","Habla de condiciones necesarias de existencia, no de necesidades.","Su funcionalismo estructural se acerca más al estructuralismo."]]],
q:[["Para Malinowski, la cultura sirve para…",["satisfacer necesidades","clasificar razas","avanzar de etapa"],0],["¿Quién relaciona la función con la estructura social?",["Boas","Radcliffe-Brown","Morgan"],1],["El funcionalismo se centra en…",["el origen histórico","el presente de las sociedades","los fósiles"],1]]},
{id:"est",p:1,t:"Estructuralismo",pg:"Antología pp. 28-30",e:["Claude Lévi-Strauss (1908-2009)","Influencias: Roman Jakobson (lingüística), Mauss, Boas, Marx, Freud"],s:[
["Teoría en general",["La mente humana tiene una estructura inconsciente que ordena el mundo.","Aplica las leyes de la lingüística a la antropología.","La cultura es un sistema de comunicación simbólica."]],
["Postulados",["La mente ordena en pares opuestos (por ejemplo, naturaleza/cultura).","Ese pensamiento es universal y simbólico: unidad psíquica del ser humano.","Hay leyes que regulan los lugares e intercambios dentro del grupo."]],
["Parentesco y mitos",["Teoría de la alianza: el matrimonio es un intercambio que crea solidaridad (en su planteamiento, intercambio de mujeres).","El tabú del incesto une naturaleza y cultura.","Analiza los mitos para revelar sistemas de pensamiento.","Obra: Las estructuras elementales del parentesco."]]],
q:[["Según Lévi-Strauss, la mente ordena el mundo mediante…",["etapas","pares opuestos","necesidades"],1],["¿Qué disciplina tomó como modelo?",["Lingüística","Economía","Geología"],0],["El tabú del incesto representa…",["la unión de naturaleza y cultura","un rito de paso","un rasgo particular"],0]]},
{id:"ras",p:1,t:"Tipos de rasgos",pg:"Antología pp. 47-48",e:[],s:[
["Universal",["Existe en todas las culturas.","Ejemplos: vida en grupos y en familia, compartir alimentos, tabú del incesto, exogamia, largo periodo de dependencia infantil."]],
["Particular",["Rasgo único, limitado a un lugar, cultura o sociedad.","Ejemplo: un platillo regional. Con el préstamo cultural cada vez son menos."]],
["Generalidad (intermedio)",["Existe en muchas culturas, pero no en todas.","Puede surgir por préstamo, herencia común, dominación o invención independiente.","Ejemplo: la familia nuclear."]]],
q:[["El tabú del incesto es un rasgo…",["particular","universal","inexistente"],1],["La familia nuclear es…",["una generalidad","un universal","una particularidad"],0]]},
{id:"cam",p:1,t:"Difusión y cambio cultural",pg:"Antología pp. 52-53",e:[],s:[
["Difusión",["Préstamo de rasgos entre culturas.","Directa: las culturas comercian, se casan entre sí o hacen la guerra.","Forzada: una cultura somete a otra e impone sus costumbres.","Indirecta: va de A a C por medio de B, sin contacto entre A y C.","Transnacional: se debe a los medios de comunicación y las tecnologías de la información."]],
["Aculturación",["Intercambio de rasgos por contacto continuo y de primera mano.","Los grupos cambian, pero siguen siendo distintos.","Ejemplo: lenguas pidgin."]],
["Invención independiente",["Pueblos distintos llegan por su cuenta a soluciones parecidas.","Ejemplo: agricultura en Medio Oriente y en México."]]],
q:[["Un producto llega de A a C a través de B. Es difusión…",["directa","indirecta","forzada"],1],["La agricultura en México y Medio Oriente es ejemplo de…",["invención independiente","aculturación","difusión forzada"],0],["La aculturación requiere…",["contacto continuo de primera mano","ningún contacto","solo televisión"],0]]},
{id:"etn",p:1,t:"Etnografía",pg:"Antología: glosario y pp. 22-24",e:["Bronislaw Malinowski (etnografía moderna)"],s:[
["Concepto",["Trabajo de campo en un escenario cultural particular (glosario).","Se distingue de la etnología, que estudia diferencias y similitudes socioculturales.","Con Malinowski en las Trobriand se identifica el inicio del trabajo de campo etnográfico moderno."]]],
q:[["La etnografía es…",["trabajo de campo en una cultura particular","medir cráneos","estudiar fósiles"],0]]},
{id:"enc",p:1,t:"Enculturación",pg:"Antología pp. 40-41",e:[],s:[
["Proceso",["Es el proceso por el que una persona aprende su cultura y se transmite entre generaciones.","Directo: se enseña (decir «gracias»).","Por observación.","Inconsciente: por ejemplo, la distancia al hablar.","Unifica a las personas al darles experiencias comunes."]]],
q:[["La enculturación es…",["aprender la propia cultura","imponer una cultura a otra","un rasgo genético"],0]]},
{id:"rel",p:2,t:"Etnocentrismo y relativismo cultural",pg:"Antología pp. 50-51",e:["Relativismo como postulado: Franz Boas"],s:[
["Etnocentrismo",["Considerar superior la cultura propia y juzgar a otras con sus estándares."]],
["Relativismo cultural",["El comportamiento se evalúa dentro del contexto de su cultura.","En antropología es una postura de método para comprender; no impide hacer juicios morales."]],
["Límite: derechos humanos",["Los derechos humanos están por encima de países, culturas y religiones.","Ejemplo de conflicto: la mutilación genital femenina."]]],
q:[["Juzgar otra cultura con los valores propios es…",["relativismo","etnocentrismo","enculturación"],1],["El relativismo cultural en antropología…",["obliga a aprobar todo","busca entender y permite juzgar moralmente","niega la cultura"],1]]},
{id:"rac",p:2,t:"Racismo y las tres mentiras",pg:"Antología pp. 94-103",e:["Eugenia Iturriaga (racismo)","Juárez Huet y Vergara (tres mentiras)"],s:[
["Concepto de racismo",["Ideología que postula que existen razas y que unas personas son mejores que otras.","Liga la apariencia física con la cultura, la moral y la inteligencia.","Es una relación de poder: jerarquiza, domina y justifica desigualdades.","Se aprende, así que se puede desaprender. En México suele negarse con el discurso del mestizaje."]],
["Mentira 1 y su verdad",["Mentira: los humanos se dividen naturalmente en razas.","Verdad: el concepto biológico de raza no aplica; somos una especie, Homo sapiens. Hay variación biológica."]],
["Mentira 2 y su verdad",["Mentira: el ADN es un programa rígido que construye el fenotipo.","Verdad: plasticidad fenotípica; si cambia el ambiente, cambian formas y funciones del cuerpo."]],
["Mentira 3 y su verdad",["Mentira: las variaciones corporales determinan capacidades y personalidad.","Verdad: son creencias obsoletas, falsas para la ciencia."]],
["Propuesta",["Hablar de variación biocultural humana en vez de razas."]]],
q:[["La plasticidad fenotípica indica que…",["el cuerpo cambia según el ambiente","el ADN es rígido","hay tres razas"],0],["En lugar de «razas» se propone hablar de…",["variación biocultural humana","castas","linajes"],0]]},
{id:"edo",p:2,t:"Estado y sus sistemas",pg:"Antología pp. 116-118",e:[],s:[
["Concepto",["Unidad política autónoma con clases sociales y un gobierno formal basado en leyes."]],
["Control poblacional",["Fronteras, categorías de ciudadanía y censos."]],["Judicial",["Leyes, procedimientos legales y jueces."]],["Control y vigilancia",["Fuerzas militares y policiales permanentes."]],["Fiscal",["Sistema de impuestos que sostiene al gobierno."]]],
q:[["Los censos pertenecen al sistema…",["fiscal","de control poblacional","judicial"],1],["Los impuestos son del sistema…",["fiscal","judicial","de vigilancia"],0]]},
{id:"web",p:2,t:"Estratificación social (Weber)",pg:"Antología p. 115",e:["Max Weber"],s:[
["Concepto",["Creación de clases o estratos con acceso desigual; característica clave del Estado."]],
["Tres dimensiones",["Riqueza: estatus económico.","Poder: estatus político; capacidad de imponer la voluntad.","Prestigio: estatus social; estima y respeto."]]],
q:[["El prestigio corresponde al estatus…",["económico","social","político"],1]]},
{id:"fou",p:2,t:"Control social (Foucault)",pg:"Antología p. 119 + complemento",e:["Michel Foucault"],s:[
["Lo que dice la antología",["Control social: mantener las normas y regular los conflictos.","Es más efectivo dominar las mentes que los cuerpos: persuasión, monitoreo y vigilancia.","El aislamiento de presos ayuda a someterlos a la autoridad."]],
["Panóptico",["Diseño de cárcel ideado por Jeremy Bentham: una torre central desde donde se puede ver cada celda sin que el preso sepa si lo miran.","Foucault lo usa como modelo de poder: quien se siente vigilado se controla solo."],"COMPLEMENTO: no está en la antología. Compáralo con tus apuntes de clase."],
["Instituciones reguladoras",["Cárcel, escuela, hospital, cuartel y fábrica disciplinan mediante horarios, vigilancia, exámenes y normas."],"COMPLEMENTO: no está en la antología. Compáralo con tus apuntes de clase."]],
q:[["En el panóptico, el preso…",["sabe cuándo lo miran","no sabe si lo miran y se autocontrola","nunca es visible"],1]]},
{id:"reli",p:2,t:"Religión, magia y ritos",pg:"Antología pp. 127-132 y glosario",e:["A. F. C. Wallace","Tylor (animismo)","Durkheim","Victor Turner","Malinowski (magia)"],s:[
["Concepto de religión",["Wallace: creencias y rituales sobre seres, poderes y fuerzas sobrenaturales.","Es un universal cultural."]],
["Funciones",["Explicar (sueños, muerte, éxito o fracaso).","Reducir ansiedad, dar control y consuelo.","Unir al grupo (solidaridad); también puede dividir."]],
["Magia y sus tipos",["Técnicas sobrenaturales para lograr metas específicas.","Imitativa: produce el efecto imitándolo (muñeco con alfileres).","Contagiosa: actúa sobre algo que estuvo en contacto con la persona (cabello, uñas)."]],
["Rituales",["Formales, repetitivos y estereotipados; en lugares y momentos determinados.","Son actos sociales que transmiten valores."]],
["Ritos de paso",["Marcan el cambio de una etapa, lugar o estatus a otro.","Fases: separación, liminalidad e incorporación.","Communitas: intenso sentimiento de solidaridad."]],
["Sincretismo",["Combinaciones culturales, sobre todo religiosas, que surgen de la aculturación (glosario).","Ejemplo: el Día de Muertos mezcla tradiciones indígenas y católicas."],"El ejemplo es complemento; agrega el de tu clase."]],
q:[["Clavar alfileres en un muñeco es magia…",["contagiosa","imitativa","ninguna"],1],["Las fases del rito de paso son…",["separación, liminalidad, incorporación","salvajismo, barbarie, civilización","inicio, nudo, final"],0],["El sincretismo surge de…",["la aculturación","el aislamiento","la genética"],0]]},
{id:"fam",p:2,t:"11 tipos de familias en México",pg:"Antología pp. 156-161",e:["Heriberto López Romo (artículo)"],s:[
["Tradicionales (50 %): papá, mamá e hijos",["1. Papá, mamá y niños (menores de 12): 26 %.","2. Papá, mamá y jóvenes: 15 %.","3. Extensa, con otra generación: 10 %."]],
["En transición (42 %): falta una figura tradicional",["4. Mamá sola con hijos: 17 %.","5. Pareja joven sin hijos: 5 %.","6. Nido vacío, pareja mayor sin hijos en casa: 6 %.","7. Unipersonal: 11 %.","8. Co-residentes, sin relación de pareja: 4 %."]],
["Emergentes (7 %): crecen desde el nuevo milenio",["9. Papá solo con hijos: casi 3 %.","10. Pareja del mismo sexo: casi 1 %.","11. Reconstituida («los tuyos, los míos y los nuestros»): 4 %."]]],
q:[["Una familia con abuelos en casa es…",["extensa","reconstituida","nido vacío"],0],["Amigos que comparten casa son…",["unipersonal","co-residentes","extensa"],1],["La familia reconstituida es de tipo…",["tradicional","en transición","emergente"],2]]},
{id:"gen",p:2,t:"Sexo, género y patriarcado",pg:"Antología pp. 163-171",e:["Kate Millett (patriarcado)","M. Oliván (división sexual del trabajo)"],s:[
["Sexo",["Características biológicas determinadas desde el nacimiento."]],
["Género",["Hábitos, roles y costumbres que se aprenden; es una construcción cultural."]],
["Diferencia",["El sexo es biológico; el género es cultural y aprendido."]],
["Estereotipo de género",["Creencias sobre cómo deben ser las personas según su sexo.","Ejemplos: rosa/celeste; se exige fortaleza a ellos y delicadeza a ellas.","Limita las opciones de las personas."]],
["Patriarcado",["Dominación masculina y relaciones de poder de los hombres sobre las mujeres.","Se sustenta en la división desigual del trabajo por sexo."]]],
q:[["El género es…",["biológico","una construcción cultural","igual al sexo"],1],["El patriarcado es…",["dominación masculina","gobierno de las mujeres","un rito"],0]]}
];
// R: [temaA, nombreA, temaB, nombreB, tipo, similitudes, diferencias]
// tipo: m = van de la mano, c = parecidos (no iguales), o = opuestos, n = no confundir / planos distintos
const R=[
["evo","Evolucionismo","par","Particularismo","o","Ambos estudian la diversidad cultural y consideran a la humanidad una sola especie.","Uno propone un camino único con etapas superiores; el otro, historias propias sin jerarquías."],
["evo","Evolucionismo","fun","Funcionalismo","o","Ambos usan ideas tomadas de la biología (evolución y organismo).","El evolucionismo busca etapas en el tiempo; el funcionalismo estudia el funcionamiento en el presente."],
["evo","Evolucionismo","est","Estructuralismo","c","Ambos defienden la unidad psíquica del ser humano.","Uno explica diferencias por etapas; el otro busca estructuras mentales universales."],
["par","Particularismo","fun","Funcionalismo","c","Critican al evolucionismo, ven la cultura como totalidad y valoran el trabajo de campo.","El particularismo reconstruye la historia; el funcionalismo la deja de lado y estudia el presente."],
["par","Particularismo","est","Estructuralismo","c","Boas influyó en Lévi-Strauss.","Boas destaca lo particular de cada cultura; Lévi-Strauss, lo universal de la mente."],
["fun","Funcionalismo","est","Estructuralismo","c","Ven las partes como un sistema relacionado; Radcliffe-Brown se acerca al estructuralismo.","La estructura de Radcliffe-Brown son relaciones sociales; la de Lévi-Strauss, mental e inconsciente."],
["ras","Universal","ras","Particular","o","Los dos clasifican rasgos según su distribución.","Universal: en todas las culturas. Particular: en una sola."],
["cam","Difusión","cam","Invención independiente","o","Ambas explican por qué culturas distintas tienen rasgos parecidos.","Difusión: hay préstamo. Invención: cada una lo crea sin préstamo."],
["cam","Difusión","cam","Aculturación","c","Las dos son mecanismos de cambio por contacto.","La difusión puede ser indirecta; la aculturación exige contacto continuo y directo."],
["cam","Aculturación","enc","Enculturación","n","Las dos implican adquirir cultura.","Enculturación: aprendes la tuya. Aculturación: intercambio con otro grupo."],
["cam","Aculturación","reli","Sincretismo","m","El sincretismo es resultado de la aculturación.","La aculturación es el proceso; el sincretismo, una mezcla que resulta."],
["rel","Etnocentrismo","rel","Relativismo cultural","o","Son dos formas de mirar otra cultura.","Uno juzga desde la propia; el otro entiende desde el contexto ajeno."],
["rel","Etnocentrismo","evo","Evolucionismo","m","El particularismo critica al evolucionismo por etnocéntrico.","Uno es una actitud; el otro, una corriente teórica."],
["rel","Relativismo","par","Particularismo","m","El relativismo es postulado central de Boas.","El particularismo es toda una escuela; el relativismo, una parte."],
["rel","Etnocentrismo","rac","Racismo","c","Ambos colocan a un grupo como superior.","El etnocentrismo juzga la cultura; el racismo atribuye la superioridad al cuerpo o «raza»."],
["etn","Etnografía","fun","Funcionalismo","m","Malinowski une ambos temas.","La etnografía es un método; el funcionalismo, una teoría."],
["edo","Estado","web","Estratificación","m","La estratificación es característica clave del Estado.","El Estado es la organización política; la estratificación, la desigualdad entre estratos."],
["edo","Control y vigilancia","fou","Control social","m","Ambos buscan mantener el orden.","El primero usa fuerzas formales; el control social incluye normas interiorizadas."],
["reli","Magia","reli","Religión","c","Tratan con lo sobrenatural y reducen la ansiedad.","La magia persigue metas concretas; la religión da sentido y apoyo ante las crisis de la vida (Malinowski)."],
["reli","Ritual","reli","Rito de paso","m","El rito de paso es un tipo de ritual.","No todo ritual marca un cambio de estatus."],
["gen","Sexo","gen","Género","n","Ambos se usan para hablar de hombres y mujeres.","Sexo: biológico. Género: aprendido."],
["gen","Estereotipo de género","gen","Patriarcado","m","Los estereotipos refuerzan la desigualdad.","El estereotipo es una creencia; el patriarcado, un sistema de poder."],
["gen","Estereotipo de género","rac","Racismo","c","Atribuyen capacidades según rasgos del cuerpo y se aprenden.","Uno parte del sexo; el otro, de la supuesta raza."],
["fam","Familia extensa","ras","Familia nuclear","n","Las dos son grupos de parentesco.","La nuclear es de padres e hijos; la extensa suma otra generación."],
["web","Estratificación (Weber)","evo","Fases de Morgan","n","Las dos ordenan en niveles.","Weber compara grupos dentro de una sociedad; Morgan compara sociedades. No conviene mezclarlas."]
];
