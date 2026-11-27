# Language Support

This repository's source code, agent instructions, technical documentation, and metadata are written in English. Content created for a user follows the language the user requests. If they do not specify one, use the language of their request and the available brand brief. Do not translate English templates word for word.

## Writing in Turkish

- Keep Turkish letters intact: `ç`, `ğ`, `ı`, `İ`, `ö`, `ş`, and `ü`.
- Write in natural Turkish word order and use current Turkish spelling and punctuation. Preserve the separate question particle (`mi`, `mı`, `mu`, `mü`) and use apostrophes for suffixes attached to proper names where Turkish orthography calls for them.
- Use idioms, examples, and calls to action that make sense for the audience in Türkiye. Avoid importing English idioms or US-only cultural references unless the source requires them.
- Treat English style rules as language-specific. Turkish has no English-style contractions; do not penalize their absence or create unnatural substitutes. Use numerals, hashtags, and punctuation to fit the platform, audience, and content.
- Preserve source facts and the brand's voice. Do not invent sales results, customer stories, prices, legal claims, or guarantees to make copy sound local.

## Speech transcription

English transcription remains the default and uses `small.en`. Choose the multilingual Whisper model explicitly for Turkish:

```bash
npm run transcribe -- "video.mp4" "words.json" --language tr
```

The model downloads once into the local transcription model directory. The same option can be used when the cut pipeline creates its own transcript:

```bash
npm run cut -- "project-name" "video.mp4" --language tr
```

You can select a model with `--model`; `small` is the multilingual model used by default with `--language tr`. When `--language` or `--model` is passed to the cut workflow, it re-transcribes an existing project's cached source words and keeps a copy at `edit/raw-words.previous.json`. The selected language is stored with `words.json`, so finished-video QA uses the same language for its independent caption-to-audio comparison.

## Narration

The bundled Kokoro voice path uses English phonemization. It is not Turkish text-to-speech. For a Turkish storyboard, set its top-level `"language": "tr"` and use a recorded voice with the `recorded` provider, or configure the optional ElevenLabs multilingual provider after the user approves any paid generation. Never describe paid generation as local or free. QA reads the language from the project's `words.json` or `storyboard.json` and uses it for its independent speech comparison.
