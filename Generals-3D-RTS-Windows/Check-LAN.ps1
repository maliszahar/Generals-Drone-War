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
    $gw = ''
    try {
      $cfg = Get-NetIPConfiguration -InterfaceIndex $_.InterfaceIndex -ErrorAction SilentlyContinue
      if ($cfg -and $cfg.IPv4DefaultGateway) { $gw = ' | gateway: ' + ($cfg.IPv4DefaultGateway.NextHop -join ',') }
    } catch { }
    Write-Host ('  ' + $_.InterfaceAlias + ' | ' + $_.Name + ' | profile: ' + $_.NetworkCategory + $gw)
  }
} catch { Write-Host ('  could not read network profile: ' + $_.Exception.Message) }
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

Write-Host 'Who is listening on TCP 8080:'
$somethingListens = $false
try {
  $listen = Get-NetTCPConnection -LocalPort 8080 -State Listen -ErrorAction SilentlyContinue
  if ($listen) {
    $somethingListens = $true
    foreach ($l in $listen) {
      $proc = Get-Process -Id $l.OwningProcess -ErrorAction SilentlyContinue
      Write-Host ('  listening on ' + $l.LocalAddress + ':' + $l.LocalPort + ' | PID ' + $l.OwningProcess + ' | process ' + $(if ($proc) { $proc.ProcessName } else { '?' }))
    }
  } else {
    Write-Host '  NOTHING is listening on port 8080.'
  }
} catch {
  Write-Host ('  could not query TCP 8080: ' + $_.Exception.Message)
}
Write-Host ''

Write-Host 'Server on this PC (127.0.0.1:8080):'
$localStatus = 'fail'
try {
  $r = Invoke-WebRequest -UseBasicParsing -TimeoutSec 4 -Uri 'http://127.0.0.1:8080/health'
  Write-Host ('  OK ' + $r.StatusCode + ' ' + $r.Content)
  $localStatus = 'ok'
} catch {
  Write-Host '  NO ANSWER.'
}
Write-Host ''

$ips = @()
try {
  $ips = Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' } | Select-Object -ExpandProperty IPAddress -Unique
} catch { }

if ($localStatus -ne 'ok') {
  if ($somethingListens) {
    Write-Host 'RESULT: something listens on 8080 but it does not answer like the Generals server.'
    Write-Host 'Close the other program (or the leftover server window) and start Start-LAN-Lobby.bat again.'
  } else {
    Write-Host 'RESULT: the LAN server on this PC is NOT running.'
    Write-Host 'Double-click Start-LAN-Lobby.bat, wait for the line'
    Write-Host '  "LAN lobby and host-authoritative battle relay on 0.0.0.0:8080"'
    Write-Host 'KEEP that black window open, then run Check-LAN.bat again.'
    Write-Host 'Play-Windows.bat is a separate window and can stay open at the same time.'
  }
  Write-Host ''
  Write-Host 'Nothing can connect to this PC until the server is running and this check is OK.'
  exit 1
}

Write-Host 'LAN address checks (server is running):'
foreach ($ip in $ips) {
  try {
    $r = Invoke-WebRequest -UseBasicParsing -TimeoutSec 4 -Uri ('http://' + $ip + ':8080/health')
    Write-Host ('  http://' + $ip + ':8080/ -> OK ' + $r.StatusCode + '  (open this on the SECOND PC)')
  } catch {
    Write-Host ('  http://' + $ip + ':8080/ -> no local answer: ' + $_.Exception.Message)
  }
}
Write-Host ''
Write-Host ('RESULT: the LAN server answers on this PC. On the SECOND PC open: http://' + ($ips | Select-Object -First 1) + ':8080/')
Write-Host ''

$peer = Read-Host 'Enter the SECOND PC IPv4 address to ping it (just press Enter to skip)'
$peer = ($peer -as [string])
if ($peer -and $peer.Trim()) {
  $peer = $peer.Trim()
  Write-Host ('Ping ' + $peer + ' from this PC:')
  try {
    $ok = Test-Connection -ComputerName $peer -Count 2 -Quiet -ErrorAction Stop
    if ($ok) {
      Write-Host '  reply OK: the two PCs can see each other on the network.'
    } else {
      Write-Host '  NO reply: the two PCs cannot reach each other.'
      Write-Host '  With powerline (PLC) adapters and Wi-Fi extenders this usually means:'
      Write-Host '   - the two adapters are not paired / not on the same power line segment (same breaker panel helps),'
      Write-Host '   - the second PC is behind a different router/NAT (its IPv4 is not 192.168.0.x),'
      Write-Host '   - or the router/extender isolates clients (AP isolation).'
      Write-Host '  Quick test: share Wi-Fi from a phone and connect BOTH PCs to it, then ping again.'
    }
  } catch {
    Write-Host ('  ping failed: ' + $_.Exception.Message)
  }
  Write-Host ''
}

Write-Host 'If the second PC still gets no page:'
Write-Host '  0. The server window on this PC MUST stay open while the second PC connects.'
Write-Host '  1. Both PCs must be on the same network/subnet (compare ipconfig on both: IPv4 192.168.0.x, gateway 192.168.0.1).'
Write-Host '  2. Powerline/extender adapters: both adapters paired, both PCs in the same subnet; some isolate devices.'
Write-Host '     Try a phone hotspot for BOTH PCs as a test.'
Write-Host '  3. If the profile above is Public or Domain, run Allow-LAN-Firewall.bat and answer y.'
Write-Host '  4. Third-party antivirus/firewall (Kaspersky, ESET, Avast) may block port 8080 too.'
exit 0
