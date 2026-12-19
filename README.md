# Library

Development version 1.2.0 requires Aides 0.7.0 on the host and a paired app with native presentation 3. The published 1.0.0 package remains available for older apps.

Import the verified ZIP in Aides and enable Documents in Area Settings. Allow List document copies and Find passages. Enable Preview document separately for a bounded preview. Expand an authorized result to select a reference for a Chat. The host checks access again when adding the reference. On the host Mac, import a folder of text, Markdown, CSV or text-layer PDF files. Enable the Library view and choose that binding. Search for a phrase to see matching passages and their locations. Select Review a specification in Chat to compare a draft with specific evidence.

The host owns copies and indexes. Removing a document deletes its copy. Unbinding or uninstalling leaves the collection under Workspace data, where it can be exported or explicitly associated with another compatible binding. Original files are untouched. No service account, network operation, script or external process is required.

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
node .aides-tools/cli/index.mts verify dist/library-1.2.0.zip dist/library-1.2.0.zip.sha256
~~~

For Library the output is dist/library-1.2.0.zip. Inspect and install the final ZIP in an isolated workspace before tagging a version. See [the public specification](https://github.com/Aides-Project/components/tree/main/specifications/v1) for capabilities and package limits.

## Distribution

In an Aides version with signed catalog support, open **Settings → Components** and look for this package in the current official list. Check the source and version before confirming. Enable entries separately in an Area. A local ZIP creates an independent installation.

Only a release maintainer may tag a reviewed commit on the protected default branch. Use a stable vX.Y.Z tag matching the manifest. Tag checks use read-only access. The [central publisher](https://github.com/Aides-Project/components/tree/main/registry) verifies the source identity, tag, commit and successful checks before signing a recommendation. A tag alone does not make the package available. Do not upload assets manually or move an existing tag.

Forks outside Aides-Project publish their own GitHub Release with a verified ZIP and SHA-256 file. They use no official registry credentials and inherit no user permissions.

## Component languages

Native presentation 3 requires Aides 0.7.0. Keep complete English source messages in
`component/locales/en.json`. Add a canonical language file such as `fr.json`
with the same keys. Missing translations use English. Keep IDs, option values,
paths, operation inputs, and approval details unchanged. Check coverage with
`node ../components/cli/index.mts locales component` in a sibling development checkout.
Use that checkout for all v3 commands until the reviewed workflow pin includes v3.
