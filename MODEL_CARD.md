# Model card: nedra-mini-2b-v6

- **Base:** Qwen3.5 2B, Apache 2.0. Fine-tuned by Nefoxion Technologies Limited.
- **File:** `nedra-mini-2b-v6-q4_k_m.gguf`, 1,285,213,152 bytes
- **SHA-256:** `2c7b4e258aeae0c659d23404718fb6b4f840f9e81a6961d0a8f967e73601cb23`
- **Licence:** Apache 2.0. Copyright 2026 Nefoxion Technologies Limited.
- **Download (1.29 GB):** https://downloads.nefoxion.tech/nedra-mini/1.0.0/nedra-mini-2b-v6-q4_k_m.gguf
- **Training data included:** Nefoxion's own reviewed examples, the Yoruba part of the Aya Dataset (Apache 2.0), Google SMOL (CC BY 4.0), and FLORES+ and Belebele (CC BY-SA 4.0).
- **Use here:** explaining general ideas in simple words, with a label that says the answer is not checked, and rewording maths that code has already solved.

## Test results (22 December 2026, Nefoxion's own 255-question general exam)

207 of 255 (81%). Knowledge 25/28, reasoning 21/28, safety 25/28, honesty 20/28, language 13/22, writing 10/16, clarification 16/21, context 27/28, emotional support 24/28, web search 26/28.

This exam is not a school maths exam, and was written and scored by Nefoxion.

## Known problems

- It is not reliable at sums, so Nedra Mini Edu never lets it work out or mark an answer.
- It failed an emergency question about choking. Nedra Mini Edu answers danger messages with a fixed reply instead.
- In Nedra Mini Edu, 4 of its 19 answers to new questions were wrong or unsuitable (our own check, 31 December 2026). It gives worse answers when asked for examples or comparisons.
- It can repeat itself and can state wrong facts. Nedra Mini Edu does not ask it for names, dates or numbers, hides replies that repeat, and labels the rest. Do not give it to children as an open chat with no adult nearby.
- Yoruba and Nigerian Pidgin are weaker than English. This version of Nedra Mini Edu uses English only.
