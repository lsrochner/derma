export default {
  "start": "2011:2156",
  "screens": {
    "2011:2156": {
      "name": "01 · Patientenzuordnung prüfen",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Zur Startseite",
          "x": 1255,
          "y": 56,
          "w": 145,
          "h": 34,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2018:432",
              null
            ]
          ]
        },
        {
          "label": "Bestätigen und zur Aufnahme",
          "x": 717,
          "y": 603,
          "w": 303,
          "h": 44,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1107",
              null
            ]
          ]
        },
        {
          "label": "Andere Person suchen",
          "x": 420,
          "y": 603,
          "w": 232,
          "h": 44,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2018:432",
              null
            ]
          ]
        }
      ]
    },
    "2018:433": {
      "name": "Login · DermaKI",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Anmelden",
          "x": 478,
          "y": 580,
          "w": 484,
          "h": 44,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2018:432",
              null
            ]
          ]
        }
      ]
    },
    "2018:432": {
      "name": "Startseite · DermaKI",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Auswählen",
          "x": 702,
          "y": 387,
          "w": 140,
          "h": 44,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:2156",
              null
            ]
          ]
        },
        {
          "label": "Person auswählen",
          "x": 937,
          "y": 242,
          "w": 220,
          "h": 44,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:2156",
              null
            ]
          ]
        }
      ]
    },
    "2011:1107": {
      "name": "01 · Aufnahme hochladen",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Zur Startseite",
          "x": 1255,
          "y": 56,
          "w": 145,
          "h": 34,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2018:432",
              null
            ]
          ]
        },
        {
          "label": "Beispielaufnahme laden",
          "x": 624,
          "y": 499,
          "w": 192,
          "h": 44,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:570",
              null
            ]
          ]
        }
      ]
    },
    "2014:570": {
      "name": "01 · Dateiauswahl · Screenshot einsetzen",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Zur Startseite",
          "x": 1255,
          "y": 56,
          "w": 145,
          "h": 34,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2018:432",
              null
            ]
          ]
        },
        {
          "label": "Beispielaufnahme laden",
          "x": 624,
          "y": 499,
          "w": 192,
          "h": 44,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1137",
              null
            ]
          ]
        },
        {
          "label": "Screenshot · macOS-Dateiauswahl",
          "x": 310,
          "y": 173,
          "w": 820,
          "h": 510,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1137",
              null
            ]
          ]
        },
        {
          "label": "Beispiel öffnen",
          "x": 1007,
          "y": 613,
          "w": 99,
          "h": 25,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1137",
              null
            ]
          ]
        },
        {
          "label": "Abbrechen",
          "x": 901,
          "y": 613,
          "w": 92,
          "h": 25,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1107",
              null
            ]
          ]
        }
      ]
    },
    "2011:1137": {
      "name": "01 · Aufnahme prüfen",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Zur Startseite",
          "x": 1255,
          "y": 56,
          "w": 145,
          "h": 34,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2018:432",
              null
            ]
          ]
        },
        {
          "label": "Foto ersetzen",
          "x": 908,
          "y": 813,
          "w": 166,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1107",
              null
            ]
          ]
        },
        {
          "label": "Weiter zur Körperkarte",
          "x": 1090,
          "y": 813,
          "w": 238,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1169",
              null
            ]
          ]
        }
      ]
    },
    "2011:1169": {
      "name": "02 · Körperstelle markieren",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Zur Startseite",
          "x": 1255,
          "y": 56,
          "w": 145,
          "h": 34,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2018:432",
              null
            ]
          ]
        },
        {
          "label": "Stelle vorne markieren",
          "x": 136,
          "y": 275,
          "w": 374,
          "h": 441,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1216",
              null
            ]
          ]
        },
        {
          "label": "Stelle hinten markieren",
          "x": 534,
          "y": 275,
          "w": 374,
          "h": 441,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1264",
              null
            ]
          ]
        },
        {
          "label": "Zurück",
          "x": 104,
          "y": 813,
          "w": 105,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1137",
              null
            ]
          ]
        },
        {
          "label": "Aufnahmenotiz eingeben",
          "x": 991,
          "y": 495,
          "w": 302,
          "h": 98,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "SET_VARIABLE",
              "VariableID:2018:328",
              "Aufnahme bei Tageslicht. Die Stelle am Unterarm wurde nach Angaben der Patientin vor einigen Wochen bemerkt."
            ]
          ]
        }
      ]
    },
    "2011:1216": {
      "name": "02 · Linker Unterarm",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Zur Startseite",
          "x": 1255,
          "y": 56,
          "w": 145,
          "h": 34,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2018:432",
              null
            ]
          ]
        },
        {
          "label": "Stelle hinten markieren",
          "x": 534,
          "y": 275,
          "w": 374,
          "h": 441,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1264",
              null
            ]
          ]
        },
        {
          "label": "Zurück",
          "x": 104,
          "y": 813,
          "w": 105,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1137",
              null
            ]
          ]
        },
        {
          "label": "Weiter zum Zuschnitt",
          "x": 1091,
          "y": 813,
          "w": 237,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1312",
              null
            ]
          ]
        },
        {
          "label": "Aufnahmenotiz eingeben",
          "x": 991,
          "y": 495,
          "w": 302,
          "h": 98,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "SET_VARIABLE",
              "VariableID:2018:328",
              "Aufnahme bei Tageslicht. Die Stelle am Unterarm wurde nach Angaben der Patientin vor einigen Wochen bemerkt."
            ]
          ]
        }
      ]
    },
    "2011:1264": {
      "name": "02 · Rechte Schulter",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Zur Startseite",
          "x": 1255,
          "y": 56,
          "w": 145,
          "h": 34,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2018:432",
              null
            ]
          ]
        },
        {
          "label": "Stelle vorne markieren",
          "x": 136,
          "y": 275,
          "w": 374,
          "h": 441,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1216",
              null
            ]
          ]
        },
        {
          "label": "Zurück",
          "x": 104,
          "y": 813,
          "w": 105,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1137",
              null
            ]
          ]
        },
        {
          "label": "Aufnahmenotiz eingeben",
          "x": 991,
          "y": 495,
          "w": 302,
          "h": 98,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "SET_VARIABLE",
              "VariableID:2018:328",
              "Aufnahme bei Tageslicht. Die Stelle am Unterarm wurde nach Angaben der Patientin vor einigen Wochen bemerkt."
            ]
          ]
        },
        {
          "label": "Weiter zum Zuschnitt",
          "x": 1091,
          "y": 813,
          "w": 237,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1312"
            ]
          ]
        }
      ]
    },
    "2011:1312": {
      "name": "03 · Analyseausschnitt prüfen",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Zur Startseite",
          "x": 1255,
          "y": 56,
          "w": 145,
          "h": 34,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2018:432",
              null
            ]
          ]
        },
        {
          "label": "Zurück",
          "x": 104,
          "y": 813,
          "w": 105,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1216",
              null
            ]
          ]
        },
        {
          "label": "Analyse starten",
          "x": 1100,
          "y": 813,
          "w": 228,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2027:617",
              null
            ]
          ]
        },
        {
          "label": "Klickfläche · Zuschnitt ändern",
          "x": 112,
          "y": 190,
          "w": 1216,
          "h": 550,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1350",
              null
            ]
          ]
        }
      ]
    },
    "2027:617": {
      "name": "Analyse läuft · 03 · Analyseausschnitt prüfen · 1",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Analyse läuft · 03 · Analyseausschnitt prüfen · 1",
          "x": 0,
          "y": 0,
          "w": 1440,
          "h": 900,
          "trigger": {
            "type": "AFTER_TIMEOUT",
            "timeout": 0.20000000298023224
          },
          "actions": [
            [
              "NAVIGATE",
              "2027:641",
              0.550000011920929
            ]
          ]
        }
      ]
    },
    "2011:1350": {
      "name": "03 · Zuschnitt angepasst",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Zur Startseite",
          "x": 1255,
          "y": 56,
          "w": 145,
          "h": 34,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2018:432",
              null
            ]
          ]
        },
        {
          "label": "Zurück",
          "x": 104,
          "y": 813,
          "w": 105,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1216",
              null
            ]
          ]
        },
        {
          "label": "Zurücksetzen",
          "x": 870,
          "y": 813,
          "w": 215,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1312",
              null
            ]
          ]
        },
        {
          "label": "Analyse starten",
          "x": 1100,
          "y": 813,
          "w": 228,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2027:693",
              null
            ]
          ]
        },
        {
          "label": "Klickfläche · Zuschnitt ändern",
          "x": 112,
          "y": 190,
          "w": 1216,
          "h": 550,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1312",
              null
            ]
          ]
        }
      ]
    },
    "2027:641": {
      "name": "Analyse läuft · 03 · Analyseausschnitt prüfen · 2",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Analyse läuft · 03 · Analyseausschnitt prüfen · 2",
          "x": 0,
          "y": 0,
          "w": 1440,
          "h": 900,
          "trigger": {
            "type": "AFTER_TIMEOUT",
            "timeout": 0.699999988079071
          },
          "actions": [
            [
              "NAVIGATE",
              "2027:665",
              0.550000011920929
            ]
          ]
        }
      ]
    },
    "2011:1460": {
      "name": "04 · Heatmap",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Zur Startseite",
          "x": 1255,
          "y": 56,
          "w": 145,
          "h": 34,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2018:432",
              null
            ]
          ]
        },
        {
          "label": "Ausschnitt ändern",
          "x": 52,
          "y": 686,
          "w": 166,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1350",
              null
            ]
          ]
        },
        {
          "label": "Foto ersetzen",
          "x": 230,
          "y": 686,
          "w": 148,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1107",
              null
            ]
          ]
        },
        {
          "label": "ICD-Begriff oder Code suchen",
          "x": 52,
          "y": 793,
          "w": 319,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:1267",
              null
            ]
          ]
        },
        {
          "label": "Befundnotiz",
          "x": 383,
          "y": 793,
          "w": 136,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:1267",
              null
            ]
          ]
        },
        {
          "label": "Original",
          "x": 659,
          "y": 139,
          "w": 114,
          "h": 32,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1531",
              null
            ]
          ]
        },
        {
          "label": "KI-Erklärung MEL",
          "x": 956,
          "y": 191,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:494"
            ]
          ]
        },
        {
          "label": "KI-Erklärung BCC",
          "x": 956,
          "y": 262,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:502"
            ]
          ]
        },
        {
          "label": "KI-Erklärung AKIEC",
          "x": 956,
          "y": 333,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:510"
            ]
          ]
        },
        {
          "label": "KI-Erklärung NV",
          "x": 956,
          "y": 404,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:518"
            ]
          ]
        },
        {
          "label": "KI-Erklärung BKL",
          "x": 956,
          "y": 475,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:526"
            ]
          ]
        },
        {
          "label": "KI-Erklärung DF",
          "x": 956,
          "y": 546,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:534"
            ]
          ]
        },
        {
          "label": "KI-Erklärung VASC",
          "x": 956,
          "y": 617,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:542"
            ]
          ]
        }
      ]
    },
    "2027:693": {
      "name": "Analyse läuft · 03 · Zuschnitt angepasst · 1",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Analyse läuft · 03 · Zuschnitt angepasst · 1",
          "x": 0,
          "y": 0,
          "w": 1440,
          "h": 900,
          "trigger": {
            "type": "AFTER_TIMEOUT",
            "timeout": 0.20000000298023224
          },
          "actions": [
            [
              "NAVIGATE",
              "2027:717",
              0.550000011920929
            ]
          ]
        }
      ]
    },
    "2027:665": {
      "name": "Analyse läuft · 03 · Analyseausschnitt prüfen · 3",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Analyse läuft · 03 · Analyseausschnitt prüfen · 3",
          "x": 0,
          "y": 0,
          "w": 1440,
          "h": 900,
          "trigger": {
            "type": "AFTER_TIMEOUT",
            "timeout": 0.5
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1531",
              null
            ]
          ]
        }
      ]
    },
    "2014:1267": {
      "name": "Dialog · Ärztliche Beurteilung · 04 · Heatmap",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Original",
          "x": 659,
          "y": 139,
          "w": 114,
          "h": 32,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1531",
              null
            ]
          ]
        },
        {
          "label": "C43.6 V · Melanomverdacht",
          "x": 430,
          "y": 317,
          "w": 580,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:1356",
              null
            ]
          ]
        },
        {
          "label": "Keine Auffälligkeit dokumentieren",
          "x": 430,
          "y": 370,
          "w": 580,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:1451",
              null
            ]
          ]
        },
        {
          "label": "Befundnotiz",
          "x": 430,
          "y": 469,
          "w": 580,
          "h": 135,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "SET_VARIABLE",
              "VariableID:2018:329",
              "Original und Heatmap im selben Ausschnitt verglichen. Modellfokus liegt auf der markierten Läsion."
            ]
          ]
        },
        {
          "label": "Abbrechen",
          "x": 743,
          "y": 703,
          "w": 132,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1460",
              null
            ]
          ]
        }
      ]
    },
    "2011:1531": {
      "name": "04 · Original",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Zur Startseite",
          "x": 1255,
          "y": 56,
          "w": 145,
          "h": 34,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2018:432",
              null
            ]
          ]
        },
        {
          "label": "Ausschnitt ändern",
          "x": 52,
          "y": 686,
          "w": 166,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1350",
              null
            ]
          ]
        },
        {
          "label": "Foto ersetzen",
          "x": 230,
          "y": 686,
          "w": 148,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1107",
              null
            ]
          ]
        },
        {
          "label": "ICD-Begriff oder Code suchen",
          "x": 52,
          "y": 793,
          "w": 319,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:1548",
              null
            ]
          ]
        },
        {
          "label": "Befundnotiz",
          "x": 383,
          "y": 793,
          "w": 136,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:1548",
              null
            ]
          ]
        },
        {
          "label": "Heatmap",
          "x": 774,
          "y": 139,
          "w": 114,
          "h": 32,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1460",
              null
            ]
          ]
        },
        {
          "label": "KI-Erklärung MEL",
          "x": 956,
          "y": 191,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:494"
            ]
          ]
        },
        {
          "label": "KI-Erklärung BCC",
          "x": 956,
          "y": 262,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:502"
            ]
          ]
        },
        {
          "label": "KI-Erklärung AKIEC",
          "x": 956,
          "y": 333,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:510"
            ]
          ]
        },
        {
          "label": "KI-Erklärung NV",
          "x": 956,
          "y": 404,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:518"
            ]
          ]
        },
        {
          "label": "KI-Erklärung BKL",
          "x": 956,
          "y": 475,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:526"
            ]
          ]
        },
        {
          "label": "KI-Erklärung DF",
          "x": 956,
          "y": 546,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:534"
            ]
          ]
        },
        {
          "label": "KI-Erklärung VASC",
          "x": 956,
          "y": 617,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:542"
            ]
          ]
        }
      ]
    },
    "2027:717": {
      "name": "Analyse läuft · 03 · Zuschnitt angepasst · 2",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Analyse läuft · 03 · Zuschnitt angepasst · 2",
          "x": 0,
          "y": 0,
          "w": 1440,
          "h": 900,
          "trigger": {
            "type": "AFTER_TIMEOUT",
            "timeout": 0.699999988079071
          },
          "actions": [
            [
              "NAVIGATE",
              "2027:741",
              0.550000011920929
            ]
          ]
        }
      ]
    },
    "2014:1356": {
      "name": "Dialog · C43.6 V · Melanomverdacht ausgewählt · 04 · Heatmap",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Original",
          "x": 659,
          "y": 139,
          "w": 114,
          "h": 32,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1531",
              null
            ]
          ]
        },
        {
          "label": "Befundnotiz",
          "x": 430,
          "y": 469,
          "w": 580,
          "h": 135,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "SET_VARIABLE",
              "VariableID:2018:329",
              "Original und Heatmap im selben Ausschnitt verglichen. Modellfokus liegt auf der markierten Läsion."
            ]
          ]
        },
        {
          "label": "Abbrechen",
          "x": 743,
          "y": 703,
          "w": 132,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1460",
              null
            ]
          ]
        },
        {
          "label": "Speichern",
          "x": 886,
          "y": 703,
          "w": 124,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1601",
              null
            ]
          ]
        },
        {
          "label": "Auswahl ändern",
          "x": 430,
          "y": 703,
          "w": 150,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:1267",
              null
            ]
          ]
        }
      ]
    },
    "2014:1451": {
      "name": "Dialog · Keine Auffälligkeit dokumentieren ausgewählt · 04 · Heatmap",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Original",
          "x": 659,
          "y": 139,
          "w": 114,
          "h": 32,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1531",
              null
            ]
          ]
        },
        {
          "label": "C43.6 V · Melanomverdacht",
          "x": 430,
          "y": 317,
          "w": 580,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:1356",
              null
            ]
          ]
        },
        {
          "label": "Befundnotiz",
          "x": 430,
          "y": 469,
          "w": 580,
          "h": 135,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "SET_VARIABLE",
              "VariableID:2018:329",
              "Original und Heatmap im selben Ausschnitt verglichen. Modellfokus liegt auf der markierten Läsion."
            ]
          ]
        },
        {
          "label": "Abbrechen",
          "x": 743,
          "y": 703,
          "w": 132,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1460",
              null
            ]
          ]
        },
        {
          "label": "Speichern",
          "x": 886,
          "y": 703,
          "w": 124,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:957",
              null
            ]
          ]
        },
        {
          "label": "Auswahl ändern",
          "x": 430,
          "y": 703,
          "w": 150,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:1267",
              null
            ]
          ]
        }
      ]
    },
    "2014:1548": {
      "name": "Dialog · Ärztliche Beurteilung · 04 · Original",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Heatmap",
          "x": 774,
          "y": 139,
          "w": 114,
          "h": 32,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1460",
              null
            ]
          ]
        },
        {
          "label": "C43.6 V · Melanomverdacht",
          "x": 430,
          "y": 317,
          "w": 580,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:1636",
              null
            ]
          ]
        },
        {
          "label": "Keine Auffälligkeit dokumentieren",
          "x": 430,
          "y": 370,
          "w": 580,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:1730",
              null
            ]
          ]
        },
        {
          "label": "Befundnotiz",
          "x": 430,
          "y": 469,
          "w": 580,
          "h": 135,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "SET_VARIABLE",
              "VariableID:2018:329",
              "Original und Heatmap im selben Ausschnitt verglichen. Modellfokus liegt auf der markierten Läsion."
            ]
          ]
        },
        {
          "label": "Abbrechen",
          "x": 743,
          "y": 703,
          "w": 132,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1531",
              null
            ]
          ]
        }
      ]
    },
    "2027:741": {
      "name": "Analyse läuft · 03 · Zuschnitt angepasst · 3",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Analyse läuft · 03 · Zuschnitt angepasst · 3",
          "x": 0,
          "y": 0,
          "w": 1440,
          "h": 900,
          "trigger": {
            "type": "AFTER_TIMEOUT",
            "timeout": 0.5
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1531",
              null
            ]
          ]
        }
      ]
    },
    "2011:1601": {
      "name": "04 · Heatmap · Verdacht erfasst",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Zur Startseite",
          "x": 1255,
          "y": 56,
          "w": 145,
          "h": 34,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2018:432",
              null
            ]
          ]
        },
        {
          "label": "Ausschnitt ändern",
          "x": 52,
          "y": 686,
          "w": 166,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1350",
              null
            ]
          ]
        },
        {
          "label": "Foto ersetzen",
          "x": 230,
          "y": 686,
          "w": 148,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1107",
              null
            ]
          ]
        },
        {
          "label": "Zur Zusammenfassung",
          "x": 640,
          "y": 817,
          "w": 238,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:2048",
              null
            ]
          ]
        },
        {
          "label": "Ändern",
          "x": 64,
          "y": 817,
          "w": 120,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:1826",
              null
            ]
          ]
        },
        {
          "label": "Original",
          "x": 659,
          "y": 139,
          "w": 114,
          "h": 32,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1672",
              null
            ]
          ]
        },
        {
          "label": "KI-Erklärung MEL",
          "x": 956,
          "y": 191,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:494"
            ]
          ]
        },
        {
          "label": "KI-Erklärung BCC",
          "x": 956,
          "y": 262,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:502"
            ]
          ]
        },
        {
          "label": "KI-Erklärung AKIEC",
          "x": 956,
          "y": 333,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:510"
            ]
          ]
        },
        {
          "label": "KI-Erklärung NV",
          "x": 956,
          "y": 404,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:518"
            ]
          ]
        },
        {
          "label": "KI-Erklärung BKL",
          "x": 956,
          "y": 475,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:526"
            ]
          ]
        },
        {
          "label": "KI-Erklärung DF",
          "x": 956,
          "y": 546,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:534"
            ]
          ]
        },
        {
          "label": "KI-Erklärung VASC",
          "x": 956,
          "y": 617,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:542"
            ]
          ]
        }
      ]
    },
    "2014:957": {
      "name": "04 · Keine Auffälligkeit · 04 · Heatmap · Verdacht erfasst",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Zur Startseite",
          "x": 1255,
          "y": 56,
          "w": 145,
          "h": 34,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2018:432",
              null
            ]
          ]
        },
        {
          "label": "Ausschnitt ändern",
          "x": 52,
          "y": 686,
          "w": 166,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1350",
              null
            ]
          ]
        },
        {
          "label": "Foto ersetzen",
          "x": 230,
          "y": 686,
          "w": 148,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1107",
              null
            ]
          ]
        },
        {
          "label": "Zur Zusammenfassung",
          "x": 640,
          "y": 817,
          "w": 238,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:905",
              null
            ]
          ]
        },
        {
          "label": "Ändern",
          "x": 64,
          "y": 817,
          "w": 120,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:1826",
              null
            ]
          ]
        },
        {
          "label": "Original",
          "x": 659,
          "y": 139,
          "w": 114,
          "h": 32,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:1035",
              null
            ]
          ]
        },
        {
          "label": "KI-Erklärung MEL",
          "x": 956,
          "y": 191,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:494"
            ]
          ]
        },
        {
          "label": "KI-Erklärung BCC",
          "x": 956,
          "y": 262,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:502"
            ]
          ]
        },
        {
          "label": "KI-Erklärung AKIEC",
          "x": 956,
          "y": 333,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:510"
            ]
          ]
        },
        {
          "label": "KI-Erklärung NV",
          "x": 956,
          "y": 404,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:518"
            ]
          ]
        },
        {
          "label": "KI-Erklärung BKL",
          "x": 956,
          "y": 475,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:526"
            ]
          ]
        },
        {
          "label": "KI-Erklärung DF",
          "x": 956,
          "y": 546,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:534"
            ]
          ]
        },
        {
          "label": "KI-Erklärung VASC",
          "x": 956,
          "y": 617,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:542"
            ]
          ]
        }
      ]
    },
    "2014:1636": {
      "name": "Dialog · C43.6 V · Melanomverdacht ausgewählt · 04 · Original",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Heatmap",
          "x": 774,
          "y": 139,
          "w": 114,
          "h": 32,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1460",
              null
            ]
          ]
        },
        {
          "label": "Befundnotiz",
          "x": 430,
          "y": 469,
          "w": 580,
          "h": 135,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "SET_VARIABLE",
              "VariableID:2018:329",
              "Original und Heatmap im selben Ausschnitt verglichen. Modellfokus liegt auf der markierten Läsion."
            ]
          ]
        },
        {
          "label": "Abbrechen",
          "x": 743,
          "y": 703,
          "w": 132,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1531",
              null
            ]
          ]
        },
        {
          "label": "Speichern",
          "x": 886,
          "y": 703,
          "w": 124,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1672",
              null
            ]
          ]
        },
        {
          "label": "Auswahl ändern",
          "x": 430,
          "y": 703,
          "w": 150,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:1548",
              null
            ]
          ]
        }
      ]
    },
    "2014:1730": {
      "name": "Dialog · Keine Auffälligkeit dokumentieren ausgewählt · 04 · Original",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Heatmap",
          "x": 774,
          "y": 139,
          "w": 114,
          "h": 32,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1460",
              null
            ]
          ]
        },
        {
          "label": "C43.6 V · Melanomverdacht",
          "x": 430,
          "y": 317,
          "w": 580,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:1636",
              null
            ]
          ]
        },
        {
          "label": "Befundnotiz",
          "x": 430,
          "y": 469,
          "w": 580,
          "h": 135,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "SET_VARIABLE",
              "VariableID:2018:329",
              "Original und Heatmap im selben Ausschnitt verglichen. Modellfokus liegt auf der markierten Läsion."
            ]
          ]
        },
        {
          "label": "Abbrechen",
          "x": 743,
          "y": 703,
          "w": 132,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1531",
              null
            ]
          ]
        },
        {
          "label": "Speichern",
          "x": 886,
          "y": 703,
          "w": 124,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:1035",
              null
            ]
          ]
        },
        {
          "label": "Auswahl ändern",
          "x": 430,
          "y": 703,
          "w": 150,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:1548",
              null
            ]
          ]
        }
      ]
    },
    "2011:2048": {
      "name": "05 · Abschluss und Export",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Zur Startseite",
          "x": 56,
          "y": 766,
          "w": 183,
          "h": 44,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2018:432",
              null
            ]
          ]
        },
        {
          "label": "An tomedo übertragen",
          "x": 1162,
          "y": 766,
          "w": 222,
          "h": 44,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2018:515",
              null
            ]
          ]
        },
        {
          "label": "Weiteres Muttermal für Juna",
          "x": 259,
          "y": 766,
          "w": 280,
          "h": 44,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "SET_VARIABLE",
              "VariableID:2018:328",
              null
            ],
            [
              "SET_VARIABLE",
              "VariableID:2018:329",
              null
            ],
            [
              "NAVIGATE",
              "2011:1107",
              null
            ]
          ]
        }
      ]
    },
    "2014:1826": {
      "name": "Dialog · Ärztliche Beurteilung · 04 · Heatmap · Verdacht erfasst",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Original",
          "x": 659,
          "y": 139,
          "w": 114,
          "h": 32,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1672",
              null
            ]
          ]
        },
        {
          "label": "C43.6 V · Melanomverdacht",
          "x": 430,
          "y": 317,
          "w": 580,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:1915",
              null
            ]
          ]
        },
        {
          "label": "Keine Auffälligkeit dokumentieren",
          "x": 430,
          "y": 370,
          "w": 580,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:2010",
              null
            ]
          ]
        },
        {
          "label": "Befundnotiz",
          "x": 430,
          "y": 469,
          "w": 580,
          "h": 135,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "SET_VARIABLE",
              "VariableID:2018:329",
              "Original und Heatmap im selben Ausschnitt verglichen. Modellfokus liegt auf der markierten Läsion."
            ]
          ]
        },
        {
          "label": "Abbrechen",
          "x": 743,
          "y": 703,
          "w": 132,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1601",
              null
            ]
          ]
        }
      ]
    },
    "2011:1672": {
      "name": "04 · Original · Verdacht erfasst",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Zur Startseite",
          "x": 1255,
          "y": 56,
          "w": 145,
          "h": 34,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2018:432",
              null
            ]
          ]
        },
        {
          "label": "Ausschnitt ändern",
          "x": 52,
          "y": 686,
          "w": 166,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1350",
              null
            ]
          ]
        },
        {
          "label": "Foto ersetzen",
          "x": 230,
          "y": 686,
          "w": 148,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1107",
              null
            ]
          ]
        },
        {
          "label": "Zur Zusammenfassung",
          "x": 640,
          "y": 817,
          "w": 238,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:2048",
              null
            ]
          ]
        },
        {
          "label": "Ändern",
          "x": 64,
          "y": 817,
          "w": 120,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:2118",
              null
            ]
          ]
        },
        {
          "label": "Heatmap",
          "x": 774,
          "y": 139,
          "w": 114,
          "h": 32,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1601",
              null
            ]
          ]
        },
        {
          "label": "KI-Erklärung MEL",
          "x": 956,
          "y": 191,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:494"
            ]
          ]
        },
        {
          "label": "KI-Erklärung BCC",
          "x": 956,
          "y": 262,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:502"
            ]
          ]
        },
        {
          "label": "KI-Erklärung AKIEC",
          "x": 956,
          "y": 333,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:510"
            ]
          ]
        },
        {
          "label": "KI-Erklärung NV",
          "x": 956,
          "y": 404,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:518"
            ]
          ]
        },
        {
          "label": "KI-Erklärung BKL",
          "x": 956,
          "y": 475,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:526"
            ]
          ]
        },
        {
          "label": "KI-Erklärung DF",
          "x": 956,
          "y": 546,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:534"
            ]
          ]
        },
        {
          "label": "KI-Erklärung VASC",
          "x": 956,
          "y": 617,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:542"
            ]
          ]
        }
      ]
    },
    "2014:905": {
      "name": "05 · Abschluss · Keine Auffälligkeit",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Zur Startseite",
          "x": 56,
          "y": 766,
          "w": 183,
          "h": 44,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2018:432",
              null
            ]
          ]
        },
        {
          "label": "An tomedo übertragen",
          "x": 1162,
          "y": 766,
          "w": 222,
          "h": 44,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2018:715",
              null
            ]
          ]
        },
        {
          "label": "Weiteres Muttermal für Juna",
          "x": 259,
          "y": 766,
          "w": 280,
          "h": 44,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "SET_VARIABLE",
              "VariableID:2018:328",
              null
            ],
            [
              "SET_VARIABLE",
              "VariableID:2018:329",
              null
            ],
            [
              "NAVIGATE",
              "2011:1107",
              null
            ]
          ]
        }
      ]
    },
    "2014:1035": {
      "name": "04 · Keine Auffälligkeit · 04 · Original · Verdacht erfasst",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Zur Startseite",
          "x": 1255,
          "y": 56,
          "w": 145,
          "h": 34,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2018:432",
              null
            ]
          ]
        },
        {
          "label": "Ausschnitt ändern",
          "x": 52,
          "y": 686,
          "w": 166,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1350",
              null
            ]
          ]
        },
        {
          "label": "Foto ersetzen",
          "x": 230,
          "y": 686,
          "w": 148,
          "h": 42,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1107",
              null
            ]
          ]
        },
        {
          "label": "Zur Zusammenfassung",
          "x": 640,
          "y": 817,
          "w": 238,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:905",
              null
            ]
          ]
        },
        {
          "label": "Ändern",
          "x": 64,
          "y": 817,
          "w": 120,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:2118",
              null
            ]
          ]
        },
        {
          "label": "Heatmap",
          "x": 774,
          "y": 139,
          "w": 114,
          "h": 32,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:957",
              null
            ]
          ]
        },
        {
          "label": "KI-Erklärung MEL",
          "x": 956,
          "y": 191,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:494"
            ]
          ]
        },
        {
          "label": "KI-Erklärung BCC",
          "x": 956,
          "y": 262,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:502"
            ]
          ]
        },
        {
          "label": "KI-Erklärung AKIEC",
          "x": 956,
          "y": 333,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:510"
            ]
          ]
        },
        {
          "label": "KI-Erklärung NV",
          "x": 956,
          "y": 404,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:518"
            ]
          ]
        },
        {
          "label": "KI-Erklärung BKL",
          "x": 956,
          "y": 475,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:526"
            ]
          ]
        },
        {
          "label": "KI-Erklärung DF",
          "x": 956,
          "y": 546,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:534"
            ]
          ]
        },
        {
          "label": "KI-Erklärung VASC",
          "x": 956,
          "y": 617,
          "w": 428,
          "h": 65,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "OVERLAY",
              "2019:542"
            ]
          ]
        }
      ]
    },
    "2018:515": {
      "name": "05 · Abschluss und Export · Übertragen",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Zur Startseite",
          "x": 56,
          "y": 766,
          "w": 183,
          "h": 44,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2018:432",
              null
            ]
          ]
        },
        {
          "label": "Weiteres Muttermal für Juna",
          "x": 259,
          "y": 766,
          "w": 296,
          "h": 44,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "SET_VARIABLE",
              "VariableID:2018:328",
              null
            ],
            [
              "SET_VARIABLE",
              "VariableID:2018:329",
              null
            ],
            [
              "NAVIGATE",
              "2011:1107",
              null
            ]
          ]
        }
      ]
    },
    "2014:1915": {
      "name": "Dialog · C43.6 V · Melanomverdacht ausgewählt · 04 · Heatmap · Verdacht erfasst",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Original",
          "x": 659,
          "y": 139,
          "w": 114,
          "h": 32,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1672",
              null
            ]
          ]
        },
        {
          "label": "Befundnotiz",
          "x": 430,
          "y": 469,
          "w": 580,
          "h": 135,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "SET_VARIABLE",
              "VariableID:2018:329",
              "Original und Heatmap im selben Ausschnitt verglichen. Modellfokus liegt auf der markierten Läsion."
            ]
          ]
        },
        {
          "label": "Abbrechen",
          "x": 743,
          "y": 703,
          "w": 132,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1601",
              null
            ]
          ]
        },
        {
          "label": "Speichern",
          "x": 886,
          "y": 703,
          "w": 124,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1601",
              null
            ]
          ]
        },
        {
          "label": "Auswahl ändern",
          "x": 430,
          "y": 703,
          "w": 150,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:1826",
              null
            ]
          ]
        }
      ]
    },
    "2014:2010": {
      "name": "Dialog · Keine Auffälligkeit dokumentieren ausgewählt · 04 · Heatmap · Verdacht erfasst",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Original",
          "x": 659,
          "y": 139,
          "w": 114,
          "h": 32,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1672",
              null
            ]
          ]
        },
        {
          "label": "C43.6 V · Melanomverdacht",
          "x": 430,
          "y": 317,
          "w": 580,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:1915",
              null
            ]
          ]
        },
        {
          "label": "Befundnotiz",
          "x": 430,
          "y": 469,
          "w": 580,
          "h": 135,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "SET_VARIABLE",
              "VariableID:2018:329",
              "Original und Heatmap im selben Ausschnitt verglichen. Modellfokus liegt auf der markierten Läsion."
            ]
          ]
        },
        {
          "label": "Abbrechen",
          "x": 743,
          "y": 703,
          "w": 132,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1601",
              null
            ]
          ]
        },
        {
          "label": "Speichern",
          "x": 886,
          "y": 703,
          "w": 124,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:957",
              null
            ]
          ]
        },
        {
          "label": "Auswahl ändern",
          "x": 430,
          "y": 703,
          "w": 150,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:1826",
              null
            ]
          ]
        }
      ]
    },
    "2014:2118": {
      "name": "Dialog · Ärztliche Beurteilung · 04 · Original · Verdacht erfasst",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Heatmap",
          "x": 774,
          "y": 139,
          "w": 114,
          "h": 32,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1601",
              null
            ]
          ]
        },
        {
          "label": "C43.6 V · Melanomverdacht",
          "x": 430,
          "y": 317,
          "w": 580,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:2206",
              null
            ]
          ]
        },
        {
          "label": "Keine Auffälligkeit dokumentieren",
          "x": 430,
          "y": 370,
          "w": 580,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:2300",
              null
            ]
          ]
        },
        {
          "label": "Befundnotiz",
          "x": 430,
          "y": 469,
          "w": 580,
          "h": 135,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "SET_VARIABLE",
              "VariableID:2018:329",
              "Original und Heatmap im selben Ausschnitt verglichen. Modellfokus liegt auf der markierten Läsion."
            ]
          ]
        },
        {
          "label": "Abbrechen",
          "x": 743,
          "y": 703,
          "w": 132,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1672",
              null
            ]
          ]
        }
      ]
    },
    "2018:715": {
      "name": "05 · Abschluss · Keine Auffälligkeit · Übertragen",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Zur Startseite",
          "x": 56,
          "y": 766,
          "w": 183,
          "h": 44,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2018:432",
              null
            ]
          ]
        },
        {
          "label": "Weiteres Muttermal für Juna",
          "x": 259,
          "y": 766,
          "w": 280,
          "h": 44,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "SET_VARIABLE",
              "VariableID:2018:328",
              null
            ],
            [
              "SET_VARIABLE",
              "VariableID:2018:329",
              null
            ],
            [
              "NAVIGATE",
              "2011:1107",
              null
            ]
          ]
        }
      ]
    },
    "2014:2206": {
      "name": "Dialog · C43.6 V · Melanomverdacht ausgewählt · 04 · Original · Verdacht erfasst",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Heatmap",
          "x": 774,
          "y": 139,
          "w": 114,
          "h": 32,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1601",
              null
            ]
          ]
        },
        {
          "label": "Befundnotiz",
          "x": 430,
          "y": 469,
          "w": 580,
          "h": 135,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "SET_VARIABLE",
              "VariableID:2018:329",
              "Original und Heatmap im selben Ausschnitt verglichen. Modellfokus liegt auf der markierten Läsion."
            ]
          ]
        },
        {
          "label": "Abbrechen",
          "x": 743,
          "y": 703,
          "w": 132,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1672",
              null
            ]
          ]
        },
        {
          "label": "Speichern",
          "x": 886,
          "y": 703,
          "w": 124,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1672",
              null
            ]
          ]
        },
        {
          "label": "Auswahl ändern",
          "x": 430,
          "y": 703,
          "w": 150,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:2118",
              null
            ]
          ]
        }
      ]
    },
    "2014:2300": {
      "name": "Dialog · Keine Auffälligkeit dokumentieren ausgewählt · 04 · Original · Verdacht erfasst",
      "w": 1440,
      "h": 900,
      "items": [
        {
          "label": "Heatmap",
          "x": 774,
          "y": 139,
          "w": 114,
          "h": 32,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1601",
              null
            ]
          ]
        },
        {
          "label": "C43.6 V · Melanomverdacht",
          "x": 430,
          "y": 317,
          "w": 580,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:2206",
              null
            ]
          ]
        },
        {
          "label": "Befundnotiz",
          "x": 430,
          "y": 469,
          "w": 580,
          "h": 135,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "SET_VARIABLE",
              "VariableID:2018:329",
              "Original und Heatmap im selben Ausschnitt verglichen. Modellfokus liegt auf der markierten Läsion."
            ]
          ]
        },
        {
          "label": "Abbrechen",
          "x": 743,
          "y": 703,
          "w": 132,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2011:1672",
              null
            ]
          ]
        },
        {
          "label": "Speichern",
          "x": 886,
          "y": 703,
          "w": 124,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:1035",
              null
            ]
          ]
        },
        {
          "label": "Auswahl ändern",
          "x": 430,
          "y": 703,
          "w": 150,
          "h": 40,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "NAVIGATE",
              "2014:2118",
              null
            ]
          ]
        }
      ]
    },
    "2019:494": {
      "name": "Erklärung · MEL",
      "w": 558,
      "h": 335,
      "items": [
        {
          "label": "Schließen",
          "x": 435,
          "y": 280,
          "w": 105,
          "h": 38,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "CLOSE"
            ]
          ]
        }
      ]
    },
    "2019:502": {
      "name": "Erklärung · BCC",
      "w": 558,
      "h": 335,
      "items": [
        {
          "label": "Schließen",
          "x": 435,
          "y": 280,
          "w": 105,
          "h": 38,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "CLOSE"
            ]
          ]
        }
      ]
    },
    "2019:510": {
      "name": "Erklärung · AKIEC",
      "w": 558,
      "h": 335,
      "items": [
        {
          "label": "Schließen",
          "x": 435,
          "y": 280,
          "w": 105,
          "h": 38,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "CLOSE"
            ]
          ]
        }
      ]
    },
    "2019:518": {
      "name": "Erklärung · NV",
      "w": 558,
      "h": 335,
      "items": [
        {
          "label": "Schließen",
          "x": 435,
          "y": 280,
          "w": 105,
          "h": 38,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "CLOSE"
            ]
          ]
        }
      ]
    },
    "2019:526": {
      "name": "Erklärung · BKL",
      "w": 558,
      "h": 335,
      "items": [
        {
          "label": "Schließen",
          "x": 435,
          "y": 280,
          "w": 105,
          "h": 38,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "CLOSE"
            ]
          ]
        }
      ]
    },
    "2019:534": {
      "name": "Erklärung · DF",
      "w": 558,
      "h": 335,
      "items": [
        {
          "label": "Schließen",
          "x": 435,
          "y": 280,
          "w": 105,
          "h": 38,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "CLOSE"
            ]
          ]
        }
      ]
    },
    "2019:542": {
      "name": "Erklärung · VASC",
      "w": 558,
      "h": 335,
      "items": [
        {
          "label": "Schließen",
          "x": 435,
          "y": 280,
          "w": 105,
          "h": 38,
          "trigger": {
            "type": "ON_CLICK"
          },
          "actions": [
            [
              "CLOSE"
            ]
          ]
        }
      ]
    }
  }
}
