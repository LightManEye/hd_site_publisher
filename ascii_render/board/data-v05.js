const film = {
  "movie": "HD_ASCII_RENDER_v05.mp4",
  "version": "v05",
  "fps": 60,
  "frames": 7371,
  "base": {
    "cell": 11,
    "shading_mode": 0,
    "ascii_edge": 0.13,
    "cycle_letters": 0,
    "cycle_speed": 15,
    "palette": 0,
    "dot_shape": 0,
    "dot_size": 0.86,
    "point_size": 0.46,
    "bit_scale": 4,
    "bit_bias": 0.17,
    "scan_boxes": 42,
    "motion_blur": 0,
    "motion_samples": 4,
    "shutter_angle": 360,
    "trail_frames": 21,
    "blur_mode": 0,
    "ascii_glow": 0.24,
    "ascii_gain": 1.04,
    "bloom_rgb": 0.65,
    "transition_on": 0,
    "transition_to": 14,
    "transition_mix": 0.0,
    "transition_mask": 2,
    "transition_soft": 0.25,
    "ipr_quality": 0,
    "compute_mode": 0,
    "neural_density": 0.42,
    "dis_amount": 0.52,
    "light_mode": 0,
    "light_half": 3.5
  },
  "scenes": [
    {
      "title": "HIDEDESIGN presents",
      "group": "Titoli",
      "frame": 188,
      "start": 0,
      "end": 231,
      "note": "Una pioggia di caratteri verdi rivela HIDEDESIGN da sinistra a destra sul fondo nero.",
      "raw": false,
      "params": {},
      "caption": ""
    },
    {
      "title": "Basic Ascii",
      "group": "Shading",
      "frame": 336,
      "start": 231,
      "end": 441,
      "note": "Due anelli orbitano attorno a un nodo a trifoglio. La densità dei caratteri descrive la luce sulla superficie.",
      "raw": true,
      "params": {},
      "caption": ""
    },
    {
      "title": "Palette Dracula",
      "group": "Palette",
      "frame": 546,
      "start": 441,
      "end": 651,
      "note": "Dracula porta il nodo dal rame ai toni viola. I cinque campioni mostrano la scala della palette.",
      "raw": true,
      "params": {
        "palette": 3
      },
      "caption": ""
    },
    {
      "title": "Palette Monokai",
      "group": "Palette",
      "frame": 756,
      "start": 651,
      "end": 861,
      "note": "Monokai cambia i colori senza interrompere la rotazione degli anelli.",
      "raw": true,
      "params": {
        "palette": 4
      },
      "caption": ""
    },
    {
      "title": "Palette Nord",
      "group": "Palette",
      "frame": 966,
      "start": 861,
      "end": 1071,
      "note": "Nord usa i toni freddi del blu e del ghiaccio per separare ombre e luci.",
      "raw": true,
      "params": {
        "palette": 5
      },
      "caption": ""
    },
    {
      "title": "Cycle Letters",
      "group": "Shading",
      "frame": 1176,
      "start": 1071,
      "end": 1281,
      "note": "Le lettere cambiano in tempi diversi. Le zone in ombra restano vuote e la forma rimane leggibile.",
      "raw": true,
      "params": {
        "cycle_letters": 1,
        "cell": 18,
        "palette": 1,
        "ascii_edge": 0
      },
      "caption": ""
    },
    {
      "title": "Retro Halftone",
      "group": "Shading",
      "frame": 1386,
      "start": 1281,
      "end": 1491,
      "note": "La griglia di lettere lascia spazio a un retino. I punti si allargano dove la superficie riceve più luce.",
      "raw": true,
      "params": {
        "shading_mode": 1,
        "cell": 13
      },
      "caption": ""
    },
    {
      "title": "Soft Bloom Type",
      "group": "Shading",
      "frame": 1596,
      "start": 1491,
      "end": 1701,
      "note": "Le lettere si sovrappongono a una sfumatura blu. Il colore del modello filtra attraverso il testo.",
      "raw": true,
      "params": {
        "shading_mode": 2,
        "bloom_rgb": 0.26
      },
      "caption": ""
    },
    {
      "title": "Depth Points",
      "group": "Shading",
      "frame": 1806,
      "start": 1701,
      "end": 1911,
      "note": "La distanza dalla camera sposta i punti verdi. Le file si incurvano e rivelano il volume del nodo.",
      "raw": true,
      "params": {
        "shading_mode": 3,
        "cell": 9
      },
      "caption": ""
    },
    {
      "title": "Bitmap Dither",
      "group": "Shading",
      "frame": 2016,
      "start": 1911,
      "end": 2121,
      "note": "Una trama di pixel bianchi e neri ricostruisce i mezzitoni mentre il nodo ruota.",
      "raw": true,
      "params": {
        "shading_mode": 4,
        "cell": 10
      },
      "caption": ""
    },
    {
      "title": "Scan Tracker",
      "group": "Shading",
      "frame": 2226,
      "start": 2121,
      "end": 2331,
      "note": "Le strisce verticali modulano la luce azzurra. I riquadri indicano le zone di maggior contrasto a ogni fotogramma.",
      "raw": true,
      "params": {
        "shading_mode": 5
      },
      "caption": ""
    },
    {
      "title": "Temporal",
      "group": "Motion Blur",
      "frame": 2436,
      "start": 2331,
      "end": 2541,
      "note": "Quattro campioni distribuiti attorno al fotogramma corrente ammorbidiscono i bordi durante la rotazione.",
      "raw": true,
      "params": {
        "motion_blur": 1,
        "shading_mode": 1,
        "cell": 15,
        "dot_shape": 1,
        "dot_size": 0.9
      },
      "caption": ""
    },
    {
      "title": "Trailing",
      "group": "Motion Blur",
      "frame": 2646,
      "start": 2541,
      "end": 2751,
      "note": "Il campionamento guarda solo al passato. La sfocatura rimane dietro agli anelli in movimento.",
      "raw": true,
      "params": {
        "motion_blur": 1,
        "blur_mode": 1,
        "shading_mode": 1,
        "cell": 15,
        "dot_shape": 1,
        "dot_size": 0.9
      },
      "caption": ""
    },
    {
      "title": "Echo",
      "group": "Motion Blur",
      "frame": 2856,
      "start": 2751,
      "end": 2961,
      "note": "Le pose precedenti rimangono visibili con intensità decrescente. Segui la scia degli anelli.",
      "raw": true,
      "params": {
        "motion_blur": 1,
        "blur_mode": 2,
        "shading_mode": 1,
        "cell": 15,
        "dot_shape": 1,
        "dot_size": 0.9
      },
      "caption": ""
    },
    {
      "title": "Strobe",
      "group": "Motion Blur",
      "frame": 3066,
      "start": 2961,
      "end": 3171,
      "note": "Le sagome precedenti mantengono la stessa intensità. La traiettoria si scompone in posizioni distinte.",
      "raw": true,
      "params": {
        "motion_blur": 1,
        "blur_mode": 3,
        "shading_mode": 1,
        "cell": 15,
        "dot_shape": 1,
        "dot_size": 0.9
      },
      "caption": ""
    },
    {
      "title": "Matrix Depth",
      "group": "Shading",
      "frame": 3276,
      "start": 3171,
      "end": 3381,
      "note": "La pioggia di codice attraversa il fondo. I glifi vicini e i salti di profondità ricevono più luce.",
      "raw": true,
      "params": {
        "shading_mode": 6,
        "ascii_gain": 1.38,
        "ascii_glow": 0.5
      },
      "caption": "DEPTH CONTRAST   /   75%"
    },
    {
      "title": "Matrix ASCII",
      "group": "Shading",
      "frame": 3486,
      "start": 3381,
      "end": 3591,
      "note": "La cascata resta dentro la sagoma. La luce sceglie i simboli dalla rampa Matrix.",
      "raw": true,
      "params": {
        "shading_mode": 7,
        "ascii_gain": 1.38,
        "ascii_glow": 0.5
      },
      "caption": "RAIN   /   8 CELLS PER SEC"
    },
    {
      "title": "ASCII Fade",
      "group": "Shading",
      "frame": 3696,
      "start": 3591,
      "end": 3801,
      "note": "Un’onda riduce insieme la dimensione e la luminosità dei caratteri. A velocità zero resta la risposta alla luce.",
      "raw": true,
      "params": {
        "shading_mode": 8,
        "ascii_gain": 1.38,
        "ascii_glow": 0.5
      },
      "caption": "GLYPH SIZE   /   PULSE"
    },
    {
      "title": "Organic Dots",
      "group": "Shading",
      "frame": 3906,
      "start": 3801,
      "end": 4011,
      "note": "La distanza dalla camera sfuma i punti verso Far Ink e ne modifica il raggio. Per mantenere fisse le distanze in animazione disattiva Auto Depth Range.",
      "raw": true,
      "params": {
        "shading_mode": 9
      },
      "caption": "DEPTH SHADING   /   80%"
    },
    {
      "title": "Tiles",
      "group": "Shading",
      "frame": 4116,
      "start": 4011,
      "end": 4221,
      "note": "La luminosità orienta i quarti di cerchio. Prova anche triangoli e quadrati.",
      "raw": true,
      "params": {
        "shading_mode": 10
      },
      "caption": "QUARTER CIRCLES"
    },
    {
      "title": "Retrobit 2",
      "group": "Shading",
      "frame": 4326,
      "start": 4221,
      "end": 4431,
      "note": "Quattro livelli di colore ricostruiscono la scena. Il retino e le righe simulano uno schermo portatile.",
      "raw": true,
      "params": {
        "shading_mode": 11
      },
      "caption": "HANDHELD   /   4 TONES"
    },
    {
      "title": "Contour Lines",
      "group": "Shading",
      "frame": 4536,
      "start": 4431,
      "end": 4641,
      "note": "La luce piega i tratti paralleli. Cambia direzione e spessore per descrivere il volume.",
      "raw": true,
      "params": {
        "shading_mode": 12
      },
      "caption": "LIGHT DISPLACEMENT"
    },
    {
      "title": "Black & White",
      "group": "Shading",
      "frame": 4746,
      "start": 4641,
      "end": 4851,
      "note": "La soglia divide luce e ombra. Un contorno sottile conserva il profilo nelle zone scure.",
      "raw": true,
      "params": {
        "shading_mode": 13
      },
      "caption": "THRESHOLD   /   45%"
    },
    {
      "title": "Disintegration",
      "group": "Shading",
      "frame": 4956,
      "start": 4851,
      "end": 5061,
      "note": "Le lettere si staccano dalla sagoma. Anima Amount per frantumare il modello o ricomporlo.",
      "raw": true,
      "params": {
        "shading_mode": 14
      },
      "caption": "GRAVITY   /   WIND"
    },
    {
      "title": "Hologram",
      "group": "Shading",
      "frame": 5166,
      "start": 5061,
      "end": 5271,
      "note": "La scansione attraversa i glifi. Fresnel illumina i bordi inclinati rispetto alla camera.",
      "raw": true,
      "params": {
        "shading_mode": 15
      },
      "caption": "FRESNEL   /   RGB GLITCH"
    },
    {
      "title": "Flow Fields",
      "group": "Shading",
      "frame": 5376,
      "start": 5271,
      "end": 5481,
      "note": "I tratti seguono la superficie. Con Velocity il campo segue il vettore v dei punti.",
      "raw": true,
      "params": {
        "shading_mode": 16
      },
      "caption": "NORMALS   /   VELOCITY"
    },
    {
      "title": "Extrusion",
      "group": "Shading",
      "frame": 5586,
      "start": 5481,
      "end": 5691,
      "note": "Gli strati dei caratteri producono un rilievo. Altezza e ombre dipendono dalla luce o dalla profondità.",
      "raw": true,
      "params": {
        "shading_mode": 17
      },
      "caption": "LIGHT   /   RELIEF"
    },
    {
      "title": "Neural Network",
      "group": "Shading",
      "frame": 5796,
      "start": 5691,
      "end": 5901,
      "note": "Gli impulsi si spostano fra nodi vicini. La profondità attenua le connessioni lontane.",
      "raw": true,
      "params": {
        "shading_mode": 18,
        "ascii_gain": 1.38,
        "ascii_glow": 0.5
      },
      "caption": "ANIMATED CONNECTIONS"
    },
    {
      "title": "Shading Transition",
      "group": "Transizione",
      "frame": 6006,
      "start": 5901,
      "end": 6111,
      "note": "Da Hologram a Disintegration con una maschera di profondità. Il passaggio inizia dalla parte più vicina alla camera.",
      "raw": true,
      "params": {
        "shading_mode": 15,
        "transition_on": 1
      },
      "caption": "DEPTH MASK   /   MIX 0 - 1"
    },
    {
      "title": "IPR Draft",
      "group": "Performance",
      "frame": 6216,
      "start": 6111,
      "end": 6321,
      "note": "Un quarto della risoluzione per asse. Solo la vista IPR cambia, il file finale resta Full HD.",
      "raw": true,
      "params": {
        "shading_mode": 15,
        "ipr_quality": 2,
        "compute_mode": 2
      },
      "caption": "480 x 270   /   QUARTER"
    },
    {
      "title": "IPR Interactive",
      "group": "Performance",
      "frame": 6426,
      "start": 6321,
      "end": 6531,
      "note": "Metà larghezza e altezza per una griglia con circa un quarto dei raggi.",
      "raw": true,
      "params": {
        "shading_mode": 15,
        "ipr_quality": 1,
        "compute_mode": 2
      },
      "caption": "960 x 540   /   HALF"
    },
    {
      "title": "IPR Full",
      "group": "Performance",
      "frame": 6636,
      "start": 6531,
      "end": 6741,
      "note": "Quando ti fermi, dopo 400 ms Live avvia un render Full. Il ROP conserva Interactive per il prossimo movimento.",
      "raw": true,
      "params": {
        "shading_mode": 15,
        "ipr_quality": 0,
        "compute_mode": 2
      },
      "caption": "1920 x 1080   /   OPENCL GLOW"
    },
    {
      "title": "Lighting Manual",
      "group": "Lighting",
      "frame": 6846,
      "start": 6741,
      "end": 6951,
      "note": "Una luce direzionale illumina il nodo e gli anelli con la stessa direzione.",
      "raw": true,
      "params": {
        "palette": 2
      },
      "caption": "ONE DIRECTION   /   GLOBAL"
    },
    {
      "title": "Scene Lights (Point)",
      "group": "Lighting",
      "frame": 7056,
      "start": 6951,
      "end": 7161,
      "note": "Tre sorgenti colorate si muovono attorno al nodo. I loro contributi si sommano sui caratteri di Basic Ascii.",
      "raw": true,
      "params": {
        "palette": 2,
        "light_mode": 1
      },
      "caption": "3 LIGHTS   /   HALF DISTANCE 3.5"
    },
    {
      "title": "Out now for Houdini",
      "group": "Titoli",
      "frame": 7266,
      "start": 7161,
      "end": 7371,
      "note": "Il nodo torna ai caratteri color rame. Il titolo del plugin accompagna l’annuncio di disponibilità per Houdini.",
      "raw": true,
      "params": {},
      "caption": ""
    }
  ]
};
