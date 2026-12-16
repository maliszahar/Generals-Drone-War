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

Write-Host 'Windows Firewall profile state (IMPORTANT):'
try {
  Get-NetFirewallProfile | ForEach-Object {
    $warn = ''
    if ($_.Enabled -eq 'True' -and $_.AllowInboundRules -eq 'False') {
      $warn = '  <== BLOCK ALL INCOMING CONNECTIONS IS ON! Allow rules are ignored!'
    }
    Write-Host ('  ' + $_.Name + ': Enabled=' + $_.Enabled + ' AllowInboundRules=' + $_.AllowInboundRules + ' DefaultInboundAction=' + $_.DefaultInboundAction + $warn)
  }
} catch { Write-Host ('  could not read firewall profiles: ' + $_.Exception.Message) }
Write-Host ''

Write-Host 'Enabled INBOUND BLOCK rules that may override our allow rule:'
try {
  $blocks = Get-NetFirewallRule -Direction Inbound -Action Block -Enabled True -ErrorAction SilentlyContinue
  $appFilters = @{}
  try { Get-NetFirewallApplicationFilter -ErrorAction SilentlyContinue | ForEach-Object { $appFilters[$_.InstanceID] = $_.Program } } catch { }
  $found = $false
  foreach ($b in $blocks) {
    $prog = $appFilters[$b.InstanceID]
    if ($b.Profile -match 'Any|Private' -and ((($prog -as [string]) -match 'node') -or ($b.DisplayName -match 'node|Generals|8080'))) {
      $found = $true
      $pf = $b | Get-NetFirewallPortFilter
      $proto = ''
      try { if ($pf) { $proto = ' | protocol: ' + $pf.Protocol } } catch { }
      Write-Host ('  BLOCK: ' + $b.DisplayName + ' | Profile: ' + $b.Profile + ' | program: ' + $(if ($prog) { $prog } else { 'any' }) + $proto)
    }
  }
  if (-not $found) { Write-Host '  none found for node/Generals/8080.' }
} catch { Write-Host ('  could not list block rules: ' + $_.Exception.Message) }
Write-Host ''

Write-Host 'Other inbound rules for TCP 8080 / node:'
try {
  $all = Get-NetFirewallRule -Direction Inbound -Enabled True -ErrorAction SilentlyContinue
  $portFilters = @{}
  try { Get-NetFirewallPortFilter -ErrorAction SilentlyContinue | ForEach-Object { $portFilters[$_.InstanceID] = $_.LocalPort } } catch { }
  $shown = 0
  foreach ($r in $all) {
    $p = $portFilters[$r.InstanceID]
    if ((($p -as [string]) -match '^(8080|Any)$') -or ($r.DisplayName -match 'Generals|8080')) {
      Write-Host ('  ' + $r.Action + ' | ' + $r.DisplayName + ' | Profile: ' + $r.Profile + ' | LocalPort: ' + $(if ($p) { $p } else { '-' }))
      $shown++
    }
  }
  if ($shown -eq 0) { Write-Host '  no inbound allow rule for port 8080 (besides whatever above shows).' }
} catch { Write-Host ('  could not list inbound rules: ' + $_.Exception.Message) }
Write-Host ''

Write-Host 'Third-party firewall / antivirus services:'
try {
  $av = Get-Service -ErrorAction SilentlyContinue | Where-Object { $_.Name -match '^(ekrn|ekrnepfw|avast|avastsvc|avp|kav|kavfs|nortonservice|NisSrv|mcafee|mfe|bullguard|vsmon|truevector|Zav|comodo|cmdagent|drweb|dwservice|360|tmbmsrv|TrendMicro|PccNTMon|ashserv|aswbIDSAgent|ESET)' -or $_.DisplayName -match 'Kaspersky|ESET|Avast|AVG|Norton|McAfee|Bitdefender|Comodo|ZoneAlarm|Dr\.Web|Trend Micro|360' }
  if ($av) { $av | ForEach-Object { Write-Host ('  ' + $_.Name + ' | ' + $_.DisplayName + ' | ' + $_.Status) } }
  else { Write-Host '  none detected (only Windows Defender firewall is active).' }
} catch { Write-Host ('  could not check services: ' + $_.Exception.Message) }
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
Write-Host '  4. If firewall shows "AllowInboundRules=False" or "BLOCK ALL INCOMING CONNECTIONS IS ON":'
Write-Host '     open Windows Defender Firewall > Advanced settings > Properties > Private profile >'
Write-Host '     untick "Block all incoming connections", OK. Then test again.'
Write-Host '  5. If an enabled BLOCK rule for node.exe is listed: run Allow-LAN-Firewall.bat, and if it is still'
Write-Host '     listed, delete it in Windows Defender Firewall > Advanced settings > Inbound Rules.'
Write-Host '  6. If a third-party firewall (Kaspersky/ESET/Avast/Norton) is running: add node.exe or port 8080'
Write-Host '     there too, or disable it for 5 minutes to test.'
Write-Host '  7. On the host when the second PC opens the page: the server window prints'
Write-Host '     "[LAN] Connection from another device ..." if the request reached this PC.'
Write-Host '     No such line = the request never arrived (firewall/AV/router blocks it).'
exit 0
