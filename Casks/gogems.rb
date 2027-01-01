cask "gogems" do
  # Format: "<APP_VERSION>,<BUILD_NUMBER>" (updated automatically on each notarized release)
  version "1.0.0,21"
  sha256 "8f6819a27dad9c1540ca97543d5c1b62c8e16cef1ea2954cad4b6f8e36ea8c35"

  url "https://dl.gogems.app/releases/#{version.csv.first}/#{version.csv.second}/Gogems-#{version.csv.first}-universal.dmg",
      verified: "dl.gogems.app/"
  name "Gogems"
  desc "Local-first real-time multi-browser bookmark sync and unified library"
  homepage "https://gogems.app/"

  livecheck do
    url "https://github.com/gogems-app/gogems/releases"
    strategy :github_latest
  end

  auto_updates true
  depends_on macos: ">= :sequoia"

  app "Gogems.app"

  zap trash: [
    "~/Library/Application Support/Gogems",
    "~/Library/Application Support/Mozilla/NativeMessagingHosts/com.gogems.bridge.json",
    "~/Library/Application Support/zen/NativeMessagingHosts/com.gogems.bridge.json",
    "~/Library/Logs/Gogems",
    "~/Library/Preferences/com.gogems.app.plist",
  ]

  caveats <<~EOS
    Gogems is local-first with zero accounts and zero telemetry.
    - Open-audit browser extensions, Native Messaging bridge, and checksums:
      https://github.com/gogems-app/gogems
    - Pair browsers from inside Gogems.app (2 active browsers free forever;
      optional 14-day no-card Pro trial).
    - Note: `brew uninstall --cask --zap gogems` also removes your local
      SQLite library and raw pre-merge backups under
      ~/Library/Application Support/Gogems — export HTML first if needed.
  EOS
end
