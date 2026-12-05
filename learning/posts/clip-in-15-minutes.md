Vision-language models (VLMs) such as **CLIP** learn to place images and text in the *same* vector space. Once you have that, a lot of tasks become a simple nearest-neighbour search: zero-shot classification, text-to-image search, even the first stage of a video retrieval pipeline.

## The core idea

CLIP has two encoders:

- an **image encoder** (a ViT or ResNet) that maps an image to a vector, and
- a **text encoder** (a Transformer) that maps a sentence to a vector of the same size.

During training, it sees millions of (image, caption) pairs. A contrastive loss pulls each image towards *its* caption and pushes it away from every other caption in the batch. After training, "a photo of a dog on the beach" and an actual photo of a dog on the beach end up close together.

> Similarity is just the cosine between two normalized vectors. Everything else is engineering.

## A tiny text-to-image search engine

```python
import torch, open_clip
from PIL import Image

model, _, preprocess = open_clip.create_model_and_transforms(
    "ViT-B-32", pretrained="laion2b_s34b_b79k")
tokenizer = open_clip.get_tokenizer("ViT-B-32")
model.eval()

paths = ["beach.jpg", "city.jpg", "kitchen.jpg"]
images = torch.stack([preprocess(Image.open(p)) for p in paths])

with torch.no_grad():
    img_emb = model.encode_image(images)
    img_emb /= img_emb.norm(dim=-1, keepdim=True)

def search(query, k=3):
    with torch.no_grad():
        q = model.encode_text(tokenizer([query]))
        q /= q.norm(dim=-1, keepdim=True)
    scores = (q @ img_emb.T).squeeze(0)
    top = scores.topk(min(k, len(paths)))
    return [(paths[i], round(s.item(), 3)) for s, i in zip(*top)]

print(search("a dog running on the sand"))
```

For a real collection you would pre-compute the image embeddings once and store them in a vector index such as FAISS.

## Where it breaks

1. **Counting and spatial relations.** "Two cats to the left of a chair" is hard; CLIP behaves more like a bag of concepts.
2. **Fine-grained or domain-specific text.** Medical, legal or Vietnamese queries may need a multilingual or fine-tuned model.
3. **Time.** A single image embedding knows nothing about *what happens next*. For video, you need to combine frame-level scores over time.

## Exercises

- Try prompt templates: compare `"dog"` with `"a photo of a dog"`. Which gives better zero-shot accuracy?
- Replace the three images with 1,000 frames from a video and time the search with and without FAISS.
