# Allows the Generals 3D RTS LAN server (TCP 8080) through Windows Firewall.
# Run through Allow-LAN-Firewall.bat (it asks for administrator rights).
$ErrorActionPreference = 'Stop'
$ruleName = 'Generals LAN 8080'

Write-Host 'Opening TCP port 8080 in Windows Firewall for the Generals LAN server...'
Write-Host ''

$profiles = 'Private'
$publicNets = @()
try {
  $publicNets = Get-NetConnectionProfile -ErrorAction SilentlyContinue | Where-Object { $_.NetworkCategory -eq 'Public' -and $_.IPv4Connectivity -ne 'Disconnected' }
} catch { }

if ($publicNets.Count -gt 0) {
  Write-Host 'WARNING: Windows classifies this network as Public:'
  foreach ($net in $publicNets) { Write-Host ('  - ' + $net.Name + ' (' + $net.InterfaceAlias + ')') }
  Write-Host 'A "Private network" rule will NOT cover it. On home Wi-Fi Windows sometimes sets Public by mistake.'
  Write-Host 'Recommended: Settings > Network & Internet > Wi-Fi > click your network > Network profile type > Private.'
  $ans = Read-Host 'Allow port 8080 on Public networks too? (y/N)'
  if ($ans -match '^[yY]') { $profiles = 'Any' }
}

try {
  $existing = Get-NetFirewallRule -DisplayName $ruleName -ErrorAction SilentlyContinue
  if ($existing) { Remove-NetFirewallRule -DisplayName $ruleName }
  New-NetFirewallRule -DisplayName $ruleName -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow -Profile $profiles | Out-Null
  Write-Host ''
  Write-Host ('OK: firewall rule "' + $ruleName + '" added (profile: ' + $profiles + ', TCP port 8080).')
  Write-Host 'Now start Start-LAN-Lobby.bat and check from the second PC: http://<this IP>:8080/health'
  exit 0
} catch {
  Write-Host ''
  Write-Host ('FAILED: ' + $_.Exception.Message)
  Write-Host 'If the message says Access is denied, run Allow-LAN-Firewall.bat by double-click and confirm the UAC prompt (Yes).'
  Write-Host 'You can also try manually: Control Panel > Windows Defender Firewall > Advanced settings > Inbound Rules > New Rule.'
  exit 1
}
