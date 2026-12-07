# Checkpoints

**No weights were prepared for this repo.** The distilled ViT-S student (`student_vits_kd.pt`, AP 0.891 / AUC 0.903) and the
two-frame `horizons.pt` exist only on a cloud drive; no `.pt` of either was found on the machine this repo was prepared on
(searched the training checkpoint folder and the local models folder). So no fp16 slimming or output check could be done.
The coordinator can fetch them from the drive; the distilled student would be `fcw_student.Student` state_dict (keys `net.*`, 87.6 MB fp32, ~44 MB fp16),
the two-frame model a `fcw_zoo.MultiHorizon` state_dict.

A different ViT-S student that **is** on disk, `student_vits_jepa_prod.pt` (87,583,251 B), is the later student distilled from BADAS-Open and then pretrained with
JEPA features (official test 0.9069 / 0.8997 public/private). It is not the 0.891 model and is the starting point of the sibling repo `collision-anticipation-jepa`; it was not prepared here.

On-device artefacts found locally (Core ML, fp16; not copied into git, not published here). Zipped with `zip -r -X`; the zip hash depends on file timestamps and identifies this zip only.

| Package | Local source | Directory size | Zip size (B) | Zip sha256 | What it is |
|---|---|---|---|---|---|
| `student_vits_kd_fp16.mlpackage` | local models folder, `fcw/export/` | 43 MB | 41,308,013 | `cf74220403b0437128e60058eea90300b82ee110ed9abe2bad2b767cac8255c1` | the distilled ViT-S student (16 frames) |
| `zwager_horizons_fp16.mlpackage` | iOS app models folder, branch `feature/ios-two-frame` | 49 MB | 41,890,794 | `da7a88207ae6c4084e4bdefbdf0e792db9a5e70d67bba54a5edeb37985977854` | the two-frame model with 4 horizon heads, flow and preprocessing inside the graph |

Publishability: the distilled student is derived from BADAS-Open (Apache-2.0) and trained on Nexar data (Nexar Open Data License: use with attribution); publishable with attribution once the .pt is fetched. The two-frame model is trained on Nexar only: publishable with attribution. YOLO masks are made at inference by a separate detector, not part of the weights.
