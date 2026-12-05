# Unified verse schema

`adigunbible_master.json` is an array of 31,102 records. Each record has one book, chapter, and verse reference and a `versions` object. The example below shows the shape for two records; the text is abbreviated for documentation only. Actual wording is generated from the reader corpus and licensed VPL files by `merge_bible_versions.py`.

```json
[
  {
    "book": "Genesis",
    "bookCode": "GEN",
    "chapter": 1,
    "verse": 1,
    "versions": {
      "mix": "…",
      "yoruba": "…",
      "german": "…",
      "hebrew": "…",
      "pidgin": null,
      "genz": null
    }
  },
  {
    "book": "John",
    "bookCode": "JHN",
    "chapter": 5,
    "verse": 1,
    "versions": {
      "mix": "…",
      "yoruba": null,
      "german": "…",
      "hebrew": "…",
      "pidgin": null,
      "genz": null
    }
  }
]
```

The reader's shared `AdigunVersionStore` loads `books/BOOK.json` when the selected book opens. Its `select()` method applies `verse.versions[selectedVersion] || verse.versions.mix`; the UI uses the existing mixed text as the default. The `books/*.json` files omit null fields and the duplicate mixed wording to reduce delivery size. The complete master preserves explicit null keys for every verse.
