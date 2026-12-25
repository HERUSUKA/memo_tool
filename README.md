# 視点メモツール (memo_tool)

A tiny, zero-build browser tool for writing timestamped memos while watching video footage.
Open `index.html` — everything runs locally, no server, no dependencies.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The app (single file). |
| `birthdays.js` | ５０人クラフト birthday data + the birthday banner (injects its own CSS). |

That is the whole site — nothing else is needed.

## Birthday banner

On a member's birthday a small pill appears in the header row, between the title
(`by HELSKA`) and the ⌨️ / 🌙 buttons:

> 🎂 今日は ヘルスカさん の誕生日！ お誕生日めでとう！ 🎉

* It sits in the header's free space, so nothing on the page moves.
* The date is the viewer's own clock (local time). `×` hides the banner for that
  viewer for the rest of the day; it is back on the next birthday.
* 2/29 birthdays are shown on 2/28 in non-leap years (`※うるう年以外は2/28`).
* Light and dark theme supported; animations stop with `prefers-reduced-motion`.

## Updating who gets celebrated

Replace `birthdays.js`. It contains a plain object, so a one-off fix is a one-line edit:

```js
"04-17": [["ただの社会人","syakaijin_4869"], ["ヘルスカ","Helska_"]],
```

`MemoBirthday.data` / `MemoBirthday.meta` on `window` expose the same data for debugging.
`index.html?bday=08-26` (or `?bday=2024-02-29`) previews another date with a `日付テスト` tag.

## Data source & licence

Birthday data: ５０人クラフト Wiki「誕生日別参加キッズ一覧」 (retrieved 2026-12-24),
cross-referenced with the Wiki's name-order and ID-order participant lists.
Wiki text is available under CC BY-SA 3.0 — credit the ５０人クラフト Wiki when redistributing.
