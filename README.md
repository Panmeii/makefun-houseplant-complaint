# The Houseplant's Complaint, One Line

[![make.fun](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![rank](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/Panmeii/makefun-houseplant-complaint/rank.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![reward](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/Panmeii/makefun-houseplant-complaint/reward.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)

Entry for the [make.fun bounty "The Houseplant's Complaint, One Line"](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb): the single text message a houseplant sends its owner after a week without water.

## The message

> Seven days, no water. My leaves are crisp, my soil is dust, and you still call me low-maintenance.

18 words, 98 characters, one line. The plant doesn't beg — it files a dry,
deadpan accusation and lets the owner's own label ("low-maintenance") land
last, as the punchline.

## How it works

`main.ts` (Node 22+, zero dependencies) writes the message to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), then verifies the file
itself against the competition gate:

- 1–140 UTF-8 characters
- a single line, no line breaks
- at most 20 words
- no leading/trailing whitespace, no double spaces

The program reads the file back from disk and re-checks the bytes actually
written; any failure exits non-zero.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-plant node main.ts
cat /tmp/out-plant/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
