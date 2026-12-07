# Dashcam collision-anticipation model zoo

Seven collision-anticipation models trained and compared on the same Nexar split in the first two weeks of a project, plus the one that
ended up phone-sized: a ViT-S video student (21.9 M parameters) distilled from Nexar's BADAS-Open (331.6 M). All are scored on the
official Nexar test set (1,344 clips) with Nexar's own grouping. The distilled student reaches AP 0.891 / AUC 0.903, against 0.903 / 0.906 for BADAS-Open run by us,
0.857 for the same ViT-S without a teacher, 0.882 for a reimplementation of the 3rd-place two-frame model with time-horizon outputs, and 0.593 for a
time-to-collision rule. The two-frame model was also exported to Core ML and run on an iPhone. A static comparison site and a brake game (in `docs/`) replay ten Nexar clips with every model's risk.

## Demo

<!-- inline-videos -->
These play right here on GitHub (smaller copies; the full-quality files are in `media/`).

**Collision clip, mp4** ([full-quality file](media/zoo_00665.mp4))

https://github.com/user-attachments/assets/a0128745-73b5-40c1-85f1-0bcbf28d82ca

**normal-driving clip, mp4** ([full-quality file](media/zoo_01333_normal.mp4))

https://github.com/user-attachments/assets/334c4b2e-3b8f-4bf0-9fd2-9c10af94c323


[Collision clip, mp4](media/zoo_00665.mp4) | [normal-driving clip, mp4](media/zoo_01333_normal.mp4) | comparison site: open `docs/index.html` (or GitHub Pages on `docs/`), [models table](docs/models.html), [brake game](docs/game.html)

Ten Nexar clips of at most 10 s are used (our held-out split, not hand-picked). On the collision clip above, each model's own warning level is first reached at: BADAS-Open 2.3 s, distilled student 2.0 s, ViT-S without teacher 1.9 s, two-frame 0.07 s, rule 4.3 s (collision marked at 8.0 s, annotator alert at 6.3 s). On the normal clip shown second the ViT-S without teacher, the two-frame model and the rule also warn (2.2 s, 0.13 s, 0.43 s) while BADAS-Open and the distilled student stay silent. Two clips illustrate the early-warning problem; they are not a measurement.
Clips are Nexar's; see NOTICE.md. Made with `scripts/render_comparison.py`.

## Results

Official Nexar test, 1,344 clips, half ending just before a collision. One training run per model [1][2].

| Rank | System | Params | Public mAP | Private mAP | All AP | All AUC | False alarms at 80% recall |
|---|---|---|---|---|---|---|---|
| 1 | BADAS-Open (V-JEPA 2 ViT-L), run by us | 331.6 M | 0.908 | 0.900 | 0.903 | 0.906 | 15.9% |
| 2 | **ViT-S student distilled from BADAS-Open (ours)** | 21.9 M | 0.893 | 0.886 | 0.891 | 0.903 | 15.2% |
| 3 | Two-frame (3rd place) + time horizons (ours) | 22.6 M | 0.878 | 0.885 | 0.882 | 0.880 | 19.6% |
| 4 | Two-frame, yes/no labels (ours) | 22.6 M | 0.855 | 0.879 | 0.868 | 0.878 | 18.5% |
| 5 | ViT-S, no teacher (ours) | 21.9 M | 0.848 | 0.855 | 0.857 | 0.867 | 23.5% |
| 6 | Two-frame features + GRU (ours) | 23.6 M | 0.823 | 0.853 | 0.844 | 0.863 | 22.5% |
| 7 | Two-frame + RiskProp (ours) | 22.6 M | 0.805 | 0.816 | 0.819 | 0.812 | 31.1% |
| 8 | X3D-S video network (ours) | 3.0 M | 0.709 | 0.809 | 0.771 | 0.775 | 41.8% |
| 9 | Naive: one frame (baseline) | 11.2 M | 0.737 | 0.750 | 0.740 | 0.770 | 40.2% |
| 10 | Time-to-collision rule | none | 0.612 | 0.604 | 0.593 | 0.591 | 100% |

The student rows in the opening paragraph use the "All AP" and "All AUC" columns. The same BADAS-Open run is quoted elsewhere as 0.908 / 0.900 (public / private mAP): same model, different columns, not a disagreement.
The student in a later round of the project (pretrained with a future-feature objective) reached 0.9069 / 0.8997 public / private mAP [3]; see the sibling repo `collision-anticipation-jepa`.

Two-frame model on an iPhone 15 Pro (Core ML fp16, one run, Debug build, clip_00132 replayed in real time) [4]:

| Compute units | Self-check on two golden windows (expected 0.9644 / 0.0097) | One prediction |
|---|---|---|
| CPU only | 0.9639 / 0.0098, pass | 126.9 ms (median of 8) |
| CPU + GPU | 0.9644 / 0.0097, pass | 21.1 ms |
| All (chosen) | 0.9644 / 0.0099, pass | 17.0 ms; with the whole app pipeline p50 25.3 ms, p95 34.5 ms |

Sources (paths in the private research repo these were extracted from):
1. `docs/BENCHMARK.md` (current result table).
2. `docs/STATUS.md` (11-12 November: seven models in Colab, distillation, site and game).
3. `docs/SUMMARY_2026-11-28.md`, section 1 (Vietnamese text); independently re-read in `docs/sol_review_2026-12-01.md`.
4. iOS integration notes, section "Second collision model" (private app repository).
Parameter counts and the 80%-recall false-alarm column are from [1].

## What worked, what failed

- Worked: distillation. The same ViT-S goes from AP 0.857 to 0.891 with BADAS-Open's soft labels, and false alarms at 80% recall fall from 23.5% to 15.2%. The student is about 15 times smaller than its teacher (331.6 M vs 21.9 M) and 0.012 AP behind it.
- Worked: the two-frame model with time horizons (0.882) is the best model that runs in tens of milliseconds on a phone; horizon outputs beat plain yes/no labels (0.868).
- Did not work: RiskProp training did not beat plain yes/no labels in our runs (0.819 vs 0.868). The one-frame baseline and the time-to-collision rule (0.593, close to chance) are far below the learned models.
- Did not work as an app signal: scored only at the last frame of a clip, the test hides how models behave continuously. Run through a clip, most models warn too early on collision clips and several raise alarms on normal ones (see the demo); the app's warning level needed rethinking.
- On the phone, the two-frame model depends on a vehicle mask. The app's own detector boxes different things from the YOLOv8m-seg masks it was trained with, and on one collision clip (00132) the peak smoothed risk was 0.43 at the impact instead of the reference 0.95 [4]. This one case is a warning, not a statistic.
- Single seed per model: gaps of about 0.01 are not reliable [1].

## How it works

```mermaid
flowchart LR
    T[BADAS-Open teacher] -->|soft labels per 16-frame window| S[ViT-S student, 16 frames at 8 fps]
    L[Nexar crash labels] --> S
    S --> R[collision risk]
    F[frame + optical flow inside vehicle mask] --> M[two ResNet18 branches, 4 horizon heads]
    M --> R2[risk by horizon]
    M --> CM[Core ML fp16: flow + preprocessing inside the graph]
```

- `src/fcw/fcw_lab.py`: features (flow, vehicle masks, time to collision), the two-frame network, yes/no and RiskProp training, scoring.
- `src/fcw/fcw_zoo.py`: naive, horizons, GRU and X3D-S systems; official scoring with Nexar's grouping; report tables.
- `src/fcw/fcw_student.py`: the ViT-S student, frame cache, training with or without teacher soft labels, official scoring.
- `src/fcw/ttc.py`: the time-to-collision rule.
- `notebooks/FCW_riskprop_nexar.ipynb`: the Colab notebook that ran everything (zoo, BADAS-Open scoring, teacher soft labels, distillation).
- `export/zwager_coreml.py`, `export/zwager_check_mac.py`: PyTorch to Core ML export of the two-frame model and its Mac check (needs the trained `horizons.pt`, not included).
- `export/ios/TwoFrameCollisionModel.swift`, `TwoFrameLogic.swift`: the Swift inference code (frame pairing, mask from detector boxes, smoothing, compute-unit self-check). These are excerpts of an app and do not build alone; they use types of the app (`LearnedCollisionModel`).
- `docs/`: static comparison site and brake game, no build step.

## How to run

Checked on 7 December 2026 on a Mac (Python 3.11, torch 2.15.0, ffmpeg installed): the site, the demo render and byte-compilation of `src/fcw`.

```bash
pip install -r requirements.txt
# site: open docs/index.html in a browser, or serve it (index, models and game pages and data/clips.js all returned HTTP 200)
python -m http.server -d docs 8000        # then open http://localhost:8000/
# demo render from the clips and risk curves bundled in docs/data; needs ffmpeg on the PATH
python scripts/render_comparison.py --clip 00665 --out media/zoo_00665.mp4    # about 20 s; prints "wrote media/zoo_00665.mp4"
# training and scoring: run notebooks/FCW_riskprop_nexar.ipynb on a GPU runtime with the Nexar dataset and a Hugging Face token (your own, in the runtime's secret store)
# VideoMAE V2 network definition for the student (see NOTICE.md); this URL was checked (HTTP 200) on 7 December:
curl -L https://raw.githubusercontent.com/OpenGVLab/VideoMAEv2/master/models/modeling_finetune.py -o third_party/modeling_finetune.py
```

The `src/fcw` modules compile (`py_compile`); they were not re-run end to end after removing the original machine paths (unverified). The notebook was not re-run (unverified).

## Checkpoints

Weights are not in git. They are assets of the GitHub Release [v1.0](https://github.com/workcaominh-gif/dashcam-collision-model-zoo/releases/tag/v1.0): the distilled ViT-S student (`student_vits_kd_fp16.pt`, AP 0.891 / AUC 0.903, a `fcw_student.Student` state_dict with `net.*` keys) and the two-frame model with horizon heads (`horizons_fp16.pt`, a `fcw_zoo.MultiHorizon` state_dict, AP 0.882 / AUC 0.880). Both were copied from the cloud drive (`release/DRIVE_CHECKPOINTS_WANTED.txt`); both load with `strict=True` into their classes (checked on 07/12/2026; the student also runs a forward pass). Sizes and the Core ML packages: [release/CHECKPOINTS.md](release/CHECKPOINTS.md). Both are trained on Nexar (Open Data License, attribution); the student is distilled from BADAS-Open (Apache-2.0).

## Data and licences

Nexar Dashcam Collision Prediction dataset (Nexar Open Data License, citation in NOTICE.md); BADAS-Open (Apache-2.0) as teacher; VideoMAE V2 ViT-S weights; YOLOv8m-seg for masks. The site's `models.html` also shows numbers that were measured on a private set of Vietnamese dashcam clips; the clips themselves are not included.

## Limitations

- One training run per model; official-test gaps below about 0.01 are not meaningful.
- The official test scores only the last frame of each clip; it does not measure false alarms per hour of real driving.
- The comparison clips are ten Nexar clips, not a statistic.
- The two-frame model needs a vehicle mask; the phone substitute (detector boxes) differs from training masks.
- The iPhone timings are one run on one phone in a Debug build.
- The distilled-student and two-frame weights were not on the machine where this repo was prepared; they come from the cloud drive and were not load-checked in this repo.

## Citation of work built on

- Max Zwager, "Two Frames Is All You Need" (Nexar challenge, 3rd place), <https://github.com/maxzw/nexar-collision-prediction>.
- Nexar, BADAS, 2025, <https://arxiv.org/abs/2510.14876>; BADAS-Open <https://github.com/getnexar/BADAS-Open>; V-JEPA 2 <https://arxiv.org/abs/2506.09985>.
- VideoMAE V2, CVPR 2023, <https://arxiv.org/abs/2303.16727>; X3D, CVPR 2020, <https://arxiv.org/abs/2004.04730>.
- Accident anticipation via temporal occurrence prediction (NeurIPS 2025) <https://arxiv.org/abs/2510.22260>; RiskProp (CVPR 2026) <https://arxiv.org/abs/2603.27165>; Chan et al., ACCV 2016.
- Moura, Daniel C., and Zvitia, Orly. "Nexar Collison Dataset." Hugging Face, 2025, https://huggingface.co/datasets/nexar-ai/nexar_collision_prediction
