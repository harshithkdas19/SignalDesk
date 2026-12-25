# SignalDesk

A browser-based prototype for triaging payment support tickets. It suggests a queue, flags urgent messages and lets reviewers correct assignments before exporting a CSV.

**[Try the live demo](https://harshithkdas19.github.io/SignalDesk/)**

## Run locally

With Git and Python 3 installed, run the following commands.

```sh
git clone https://github.com/harshithkdas19/SignalDesk.git
cd SignalDesk
python -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000) in a browser. On macOS or Linux, use `python3` if needed. Press Ctrl+C to stop the server.

You can also open `index.html` directly. No dependencies, API keys or server required. Start with the built-in examples or paste up to 200 fictional tickets, one per line. Select **Analyze tickets**, review assignments and export your results. All classification runs locally.

## Evaluation

The multinomial Naive Bayes classifier learns from 20 synthetic examples across payments, refunds, account access and security. It sends unclear matches to human review. A separate urgent flag combines security predictions with keyword checks.

Run `node benchmark.cjs` to reproduce the benchmark with Node.js. The classifier matched 18 of 20 labels (90%) on a separate synthetic set. Uncertain predictions count as misses. This small English-language sample does not establish real-world accuracy, time savings or suitability for financial decisions.

Built with AI assistance as a portfolio prototype. Use fictional messages only.
