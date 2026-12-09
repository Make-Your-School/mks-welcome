import { n as __exportAll } from "./chunk-f7LOQL_L.js";
import { F as openBlock, G as withCtx, _ as createTextVNode, f as createBaseVNode, g as createStaticVNode, h as createElementBlock, v as createVNode, z as resolveComponent } from "./vue.esm-bundler-CSDxXasc.js";
//#region public/mks/parts/mks-generic-Endschalter/readme.md
var readme_exports = /* @__PURE__ */ __exportAll({
	clone_url: () => clone_url,
	coverImage: () => coverImage,
	date: () => date,
	default: () => _sfc_main,
	difficulty: () => difficulty,
	embedded_example_file: () => embedded_example_file,
	excerpt: () => excerpt,
	manufacture: () => manufacture,
	material_number: () => "25",
	material_type: () => material_type,
	product_url: () => product_url,
	repo_name: () => repo_name,
	repo_part: () => repo_part,
	repo_prefix: () => "mks",
	status: () => status,
	tags: () => tags,
	title: () => title
});
var _hoisted_1 = { class: "markdown-body" };
var title = "Endschalter/Anschlag";
var date = "2018-10-01T13:43:35.000Z";
var tags = [
	"sensor",
	"taster",
	"schalter",
	"taster",
	"motor",
	"input"
];
var coverImage = "./mys_mk_25.avif";
var material_type = "sensor";
var manufacture = "generic";
var repo_name = "generic-Endschalter";
var product_url = "https://www.reichelt.de/de/de/shop/kategorie/schnappschalter_endschalter-7599";
var clone_url = "https://github.com/Make-Your-School/mks-generic-Endschalter.git";
var repo_part = "Endschalter";
var embedded_example_file = "examples/Endschalter-minimal/Endschalter-minimal.ino";
var status = "active";
var difficulty = "advanced";
var excerpt = "<h1 id=\"endschalter%2Fanschlag\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#endschalter%2Fanschlag\">Endschalter/Anschlag</a></h1>\n<p><img src=\"/mks/parts/mks-generic-Endschalter/mys_mk_25.avif\" alt=\"Endschalter/Anschlag\"></p>\n<h2 id=\"beschreibung\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#beschreibung\">Beschreibung</a></h2>\n<p>Der Endschalter funktioniert wie ein normaler Schalter und kann als Eingabe für einen Mikrocontroller verwendet werden.\nDer Schalter besitzt einen elastischen Schaltarm, der einen elektrischen Kontakt zwischen den Anschlusspins herstellt, wenn der Arm gedrückt wird.</p>\n";
var _sfc_main = {
	__name: "readme",
	setup(__props, { expose: __expose }) {
		__expose({ frontmatter: {
			"title": "Endschalter/Anschlag",
			"date": "2018-10-01T13:43:35.000Z",
			"tags": [
				"sensor",
				"taster",
				"schalter",
				"taster",
				"motor",
				"input"
			],
			"coverImage": "./mys_mk_25.avif",
			"material_number": "25",
			"material_type": "sensor",
			"manufacture": "generic",
			"repo_name": "generic-Endschalter",
			"product_url": "https://www.reichelt.de/de/de/shop/kategorie/schnappschalter_endschalter-7599",
			"clone_url": "https://github.com/Make-Your-School/mks-generic-Endschalter.git",
			"repo_prefix": "mks",
			"repo_part": "Endschalter",
			"embedded_example_file": "examples/Endschalter-minimal/Endschalter-minimal.ino",
			"status": "active",
			"difficulty": "advanced"
		} });
		return (_ctx, _cache) => {
			const _component_router_link = resolveComponent("router-link");
			const _component_MDAbbr = resolveComponent("MDAbbr");
			const _component_MDExamples = resolveComponent("MDExamples");
			return openBlock(), createElementBlock("div", _hoisted_1, [
				_cache[57] || (_cache[57] = createStaticVNode("<h1 id=\"endschalter%2Fanschlag\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#endschalter%2Fanschlag\">Endschalter/Anschlag</a></h1><p><img src=\"/mks/parts/mks-generic-Endschalter/mys_mk_25.avif\" alt=\"Endschalter/Anschlag\"></p><h2 id=\"beschreibung\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#beschreibung\">Beschreibung</a></h2><p>Der Endschalter funktioniert wie ein normaler Schalter und kann als Eingabe für einen Mikrocontroller verwendet werden. Der Schalter besitzt einen elastischen Schaltarm, der einen elektrischen Kontakt zwischen den Anschlusspins herstellt, wenn der Arm gedrückt wird.</p>", 4)),
				createBaseVNode("p", null, [
					_cache[3] || (_cache[3] = createTextVNode("Der Schalter kann an einen Arduino oder ")),
					createVNode(_component_router_link, { to: "/part/mks-Raspberry_Pi-4B/" }, {
						default: withCtx(() => _cache[0] || (_cache[0] = [createTextVNode("Raspberry Pi")])),
						_: 1
					}),
					_cache[4] || (_cache[4] = createTextVNode(" angeschlossen werden und benötigt nur einen digitalen ")),
					createVNode(_component_MDAbbr, null, {
						default: withCtx(() => _cache[1] || (_cache[1] = [createTextVNode("Pin")])),
						abbrDescription: withCtx(() => _cache[2] || (_cache[2] = [createBaseVNode("p", null, "Die Mikrocontroller besitzen kleine metallische Kontakte, an die Komponenten, Shields oder andere Platinen angeschlossen werden können. Diese Kontakte werden Pins genannt und können oft als sogenannte GPIO’s (Allzweck Ein- und Ausgabe) eingesetzt werden. Dies bedeutet, dass diese Pins direkt über die Programmierung des Mikrocontrollers angesprochen werden können und hierbei sogar bestimmt werden kann, ob dieser Pin als Eingang (beispielsweise zum Auslesen eines Sensors) oder als Ausgang (beispielsweise zur Steuerung eines Motors) genutzt werden kann. Praktisches Beispiel: Wird am Arduino eine LED an Pin 1 angeschlossen, kann im Programm direkt der Pin 1 als „An” oder „Aus” definiert werden und damit die LED an- oder ausgeschaltet werden.", -1)])),
						_: 1
					}),
					_cache[5] || (_cache[5] = createTextVNode("."))
				]),
				createBaseVNode("p", null, [
					_cache[18] || (_cache[18] = createTextVNode("Um den Schaltvorgang mit einem Mikrocontroller zu erfassen, wird ein digitaler ")),
					createVNode(_component_MDAbbr, null, {
						default: withCtx(() => _cache[6] || (_cache[6] = [createTextVNode("Pin")])),
						abbrDescription: withCtx(() => _cache[7] || (_cache[7] = [createBaseVNode("p", null, "Die Mikrocontroller besitzen kleine metallische Kontakte, an die Komponenten, Shields oder andere Platinen angeschlossen werden können. Diese Kontakte werden Pins genannt und können oft als sogenannte GPIO’s (Allzweck Ein- und Ausgabe) eingesetzt werden. Dies bedeutet, dass diese Pins direkt über die Programmierung des Mikrocontrollers angesprochen werden können und hierbei sogar bestimmt werden kann, ob dieser Pin als Eingang (beispielsweise zum Auslesen eines Sensors) oder als Ausgang (beispielsweise zur Steuerung eines Motors) genutzt werden kann. Praktisches Beispiel: Wird am Arduino eine LED an Pin 1 angeschlossen, kann im Programm direkt der Pin 1 als „An” oder „Aus” definiert werden und damit die LED an- oder ausgeschaltet werden.", -1)])),
						_: 1
					}),
					_cache[19] || (_cache[19] = createTextVNode(" des Controllers mit der einen Seite des Schalters verbunden. der zweite Anschluss mit Masse / ")),
					createVNode(_component_MDAbbr, null, {
						default: withCtx(() => _cache[8] || (_cache[8] = [createTextVNode("GND")])),
						abbrDescription: withCtx(() => _cache[9] || (_cache[9] = [createBaseVNode("h1", null, "GND", -1), createBaseVNode("p", null, "Ground = 0V", -1)])),
						_: 1
					}),
					_cache[20] || (_cache[20] = createTextVNode(". In ")),
					_cache[21] || (_cache[21] = createBaseVNode("em", null, "ruhe", -1)),
					_cache[22] || (_cache[22] = createTextVNode(" wird er ")),
					createVNode(_component_MDAbbr, null, {
						default: withCtx(() => _cache[10] || (_cache[10] = [createTextVNode("Pin")])),
						abbrDescription: withCtx(() => _cache[11] || (_cache[11] = [createBaseVNode("p", null, "Die Mikrocontroller besitzen kleine metallische Kontakte, an die Komponenten, Shields oder andere Platinen angeschlossen werden können. Diese Kontakte werden Pins genannt und können oft als sogenannte GPIO’s (Allzweck Ein- und Ausgabe) eingesetzt werden. Dies bedeutet, dass diese Pins direkt über die Programmierung des Mikrocontrollers angesprochen werden können und hierbei sogar bestimmt werden kann, ob dieser Pin als Eingang (beispielsweise zum Auslesen eines Sensors) oder als Ausgang (beispielsweise zur Steuerung eines Motors) genutzt werden kann. Praktisches Beispiel: Wird am Arduino eine LED an Pin 1 angeschlossen, kann im Programm direkt der Pin 1 als „An” oder „Aus” definiert werden und damit die LED an- oder ausgeschaltet werden.", -1)])),
						_: 1
					}),
					_cache[23] || (_cache[23] = createTextVNode(" im inneren des Controllers ")),
					createBaseVNode("em", null, [
						_cache[14] || (_cache[14] = createTextVNode("auf ")),
						createVNode(_component_MDAbbr, null, {
							default: withCtx(() => _cache[12] || (_cache[12] = [createTextVNode("VCC")])),
							abbrDescription: withCtx(() => _cache[13] || (_cache[13] = [
								createBaseVNode("h1", null, "VCC", -1),
								createBaseVNode("p", null, "Betriebsspannung", -1),
								createBaseVNode("ul", null, [createBaseVNode("li", null, "Arduino UNO 5V"), createBaseVNode("li", null, "RaspberryPi 3.3V")], -1)
							])),
							_: 1
						}),
						_cache[15] || (_cache[15] = createTextVNode(" gezogen"))
					]),
					_cache[24] || (_cache[24] = createTextVNode(" (beim Arduino +5V). Dies geschieht über einen internen zuschaltbaren hochohmigen Widerstand. ")),
					_cache[25] || (_cache[25] = createBaseVNode("code", null, "Pull-Up", -1)),
					_cache[26] || (_cache[26] = createTextVNode(" genannt. Sobald der Schalter betätigt wird, fließt ein ganz kleiner Strom zu Masse. Damit wird nun der ")),
					createVNode(_component_MDAbbr, null, {
						default: withCtx(() => _cache[16] || (_cache[16] = [createTextVNode("Pin")])),
						abbrDescription: withCtx(() => _cache[17] || (_cache[17] = [createBaseVNode("p", null, "Die Mikrocontroller besitzen kleine metallische Kontakte, an die Komponenten, Shields oder andere Platinen angeschlossen werden können. Diese Kontakte werden Pins genannt und können oft als sogenannte GPIO’s (Allzweck Ein- und Ausgabe) eingesetzt werden. Dies bedeutet, dass diese Pins direkt über die Programmierung des Mikrocontrollers angesprochen werden können und hierbei sogar bestimmt werden kann, ob dieser Pin als Eingang (beispielsweise zum Auslesen eines Sensors) oder als Ausgang (beispielsweise zur Steuerung eines Motors) genutzt werden kann. Praktisches Beispiel: Wird am Arduino eine LED an Pin 1 angeschlossen, kann im Programm direkt der Pin 1 als „An” oder „Aus” definiert werden und damit die LED an- oder ausgeschaltet werden.", -1)])),
						_: 1
					}),
					_cache[27] || (_cache[27] = createTextVNode(" des Controllers ")),
					_cache[28] || (_cache[28] = createBaseVNode("em", null, "auf Masse gezogen", -1)),
					_cache[29] || (_cache[29] = createTextVNode(". und genau diesen Unterschied kann der Controller erfassen."))
				]),
				_cache[58] || (_cache[58] = createStaticVNode("<p>Der Endschalter kommt vor allem bei Robotern oder anderen bewegten Maschinen zum Einsatz, um Kollisionen zu erkennen und zu vermeiden. Dafür wird beispielsweise ein Endschalter am Ende einer Schiene platziert, auf der ein Laufwagen läuft. Kommt der Laufwagen zu nah an das Ende der Schiene, kollidiert er mit dem Schaltarm des Endschalters und betätigt ihn somit. So wird die bevorstehende Kollision erkannt und kann vermieden werden.</p><h2 id=\"anschl%C3%BCsse\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#anschl%C3%BCsse\">Anschlüsse</a></h2><h3 id=\"eingang\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#eingang\">Eingang</a></h3><ul><li>Mechanische Betätigung</li></ul><h3 id=\"ausgang\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#ausgang\">Ausgang</a></h3><ul><li>3 Kontakte (NC-C-NO) <ul><li>C = Common (gemeinsamer Anschluss)</li><li>NC = Normal Closed (im ungedürckten zustand mit C verbunden)</li><li>NO = Normal Open (im gedürckten zustand mit C verbunden)</li></ul></li></ul><h2 id=\"kurz-datenblatt\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#kurz-datenblatt\">Kurz-Datenblatt</a></h2><ul><li>Schaltleistung: 5A 125VAC</li></ul><p><a href=\"https://asset.conrad.com/media10/add/160267/c1/-/de/000707243DS01/datenblatt-707243-hartmann-mikroschalter-mbb1-01-a-01-c-09-a-250-vac-5-a-1-x-einein-tastend-1-st.pdf\">Hersteller Datenblatt</a></p><h2 id=\"siehe-auch\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#siehe-auch\">Siehe Auch</a></h2><ul><li><ul><li></li></ul></li></ul><h2 id=\"beispiele\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#beispiele\">Beispiele</a></h2>", 12)),
				createVNode(_component_MDExamples, {
					pathRel: "./examples/",
					basePath: "public/mks/parts/mks-generic-Endschalter/examples/"
				}, {
					contentJSON: withCtx(() => _cache[30] || (_cache[30] = [createTextVNode("{ \"Endschalter-minimal\": { \"example_path\": \"public/mks/parts/mks-generic-Endschalter/examples/Endschalter-minimal\", \"example_url\": \"https://github.com/Make-Your-School/mks-generic-Endschalter/tree/main/examples/Endschalter-minimal\", \"example_path_app\": \"/mks/parts/mks-generic-Endschalter/examples/Endschalter-minimal/\", \"files\": { \"Endschalter-minimal.ino\": { \"file_url\": \"https://github.com/Make-Your-School/mks-generic-Endschalter/tree/main/examples/Endschalter-minimal/Endschalter-minimal.ino\", \"file_path\": \"public/mks/parts/mks-generic-Endschalter/examples/Endschalter-minimal/Endschalter-minimal.ino\", \"file_path_web\": \"/mks/parts/mks-generic-Endschalter/examples/Endschalter-minimal/Endschalter-minimal.ino\", \"example_path_app\": \"/mks/parts/mks-generic-Endschalter/examples/Endschalter-minimal/\", \"file_name\": \"Endschalter-minimal.ino\", \"name\": \"Endschalter-minimal.\", \"file_ext\": \"ino\", \"content\": \"// ein einfaches Beispiel für einen Endschalter.\\n// für eine Anleitung schaue in die readme.md Datei.\\n// Bauteil: mks-generic-Endschalter\\n\\n// Pin, an dem der Endschalter angeschlossen ist\\nconst int endschalterPin = 2;\\n// so lange prellt der Kontakt höchstens (in Millisekunden)\\nconst int entprellZeit = 30;\\n\\n// der Zustand beim letzten Mal. HIGH = nicht gedrückt\\nbool letzterZustand = HIGH;\\n\\nvoid setup() {\\n    delay(500);\\n    Serial.begin(115200);\\n    unsigned long startZeit = millis();\\n    while ((!Serial) && ((millis() - startZeit) < 6000)) {\\n        // warte bis der computer sich mit dem Arduino Seriell verbunden hat.\\n        // oder mache nach über 6s warten ohne Verbindung weiter.\\n        1;\\n    }\\n    delay(500);\\n    Serial.println(\\\"Endschalter-minimal.ino\\\");\\n\\n    // wir nutzen den im Arduino eingebauten Pull-up Widerstand.\\n    // dadurch ist die Logik umgedreht: LOW bedeutet gedrückt\\n    pinMode(endschalterPin, INPUT_PULLUP);\\n}\\n\\nvoid loop() {\\n    // lese den Pin: HIGH oder LOW\\n    bool neuerZustand = digitalRead(endschalterPin);\\n\\n    // hat sich der Zustand verändert?\\n    if (neuerZustand != letzterZustand) {\\n        // warte, bis der Kontakt nicht mehr hin und her springt (entprellen)\\n        delay(entprellZeit);\\n        letzterZustand = neuerZustand;\\n\\n        if (neuerZustand == LOW) {\\n            Serial.println(\\\"Endschalter wurde gerade gedrückt\\\");\\n        } else {\\n            Serial.println(\\\"Endschalter wurde wieder geöffnet\\\");\\n        }\\n    }\\n}\\n\" }, \"readme.md\": { \"file_url\": \"https://github.com/Make-Your-School/mks-generic-Endschalter/tree/main/examples/Endschalter-minimal/readme.md\", \"file_path\": \"public/mks/parts/mks-generic-Endschalter/examples/Endschalter-minimal/readme.md\", \"file_path_web\": \"/mks/parts/mks-generic-Endschalter/examples/Endschalter-minimal/readme.md\", \"example_path_app\": \"/mks/parts/mks-generic-Endschalter/examples/Endschalter-minimal/\", \"file_name\": \"readme.md\", \"name\": \"readme.\", \"file_ext\": \"md\", \"content\": \"# Endschalter\\n\\n> **Hinweis:** dieses Beispiel wurde noch nicht mit dem Endschalter getestet.\\n\\nJedes Drücken und Loslassen des Endschalters wird angezeigt.\\n\\n- verbinde den Anschluss `C` des Schalters mit GND des Arduino\\n- verbinde den Anschluss `NO` des Schalters mit Pin D2 des Arduino\\n- lade den Beispiel-Code auf den Arduino\\n- drücke den Schalter\\n\\n## Serieller Monitor\\n\\n- öffne den Seriellen Monitor\\n- stelle die Geschwindigkeit auf 115200 ein\\n- dort steht, wann der Endschalter gedrückt oder wieder geöffnet wurde\\n\" } } } }")])),
					_: 1
				}),
				_cache[59] || (_cache[59] = createBaseVNode("h2", {
					id: "anleitung",
					tabindex: "-1"
				}, [createBaseVNode("a", {
					class: "header-anchor",
					href: "#anleitung"
				}, "Anleitung")], -1)),
				createBaseVNode("ul", null, [
					createBaseVNode("li", null, [_cache[35] || (_cache[35] = createTextVNode("schließe den Endschalter wie folgt an: ")), createBaseVNode("ul", null, [createBaseVNode("li", null, [_cache[33] || (_cache[33] = createTextVNode("C an ")), createVNode(_component_MDAbbr, null, {
						default: withCtx(() => _cache[31] || (_cache[31] = [createTextVNode("GND")])),
						abbrDescription: withCtx(() => _cache[32] || (_cache[32] = [createBaseVNode("h1", null, "GND", -1), createBaseVNode("p", null, "Ground = 0V", -1)])),
						_: 1
					})]), _cache[34] || (_cache[34] = createBaseVNode("li", null, "NO an D2", -1))])]),
					createBaseVNode("li", null, [_cache[44] || (_cache[44] = createTextVNode("nehm Beispiel Code ")), createBaseVNode("ul", null, [_cache[43] || (_cache[43] = createBaseVNode("li", null, "kopiere von hier drüber in neuen leeren arduino sketch", -1)), createBaseVNode("li", null, [
						_cache[40] || (_cache[40] = createTextVNode("oder direkt über das Menü der ")),
						createVNode(_component_MDAbbr, null, {
							default: withCtx(() => _cache[36] || (_cache[36] = [createTextVNode("Arduino IDE")])),
							abbrDescription: withCtx(() => [
								_cache[38] || (_cache[38] = createBaseVNode("h1", null, "Arduino IDE", -1)),
								_cache[39] || (_cache[39] = createBaseVNode("p", null, "Die Arduino IDE ist das Programm, mit dem du Code für deinen Mikrocontroller schreibst und auf das Board lädst.", -1)),
								createBaseVNode("p", null, [createVNode(_component_router_link, { to: "/topics/ArduinoIDE" }, {
									default: withCtx(() => _cache[37] || (_cache[37] = [createTextVNode("Mehr dazu →")])),
									_: 1
								})])
							]),
							_: 1
						}),
						_cache[41] || (_cache[41] = createTextVNode(" *1: ")),
						_cache[42] || (_cache[42] = createBaseVNode("code", null, "Datei → Beispiele → MakeYourSchool → endschalter-anschlag → Endschalter-minimal", -1))
					])])]),
					_cache[45] || (_cache[45] = createBaseVNode("li", null, "Sketch Hochladen", -1)),
					_cache[46] || (_cache[46] = createBaseVNode("li", null, [createTextVNode("Das Sollte nun passieren: "), createBaseVNode("ul", null, [
						createBaseVNode("li", null, "Öffne den Serial-Monitor (Symbol ganz rechts oben in der IDE)"),
						createBaseVNode("li", null, [
							createTextVNode("Wenn du nun den Endschalter drückst sollte "),
							createBaseVNode("code", null, "Endschalter wurde gerade gedrückt!"),
							createTextVNode(" angezeigt werden.")
						]),
						createBaseVNode("li", null, [
							createTextVNode("Wenn du ihn wieder los lässt sollte "),
							createBaseVNode("code", null, "Endschalter wurde wieder geöffnet"),
							createTextVNode(" angezeigt werden.")
						])
					])], -1))
				]),
				createBaseVNode("p", null, [
					_cache[52] || (_cache[52] = createTextVNode("*1: dafür musst du einmalig die ")),
					createVNode(_component_MDAbbr, null, {
						default: withCtx(() => _cache[47] || (_cache[47] = [createTextVNode("Bibliothek")])),
						abbrDescription: withCtx(() => [
							_cache[49] || (_cache[49] = createBaseVNode("h1", null, "Bibliotheken", -1)),
							_cache[50] || (_cache[50] = createBaseVNode("p", null, "Eine Bibliothek ist fertiger Code von anderen Leuten. Du kannst ihn in deinem Programm benutzen, ohne ihn selbst zu schreiben.", -1)),
							createBaseVNode("p", null, [createVNode(_component_router_link, { to: "/topics/Bibliotheken" }, {
								default: withCtx(() => _cache[48] || (_cache[48] = [createTextVNode("Mehr dazu →")])),
								_: 1
							})])
						]),
						_: 1
					}),
					_cache[53] || (_cache[53] = createTextVNode()),
					_cache[54] || (_cache[54] = createBaseVNode("code", null, "MakeYourSchool", -1)),
					_cache[55] || (_cache[55] = createTextVNode(" installiert haben (siehe ")),
					createVNode(_component_router_link, { to: "/topics/Bibliotheken" }, {
						default: withCtx(() => _cache[51] || (_cache[51] = [createTextVNode("Bibliotheken")])),
						_: 1
					}),
					_cache[56] || (_cache[56] = createTextVNode("). Sie bringt alle Beispiele in die IDE."))
				]),
				_cache[60] || (_cache[60] = createStaticVNode("<h2 id=\"wichtige-links-f%C3%BCr-die-ersten-schritte%3A\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#wichtige-links-f%C3%BCr-die-ersten-schritte%3A\">Wichtige Links für die ersten Schritte:</a></h2><ul><li><a href=\"https://asset.conrad.com/media10/add/160267/c1/-/de/000707243DS01/datenblatt-707243-hartmann-mikroschalter-mbb1-01-a-01-c-09-a-250-vac-5-a-1-x-einein-tastend-1-st.pdf\">Datenblatt</a></li></ul><h2 id=\"projektbeispiele%3A\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#projektbeispiele%3A\">Projektbeispiele:</a></h2><ul><li><a href=\"http://hmr-video.de/slider.html\">Kameraslider mit Endschalter</a></li></ul><h2 id=\"weiterf%C3%BChrende-hintergrundinformationen%3A\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#weiterf%C3%BChrende-hintergrundinformationen%3A\">Weiterführende Hintergrundinformationen:</a></h2><ul><li><a href=\"https://de.wikipedia.org/wiki/Schalter_(Elektrotechnik)\">Schalter</a> <a href=\"https://de.wikipedia.org/wiki/Schalter_(Elektrotechnik)\">(Elektrotechnik)</a> <a href=\"https://de.wikipedia.org/wiki/Schalter_(Elektrotechnik)\">- Wikipedia Artikel</a></li><li><a href=\"https://de.wikipedia.org/wiki/Positionsschalter\">Positionsschalter - Wikipedia Artikel</a></li><li><a href=\"https://de.wikipedia.org/wiki/Allzweckeingabe/-ausgabe\">GPIO - Wikipedia Artikel</a></li></ul>", 6))
			]);
		};
	}
};
//#endregion
export { readme_exports as n, _sfc_main as t };
