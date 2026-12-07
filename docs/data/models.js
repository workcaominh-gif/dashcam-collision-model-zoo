window.MODELS = {
 "threshold": 0.9,
 "persists": [
  1,
  2
 ],
 "vn_clips": {
  "crash": 31,
  "near_miss": 338,
  "normal": 450
 },
 "models": [
  {
   "key": "teacher",
   "name": "BADAS-Open (V-JEPA 2 ViT-L, Nexar)",
   "family": "Reference",
   "size_m": 331.6,
   "on_phone": false,
   "in_demo": true,
   "official": {
    "public": 0.908,
    "private": 0.9,
    "ap": 0.902,
    "auc": 0.906,
    "fa80": 0.159,
    "r5": 0.591
   },
   "official_src": "report_official.md",
   "vn": {},
   "vn_src": null,
   "vn_ap": null,
   "vn_ap_src": null,
   "note": "Trained by Nexar on data that includes the Nexar training videos. Too large for a phone; our teacher."
  },
  {
   "key": "jepa_prod",
   "name": "jepa_prod: JEPA pretraining + the exact production distillation recipe",
   "family": "Video student (ViT-S, 16 frames)",
   "size_m": 21.9,
   "on_phone": false,
   "in_demo": false,
   "official": {
    "public": 0.9069346751795528,
    "private": 0.8996308969083365,
    "ap": 0.9024573357647058,
    "auc": 0.9073660714285715,
    "fa80": 0.15625,
    "r5": 0.5803571428571429
   },
   "official_src": "report_student_vits_jepa_prod.json",
   "vn": {
    "1": {
     "crash_warned": 0.484,
     "crash_median_lead": 0.0,
     "near_miss_warned": 0.302,
     "near_miss_median_lead": 0.0,
     "normal_clips_warned": 0.133,
     "warnings_per_hour": 71.1
    },
    "2": {
     "crash_warned": 0.323,
     "crash_median_lead": 0.0,
     "near_miss_warned": 0.219,
     "near_miss_median_lead": 0.0,
     "normal_clips_warned": 0.069,
     "warnings_per_hour": 31.7
    }
   },
   "vn_src": "vn_compare_prod.json",
   "vn_ap": null,
   "vn_ap_src": null,
   "note": "The production student (student_vits_kd) pretrained to predict BADAS-Open's present and future features (V-JEPA style), then the production distillation recipe on Nexar unchanged. Kept epoch 1."
  },
  {
   "key": "vn_jepa_prod",
   "name": "vn_jepa_prod: jepa_prod + Vietnamese clips",
   "family": "Video student (ViT-S, 16 frames)",
   "size_m": 21.9,
   "on_phone": false,
   "in_demo": true,
   "official": {
    "public": null,
    "private": null,
    "ap": null,
    "auc": null,
    "fa80": null,
    "r5": null
   },
   "official_src": "not scored on the official Nexar test after VN tuning (Nexar val mAP 0.912 at the kept epoch, vn_jepa_prod.json (Colab run vn_jepa_prod, kept epoch 6))",
   "vn": {
    "1": {
     "crash_warned": 0.839,
     "crash_median_lead": 0.5,
     "near_miss_warned": 0.609,
     "near_miss_median_lead": 0.37,
     "normal_clips_warned": 0.173,
     "warnings_per_hour": 101.9
    },
    "2": {
     "crash_warned": 0.774,
     "crash_median_lead": 0.37,
     "near_miss_warned": 0.512,
     "near_miss_median_lead": 0.0,
     "normal_clips_warned": 0.113,
     "warnings_per_hour": 55.6
    }
   },
   "vn_src": "vn_compare_prod.json",
   "vn_ap": null,
   "vn_ap_src": null,
   "note": "New. jepa_prod fine-tuned on Vietnamese clips with the phone model's settings (VN val mAP 0.715, Nexar val mAP 0.912 at the kept epoch; held-out crash vs normal AP not in the repo). On the iPhone as the 7th choice 'Video 16 khung \u00b7 JEPA prod (VN)'."
  },
  {
   "key": "aplusvn",
   "name": "A+ VN: version A+ fine-tuned for Vietnam",
   "family": "Video student (ViT-S, 16 frames)",
   "size_m": 21.9,
   "on_phone": false,
   "in_demo": true,
   "official": {
    "public": null,
    "private": null,
    "ap": null,
    "auc": null,
    "fa80": null,
    "r5": null
   },
   "official_src": "not scored on the official Nexar test after VN tuning (Nexar-proxy mAP 0.880 on our held-out split)",
   "vn": {},
   "vn_src": null,
   "vn_ap": 0.857,
   "vn_ap_src": "eval/results/fcw/overnight_2026-11-28/AplusVN_alert_vntest.json (VN test: 83 crash or near-miss vs 225 normal clips)",
   "note": "New 28/11. Version A+ (imagination-pretrained) fine-tuned on Nexar + Vietnamese clips (AplusVN_alert.pt). On the iPhone as 'student_version_a_plus_vn', warn 0.96 / danger 0.98 (calib_2026-11-28.md: 48 / 30 false alerts per hour, crash recall 82% / 76%). No official Nexar score and no 0.9-threshold row here: ranked by the Vietnamese test. The VN AP shown is on the newer 9-crash + 74-near-miss test against 225 normal clips (phone model on the same test: 0.828), not the same set as the other rows."
  },
  {
   "key": "aplusvnext",
   "name": "A+ VN + DADA/CAP: A+ VN with two crash datasets added",
   "family": "Video student (ViT-S, 16 frames)",
   "size_m": 21.9,
   "on_phone": false,
   "in_demo": true,
   "official": {
    "public": null,
    "private": null,
    "ap": null,
    "auc": null,
    "fa80": null,
    "r5": null
   },
   "official_src": "not scored on the official Nexar test after VN tuning (Nexar-proxy mAP 0.880 on our held-out split)",
   "vn": {},
   "vn_src": null,
   "vn_ap": 0.839,
   "vn_ap_src": "eval/results/fcw/overnight_2026-11-28/AplusVN_all_vntest.json (VN test: 83 crash or near-miss vs 225 normal clips)",
   "note": "New 28/11. As A+ VN, with DADA-2000 and CAP crash clips added (AplusVN_all.pt). On the iPhone as 'student_version_a_plus_vn_ext', warn 0.98 / danger 0.985 (48 / 33 false alerts per hour, crash recall 82% / 76%). Slightly lower VN test AP than A+ VN (same newer VN test as A+ VN, 0.828 for the phone model)."
  },
  {
   "key": "jepa_alert",
   "name": "jepa_alert: JEPA pretraining + production distillation, labels from Nexar's human alert time",
   "family": "Video student (ViT-S, 16 frames)",
   "size_m": 21.9,
   "on_phone": false,
   "in_demo": true,
   "official": {
    "public": 0.9094,
    "private": 0.8978,
    "ap": 0.9025,
    "auc": 0.9069,
    "fa80": 0.1622,
    "r5": 0.5685
   },
   "official_src": "Colab run student_vits_jepa_alert, FINAL line of the official test (20/11)",
   "vn": {
    "1": {
     "crash_warned": 0.484,
     "crash_median_lead": 0.0,
     "near_miss_warned": 0.287,
     "near_miss_median_lead": 0.0,
     "normal_clips_warned": 0.124,
     "warnings_per_hour": 63.3
    },
    "2": {
     "crash_warned": 0.323,
     "crash_median_lead": 0.0,
     "near_miss_warned": 0.207,
     "near_miss_median_lead": 0.0,
     "normal_clips_warned": 0.062,
     "warnings_per_hour": 29.1
    }
   },
   "vn_src": "vn_compare_jepa_alert.json",
   "vn_ap": null,
   "vn_ap_src": null,
   "note": "New 20/11. The same pretrained backbone as jepa_h3n; danger labelled from the human 'danger visible' time, teacher scores as they are (no 0.9 floor), no 3 s horizon. Kept epoch 1 of 5."
  },
  {
   "key": "vn_jepa_alert",
   "name": "vn_jepa_alert: jepa_alert + Vietnamese clips",
   "family": "Video student (ViT-S, 16 frames)",
   "size_m": 21.9,
   "on_phone": false,
   "in_demo": false,
   "official": {
    "public": null,
    "private": null,
    "ap": 0.9031,
    "auc": null,
    "fa80": null,
    "r5": null
   },
   "official_src": "Colab run vn_jepa_alert (20/11) (Nexar all AP after VN tuning)",
   "vn": {
    "1": {
     "crash_warned": 0.839,
     "crash_median_lead": 0.5,
     "near_miss_warned": 0.598,
     "near_miss_median_lead": 0.37,
     "normal_clips_warned": 0.18,
     "warnings_per_hour": 110.4
    },
    "2": {
     "crash_warned": 0.774,
     "crash_median_lead": 0.37,
     "near_miss_warned": 0.494,
     "near_miss_median_lead": 0.0,
     "normal_clips_warned": 0.111,
     "warnings_per_hour": 54.8
    }
   },
   "vn_src": "vn_compare_jepa_alert.json",
   "vn_ap": 0.839,
   "vn_ap_src": "Colab run vn_jepa_alert (20/11)",
   "note": "New 20/11. jepa_alert fine-tuned on Vietnamese clips with the phone model's settings. On the iPhone as the 6th choice 'Video 16 khung \u00b7 JEPA + nh\u00e3n c\u1ea3nh b\u00e1o'."
  },
  {
   "key": "vn_jepa_h3n",
   "name": "vn_jepa_h3n: JEPA pretraining + 3 s horizon + Vietnamese clips",
   "family": "Video student (ViT-S, 16 frames)",
   "size_m": 21.9,
   "on_phone": false,
   "in_demo": false,
   "official": {
    "public": null,
    "private": null,
    "ap": 0.895,
    "auc": null,
    "fa80": null,
    "r5": null
   },
   "official_src": "Colab run vn_jepa_h3n (20/11) (Nexar all AP after VN tuning)",
   "vn": {
    "1": {
     "crash_warned": 0.839,
     "crash_median_lead": 1.37,
     "near_miss_warned": 0.731,
     "near_miss_median_lead": 1.5,
     "normal_clips_warned": 0.291,
     "warnings_per_hour": 200.3
    },
    "2": {
     "crash_warned": 0.839,
     "crash_median_lead": 1.0,
     "near_miss_warned": 0.66,
     "near_miss_median_lead": 1.13,
     "normal_clips_warned": 0.22,
     "warnings_per_hour": 120.7
    }
   },
   "vn_src": "vn_compare_jepa_h3n.json",
   "vn_ap": 0.818,
   "vn_ap_src": "Colab run vn_jepa_h3n (20/11)",
   "note": "New 20/11. jepa_h3n fine-tuned on Vietnamese clips. On the iPhone as the 5th choice 'Video 16 khung \u00b7 d\u1ef1 \u0111o\u00e1n t\u01b0\u01a1ng lai (JEPA)'."
  },
  {
   "key": "jepa_h3n",
   "name": "jepa_h3n: distilled student + JEPA future-feature pretraining + 3 s horizon",
   "family": "Video student (ViT-S, 16 frames)",
   "size_m": 21.9,
   "on_phone": false,
   "in_demo": true,
   "official": {
    "public": 0.905,
    "private": 0.8913,
    "ap": 0.896,
    "auc": 0.9052,
    "fa80": 0.1592,
    "r5": 0.5387
   },
   "official_src": "Colab run student_vits_jepa_h3n, FINAL line of the official test (20/11)",
   "vn": {
    "1": {
     "crash_warned": 0.71,
     "crash_median_lead": 0.37,
     "near_miss_warned": 0.592,
     "near_miss_median_lead": 0.5,
     "normal_clips_warned": 0.429,
     "warnings_per_hour": 316.7
    },
    "2": {
     "crash_warned": 0.645,
     "crash_median_lead": 0.13,
     "near_miss_warned": 0.488,
     "near_miss_median_lead": 0.0,
     "normal_clips_warned": 0.34,
     "warnings_per_hour": 192.6
    }
   },
   "vn_src": "vn_compare_jepa_h3n.json",
   "vn_ap": null,
   "vn_ap_src": null,
   "note": "New 20/11. student_vits_kd pretrained to predict BADAS-Open's present and future features (V-JEPA style), then the h3n recipe."
  },
  {
   "key": "student_kd",
   "name": "student_vits_kd: ViT-S student taught by BADAS-Open",
   "family": "Video student (ViT-S, 16 frames)",
   "size_m": 21.9,
   "on_phone": false,
   "in_demo": true,
   "official": {
    "public": 0.8926391863934288,
    "private": 0.8858361624518563,
    "ap": 0.8912537920872454,
    "auc": 0.9032394858985262,
    "fa80": 0.15178571428571427,
    "r5": 0.5982142857142857
   },
   "official_src": "report_student_kd.json",
   "vn": {
    "1": {
     "crash_warned": 0.774,
     "crash_median_lead": 0.37,
     "near_miss_warned": 0.527,
     "near_miss_median_lead": 0.0,
     "normal_clips_warned": 0.36,
     "warnings_per_hour": 229.4
    },
    "2": {
     "crash_warned": 0.645,
     "crash_median_lead": 0.13,
     "near_miss_warned": 0.405,
     "near_miss_median_lead": 0.0,
     "normal_clips_warned": 0.231,
     "warnings_per_hour": 125.8
    }
   },
   "vn_src": "vn_compare.json",
   "vn_ap": null,
   "vn_ap_src": null,
   "note": "The base of every later student."
  },
  {
   "key": "phone",
   "name": "student_vits_kd_vn: kd + Vietnamese clips",
   "family": "Video student (ViT-S, 16 frames)",
   "size_m": 21.9,
   "on_phone": true,
   "in_demo": false,
   "official": {
    "public": null,
    "private": null,
    "ap": null,
    "auc": null,
    "fa80": null,
    "r5": null
   },
   "official_src": "never scored on the official Nexar test",
   "vn": {
    "1": {
     "crash_warned": 0.806,
     "crash_median_lead": 0.63,
     "near_miss_warned": 0.595,
     "near_miss_median_lead": 0.37,
     "normal_clips_warned": 0.211,
     "warnings_per_hour": 117.3
    },
    "2": {
     "crash_warned": 0.774,
     "crash_median_lead": 0.37,
     "near_miss_warned": 0.485,
     "near_miss_median_lead": 0.0,
     "normal_clips_warned": 0.138,
     "warnings_per_hour": 60.8
    }
   },
   "vn_src": "vn_compare.json",
   "vn_ap": null,
   "vn_ap_src": null,
   "note": "On the phone today (Core ML student_vits_kd_vn_heat_fp16)."
  },
  {
   "key": "h3n",
   "name": "h3n: kd + 3 s danger horizon",
   "family": "Video student (ViT-S, 16 frames)",
   "size_m": 21.9,
   "on_phone": false,
   "in_demo": false,
   "official": {
    "public": 0.889,
    "private": 0.877,
    "ap": 0.878,
    "auc": null,
    "fa80": 0.156,
    "r5": null
   },
   "official_src": "docs/recap/main-session.md, 18/11 (h3n official test run log); all AP: docs/recap/combined-timeline.md, 18/11 (vn_h3n run log) (before VN tuning)",
   "vn": {
    "1": {
     "crash_warned": 0.903,
     "crash_median_lead": 1.0,
     "near_miss_warned": 0.76,
     "near_miss_median_lead": 1.27,
     "normal_clips_warned": 0.636,
     "warnings_per_hour": 590.7
    },
    "2": {
     "crash_warned": 0.774,
     "crash_median_lead": 0.5,
     "near_miss_warned": 0.657,
     "near_miss_median_lead": 0.63,
     "normal_clips_warned": 0.549,
     "warnings_per_hour": 367.2
    }
   },
   "vn_src": "vn_compare.json",
   "vn_ap": 0.411,
   "vn_ap_src": "docs/recap/combined-timeline.md, 18/11 (vn_h3n run log) (before VN tuning)",
   "note": "Danger label moved from 1.5 s to 3 s before the crash."
  },
  {
   "key": "vn_h3n",
   "name": "vn_h3n: h3n + Vietnamese clips",
   "family": "Video student (ViT-S, 16 frames)",
   "size_m": 21.9,
   "on_phone": false,
   "in_demo": false,
   "official": {
    "public": null,
    "private": null,
    "ap": 0.871,
    "auc": null,
    "fa80": null,
    "r5": null
   },
   "official_src": "docs/recap/combined-timeline.md, 18/11 (vn_h3n run log) (Nexar all AP after VN tuning)",
   "vn": {
    "1": {
     "crash_warned": 0.903,
     "crash_median_lead": 1.63,
     "near_miss_warned": 0.728,
     "near_miss_median_lead": 1.13,
     "normal_clips_warned": 0.316,
     "warnings_per_hour": 238.8
    },
    "2": {
     "crash_warned": 0.774,
     "crash_median_lead": 0.73,
     "near_miss_warned": 0.615,
     "near_miss_median_lead": 0.37,
     "normal_clips_warned": 0.22,
     "warnings_per_hour": 119.0
    }
   },
   "vn_src": "vn_compare.json",
   "vn_ap": 0.734,
   "vn_ap_src": "docs/recap/combined-timeline.md, 18/11 (vn_h3n run log)",
   "note": ""
  },
  {
   "key": "horizons",
   "name": "Zwager two-frame + time horizons (ours)",
   "family": "Two-frame (ResNet18 x2)",
   "size_m": 22.6,
   "on_phone": false,
   "in_demo": true,
   "official": {
    "public": 0.878,
    "private": 0.885,
    "ap": 0.882,
    "auc": 0.88,
    "fa80": 0.196,
    "r5": 0.49
   },
   "official_src": "report_official.md",
   "vn": {},
   "vn_src": null,
   "vn_ap": null,
   "vn_ap_src": null,
   "note": ""
  },
  {
   "key": "binary",
   "name": "Zwager two-frame, yes/no labels (ours)",
   "family": "Two-frame (ResNet18 x2)",
   "size_m": 22.6,
   "on_phone": false,
   "in_demo": true,
   "official": {
    "public": 0.855,
    "private": 0.879,
    "ap": 0.868,
    "auc": 0.878,
    "fa80": 0.185,
    "r5": 0.506
   },
   "official_src": "report_official.md",
   "vn": {},
   "vn_src": null,
   "vn_ap": null,
   "vn_ap_src": null,
   "note": ""
  },
  {
   "key": "student",
   "name": "VideoMAE V2 ViT-S, no teacher (ours)",
   "family": "Video student (ViT-S, 16 frames)",
   "size_m": 21.9,
   "on_phone": false,
   "in_demo": true,
   "official": {
    "public": 0.8483111475038827,
    "private": 0.8545420765374446,
    "ap": 0.8571879451970208,
    "auc": 0.8671974649234693,
    "fa80": 0.23511904761904762,
    "r5": 0.4791666666666667
   },
   "official_src": "report_student.json",
   "vn": {},
   "vn_src": null,
   "vn_ap": null,
   "vn_ap_src": null,
   "note": ""
  },
  {
   "key": "gru",
   "name": "Zwager two-frame features + GRU (ours)",
   "family": "Two-frame + GRU",
   "size_m": 23.6,
   "on_phone": false,
   "in_demo": true,
   "official": {
    "public": 0.823,
    "private": 0.853,
    "ap": 0.844,
    "auc": 0.863,
    "fa80": 0.225,
    "r5": 0.376
   },
   "official_src": "report_official.md",
   "vn": {},
   "vn_src": null,
   "vn_ap": null,
   "vn_ap_src": null,
   "note": ""
  },
  {
   "key": "riskprop",
   "name": "Zwager two-frame + RiskProp (ours)",
   "family": "Two-frame (ResNet18 x2)",
   "size_m": 22.6,
   "on_phone": false,
   "in_demo": true,
   "official": {
    "public": 0.805,
    "private": 0.816,
    "ap": 0.819,
    "auc": 0.812,
    "fa80": 0.311,
    "r5": 0.36
   },
   "official_src": "report_official.md",
   "vn": {},
   "vn_src": null,
   "vn_ap": null,
   "vn_ap_src": null,
   "note": ""
  },
  {
   "key": "video",
   "name": "X3D-S video network (ours)",
   "family": "Video network (X3D-S)",
   "size_m": 3.0,
   "on_phone": false,
   "in_demo": true,
   "official": {
    "public": 0.709,
    "private": 0.809,
    "ap": 0.771,
    "auc": 0.775,
    "fa80": 0.418,
    "r5": 0.265
   },
   "official_src": "report_official.md",
   "vn": {},
   "vn_src": null,
   "vn_ap": null,
   "vn_ap_src": null,
   "note": ""
  },
  {
   "key": "naive",
   "name": "Naive: one frame (baseline)",
   "family": "One frame (ResNet18)",
   "size_m": 11.2,
   "on_phone": false,
   "in_demo": true,
   "official": {
    "public": 0.737,
    "private": 0.75,
    "ap": 0.74,
    "auc": 0.77,
    "fa80": 0.402,
    "r5": 0.229
   },
   "official_src": "report_official.md",
   "vn": {},
   "vn_src": null,
   "vn_ap": null,
   "vn_ap_src": null,
   "note": ""
  },
  {
   "key": "ttc",
   "name": "Time-to-collision rule (the app today)",
   "family": "Rule",
   "size_m": 0,
   "on_phone": false,
   "in_demo": true,
   "official": {
    "public": 0.612,
    "private": 0.604,
    "ap": 0.593,
    "auc": 0.591,
    "fa80": 1.0,
    "r5": 0.138
   },
   "official_src": "report_official.md",
   "vn": {},
   "vn_src": null,
   "vn_ap": null,
   "vn_ap_src": null,
   "note": "No learned parameters."
  }
 ]
};
