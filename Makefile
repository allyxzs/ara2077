.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara2077 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara2077 demo
grafico:
	./bin/ara2077 grafico > assets/grafico.svg
serve:
	./bin/ara2077 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara2077 grafico > /tmp/ara2077-grafico-check.svg
	diff assets/grafico.svg /tmp/ara2077-grafico-check.svg
	./bin/ara2077 demo > /dev/null
	./bin/ara2077 analyze exemplo/caso.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
