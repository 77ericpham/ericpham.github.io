Research code has a reputation for being impossible to re-run six months later, often by its own author. You don't need a full production MLOps platform to fix that. This is the short checklist I share with students starting a thesis or competition project.

## 1. Make runs reproducible

```python
import random, numpy as np, torch

def set_seed(seed: int = 42):
    random.seed(seed)
    np.random.seed(seed)
    torch.manual_seed(seed)
    torch.cuda.manual_seed_all(seed)
```

- Fix seeds, and **log** them with every run.
- Pin dependencies (`requirements.txt` with versions, or a lock file).

## 2. Put every knob in a config file

Hard-coded learning rates in `train.py` are how results get lost. Keep a YAML config per experiment:

```yaml
model: vit_b_32
lr: 3.0e-4
batch_size: 64
epochs: 20
seed: 42
data: data/v2/
```

## 3. Track experiments, not just checkpoints

Use any tracker (MLflow, Weights & Biases, or even a CSV) and record for each run:

- the git commit hash,
- the config,
- the metrics, and
- where the checkpoint lives.

## 4. Version your data

If the dataset changes, results change. Name dataset snapshots (`data/v1`, `data/v2`) or use a tool such as DVC. Never silently overwrite the training set.

## 5. Automate the boring checks

A small CI job that runs `pytest` on a tiny batch catches shape errors and broken imports before a 10-hour training run does.

## The checklist

- [ ] Seed fixed and logged
- [ ] Dependencies pinned
- [ ] Config file per experiment
- [ ] Commit hash recorded with metrics
- [ ] Dataset version recorded
- [ ] Smoke test runs in under a minute

None of this is glamorous, but it is the difference between "it worked once" and a result you can publish.
