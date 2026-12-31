# Nedra Mini Edu

A free learning helper that works with no internet. General knowledge, English and maths, for children aged 9 to 13 and for adults who are learning. Anyone can use it, copy it and change it. Built by Nefoxion Technologies Limited, Lagos, Nigeria.

**Status:** first version. Teachers have not checked the written answers yet, and no child has tested it. No results are claimed.

## What it does

| Part | Where the answer comes from |
| --- | --- |
| **Ask Nedra:** science, our world, English | A library of 99 written answers. If there is none, a grown-up can turn on a small open AI model on the same computer, which explains the idea |
| **English practice** | 24 questions marked by code, each with a reason |
| **Maths** | Code makes, solves and marks every sum. The AI only rewords the worked steps, and code checks its numbers |

## Using AI responsibly

Every AI can make mistakes, so good practice is to say so, check answers, and keep an adult nearby when a child uses it. Nedra Mini Edu is built around that:

- **Every answer says where it came from:** checked by a teacher, written, worked out by code, or an unchecked AI answer.
- **AI answers are off when the page opens.** A grown-up turns them on and stays nearby.
- **The AI is not asked for names, dates or numbers.** When we tested an open 2B model, it said the first president of Nigeria was Kwame Nkrumah, who was president of Ghana. A child could not know that was wrong. If there is no written answer, the page says so instead of guessing.
- **Questions about a learner's own life,** such as "should I", are sent to a trusted grown-up, not to the AI.
- **Danger, private details and grown-up topics** such as medicine get a fixed reply and never reach the AI. See [SAFETY.md](SAFETY.md).
- **No names, accounts, adverts or payments.** Questions are not saved. Maths scores stay in the browser under a code such as L07.

## Run it

You need Python 3. On Windows, double-click `start-nedra-mini-edu.bat`. Anywhere else:

```
python serve.py
```

It opens http://localhost:8090.

For AI answers, open Nedra Mini first and choose "Grown-ups: turn on AI answers" on the page, or start the model with [llama.cpp](https://github.com/ggml-org/llama.cpp):

```
llama-server -m nedra-mini-2b-v6-q4_k_m.gguf --port 8081 --jinja
```

The model is open too. [MODEL_CARD.md](MODEL_CARD.md) has the download link, licence and known problems. Without the AI, everything else still works.

## Help us check the answers

The written answers are in [src/library.js](src/library.js). A teacher can read them, fix them, and add the question to `CHECKED`. The page then shows "Checked by a teacher". Please add a question to `CHECKED` only after a real teacher has approved it.

## Test it

Node 20 or newer: `npm test`

## Limits

- The written library is small, with 99 answers.
- On 31 December 2026 we tried Nedra Mini 2B in this app with 24 new questions. It answered 19 of them, and we judged 4 of those answers wrong or unsuitable. One was about telling a secret to someone online, so questions like that no longer reach it. We checked these answers ourselves; no teacher did. This is why AI answers are off by default.
- The rule that spots questions about names, dates and numbers looks at how the question starts, so some will get through to the AI. AI answers can be wrong, and they are labelled.
- The safety check looks for known English and Pidgin words. It misses some messages and alerts nobody.
- English only for now. Pidgin, Yoruba, Hausa and Igbo are planned, each checked by native speakers.

## Related

[Arithnexa](https://github.com/Cyber-Amphibian/arithnexa) checks maths homework and names the likely mistake.

## Licence

Apache 2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE).
