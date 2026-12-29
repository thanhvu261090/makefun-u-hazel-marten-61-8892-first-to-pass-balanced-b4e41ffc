[![make.fun · u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/thanhvu261090/makefun-u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/thanhvu261090/makefun-u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)

# Balanced brackets checker

For each line of a text file, report whether its brackets are balanced
and properly nested. Only `( ) [ ] { }` count, wherever they stand; every other
character is ignored. A line ends only at LF, so empty lines (including a
first or last empty line) are real lines, and characters such as vertical
tab, form feed, U+0085, U+2028, U+2029, BOM and NUL are ordinary content.
An empty line, or a line with no brackets, is balanced.

## How it works

`main.ts` (Node.js 22, standard library only) reads the only `<id>.in` file
in `MAKEFUN_INPUT_DIR` (fallback `/input`) as raw bytes and writes
`<id>.out` in `MAKEFUN_OUTPUT_DIR` (fallback `/output`): one lowercase
`true` or `false` per input line, each followed by LF. Scanning bytes is
exact because the six brackets are ASCII and UTF-8 multibyte sequences
never contain ASCII bytes. An iterative stack of expected closers handles
nesting up to any depth (10,800 and beyond) without recursion, and the
whole file is processed in a single pass, so 500,000 lines and 12 MB
inputs finish well within the time limits.

## Run

```sh
MAKEFUN_INPUT_DIR=/path/to/input MAKEFUN_OUTPUT_DIR=/path/to/output node main.ts
```

No arguments, no dependencies, no network. Output is byte-exact:
lowercase words, LF line endings, one answer per input line in order,
including empty first or last lines.
