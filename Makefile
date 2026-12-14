.PHONY: test test-ui build publish scan

# `python3` di PATH menunjuk venv agent-reach (tanpa paket markdown) -> selalu eksplisit.
PY ?= /home/ubuntu/.hermes/hermes-agent/venv/bin/python
VPY = /home/ubuntu/.hermes/hermes-agent/venv/bin/python

test:    ## uji generator, skrip publish, dan sintaks functions (wajib lulus sebelum publish)
	$(PY) test_build.py
	bash -n publish.sh
	@grep -q 'LIVE (' publish.sh && grep -q 'GAGAL:' publish.sh || { echo "FAIL  publish.sh: bukti-tayang (LIVE/GAGAL) hilang" >&2; exit 1; }
	@echo "PASS  publish.sh: sintaks valid + menunggu bukti tayang 200 di edge"
	@if command -v node >/dev/null; then for f in functions_src/api/*.js; do node --check "$$f" || exit 1; done; echo "PASS  functions: sintaks JS valid"; fi
	$(PY) scripts/secret_scan.py

test-ui: ## uji fungsional di browser sungguhan (butuh playwright di venv Hermes)
	$(VPY) scripts/test_ui.py

scan:    ## cari pola rahasia di semua file yang di-track
	$(PY) scripts/secret_scan.py

build:
	$(PY) build.py

publish: ## build + commit + push + tunggu Pages live
	./publish.sh "$(m)"
