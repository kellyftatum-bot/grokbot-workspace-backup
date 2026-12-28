# 6. "Hear it answer" demo block (id="hear-it-answer", directly under hero)
Files: public/media/hear-it-answer-540.mp4 (540x960, H.264/AAC, faststart, 22.6s, ~820 KB) and public/media/hear-it-answer-poster.jpg.
Source: ads/assistant-2026-10-30/C-9x16-talkinghead-v5.mp4 (the approved, posted ad).

Markup:
```html
<section id="hear-it-answer">
  <h2>Hear it answer</h2>
  <p>A missed call is someone calling somebody else. Here's what picking up sounds like.</p>
  <video src="/media/hear-it-answer-540.mp4" poster="/media/hear-it-answer-poster.jpg"
    controls playsinline preload="none" width="270" height="480"
    aria-describedby="ai-label"></video>
  <p id="ai-label" class="label">AI-generated presenter, dramatization</p>
</section>
```
Transcript below is from the v1–v2 script; confirm it matches v5 audio before using.
Label must be visible text (not only alt/aria), always shown next to the video. No autoplay with sound. Caption transcript (optional, below video): "You're on the job. Hands full. And the phone rings… Now, someone always answers. PatchWork Assistant answers new leads and saves the job details. Name. Number. What they need. Never let one walk."
