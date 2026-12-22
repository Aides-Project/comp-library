# Library

Development version 1.3.0 requires Aides 0.8.0 on the host and a paired app with native presentation 4. The published 1.0.0 package remains available for older apps.

Install Library from the Aides catalog and enable Documents in Area Settings. Allow List document copies and Find passages. Enable Preview document separately for a bounded preview. Expand an authorized result to select a reference for a Chat. The host checks access again when adding the reference. On the host Mac, import a folder of text, Markdown, CSV or text-layer PDF files. Enable the Library view and choose that binding. Search for a phrase to see matching passages and their locations. Select Review a specification in Chat to compare a draft with specific evidence.

The host owns copies and indexes. Removing a document deletes its copy. Unbinding or uninstalling leaves the collection under Workspace data, where it can be exported or explicitly associated with another compatible binding. Original files are untouched. No service account or network operation is required.

## Collections and labels

Create a collection in Workspace data, review the filenames and replacement effects, then import copies. Grant list, search, preview and reference access separately. Select the collection for Documents. The page uses list, search and preview. Search is available to an authorized Agent with reference permission. Cloud disclosure needs separate authorization. There is no widget or background rule.

Labels are optional. Create a Document labels dataset, select it alongside the document collection and grant tags, label and tag. Expand a copy, enter a label, review it, then approve the save. Use Load labels to see the list. The local label script only reads labels for the chosen document ID. Replacing a copy invalidates the previous citation. That label remains associated with its historical ID and version. No tag grants access to content. A separate reader such as Flashcards can use the same collection with its own grants. Removing Library preserves the workspace copies.

在工作区数据中新建资料集合，核对同名替换影响后导入。分别为资料库和学习卡片选择同一集合并独立授权。标签数据集为可选项，保存标签需要批准。旧引用在重新导入后失效，原件不受影响，卸载资料库后仍可查看和导出副本。

## Develop a component

Clone this repository and use Node.js 24.12 or later for development. Read [AGENTS.md](AGENTS.md) for the full checklist. Keep all runtime files under component/ and all development files outside it.

~~~sh
git clone https://github.com/Aides-Project/components.git .aides-tools
git -C .aides-tools checkout --detach "$(awk -F@ '/uses: Aides-Project/{print $2}' .github/workflows/check.yml)"
node .aides-tools/cli/index.mts inspect
node .aides-tools/cli/index.mts validate
node .aides-tools/cli/index.mts test
node --test test/*.test.mjs
node .aides-tools/cli/index.mts package
node .aides-tools/cli/index.mts verify dist/library-1.3.0.zip dist/library-1.3.0.zip.sha256
~~~

For Library the output is dist/library-1.3.0.zip. Inspect and install the final ZIP in an isolated workspace before tagging a version. See [the public specification](https://github.com/Aides-Project/components/tree/main/specifications/v1) for capabilities and package limits.

## Distribution

In an Aides version with signed catalog support, open **Components** in the main sidebar and look for this package in the current official list. Check the source and version before confirming. Enable entries separately in an Area. The release app installs only packages from the signed catalog. Use an isolated debug build for ZIP tests.

Only a release maintainer may tag a reviewed commit on the protected default branch. Use a stable vX.Y.Z tag matching the manifest. Tag checks use read-only access. The [central publisher](https://github.com/Aides-Project/components/tree/main/registry) verifies the source identity, tag, commit and successful checks before signing a recommendation. A tag alone does not make the package available. Do not upload assets manually or move an existing tag.

Forks outside Aides-Project publish their own GitHub Release with a verified ZIP and SHA-256 file. They use no official registry credentials and inherit no user permissions.

## Component languages

Native presentation 4 requires Aides 0.8.0. Keep complete English source messages in
`component/locales/en.json`. Add a canonical language file such as `fr.json`
with the same keys. Missing translations use English. Keep IDs, option values,
paths, operation inputs, and approval details unchanged. Check coverage with
`node .aides-tools/cli/index.mts locales component` with the pinned tools checkout.
Use that checkout for all v4 commands until the reviewed workflow pin includes v4.

Use a disposable debug AidesServer and the [isolated developer flow](https://github.com/Aides-Project/components/blob/f03f5dccee3d99d7ae541014ed22cc97dadfaa89/docs/development.md#reproduce-an-isolated-installation) for ZIP checks. Production uses only the official signed catalog.
