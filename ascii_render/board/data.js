const trailer = {
  "movie": "HD_ASCII_RENDER_v06.mp4",
  "version": "v06",
  "fps": 60,
  "frames": 1851,
  "base": {
    "cell": 14,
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
    "ascii_glow": 0.26,
    "ascii_gain": 1.15,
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
    "light_half": 3.5,
    "ambient": 0.12,
    "dis_wind": 10
  },
  "scenes": [
    {
      "title": "HIDEDESIGN",
      "group": "Lancio",
      "frame": 188,
      "start": 0,
      "end": 231,
      "note": "La sigla HIDEDESIGN apre il trailer.",
      "raw": false,
      "params": {},
      "caption": ""
    },
    {
      "title": "REACTION TIME",
      "group": "Lancio",
      "frame": 321,
      "start": 231,
      "end": 411,
      "note": "Le luci colorate attraversano il nodo in movimento. Il nuovo renderer conserva la mesh sulla GPU.",
      "raw": true,
      "params": {
        "light_mode": 1,
        "palette": 2,
        "ambient": 0.18,
        "ascii_gain": 1.26
      },
      "caption": "HD ASCII RENDER  /  V0.6.0"
    },
    {
      "title": "GLYPH CYCLE",
      "group": "Tipografia",
      "frame": 501,
      "start": 411,
      "end": 591,
      "note": "Il ritmo accelera mentre i caratteri cambiano sulla superficie.",
      "raw": true,
      "params": {
        "cycle_letters": 1,
        "cycle_speed": 22,
        "cell": 17,
        "palette": 3,
        "ascii_edge": 0
      },
      "caption": "CYCLE LETTERS  /  22 HZ"
    },
    {
      "title": "BITMAP DITHER",
      "group": "Effetti",
      "frame": 681,
      "start": 591,
      "end": 771,
      "note": "Una matrice di punti trasforma i mezzitoni in una trama netta.",
      "raw": true,
      "params": {
        "shading_mode": 4,
        "cell": 13
      },
      "caption": "BAYER GRID  /  4 PX"
    },
    {
      "title": "MATRIX DEPTH",
      "group": "Effetti",
      "frame": 861,
      "start": 771,
      "end": 951,
      "note": "La distanza dalla camera modula la cascata di caratteri.",
      "raw": true,
      "params": {
        "shading_mode": 6,
        "ascii_gain": 1.52,
        "ascii_glow": 0.42
      },
      "caption": "PROFONDITÀ  /  CARATTERI"
    },
    {
      "title": "FLOW FIELDS",
      "group": "Effetti",
      "frame": 1041,
      "start": 951,
      "end": 1131,
      "note": "Il volume si compone di tratti orientati che scorrono sulla forma.",
      "raw": true,
      "params": {
        "shading_mode": 16,
        "cell": 15,
        "ascii_gain": 1.62
      },
      "caption": "CAMPO DIREZIONALE  /  LINEE"
    },
    {
      "title": "ASCII HOLOGRAM",
      "group": "Effetti",
      "frame": 1221,
      "start": 1131,
      "end": 1311,
      "note": "Le sezioni luminose cambiano con la rotazione della scena.",
      "raw": true,
      "params": {
        "shading_mode": 15,
        "cell": 12,
        "ascii_gain": 1.28
      },
      "caption": "SLICES  /  GLITCH"
    },
    {
      "title": "ASCII DISINTEGRATION",
      "group": "Effetti",
      "frame": 1401,
      "start": 1311,
      "end": 1491,
      "note": "Il vento disperde i frammenti di glifi. Il nuovo valore iniziale è 10.",
      "raw": true,
      "params": {
        "shading_mode": 14,
        "cell": 15,
        "dis_wind": 10,
        "ascii_gain": 1.36
      },
      "caption": "WIND 10  /  SLIDER FINO A 50"
    },
    {
      "title": "GPU LIVE WARP",
      "group": "Performance",
      "frame": 1581,
      "start": 1491,
      "end": 1671,
      "note": "La scena continua a ruotare mentre Warp aggiorna le trasformazioni della mesh residente.",
      "raw": true,
      "params": {
        "light_mode": 1,
        "palette": 2,
        "cell": 13,
        "ambient": 0.18,
        "ascii_gain": 1.5
      },
      "caption": "MESH RESIDENTE  /  60 FPS VIDEO"
    },
    {
      "title": "HD ASCII RENDER",
      "group": "Lancio",
      "frame": 1761,
      "start": 1671,
      "end": 1851,
      "note": "Titolo di rilascio. Il download e il manuale sono disponibili sul sito.",
      "raw": true,
      "params": {
        "palette": 4,
        "ascii_gain": 1.46
      },
      "caption": "PER HOUDINI 22.0  /  V0.6.0"
    }
  ]
};
