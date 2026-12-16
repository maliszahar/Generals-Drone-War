# Diagnostics for the Generals 3D RTS LAN server. Run on the HOST PC via Check-LAN.bat.
$ErrorActionPreference = 'Continue'
Write-Host '=== Generals LAN server check ==='
Write-Host ''

Write-Host 'Node.js:'
try { & node -v } catch { Write-Host '  node is not in PATH' }
Write-Host ''

Write-Host 'Network profile and IPv4 addresses:'
try {
  Get-NetConnectionProfile | ForEach-Object {
    Write-Host ('  ' + $_.InterfaceAlias + ' | ' + $_.Name + ' | profile: ' + $_.NetworkCategory)
  }
} catch { Write-Host ('  could not read network profile: ' + $_.Exception.Message) }
try {
  Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' } | ForEach-Object {
    Write-Host ('  ' + $_.InterfaceAlias + ' : ' + $_.IPAddress)
  }
} catch { }
Write-Host ''

Write-Host 'Firewall rule "Generals LAN 8080":'
try {
  $rule = Get-NetFirewallRule -DisplayName 'Generals LAN 8080' -ErrorAction Stop
  $pf = $rule | Get-NetFirewallPortFilter
  Write-Host ('  Enabled: ' + $rule.Enabled + ' | Profile: ' + $rule.Profile + ' | Action: ' + $rule.Action + ' | Protocol: ' + $pf.Protocol + ' | LocalPort: ' + $pf.LocalPort)
  Write-Host '  (Profile must match the network profile shown above; Private rule does not cover Public)'
} catch {
  Write-Host '  rule is missing. Run Allow-LAN-Firewall.bat first.'
}
Write-Host ''

Write-Host 'Server on this PC (127.0.0.1:8080):'
try {
  $r = Invoke-WebRequest -UseBasicParsing -TimeoutSec 4 -Uri 'http://127.0.0.1:8080/health'
  Write-Host ('  OK ' + $r.StatusCode + ' ' + $r.Content)
} catch {
  Write-Host '  NO ANSWER. Start Start-LAN-Lobby.bat and keep its window open.'
}
Write-Host ''

$ips = @()
try {
  $ips = Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' } | Select-Object -ExpandProperty IPAddress -Unique
} catch { }
foreach ($ip in $ips) {
  Write-Host ('LAN address ' + $ip + ':')
  try {
    $r = Invoke-WebRequest -UseBasicParsing -TimeoutSec 4 -Uri ('http://' + $ip + ':8080/health')
    Write-Host ('  server answers: OK ' + $r.StatusCode)
    Write-Host ('  open on the SECOND PC: http://' + $ip + ':8080/')
  } catch {
    Write-Host ('  no local answer: ' + $_.Exception.Message)
  }
}
Write-Host ''
Write-Host 'Now on the SECOND PC open in a browser: http://<one of the addresses above>:8080/'
Write-Host 'A green page "Generals 3D RTS - LAN server works" means everything is fine.'
Write-Host ''
Write-Host 'If the host check is OK but the second PC still gets no page:'
Write-Host '  1. Both PCs must be on the same Wi-Fi/router (not guest network, not mobile data).'
Write-Host '  2. Some routers block PC-to-PC traffic (AP/client isolation). Try a phone hotspot for both.'
Write-Host '  3. If the profile above is Public or Domain, run Allow-LAN-Firewall.bat and answer y.'
Write-Host '  4. Third-party antivirus/firewall (Kaspersky, ESET, Avast) may block port 8080 too.'
