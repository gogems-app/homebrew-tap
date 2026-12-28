# Gogems Homebrew Tap

Official [Homebrew](https://brew.sh) Cask tap for **Gogems for macOS** — local-first, real-time multi-browser bookmark sync.

## Install

```bash
brew tap gogems-app/tap
brew install --cask gogems
```

Or in a single command:

```bash
brew install --cask gogems-app/tap/gogems
```

## Upgrade

```bash
brew upgrade --cask gogems
```

*(Gogems also supports verified in-app updates with Ed25519 manifest + SHA-256 + Apple code-signature checks.)*

## Uninstall

```bash
# Removes /Applications/Gogems.app while keeping your local bookmark library intact
brew uninstall --cask gogems

# Optional: remove all local data, backups, logs, and preferences as well
brew uninstall --cask --zap gogems
```

## Verification & Open-Audit Source

- Official Website: [https://gogems.app](https://gogems.app)
- Open-Audit Browser Extensions, Native Bridge & Checksums: [https://github.com/gogems-app/gogems](https://github.com/gogems-app/gogems)
- Privacy Policy: [https://gogems.app/privacy](https://gogems.app/privacy)
