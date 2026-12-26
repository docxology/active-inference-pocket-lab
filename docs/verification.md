# Verification — active-inference-pocket-lab

Spin — a mobile-first browser lab for learning active inference through switchable Pulse, Vision, and Core learning streams, built with React, Vite, Framer Motion, and KaTeX.

Run these commands from a clean checkout. They validate repository tests, metadata, manuscript sources, and API documentation without network access unless a command explicitly says otherwise.

## Setup

```bash
npm ci
```

## Primary gate

```bash
./run.sh verify
```

## Additional repository gates

| Surface | Command |
| --- | --- |
| Lint only | `./run.sh lint` |
| Production build | `./run.sh build` |
| Browser and accessibility tests | `./run.sh browser` |
| Standard-surface tests | `python3 -m pytest tests/test_repository_standard.py -q` |

## Public-repository standard checks

These repository-local scripts check the metadata and documentation surfaces required by [repository-standard.md](repository-standard.md):

```bash
python scripts/check_versioning.py --root .
python scripts/check_manuscript.py --root . --render
python scripts/check_manuscript.py --root . --check-render
```

- API reference: `docs/api/index.md` (hand-maintained; see `docs/api/README.md`)

## What each check proves

- `scripts/check_versioning.py` verifies that the version matches across the package metadata, `CITATION.cff`, and the newest released `CHANGELOG.md` heading.
- `scripts/check_manuscript.py` validates `docs/manuscript/config.yaml`, confirms every listed section exists and is non-empty, rejects unresolved `{{token}}`/`<<TOKEN>>` placeholders, and writes or verifies a deterministic SHA-256 render manifest under `output/manuscript/`.
- `scripts/build_api_docs.py --check` (where present) verifies that `docs/api/index.md` matches the generated AST-based source index.
- The repository test gates above cover the domain code and fixtures described in the linked guides.

Record exact command output when changing results, figures, or manuscript claims. Passing these checks establishes the documented structural and test properties; it is not a claim of scientific review.
