A saliency map is the most familiar picture in Explainable AI: a heatmap over an image showing "where the model looked". They are easy to produce and easy to over-interpret. These are my notes on using them well.

## Three common methods

| Method | How it works | Pros | Cons |
|---|---|---|---|
| Vanilla gradients | ∂score / ∂pixel | Simple, model-agnostic | Very noisy |
| SmoothGrad | Average gradients over noisy copies of the input | Cleaner maps | Slower (many passes) |
| Grad-CAM | Weight the last conv feature maps by their pooled gradients | Class-discriminative, readable | Low resolution, needs a CNN-like layer |

## Grad-CAM in a few lines

```python
import torch, torch.nn.functional as F

def grad_cam(model, layer, x, cls):
    feats, grads = {}, {}
    h1 = layer.register_forward_hook(lambda m, i, o: feats.update(a=o))
    h2 = layer.register_full_backward_hook(lambda m, gi, go: grads.update(g=go[0]))
    model.zero_grad()
    model(x)[0, cls].backward()
    h1.remove(); h2.remove()

    weights = grads["g"].mean(dim=(2, 3), keepdim=True)   # pooled gradients
    cam = F.relu((weights * feats["a"]).sum(dim=1))        # weighted sum
    cam = F.interpolate(cam[None], size=x.shape[-2:], mode="bilinear")[0, 0]
    return (cam - cam.min()) / (cam.max() - cam.min() + 1e-8)
```

## Sanity checks before you trust a heatmap

The paper *Sanity Checks for Saliency Maps* (Adebayo et al., NeurIPS 2018) showed that some methods produce almost the same map even when the model's weights are randomized. In other words, the map was explaining the **image**, not the **model**.

Two quick tests:

1. **Model randomization:** re-initialize the top layers and regenerate the map. If it barely changes, be suspicious.
2. **Deletion curve:** progressively remove the most "important" pixels and plot the class score. A faithful map should make the score drop quickly.

## Takeaways

- A heatmap is a *hypothesis* about the model, not a proof.
- Always pair a visual explanation with a quantitative faithfulness test.
- For high-stakes use, consider concept-based or inherently interpretable models instead of post-hoc explanations alone.
