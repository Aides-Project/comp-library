# Library

## Overview

Use Library to check a draft against documents you have imported into Aides.
Find a passage, check its location and cite it in Chat. The workspace host
indexes copies and leaves the original files untouched.

## Features

- Search for a phrase and see matching excerpts with filenames and locations.
  An authorized Chat search can show these same fields in a read-only list.
  Opening the list does not run another search or attach a reference.
- Check a copy's type, update time, indexing status and version. Preview a
  limited excerpt before citing it.
- Use **Review a specification** to compare a draft with selected sources.
  The Skill distinguishes a failed requirement from missing evidence.
- Keep an optional label for each copy in a separate dataset. Replacing a copy
  invalidates old citations and leaves the previous label tied to its original
  document ID and version.

## Getting started

1. Open **Components** in the Aides sidebar. Find Library in the signed
   catalog, check the source and version, then confirm installation.
2. On the host Mac, create a collection in **Workspace data**. Import a folder
   of text, Markdown, CSV or PDF files with searchable text. Review filenames
   and any replacements before confirming.
3. Add Library to an Area. In Area Settings, enable **Documents**, select the
   collection and allow **List document copies** and **Find passages**.
4. Enable the Library view, choose that Documents binding and enter a phrase
   in **Find a phrase**. Check the indexing status if a new copy has no matches.

## Examples

**Check a delivery deadline.** Search for “business days” in an imported
specification. Expand a match and select it as a Chat reference. Enable
**Review a specification** in the same Area, select the Skill and ask
“Does my draft promise delivery on time? Cite the relevant clause and flag
any missing evidence.” Include your draft in the message.

**Review a Chat match.** Open Library from the result if the same Documents
binding is available. Select the passage separately before citing it. For a
replaced copy, search and select the current version again. A filename alone
cannot identify a version. A partial result shows only some of the evidence.

**核对聊天中的搜索结果。** 获准搜索后，聊天会列出文件名、位置和摘录。
要引用原文，请在资料库中单独选择段落。副本被替换后，需重新查找并选择当前版本。
权限失效时，请先检查文档绑定。部分结果无法代表整个集合。

**Label a copy.** Create a **Document labels** dataset and select it alongside
the collection in the Documents binding. With label permissions enabled, expand
a copy, enter “Needs review” and choose **Review label**. Check the proposed
change, choose **Save label** and approve the write. Use **Load labels** to
check the saved version.

**与学习卡片共用资料。** 在工作区数据中新建资料集合，核对同名替换影响后导入。
分别为资料库和学习卡片选择同一集合并独立授权。标签数据集为可选项，保存标签需要批准。
替换副本会使旧引用失效，原件不受影响。卸载资料库后仍可查看和导出副本。

## Requirements

Library 1.4.0 requires Aides 0.8.3 or later with native presentation 4 and
Chat summaries (`chatSummary:1`). Use a compatible paired client to view
matches in Chat. Library 1.3.0 supports Aides 0.8.0 without Chat summaries.
The compatibility catalog also lists Library 1.0.0 for Aides 0.5.0 with basic
listing, search and draft review. Use the version offered by your host.

Local search needs no service account or network operation. Chat review
requires a configured model. Library has no widget or background rule.

## Permissions

- Listing reads metadata. Search reads matching passages. Grant
  **Preview document** separately to read an excerpt of the selected version.
- Grant reference access to use a passage in Chat. The host checks access again
  when adding a reference. An authorized Agent can search with reference
  permission. Sharing content with a cloud model requires separate approval.
- Labels are optional. Allow **List labels** (`tags`) to read the dataset and
  **Review a label** (`label`) to prepare a change. The local script looks up
  only the selected document ID. **Save label** (`tag`) creates or updates a
  label after approval. Labels grant no access to document contents.
- Each reader, including Flashcards, needs its own grants for a shared
  collection. Removing a binding or uninstalling Library keeps the collection
  in **Workspace data**. You can export it or bind it again. Removing an
  individual document there deletes its workspace copy.

## Development

Clone this repository and use Node.js 24.12 or later. Read the
[development checklist](AGENTS.md). Keep runtime files under `component/`
and development files outside it. Run these commands from the repository root.
The 1.4.0 development package needs the shared tools with Chat summary
support. Until the workflow pin includes that support, use a reviewed
checkout of those tools in `.aides-tools`, skip the first two commands and
keep the package unpublished.

~~~sh
git clone https://github.com/Aides-Project/components.git .aides-tools
git -C .aides-tools checkout --detach "$(awk -F@ '/uses: Aides-Project/{print $2}' .github/workflows/check.yml)"
node .aides-tools/cli/index.mts inspect
node .aides-tools/cli/index.mts locales component
node .aides-tools/cli/index.mts validate
node .aides-tools/cli/index.mts test
node .aides-tools/cli/index.mts test component test/fixtures/contracts-chat.json
node --test test/*.test.mjs
node .aides-tools/cli/index.mts package
node .aides-tools/cli/index.mts verify dist/library-1.4.0.zip dist/library-1.4.0.zip.sha256
~~~

Check the [public specification](https://github.com/Aides-Project/components/tree/828107a216a45b46ed651277db66817246dd186d/specifications/v1)
for capabilities and package limits. Test the final archive with a disposable
debug AidesServer using the [isolated installation flow](https://github.com/Aides-Project/components/blob/828107a216a45b46ed651277db66817246dd186d/docs/development.md#reproduce-an-isolated-installation).

Keep complete English messages in `component/locales/en.json`. Use canonical
filenames such as `fr.json` for translations. Missing messages fall back to
English. Keep IDs, option values, paths, operation inputs and approval details
unchanged. Use the same pinned tools for both workflows and all local checks.

## Contributing

Follow the [contribution guide](CONTRIBUTING.md). Include a synthetic regression
case and describe changes to permissions and compatibility in the
[changelog](CHANGELOG.md).

Only release maintainers may tag a reviewed commit on the protected default
branch. Use a stable `vX.Y.Z` tag matching the manifest. Tag checks are read-only.
The [central publisher](https://github.com/Aides-Project/components/tree/main/registry)
verifies source identity, tag, commit and successful checks before signing a
recommendation. The release app installs only from the signed catalog. Official
GitHub Releases are for reading and following updates. Never move tags or
upload official package assets manually.

Independent forks outside Aides-Project publish their own GitHub Releases
with a verified ZIP and SHA-256 file. They use no official registry credentials
and inherit no user permissions.

## License

[MIT](LICENSE). Retain the copyright and permission notice in copies.
