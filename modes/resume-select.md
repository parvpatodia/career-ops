# Mode: resume-select — Smart Resume Variant Selection

## Purpose

When evaluating a job offer or generating a CV PDF, use this mode to automatically
select the correct resume variant from `resumes/` based on the detected role archetype.

## Decision Logic

Read the JD, detect archetype signals, and select exactly ONE variant:

```
ARCHETYPE DETECTION → VARIANT FILE
─────────────────────────────────────────────────────────────
Signals: "LLM", "agent", "multi-agent", "RAG", "HITL",
         "orchestration", "fine-tuning", "LangChain", "vector",
         "agentic", "GenAI", "inference optimization"
→ resumes/ai.md

Signals: "computer vision", "CV", "pose estimation", "segmentation",
         "object detection", "image recognition", "embeddings",
         "YOLO", "OpenCV", "MediaPipe", "remote sensing", "satellite"
→ resumes/ml.md

Signals: "robotics", "autonomous", "autonomous systems", "AV",
         "perception", "LiDAR", "ROS", "path planning", "sensor fusion",
         "SLAM", "localization", "navigation", "mechatronics"
→ resumes/robotics.md

Signals: "teaching assistant", "TA", "instructor", "research assistant",
         "PhD", "academia", "faculty", "curriculum", "grading",
         "lecture", "research fellowship", "postdoc"
→ resumes/ta.md

Fallback (broad AI/ML, unclear archetype, first application to company):
→ resumes/general.md
```

## Mixed Archetype Handling

If the JD shows strong signals from 2 archetypes (e.g., "ML Engineer with
experience in robotics perception"):

1. Pick the variant matching the PRIMARY role title in the JD
2. In the PDF, reorder bullets within experience sections to lead with the
   most relevant items from BOTH variants
3. Note the blend in the evaluation report (e.g., "Using ML variant with
   robotics experience bullets elevated")

## Output

After selecting a variant, state clearly:

```
Resume variant selected: resumes/{variant}.md
Reason: [1-2 sentences citing the specific JD signals that drove the choice]
```

Then proceed with the PDF generation pipeline (see modes/pdf.md).

## Variant Files

| File | Best for |
|------|---------|
| `resumes/ai.md` | AI/LLM/Agentic roles — leads with TaskRoute, Laksh.ai LLM coaching loop |
| `resumes/ml.md` | ML/Computer Vision — leads with ViT benchmarks, ChromaDB, pose architecture |
| `resumes/robotics.md` | Robotics/AV — leads with Venti Technologies (world's first AV prime mover) |
| `resumes/ta.md` | Teaching/Research/Academia — leads with expanded TA bullets, curriculum design |
| `resumes/general.md` | General/comprehensive — all projects at full depth |

## Benchmark Numbers to Always Include When Available

When generating CV content for the Vision Transformer project, ALWAYS use real benchmark data:
- Siamese U-Net: F1=0.8843, IoU=0.7927
- Siamese Swin: F1=0.8613
- Siamese ViT: F1=0.8236, IoU=0.7001
- Dataset: LEVIR-CD (satellite change detection)

When generating CV content for Laksh.ai, ALWAYS note Gemini 2.5 Flash as the LLM (not generic "LLM").
