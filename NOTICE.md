# Third-party code, models and data

Our code (MIT, see LICENSE) is our own implementation from papers and write-ups. Licences marked (unverified) were not checked
against the upstream text while preparing this repo.

## Code and models built on
- **Max Zwager, "Two Frames Is All You Need"**, 3rd place of the Nexar challenge. Write-up and code: <https://github.com/maxzw/nexar-collision-prediction>.
  `fcw_lab.py` is our reimplementation from the write-up; no code was copied from that repo. Licence of that repo: (unverified).
- **VideoMAE V2** (OpenGVLab), ViT-S weights distilled from ViT-g and `modeling_finetune.py`: <https://github.com/OpenGVLab/VideoMAEv2>.
  Not copied into this repo (no licence file available locally); fetch it into `third_party/`. Licence: (unverified).
- **BADAS-Open** (Nexar), Apache-2.0 per its repository, <https://github.com/getnexar/BADAS-Open>: teacher for the distilled student and a comparison row.
  Weights not included. BADAS-Open itself builds on **V-JEPA 2** (Meta).
- RiskProp (CVPR 2026, arXiv 2603.27165), Temporal Occurrence Prediction (NeurIPS 2025, arXiv 2510.22260), Chan et al. DSA (ACCV 2016), X3D (CVPR 2020), ResNet18: methods reimplemented, no code copied.
- YOLOv8m-seg (Ultralytics, AGPL-3.0 (unverified)) was used to make the vehicle masks for the two-frame models. Not included.

## Data
- **Nexar Dashcam Collision Prediction dataset**, Nexar Open Data License. Required citation:
  Moura, Daniel C., and Zvitia, Orly. "Nexar Collison Dataset." Hugging Face, 2025,
  https://huggingface.co/datasets/nexar-ai/nexar_collision_prediction
  The ten clips in `docs/data/` and `media/` are excerpts of at most 10 s each, with the model outputs of the comparison. They remain Nexar's.
