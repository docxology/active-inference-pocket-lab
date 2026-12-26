# Testing

The test suite is part of the tracked source and should run offline with real files or deterministic fixtures.

```bash
npm ci
./run.sh verify
```

## Related gates

```bash
./run.sh lint
./run.sh build
./run.sh browser
python3 -m pytest tests/test_repository_standard.py -q
```

See [../verification.md](../verification.md) for expected scope and
[../manuscript/README.md](../manuscript/README.md) for manuscript checks.
