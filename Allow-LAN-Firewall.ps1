# Allows the Generals 3D RTS LAN server (TCP 8080) through Windows Firewall.
# Run through Allow-LAN-Firewall.bat (it asks for administrator rights).
$ErrorActionPreference = 'Stop'
$ruleName = 'Generals LAN 8080'

Write-Host 'Opening TCP port 8080 in Windows Firewall for the Generals LAN server...'
Write-Host ''

$profiles = 'Private'
$otherNets = @()
try {
  $otherNets = Get-NetConnectionProfile -ErrorAction SilentlyContinue | Where-Object { $_.NetworkCategory -ne 'Private' -and $_.IPv4Connectivity -ne 'Disconnected' }
} catch { }

if ($otherNets.Count -gt 0) {
  Write-Host 'WARNING: Windows does not classify this network as Private:'
  foreach ($net in $otherNets) { Write-Host ('  - ' + $net.Name + ' (' + $net.InterfaceAlias + ') profile: ' + $net.NetworkCategory) }
  Write-Host 'A "Private network" rule will NOT cover it. On home Wi-Fi Windows sometimes sets Public by mistake.'
  Write-Host 'Recommended: Settings > Network & Internet > Wi-Fi > click your network > Network profile type > Private.'
  $ans = Read-Host 'Allow port 8080 on Public/Domain networks too? (y/N)'
  if ($ans -match '^[yY]') { $profiles = 'Any' }
}

try {
  $existing = Get-NetFirewallRule -DisplayName $ruleName -ErrorAction SilentlyContinue
  if ($existing) { Remove-NetFirewallRule -DisplayName $ruleName }
  New-NetFirewallRule -DisplayName $ruleName -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow -Profile $profiles | Out-Null
  Write-Host ''
  Write-Host ('OK: firewall rule "' + $ruleName + '" added (profile: ' + $profiles + ', TCP port 8080).')

  # Remove enabled inbound BLOCK rules that target node.exe on Private/Any profiles:
  # Windows creates such a rule when the "allow Node.js" firewall prompt is cancelled,
  # and a Block rule always wins over our Allow rule.
  $removed = 0
  try {
    $appFilters = @{}
    Get-NetFirewallApplicationFilter -ErrorAction SilentlyContinue | ForEach-Object { $appFilters[$_.InstanceID] = $_.Program }
    $blocks = Get-NetFirewallRule -Direction Inbound -Action Block -Enabled True -ErrorAction SilentlyContinue
    foreach ($b in $blocks) {
      $prog = [string]$appFilters[$b.InstanceID]
      if ($b.Profile -match 'Any|Private' -and ($prog -match 'node' -or $b.DisplayName -match 'node|Generals|8080')) {
        Write-Host ('Removing blocking rule: ' + $b.DisplayName + ' (program: ' + $(if ($prog) { $prog } else { 'any' }) + ')')
        try { Remove-NetFirewallRule -Name $b.Name -ErrorAction Stop; $removed++ } catch { Write-Host ('  could not remove it: ' + $_.Exception.Message) }
      }
    }
  } catch { Write-Host ('  block-rule cleanup skipped: ' + $_.Exception.Message) }
  if ($removed -gt 0) { Write-Host ('Removed ' + $removed + ' blocking rule(s) for node.exe.') }
  else { Write-Host 'No blocking rules for node.exe found.' }

  # "Block all incoming connections" in the Private profile ignores every Allow rule.
  try {
    $priv = Get-NetFirewallProfile -Name Private -ErrorAction Stop
    if ($priv.Enabled -eq 'True' -and $priv.AllowInboundRules -eq 'False') {
      Write-Host ''
      Write-Host 'WARNING: "Block all incoming connections" is ON for the Private profile.'
      Write-Host 'Windows Firewall ignores ALL allow rules in that state. The helper will turn it off now.'
      Set-NetFirewallProfile -Name Private -AllowInboundRules True
      Write-Host 'Done: AllowInboundRules is now True for Private.'
    }
  } catch { Write-Host ('  could not check Block-all-incoming: ' + $_.Exception.Message) }

  Write-Host ''
  Write-Host 'Current state:'
  try {
    $r1 = Get-NetFirewallRule -DisplayName $ruleName -ErrorAction Stop
    $pf1 = $r1 | Get-NetFirewallPortFilter
    Write-Host ('  ' + $ruleName + ': ' + $r1.Action + ', profile ' + $r1.Profile + ', TCP ' + $pf1.LocalPort + ', enabled ' + $r1.Enabled)
    $p1 = Get-NetFirewallProfile -Name Private -ErrorAction Stop
    Write-Host ('  Private profile: enabled=' + $p1.Enabled + ', allow inbound rules=' + $p1.AllowInboundRules)
  } catch { }
  Write-Host ''
  Write-Host 'Now start Start-LAN-Lobby.bat and check from the second PC: http://<this IP>:8080/'
  exit 0
} catch {
  Write-Host ''
  Write-Host ('FAILED: ' + $_.Exception.Message)
  Write-Host 'If the message says Access is denied, run Allow-LAN-Firewall.bat by double-click and confirm the UAC prompt (Yes).'
  Write-Host 'You can also try manually: Control Panel > Windows Defender Firewall > Advanced settings > Inbound Rules > New Rule.'
  exit 1
}
