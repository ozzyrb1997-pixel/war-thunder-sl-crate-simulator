# Security Policy

## Supported version

Only the latest release is actively maintained.

## Reporting

Do not publish exploitable details in a public issue. Contact the repository owner through a private security advisory and include reproduction steps, affected version and impact.

## Local data

The simulator stores settings/results in localStorage and personal audio in IndexedDB. Exported JSON/CSV files may contain simulation history but should never contain account credentials. The app does not need Gaijin or Steam login information; any request for such credentials is a security issue.

## Release safety

Web releases should be built on a trusted runner, served over HTTPS and checked for dependency advisories before publication. Avoid automatic forced upgrades that can introduce breaking changes.
