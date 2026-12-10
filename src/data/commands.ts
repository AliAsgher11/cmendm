export interface CmdPart { token: string; meaning: string }
export interface CmdOption { option: string; does: string }
export interface CmdFaq { q: string; a: string }
export interface Cmd {
  slug: string;
  name: string;
  task: string;
  command: string;
  admin: boolean;
  category: string;
  intro: string;
  howItWorks: string;
  parts: CmdPart[];
  options: CmdOption[];
  steps: string[];
  faqs: CmdFaq[];
  related: string[];
  updated: string;
  seoTitle?: string;
  h1?: string;
  description?: string;
  powershell?: { command: string; note: string };
  sampleOutput?: string;
  troubleshooting?: { issue: string; fix: string }[];
  warning?: string;
  guiAlternative?: string;
  combinedNote?: string;
}

export const commands: Cmd[] = [
  {
    slug: 'flush-dns',
    name: 'Flush DNS',
    task: 'Clear the DNS cache so your PC loads fresh website addresses',
    command: 'ipconfig /flushdns',
    admin: false,
    category: 'Network',
    intro: 'The flush DNS command is ipconfig /flushdns. Run the command in Command Prompt and Windows deletes the DNS resolver cache, then loads fresh address records the next time a website is opened.',
    howItWorks: 'Windows stores recent DNS lookups in a local cache to open websites faster. The cache holds a record for each domain until the record expires. ipconfig /flushdns empties the cache in one step, so a changed DNS record, a moved website, or a poisoned cache entry stops affecting the PC. The command does not change the network adapter, the router, or the DNS server settings.',
    parts: [
      { token: 'ipconfig', meaning: 'The Windows IP configuration utility built into every Windows version' },
      { token: '/flushdns', meaning: 'The switch that purges and resets the contents of the DNS client resolver cache' },
    ],
    options: [
      { option: 'ipconfig /displaydns', does: 'Shows the DNS records currently stored in the cache before you clear them' },
      { option: 'ipconfig /registerdns', does: 'Refreshes DHCP leases and re-registers DNS names for all adapters' },
      { option: 'ipconfig /release', does: 'Releases the IP address of every adapter (pair with /renew)' },
      { option: 'ipconfig /renew', does: 'Requests a fresh IP address from the router or DHCP server' },
    ],
    steps: [
      'Press Windows + R, type cmd, and press Enter to open Command Prompt.',
      'Type ipconfig /flushdns and press Enter.',
      'Read the confirmation line: "Successfully flushed the DNS Resolver Cache."',
      'Close Command Prompt and reload the website that failed to open.',
    ],
    faqs: [
      { q: 'What does ipconfig /flushdns do?', a: 'ipconfig /flushdns deletes every record in the Windows DNS resolver cache. The next website visit fetches a fresh DNS record from the configured DNS server.' },
      { q: 'Is flushing DNS safe?', a: 'Yes. Flushing DNS is safe and reversible. Windows rebuilds the cache automatically as websites are visited, and no settings or files are changed.' },
      { q: 'Why does a website still fail after I flush DNS?', a: 'A website still fails after a DNS flush when the fault sits outside the local cache: the DNS server holds a stale record, the website server is down, or the browser cache holds the old page. Clear the browser cache and test the site in a second browser.' },
      { q: 'How often should I flush DNS?', a: 'Flush DNS only when a problem appears: a website moved to a new server, a page loads for others but not for you, or a DNS error shows in the browser. There is no benefit in a daily flush.' },
    ],
    related: ['ip-address', 'traceroute', 'mac-address'],
    updated: '2026-12-09',
  },
  {
    slug: 'mac-address',
    name: 'MAC Address',
    task: 'Find the MAC address of your network adapters',
    command: 'getmac /v',
    admin: false,
    category: 'Network',
    intro: 'The command to get a MAC address is getmac /v. The command lists every network adapter on the PC with the adapter name, the physical (MAC) address, and the transport name in one table.',
    howItWorks: 'Every network adapter carries a unique 48-bit physical address assigned by the manufacturer, written as six pairs of hexadecimal digits such as 3C-7A-9F-12-AB-40. getmac reads the address of each adapter Windows knows — Ethernet, Wi-Fi, Bluetooth, and virtual adapters — and prints the list. Routers use the MAC address for device identification, MAC filtering, and fixed DHCP reservations.',
    parts: [
      { token: 'getmac', meaning: 'The Windows utility that displays the MAC address of network adapters' },
      { token: '/v', meaning: 'Verbose output: adds the connection name and the network adapter model to the table' },
    ],
    options: [
      { option: 'getmac /fo csv', does: 'Prints the list in CSV format for saving or scripting' },
      { option: 'ipconfig /all', does: 'Shows the MAC address as "Physical Address" inside full adapter details' },
      { option: 'getmac /s PCNAME', does: 'Reads the MAC addresses of a remote computer on the same network' },
    ],
    steps: [
      'Open Command Prompt (Windows + R, type cmd, press Enter).',
      'Type getmac /v and press Enter.',
      'Find the adapter you use — Wi-Fi or Ethernet — and read the Physical Address column.',
      'Copy the 12-digit address exactly, including the hyphens, for the router or form that asked for it.',
    ],
    faqs: [
      { q: 'What is the cmd command for a MAC address?', a: 'The cmd command for a MAC address is getmac. Add the /v switch (getmac /v) to see which address belongs to which adapter.' },
      { q: 'Why does my PC show several MAC addresses?', a: 'A PC shows several MAC addresses because each adapter has its own address: Ethernet, Wi-Fi, Bluetooth, and virtual adapters from VPN or virtual-machine software each carry one.' },
      { q: 'Is a MAC address the same as an IP address?', a: 'No. A MAC address is a permanent hardware identifier for the adapter. An IP address is a network address assigned by the router or provider and changes between networks.' },
    ],
    related: ['ip-address', 'flush-dns', 'map-network-drive'],
    updated: '2026-12-09',
  },
  {
    slug: 'serial-number',
    name: 'Serial Number',
    task: 'Get the serial number of your PC or laptop from cmd',
    command: 'powershell -command "Get-CimInstance Win32_BIOS | Select-Object SerialNumber"',
    admin: false,
    category: 'System Info',
    intro: 'The modern command to get a serial number is Get-CimInstance Win32_BIOS in PowerShell, and the same command runs from Command Prompt with the powershell -command wrapper shown above. Windows prints the manufacturer serial number stored in the BIOS/UEFI firmware — the same number printed on the sticker under a laptop. The old wmic bios get serialnumber command is retired: Microsoft removed WMIC from newer Windows 11 builds (24H2 and later), where wmic returns "not recognized".',
    howItWorks: 'Manufacturers write the machine serial number into the firmware (BIOS or UEFI) during production. Get-CimInstance queries Windows Management Instrumentation (WMI) through CIM and reads the Win32_BIOS class, returning only the SerialNumber property. Support teams, warranty checks, and asset registers use this number because the number identifies the exact physical machine. On Windows 10 and older Windows 11 builds the legacy wmic bios get serialnumber command still works, but Microsoft deprecated WMIC and the PowerShell command is the supported replacement on Windows 11 and Windows 10.',
    parts: [
      { token: 'powershell -command', meaning: 'Runs a PowerShell command from inside Command Prompt, so the guide works in both shells' },
      { token: 'Get-CimInstance Win32_BIOS', meaning: 'Queries the WMI/CIM firmware class that holds BIOS/UEFI data for the machine' },
      { token: '| Select-Object SerialNumber', meaning: 'Prints only the SerialNumber property instead of the full firmware record' },
    ],
    options: [
      { option: 'Get-CimInstance Win32_ComputerSystem | Select-Object Model', does: 'PowerShell: shows the exact model name of the computer' },
      { option: 'Get-CimInstance Win32_BaseBoard | Select-Object SerialNumber', does: 'PowerShell: reads the motherboard serial number instead of the machine serial' },
      { option: 'Get-CimInstance Win32_DiskDrive | Select-Object Model,SerialNumber', does: 'PowerShell: lists the serial number of each hard drive or SSD' },
      { option: 'wmic bios get serialnumber', does: 'Legacy command for Windows 10 and older Windows 11 only — WMIC is removed on Windows 11 24H2 and later' },
    ],
    steps: [
      'Open Command Prompt (Windows + R, type cmd, press Enter), or open Windows Terminal / PowerShell.',
      'In Command Prompt, run: powershell -command "Get-CimInstance Win32_BIOS | Select-Object SerialNumber". In PowerShell, run only the part inside the quotes.',
      'Read the value printed under the "SerialNumber" heading.',
      'Use the value for warranty, support, or inventory records.',
    ],
    faqs: [
      { q: 'What is the command to get a serial number in cmd?', a: 'From Command Prompt, run powershell -command "Get-CimInstance Win32_BIOS | Select-Object SerialNumber". The command prints the manufacturer serial number stored in the firmware. The older wmic bios get serialnumber command only works on Windows 10 and older Windows 11 builds.' },
      { q: 'Why does wmic say "not recognized" on Windows 11?', a: 'Microsoft deprecated the WMIC tool and removed wmic from newer Windows 11 builds (24H2 and later) and Windows Server 2025, so the command returns "not recognized as an internal or external command". The supported replacement is the PowerShell Get-CimInstance command in this guide.' },
      { q: 'Why does the command show "To be filled by O.E.M."?', a: 'The command shows "To be filled by O.E.M." when the manufacturer never wrote a serial into the firmware, which happens on many custom-built PCs. Read the number from the case sticker or the motherboard box instead.' },
      { q: 'Where else can I find the serial number?', a: 'The serial number is printed on a sticker on the laptop base or PC case, on the original box, and in the BIOS/UEFI setup screen. Dell, HP, and Lenovo also show the serial (service tag) in their support apps.' },
    ],
    related: ['system-info', 'windows-version', 'battery-report'],
    updated: '2026-12-10',
    powershell: { command: 'Get-CimInstance Win32_BIOS | Select-Object SerialNumber', note: 'Run this directly in PowerShell or Windows Terminal — no wrapper needed. This is the Microsoft-supported replacement for the retired wmic command on Windows 11 and Windows 10.' },
    sampleOutput: 'SerialNumber\n------------\nPF3XK9T2',
    troubleshooting: [
      { issue: 'wmic is not recognized as an internal or external command', fix: 'WMIC was removed from your Windows 11 build. Use the PowerShell Get-CimInstance command in this guide instead.' },
      { issue: 'SerialNumber is blank or "To be filled by O.E.M."', fix: 'The manufacturer never wrote a serial into the firmware (common on custom-built PCs). Use the case sticker, box, or motherboard serial instead.' },
      { issue: 'The value looks like a model number, not a serial', fix: 'Some brands store the model in the BIOS serial field. Check Win32_ComputerSystemProduct IdentifyingNumber in PowerShell, or the sticker on the machine.' },
    ],
  },
  {
    slug: 'ip-address',
    name: 'IP Address',
    task: 'See the IP address, gateway and DNS servers of your PC',
    command: 'ipconfig /all',
    admin: false,
    category: 'Network',
    intro: 'The command for an IP address is ipconfig. A plain ipconfig shows the IPv4 address, subnet mask, and default gateway for each adapter; ipconfig /all adds the MAC address, DHCP server, and DNS servers.',
    howItWorks: 'The router assigns each device a private IP address (commonly 192.168.x.x) through DHCP. ipconfig reads the current lease from each adapter and prints the values Windows is using right now. The default gateway line shows the router address, and the DNS servers line shows which resolver the PC queries — the two values needed for almost every network diagnosis.',
    parts: [
      { token: 'ipconfig', meaning: 'The Windows IP configuration utility' },
      { token: '/all', meaning: 'Full detail: adds MAC address, DHCP status, DNS servers, and lease times' },
    ],
    options: [
      { option: 'ipconfig', does: 'Short view: IPv4 address, subnet mask, and gateway only' },
      { option: 'ipconfig /renew', does: 'Requests a new IP address lease from the router' },
      { option: 'ipconfig /flushdns', does: 'Clears the DNS cache (separate guide on this site)' },
    ],
    steps: [
      'Open Command Prompt.',
      'Type ipconfig and press Enter for the short view.',
      'Read the IPv4 Address line under your active adapter (Wi-Fi or Ethernet).',
      'Type ipconfig /all when a support form asks for the gateway, DNS, or MAC address.',
    ],
    faqs: [
      { q: 'What is the cmd command for an IP address?', a: 'The cmd command for an IP address is ipconfig. The IPv4 Address line under the active adapter shows the address the router assigned to the PC.' },
      { q: 'Why does ipconfig show 169.254.x.x?', a: 'An address starting 169.254 means the PC asked for an address and the router never answered, so Windows assigned itself a fallback address. Restart the router, then run ipconfig /renew.' },
      { q: 'Does ipconfig show my public IP address?', a: 'No. ipconfig shows private LAN addresses only. The public address belongs to the router connection and is visible on an IP-check website.' },
    ],
    related: ['mac-address', 'flush-dns', 'traceroute'],
    updated: '2026-12-09',
  },
  {
    slug: 'battery-report',
    name: 'Battery Report',
    task: 'Generate a full battery health report for a laptop',
    command: 'powercfg /batteryreport',
    admin: false,
    category: 'Diagnostics',
    intro: 'The battery report command is powercfg /batteryreport. Windows builds an HTML report with the battery design capacity, the current full-charge capacity, cycle count, and recent usage, saved to the user folder.',
    howItWorks: 'Windows logs battery charge, discharge, and capacity data continuously. powercfg /batteryreport reads the log and writes a report file (battery-report.html) that compares the design capacity the battery shipped with against the full-charge capacity the battery reaches now. The gap between the two numbers measures battery wear: a full-charge capacity below 80% of design capacity marks a worn battery.',
    parts: [
      { token: 'powercfg', meaning: 'The Windows power configuration utility' },
      { token: '/batteryreport', meaning: 'Generates the battery usage and capacity report as an HTML file' },
    ],
    options: [
      { option: 'powercfg /batteryreport /output "C:\\battery.html"', does: 'Saves the report to an exact path you choose' },
      { option: 'powercfg /energy', does: 'Runs a 60-second power efficiency diagnosis (needs an admin prompt)' },
      { option: 'powercfg /sleepstudy', does: 'Reports what drained the battery during sleep sessions' },
    ],
    steps: [
      'Open Command Prompt.',
      'Type powercfg /batteryreport and press Enter.',
      'Note the saved path printed on screen (inside your user folder).',
      'Open battery-report.html in a browser and compare Design Capacity with Full Charge Capacity.',
    ],
    faqs: [
      { q: 'What is the cmd command for a battery report?', a: 'The cmd command for a battery report is powercfg /batteryreport. Windows saves an HTML report in the user folder with capacity, cycle, and usage data.' },
      { q: 'How do I read battery health from the report?', a: 'Divide Full Charge Capacity by Design Capacity. A result of 0.85 means the battery holds 85% of the charge the battery held when new.' },
      { q: 'Why does the battery report fail to generate?', a: 'The report fails on desktop PCs without a battery and on systems where the battery driver is missing. Update the Microsoft ACPI battery driver in Device Manager and run the command again.' },
    ],
    related: ['system-info', 'serial-number', 'system-uptime'],
    updated: '2026-12-09',
  },
  {
    slug: 'system-uptime',
    name: 'System Uptime',
    task: 'Check how long your PC has been running since the last boot',
    command: 'net statistics workstation',
    admin: false,
    category: 'System Info',
    intro: 'The uptime command in cmd is net statistics workstation. The first line of the output, "Statistics since", shows the exact date and time Windows last booted — subtract that time from now to get the uptime.',
    howItWorks: 'The Workstation service starts with Windows and keeps session statistics from the moment the service starts. net statistics workstation prints the service start time as the first line, which equals the boot time on a normal start. Fast Startup can distort the figure: a shutdown with Fast Startup hibernates the kernel, so the "boot" time can predate the last full restart.',
    parts: [
      { token: 'net statistics', meaning: 'The net command family member that prints service statistics' },
      { token: 'workstation', meaning: 'Targets the Workstation service, which starts at boot' },
    ],
    options: [
      { option: 'systeminfo | find "System Boot Time"', does: 'Prints only the boot time line from full system information' },
      { option: 'wmic os get lastbootuptime', does: 'Legacy WMIC query (removed on newer Windows 11 builds) returning the boot time in a compact numeric format' },
    ],
    steps: [
      'Open Command Prompt.',
      'Type net statistics workstation and press Enter.',
      'Read the first line: "Statistics since [date, time]" — that is the boot moment.',
      'Subtract the boot time from the current time for the total uptime.',
    ],
    faqs: [
      { q: 'What is the cmd command for uptime?', a: 'The cmd command for uptime is net statistics workstation. The "Statistics since" line shows when Windows booted, and uptime is the difference from the current time.' },
      { q: 'Why does uptime keep counting after a shutdown?', a: 'Uptime keeps counting after a shutdown when Fast Startup is enabled, because Windows hibernates the kernel instead of closing the session. A Restart always resets uptime; a Shutdown with Fast Startup does not.' },
    ],
    related: ['system-info', 'serial-number', 'restart-computer'],
    updated: '2026-12-09',
  },
  {
    slug: 'restart-computer',
    name: 'Restart Computer',
    task: 'Restart your PC from cmd, with or without a delay',
    command: 'shutdown /r /t 0',
    admin: false,
    category: 'Power',
    intro: 'The restart command in cmd is shutdown /r /t 0. The PC restarts immediately; raise the /t value to delay the restart by a set number of seconds.',
    howItWorks: 'The shutdown utility controls power actions for the local machine and for remote machines on a network. The /r switch selects a full restart (power cycle of the session, not a Fast Startup shutdown), and /t sets the countdown in seconds before the action fires. A warning popup appears for delays above 0 so open work can be saved.',
    parts: [
      { token: 'shutdown', meaning: 'The Windows shutdown and restart utility' },
      { token: '/r', meaning: 'Restart: closes the session and boots Windows again' },
      { token: '/t 0', meaning: 'Timer in seconds before the restart — 0 means immediate' },
    ],
    options: [
      { option: 'shutdown /r /t 60', does: 'Restarts after a 60-second warning' },
      { option: 'shutdown /a', does: 'Aborts a scheduled restart or shutdown that is still counting down' },
      { option: 'shutdown /r /f', does: 'Forces apps to close without waiting for them to respond' },
      { option: 'shutdown /r /m \\\\PCNAME', does: 'Restarts a remote computer on the network (needs admin rights there)' },
    ],
    steps: [
      'Save open work — a /t 0 restart closes apps at once.',
      'Open Command Prompt.',
      'Type shutdown /r /t 0 and press Enter.',
      'To cancel a timed restart instead, type shutdown /a before the countdown ends.',
    ],
    faqs: [
      { q: 'What is the cmd command to restart a computer?', a: 'The cmd command to restart a computer is shutdown /r /t 0. The /r switch restarts, and /t 0 removes the waiting time.' },
      { q: 'How do I cancel a restart started from cmd?', a: 'Cancel a cmd restart with shutdown /a while the countdown is still running. After the restart begins, cancellation is no longer possible.' },
      { q: 'What is the difference between shutdown /r and /s?', a: 'shutdown /r restarts the PC and loads Windows again. shutdown /s turns the PC off and leaves the PC off.' },
    ],
    related: ['shutdown-computer', 'system-uptime', 'safe-mode'],
    updated: '2026-12-09',
  },
  {
    slug: 'shutdown-computer',
    name: 'Shutdown & Timer',
    task: 'Shut down your PC now, or on a timer you set',
    command: 'shutdown /s /t 0',
    admin: false,
    category: 'Power',
    intro: 'The shutdown command in cmd is shutdown /s /t 0 for an immediate shutdown. Replace 0 with any number of seconds to build a shutdown timer: shutdown /s /t 3600 turns the PC off in exactly 1 hour.',
    howItWorks: 'shutdown.exe schedules a power action with the Windows session manager. The /s switch selects shutdown, /t sets the delay in seconds (0 to 315360000, roughly 10 years), and Windows shows a sign-out warning before the action. The timer survives closing Command Prompt because the schedule lives in the system, not in the cmd window.',
    parts: [
      { token: 'shutdown', meaning: 'The Windows shutdown and restart utility' },
      { token: '/s', meaning: 'Shutdown: closes the session and powers the PC off' },
      { token: '/t 0', meaning: 'Delay in seconds — 0 immediate, 3600 one hour, 7200 two hours' },
    ],
    options: [
      { option: 'shutdown /s /t 3600', does: 'Shuts down in 1 hour (3600 seconds)' },
      { option: 'shutdown /a', does: 'Cancels a pending shutdown or restart' },
      { option: 'shutdown /s /f /t 0', does: 'Forces shutdown even when apps refuse to close' },
      { option: 'shutdown /h', does: 'Hibernates the PC instead of shutting down' },
    ],
    steps: [
      'Decide the delay: multiply hours by 3600 (2 hours = 7200 seconds).',
      'Open Command Prompt.',
      'Type shutdown /s /t 7200 (for 2 hours) and press Enter.',
      'Windows confirms the scheduled sign-out time. Cancel any time with shutdown /a.',
    ],
    faqs: [
      { q: 'What is the cmd shutdown command with a timer?', a: 'The cmd shutdown command with a timer is shutdown /s /t followed by the delay in seconds. shutdown /s /t 3600 shuts the PC down in 1 hour.' },
      { q: 'How do I stop a shutdown timer?', a: 'Stop a shutdown timer with shutdown /a in any Command Prompt window. The command cancels the pending action and Windows shows a "logoff cancelled" notice.' },
      { q: 'Does the shutdown timer work if I close cmd?', a: 'Yes. The shutdown timer is registered with Windows, not with the cmd window, so closing Command Prompt leaves the schedule active.' },
    ],
    related: ['restart-computer', 'system-uptime', 'safe-mode'],
    updated: '2026-12-09',
  },
  {
    slug: 'sfc-scannow',
    name: 'SFC Scannow',
    task: 'Scan and repair corrupted Windows system files',
    command: 'sfc /scannow',
    admin: true,
    category: 'Diagnostics',
    intro: 'The SFC command is sfc /scannow, run in an administrator Command Prompt. System File Checker compares every protected Windows file against the cached original and replaces corrupted files automatically.',
    howItWorks: 'Windows keeps signed copies of core system files in the component store. SFC (System File Checker) hashes the live files, flags any file whose signature or content differs, and restores the flagged file from the cache. The scan takes 10–20 minutes on most PCs and ends with one of four verdicts, from "did not find any integrity violations" to "found corrupt files and successfully repaired them".',
    parts: [
      { token: 'sfc', meaning: 'System File Checker, the built-in Windows file repair tool' },
      { token: '/scannow', meaning: 'Scans all protected system files now and repairs problems in the same pass' },
    ],
    options: [
      { option: 'sfc /verifyonly', does: 'Scans and reports corruption without repairing anything' },
      { option: 'sfc /scanfile=C:\\path\\file.dll', does: 'Checks and repairs one named file only' },
      { option: 'DISM /Online /Cleanup-Image /RestoreHealth', does: 'Repairs the component store first when SFC cannot fix a file (separate guide)' },
    ],
    steps: [
      'Open Command Prompt as administrator (right-click → Run as administrator).',
      'Type sfc /scannow and press Enter.',
      'Wait for the verification bar to reach 100% — do not close the window.',
      'Read the verdict line and restart the PC if files were repaired.',
    ],
    faqs: [
      { q: 'What does sfc /scannow do?', a: 'sfc /scannow scans every protected Windows system file, compares each file with the signed original in the component store, and replaces files that are corrupted or modified.' },
      { q: 'What if SFC finds corrupt files it cannot fix?', a: 'Run DISM /Online /Cleanup-Image /RestoreHealth first to repair the component store, restart, and run sfc /scannow again. The second SFC pass then has healthy source files to restore from.' },
      { q: 'How long does sfc /scannow take?', a: 'sfc /scannow takes about 10–20 minutes on an SSD and up to 45 minutes on an older hard drive. The percentage pauses at some stages; a pause is normal.' },
    ],
    related: ['restore-health', 'check-disk', 'system-info'],
    updated: '2026-12-09',
  },
  {
    slug: 'restore-health',
    name: 'DISM Restore Health',
    task: 'Repair the Windows component store that SFC depends on',
    command: 'DISM /Online /Cleanup-Image /RestoreHealth',
    admin: true,
    category: 'Diagnostics',
    intro: 'The DISM restore health command is DISM /Online /Cleanup-Image /RestoreHealth, run as administrator. The command downloads healthy component files from Windows Update and repairs the store that SFC uses as its repair source.',
    howItWorks: 'DISM (Deployment Image Servicing and Management) services the Windows image itself. /RestoreHealth scans the component store (WinSxS) for corruption, then replaces damaged packages with known-good versions fetched from Windows Update. A repaired store matters because SFC restores files from that store; a corrupt store is the main reason SFC reports files it cannot fix.',
    parts: [
      { token: 'DISM', meaning: 'Deployment Image Servicing and Management, the Windows image repair tool' },
      { token: '/Online', meaning: 'Targets the Windows installation that is currently running' },
      { token: '/Cleanup-Image', meaning: 'Works on the component store of the image' },
      { token: '/RestoreHealth', meaning: 'Scans for corruption and repairs the store in one operation' },
    ],
    options: [
      { option: 'DISM /Online /Cleanup-Image /ScanHealth', does: 'Checks the store for corruption without repairing' },
      { option: 'DISM /Online /Cleanup-Image /CheckHealth', does: 'Fast check: reports whether the store is flagged as corrupt' },
      { option: 'DISM /Online /Cleanup-Image /StartComponentCleanup', does: 'Removes superseded components to shrink the WinSxS folder' },
    ],
    steps: [
      'Open Command Prompt as administrator.',
      'Type DISM /Online /Cleanup-Image /RestoreHealth and press Enter.',
      'Wait for the progress bar to reach 100% (10–30 minutes; the bar can sit at 62% or 84% for a while).',
      'Restart, then run sfc /scannow to finish the repair chain.',
    ],
    faqs: [
      { q: 'What is the DISM restore health command?', a: 'The DISM restore health command is DISM /Online /Cleanup-Image /RestoreHealth. The command repairs the Windows component store using files from Windows Update.' },
      { q: 'Should I run DISM or SFC first?', a: 'Run DISM first when SFC has already failed to fix files. On a first repair attempt, run sfc /scannow first and use DISM only when SFC reports unfixable corruption.' },
      { q: 'Why does DISM restore health get stuck?', a: 'DISM appears stuck when Windows Update is downloading replacement components in the background. Leave the command for at least 60 minutes before treating the pause as a failure, and keep the PC online.' },
    ],
    related: ['sfc-scannow', 'check-disk', 'system-info'],
    updated: '2026-12-09',
  },
];

commands.push(
  {
    slug: 'check-disk',
    name: 'Check Disk',
    task: 'Scan a drive for file-system errors and bad sectors',
    command: 'chkdsk C: /f /r',
    admin: true,
    category: 'Disk & Files',
    intro: 'The check disk command is chkdsk C: /f /r, run as administrator. chkdsk scans the drive file system, fixes errors with /f, and hunts bad sectors with /r, scheduling a boot-time scan when the drive is in use.',
    howItWorks: 'chkdsk (Check Disk) walks the NTFS structures of a volume — the master file table, directory indexes, and security descriptors — and compares each structure against the data on disk. The /f switch repairs inconsistencies the scan finds. The /r switch adds a surface pass that reads every sector, marks failing sectors as bad, and moves readable data out of them.',
    parts: [
      { token: 'chkdsk', meaning: 'Check Disk, the Windows volume verification utility' },
      { token: 'C:', meaning: 'The drive letter to scan — change it for other drives' },
      { token: '/f', meaning: 'Fixes file-system errors found during the scan' },
      { token: '/r', meaning: 'Locates bad sectors and recovers readable information (implies /f)' },
    ],
    options: [
      { option: 'chkdsk C:', does: 'Read-only scan: reports errors without fixing anything' },
      { option: 'chkdsk C: /scan', does: 'Online scan on NTFS that runs while Windows stays up' },
      { option: 'chkdsk C: /x', does: 'Forces the volume to dismount first so the repair can run' },
    ],
    steps: [
      'Open Command Prompt as administrator.',
      'Type chkdsk C: /f /r and press Enter.',
      'Type Y when Windows offers to schedule the scan at the next restart (normal for the C: drive).',
      'Restart the PC and let the scan finish before Windows loads.',
    ],
    faqs: [
      { q: 'What does chkdsk /f /r do?', a: 'chkdsk /f fixes file-system errors on the drive. chkdsk /r does everything /f does and also scans every sector for physical damage, recovering data from bad sectors where possible.' },
      { q: 'How long does chkdsk /r take?', a: 'chkdsk /r takes from 30 minutes on a small SSD to several hours on a large hard drive. The /r surface pass reads the entire drive, so drive size sets the time.' },
      { q: 'Can chkdsk damage my files?', a: 'chkdsk repairs structures, and data inside already-bad sectors can be unrecoverable before the scan starts. Back up important files first when a drive shows clicking, freezing, or SMART warnings.' },
    ],
    related: ['format-disk', 'sfc-scannow', 'system-info'],
    updated: '2026-12-09',
  },
  {
    slug: 'format-disk',
    name: 'Format a Disk',
    task: 'Erase and format a drive or USB stick from cmd',
    command: 'format E: /fs:NTFS /q',
    admin: true,
    category: 'Disk & Files',
    intro: 'The cmd format command is format E: /fs:NTFS /q — replace E: with the target drive letter. The command erases the volume and writes a fresh NTFS file system; /q performs a quick format.',
    howItWorks: 'Formatting deletes the file-system structures of a volume and writes empty ones, so the old files become unreachable even though the data blocks remain until overwritten. A quick format (/q) rebuilds only the tables and finishes in seconds. A full format also reads every sector to check for bad blocks, which takes far longer and suits drives that showed errors.',
    parts: [
      { token: 'format', meaning: 'The Windows volume format utility' },
      { token: 'E:', meaning: 'The target drive letter — verify the letter in File Explorer first' },
      { token: '/fs:NTFS', meaning: 'File system choice: NTFS, FAT32, or exFAT' },
      { token: '/q', meaning: 'Quick format: rebuilds the tables without a sector scan' },
    ],
    options: [
      { option: 'format E: /fs:exFAT', does: 'Formats for maximum compatibility with Mac, cameras, and consoles' },
      { option: 'format E: /fs:FAT32', does: 'Formats for old devices; files are limited to 4 GB each' },
      { option: 'format E: /v:USB', does: 'Sets the volume label to USB during the format' },
      { option: 'diskpart → clean → create partition primary → format fs=ntfs quick', does: 'Rebuilds a drive whose partition table is damaged' },
    ],
    steps: [
      'Confirm the exact drive letter in File Explorer — formatting the wrong letter erases the wrong drive.',
      'Copy out any file you still need; formatting removes access to all data on the volume.',
      'Open Command Prompt as administrator.',
      'Type format E: /fs:NTFS /q, press Enter, and confirm the warning prompt.',
    ],
    faqs: [
      { q: 'What is the cmd command to format a disk?', a: 'The cmd command to format a disk is format followed by the drive letter, for example format E: /fs:NTFS /q. The command erases the volume and writes a fresh file system.' },
      { q: 'Quick format vs full format — which should I use?', a: 'Use a quick format for a healthy drive you plan to reuse. Use a full format (leave out /q) when the drive had errors, because the full pass checks every sector for bad blocks.' },
      { q: 'Can I format the C: drive from cmd?', a: 'No. Windows refuses to format the running system drive. Format C: only from Windows installation media or a recovery environment.' },
    ],
    related: ['check-disk', 'rename-file', 'system-info'],
    updated: '2026-12-09',
  },
  {
    slug: 'rename-file',
    name: 'Rename File or Folder',
    task: 'Rename a file or folder without leaving the keyboard',
    command: 'ren "old name.txt" "new name.txt"',
    admin: false,
    category: 'Disk & Files',
    intro: 'The rename command in cmd is ren, short for rename: ren "old name.txt" "new name.txt". Quotes are required whenever a name contains a space.',
    howItWorks: 'ren changes the directory entry of a file or folder inside the current folder (or a path you give). The file content and location stay untouched — only the name changes. Wildcards extend ren to batches: ren *.txt *.md renames every .txt extension in the folder to .md in one pass, a rename File Explorer cannot do.',
    parts: [
      { token: 'ren', meaning: 'The rename command (rename works as the long form)' },
      { token: '"old name.txt"', meaning: 'The current name, quoted because the name contains a space' },
      { token: '"new name.txt"', meaning: 'The new name — keep the same extension unless you mean to change it' },
    ],
    options: [
      { option: 'ren *.txt *.md', does: 'Changes the extension of every .txt file in the folder to .md' },
      { option: 'ren C:\\Docs\\a.txt b.txt', does: 'Renames a file in another folder by giving the full path of the old name' },
      { option: 'move "old name.txt" "D:\\Archive\\new name.txt"', does: 'Renames and moves in one step (move handles cross-folder renames)' },
    ],
    steps: [
      'Open Command Prompt and cd into the folder that holds the file.',
      'Type dir to see the exact current names.',
      'Type ren "old name.txt" "new name.txt" and press Enter.',
      'Type dir again to confirm the new name.',
    ],
    faqs: [
      { q: 'What is the cmd command to rename a file?', a: 'The cmd command to rename a file is ren oldname newname. Add quotes around any name that contains spaces: ren "my file.txt" "your file.txt".' },
      { q: 'Why does ren say "The syntax of the command is incorrect"?', a: 'The syntax error appears when a name with spaces lacks quotes, or when the new name includes a path. Give a path only on the old name; the new name must be a bare name.' },
      { q: 'Can ren rename a folder?', a: 'Yes. ren works on folders exactly as on files: ren "Old Folder" "New Folder".' },
    ],
    related: ['format-disk', 'check-disk', 'map-network-drive'],
    updated: '2026-12-09',
  },
  {
    slug: 'traceroute',
    name: 'Traceroute',
    task: 'Trace the path your connection takes to a website',
    command: 'tracert google.com',
    admin: false,
    category: 'Network',
    intro: 'The traceroute command in Windows cmd is tracert followed by a host name, for example tracert google.com. The output lists every router (hop) between the PC and the target with the response time of each hop.',
    howItWorks: 'tracert sends packets with a rising time-to-live (TTL) value. The first packet dies at the first router, which replies with its address; each round raises the TTL by one so the packet travels one hop further. The reply times expose the exact hop where a connection slows down or stops — inside the home network, at the provider, or beyond.',
    parts: [
      { token: 'tracert', meaning: 'Trace Route, the Windows path-tracing utility' },
      { token: 'google.com', meaning: 'The target host — any domain or IP address works' },
    ],
    options: [
      { option: 'tracert -d google.com', does: 'Skips resolving router names, which makes the trace much faster' },
      { option: 'tracert -h 20 google.com', does: 'Limits the trace to 20 hops instead of the default 30' },
      { option: 'ping google.com', does: 'The simpler test: measures reachability and round-trip time to one host' },
    ],
    steps: [
      'Open Command Prompt.',
      'Type tracert google.com (or the slow website address) and press Enter.',
      'Read the hops: hop 1 is your router; later hops are provider and internet routers.',
      'Look for the first hop where times jump sharply or stars (*) replace times — that hop is the bottleneck.',
    ],
    faqs: [
      { q: 'What is the traceroute command in cmd?', a: 'The traceroute command in cmd is tracert. Type tracert followed by a domain, such as tracert google.com, to list every hop with response times.' },
      { q: 'What do the stars (*) in tracert mean?', a: 'Stars mean a router did not answer within the timeout. A single starred hop with normal times after it is harmless — that router simply ignores trace packets. Stars from one hop to the end mean the path breaks there.' },
      { q: 'What is a good tracert result?', a: 'A good result reaches the target in under 20 hops with times rising gradually. Times under 1 ms on hop 1 (the router) and a smooth rise afterwards mark a healthy path.' },
    ],
    related: ['ip-address', 'flush-dns', 'mac-address'],
    updated: '2026-12-09',
  },
  {
    slug: 'map-network-drive',
    name: 'Map Network Drive',
    task: 'Connect a shared folder as a drive letter',
    command: 'net use Z: \\\\SERVER\\Share /persistent:yes',
    admin: false,
    category: 'Network',
    intro: 'The command to map a network drive is net use Z: \\\\SERVER\\Share. The shared folder appears in File Explorer as drive Z:, and /persistent:yes reconnects the drive at every sign-in.',
    howItWorks: 'net use creates a session connection to a shared folder (an SMB share) and binds the connection to a drive letter. Programs then read the share through the letter exactly like a local disk. Without /persistent:yes the mapping ends at sign-out; with the switch, Windows restores the mapping at each logon and prompts for credentials when the saved ones fail.',
    parts: [
      { token: 'net use', meaning: 'The command family that manages connections to shared resources' },
      { token: 'Z:', meaning: 'The free drive letter to assign to the share' },
      { token: '\\\\SERVER\\Share', meaning: 'The UNC path: server or PC name, then the shared folder name' },
      { token: '/persistent:yes', meaning: 'Restores the mapping automatically at every sign-in' },
    ],
    options: [
      { option: 'net use Z: \\\\SERVER\\Share /user:DOMAIN\\name *', does: 'Connects with a specific account and prompts for the password' },
      { option: 'net use Z: /delete', does: 'Removes the mapping for drive Z:' },
      { option: 'net use', does: 'Lists every active network connection on the PC' },
    ],
    steps: [
      'Find the share path: \\\\ followed by the host PC name and the shared folder name.',
      'Pick a drive letter that File Explorer does not already use.',
      'Open Command Prompt and type net use Z: \\\\SERVER\\Share /persistent:yes.',
      'Enter the share credentials if prompted, then check the new drive in File Explorer.',
    ],
    faqs: [
      { q: 'What is the cmd command to map a network drive?', a: 'The cmd command to map a network drive is net use, for example net use Z: \\\\SERVER\\Share /persistent:yes. The share then appears as drive Z: in File Explorer.' },
      { q: 'Why does net use give System error 86?', a: 'System error 86 means the password was rejected by the host. Re-run the command with /user: and the correct account for the sharing PC, not the account of the local PC.' },
      { q: 'How do I remove a mapped drive?', a: 'Remove a mapped drive with net use Z: /delete, replacing Z: with the mapped letter. net use * /delete removes every mapping at once.' },
    ],
    related: ['ip-address', 'query-user', 'rename-file'],
    updated: '2026-12-09',
  },
  {
    slug: 'query-user',
    name: 'Query User & Session',
    task: 'See who is logged on to a PC or server, and their session state',
    command: 'quser',
    admin: false,
    category: 'Admin',
    intro: 'The query user command is quser. The output lists every logged-on user with the session name, session ID, state (active or disconnected), idle time, and logon time.',
    howItWorks: 'Windows tracks each interactive logon as a session. quser (query user) reads the session table and prints one row per user, including Remote Desktop sessions on servers. Administrators use the session ID from quser with logoff to end a stuck session, and with msg to send a message to a specific session.',
    parts: [
      { token: 'quser', meaning: 'Query User — lists logged-on users and session details' },
    ],
    options: [
      { option: 'quser /server:PCNAME', does: 'Lists the sessions on a remote computer or server' },
      { option: 'qwinsta', does: 'Lists all sessions including system sessions (listener, console, services)' },
      { option: 'logoff 3', does: 'Ends session ID 3 (take the ID from the quser output)' },
      { option: 'query session', does: 'The long-form equivalent of qwinsta' },
    ],
    steps: [
      'Open Command Prompt.',
      'Type quser and press Enter.',
      'Read the ID column for the session you need to message or end.',
      'Act on the session: msg 3 "message" to write to it, or logoff 3 to end it (admin).',
    ],
    faqs: [
      { q: 'What is the cmd command to query users?', a: 'The cmd command to query users is quser. The output shows each logged-on user with session ID, state, idle time, and logon time.' },
      { q: 'What is the difference between quser and qwinsta?', a: 'quser lists user sessions only. qwinsta lists every session on the machine, including the console, listener, and services sessions that have no user.' },
      { q: 'Why does quser say "No user exists for *"?', a: 'The message means no interactive user session exists for the query — common on a freshly booted server before anyone signs in, or when the command runs inside a service context.' },
    ],
    related: ['map-network-drive', 'create-admin-account', 'reset-admin-password'],
    updated: '2026-12-09',
  },
  {
    slug: 'run-as-administrator',
    name: 'Run as Administrator',
    task: 'Start a program or a second cmd window with admin rights',
    command: 'runas /user:Administrator "cmd"',
    admin: false,
    category: 'Admin',
    intro: 'The runas command starts a program under a different account: runas /user:Administrator "cmd" opens an administrator Command Prompt after you type the Administrator password.',
    howItWorks: 'runas (Run As) asks the Secondary Logon service to create a process with the credentials of the named account. The new process carries that account token, so a standard user can run one admin task without signing out. /savecred stores the password after the first successful use — convenient on a home PC, risky on a shared one because any program can reuse the stored credential.',
    parts: [
      { token: 'runas', meaning: 'Run As — starts a program with another account' },
      { token: '/user:Administrator', meaning: 'The account whose rights the new process receives' },
      { token: '"cmd"', meaning: 'The program to start — here, a new Command Prompt window' },
    ],
    options: [
      { option: 'runas /user:PCNAME\\Admin "mmc"', does: 'Opens the management console under a local admin account' },
      { option: 'runas /savecred /user:Administrator "app.exe"', does: 'Saves the password after first entry for later runs (home PCs only)' },
      { option: 'Start-Process cmd -Verb RunAs (PowerShell)', does: 'The UAC elevation route: starts an elevated window under your own account' },
    ],
    steps: [
      'Open a normal Command Prompt.',
      'Type runas /user:Administrator "cmd" and press Enter.',
      'Type the Administrator account password (the cursor does not move while typing — that is normal).',
      'Work in the new window, which runs with full admin rights.',
    ],
    faqs: [
      { q: 'What is the cmd command to run as administrator?', a: 'The cmd command is runas /user:Administrator followed by the program in quotes. The classic built-in Administrator account must be enabled for this exact form to work.' },
      { q: 'Why does runas fail with error 1326?', a: 'Error 1326 means the user name or password was wrong. Check the account name spelling and the password, and confirm the account is not disabled.' },
      { q: 'runas vs right-click "Run as administrator" — what differs?', a: 'Right-click elevation raises your own account through UAC. runas starts the program as a completely different account, with that account profile, files, and permissions.' },
    ],
    related: ['create-admin-account', 'reset-admin-password', 'device-manager'],
    updated: '2026-12-09',
  },
  {
    slug: 'device-manager',
    name: 'Open Device Manager',
    task: 'Open Device Manager from cmd, including as admin',
    command: 'devmgmt.msc',
    admin: false,
    category: 'Admin',
    intro: 'The cmd command to open Device Manager is devmgmt.msc. Type the command in any Command Prompt or Run box and Device Manager opens at once; from an admin prompt, the window inherits admin rights.',
    howItWorks: 'devmgmt.msc is the Microsoft Management Console snap-in for device management. Typing the file name in cmd launches mmc with the snap-in loaded, showing the full device tree: display adapters, network adapters, storage controllers, and any device flagged with a yellow warning mark. Driver updates, disables, and uninstalls all start from this console.',
    parts: [
      { token: 'devmgmt.msc', meaning: 'The Device Manager snap-in file in the System32 folder' },
    ],
    options: [
      { option: 'start devmgmt.msc', does: 'Same result through the start launcher — useful inside scripts' },
      { option: 'hdwwiz.cpl', does: 'Opens the Add Hardware wizard for legacy devices' },
      { option: 'devmgmt.msc from an admin cmd', does: 'Opens Device Manager with rights to change drivers without extra prompts' },
    ],
    steps: [
      'Open Command Prompt (or press Windows + R for the Run box).',
      'Type devmgmt.msc and press Enter.',
      'Expand the category of the device you need to fix.',
      'Right-click the device for Update driver, Disable, or Uninstall options.',
    ],
    faqs: [
      { q: 'What is the cmd command to open Device Manager?', a: 'The cmd command to open Device Manager is devmgmt.msc. The command works in Command Prompt, PowerShell, and the Run box.' },
      { q: 'How do I open Device Manager as admin from cmd?', a: 'Open Command Prompt as administrator first, then type devmgmt.msc. The Device Manager window inherits the elevated rights of the prompt.' },
      { q: 'Why does a device show a yellow exclamation mark?', a: 'A yellow mark means the device driver failed, is missing, or the device reported a problem code. Open the device Properties to read the exact code, then update or reinstall the driver.' },
    ],
    related: ['run-as-administrator', 'task-manager', 'system-info'],
    updated: '2026-12-09',
  },
  {
    slug: 'task-manager',
    name: 'Task Manager Commands',
    task: 'List running processes and kill a stuck program from cmd',
    command: 'tasklist',
    admin: false,
    category: 'Admin',
    intro: 'tasklist lists every running process with its PID (process ID). taskkill /PID 1234 /F ends a stuck process by ID, and taskkill /IM app.exe /F ends a process by name.',
    howItWorks: 'tasklist reads the live process table from the kernel: image name, PID, session, and memory use for every process. taskkill sends a terminate request to the named process; the /F switch forces termination when the process ignores the polite request. Administrators use the pair to close frozen apps and hung background services without a reboot.',
    parts: [
      { token: 'tasklist', meaning: 'Lists all running processes with PID and memory use' },
      { token: 'taskkill', meaning: 'Ends a process by PID (/PID) or by name (/IM)' },
      { token: '/F', meaning: 'Force: terminates even when the process does not respond' },
    ],
    options: [
      { option: 'tasklist /svc', does: 'Shows which services run inside each svchost process' },
      { option: 'taskkill /IM notepad.exe /F', does: 'Closes every Notepad window at once' },
      { option: 'taskmgr', does: 'Opens the graphical Task Manager instead of the command line' },
    ],
    steps: [
      'Open Command Prompt.',
      'Type tasklist and find the stuck program name or PID.',
      'Type taskkill /IM app.exe /F (replace app.exe with the real name).',
      'Read "SUCCESS: The process has been terminated" and relaunch the app.',
    ],
    faqs: [
      { q: 'What is the cmd command for Task Manager?', a: 'taskmgr opens the graphical Task Manager. For command-line work, tasklist shows the processes and taskkill ends them — the pair does the same job inside cmd.' },
      { q: 'Why does taskkill say "Access is denied"?', a: 'Access is denied when the process runs with higher rights than the prompt. Reopen Command Prompt as administrator and run taskkill again.' },
      { q: 'Can taskkill close a frozen game or app safely?', a: 'Yes, with the same cost as End task in Task Manager: unsaved work inside that app is lost. Other apps and Windows itself keep running.' },
    ],
    related: ['device-manager', 'run-as-administrator', 'query-user'],
    updated: '2026-12-09',
  },
  {
    slug: 'environment-variable',
    name: 'Set Environment Variable',
    task: 'View, set and permanently save environment variables',
    command: 'setx JAVA_HOME "C:\\Program Files\\Java\\jdk-21"',
    admin: false,
    category: 'Admin',
    intro: 'setx writes a permanent environment variable: setx JAVA_HOME "C:\\Program Files\\Java\\jdk-21". The plain set command shows all variables and changes them only for the current window.',
    howItWorks: 'Environment variables are named values (PATH, JAVA_HOME, TEMP) that programs read at startup. set changes the copy held by the current cmd session — the change dies with the window. setx writes the value into the registry (user hive, or the machine hive with /M), so every new window and program inherits the value. Already-open windows never see a setx change.',
    parts: [
      { token: 'setx', meaning: 'The utility that writes permanent environment variables to the registry' },
      { token: 'JAVA_HOME', meaning: 'The variable name to create or overwrite' },
      { token: '"C:\\Program Files\\Java\\jdk-21"', meaning: 'The value — quoted because the path contains spaces' },
    ],
    options: [
      { option: 'set', does: 'Lists every variable visible to the current window' },
      { option: 'set PATH', does: 'Shows only the PATH variable of the current session' },
      { option: 'setx VAR "value" /M', does: 'Writes a machine-wide variable for all users (needs admin)' },
      { option: 'echo %VAR%', does: 'Prints the value of one variable in the current window' },
    ],
    steps: [
      'Decide the variable name and exact value (copy the folder path from File Explorer).',
      'Open Command Prompt.',
      'Type setx NAME "value" and press Enter; read "SUCCESS: Specified value was saved".',
      'Close and reopen every program that must see the new variable.',
    ],
    faqs: [
      { q: 'What is the cmd command to set an environment variable?', a: 'setx sets a permanent environment variable from cmd: setx NAME "value". The plain set NAME=value form changes only the current window.' },
      { q: 'Why does my program not see the variable after setx?', a: 'Programs read variables at startup. A program that was open during the setx command keeps the old environment — close and reopen the program, or sign out and back in.' },
      { q: 'How do I delete an environment variable set with setx?', a: 'setx cannot delete a variable. Remove the value in Settings → System → About → Advanced system settings → Environment Variables, or clear the value with the registry editor.' },
    ],
    related: ['java-version', 'system-info', 'run-as-administrator'],
    updated: '2026-12-09',
  },
  {
    slug: 'java-version',
    name: 'Java Version',
    task: 'Check which Java version is installed and active',
    command: 'java -version',
    admin: false,
    category: 'System Info',
    intro: 'The Java version command is java -version. Command Prompt prints the version, the runtime build, and the VM build of the Java that the PATH resolves first.',
    howItWorks: 'The java launcher prints its own version block to the error stream (which is why the text looks like an error but is not). When several Java versions are installed, the printed version is whichever java.exe appears first in the PATH variable — not necessarily the newest install. javac -version reports the compiler version of the JDK, which can differ from the runtime version.',
    parts: [
      { token: 'java', meaning: 'The Java runtime launcher found through the PATH variable' },
      { token: '-version', meaning: 'Prints the version block and exits without running a program' },
    ],
    options: [
      { option: 'javac -version', does: 'Shows the JDK compiler version (developers need this one)' },
      { option: 'where java', does: 'Lists every java.exe the PATH can find, in priority order' },
      { option: 'echo %JAVA_HOME%', does: 'Shows the JDK folder that tools like Maven and Gradle will use' },
    ],
    steps: [
      'Open Command Prompt.',
      'Type java -version and press Enter.',
      'Read the first line: java version "21.0.3" means Java 21 update 3 is active.',
      'Type where java when the printed version is not the version you installed.',
    ],
    faqs: [
      { q: 'What is the cmd command for a Java version?', a: 'The cmd command for a Java version is java -version. The output gives the active runtime version, build number, and VM details.' },
      { q: 'Why does cmd say "java is not recognized"?', a: 'The message means no java.exe exists in any PATH folder: Java is not installed, or the Java bin folder is missing from PATH. Install a JDK/JRE or add the bin folder to PATH with setx.' },
      { q: 'java -version shows an old version after I installed a new one. Why?', a: 'The old Java folder still sits earlier in PATH, or JAVA_HOME still points at the old install. Put the new JDK bin folder first in PATH and update JAVA_HOME.' },
    ],
    related: ['environment-variable', 'system-info', 'serial-number'],
    updated: '2026-12-09',
  },
  {
    slug: 'system-info',
    name: 'System Info',
    task: 'Print full PC specifications: OS, RAM, CPU, install date',
    command: 'systeminfo',
    admin: false,
    category: 'System Info',
    intro: 'The system info command is systeminfo. One run prints the OS version and build, install date, CPU, total RAM, boot time, hotfixes, and network adapters in a single list.',
    howItWorks: 'systeminfo queries WMI classes for the operating system, computer system, processor, and BIOS, then formats the answers as a labelled list. Administrators save the output during audits (systeminfo /FO CSV creates a spreadsheet-ready file) and support agents ask for the OS Build line to match a problem against known Windows bugs.',
    parts: [
      { token: 'systeminfo', meaning: 'The built-in utility that reports OS and hardware configuration' },
    ],
    options: [
      { option: 'systeminfo | findstr /C:"Total Physical Memory"', does: 'Prints only the installed RAM line' },
      { option: 'systeminfo /FO CSV > pc.csv', does: 'Saves the full report as a CSV file for audits' },
      { option: 'systeminfo /S PCNAME', does: 'Reads the system information of a remote PC' },
      { option: 'msinfo32', does: 'Opens the graphical System Information window with deeper detail' },
    ],
    steps: [
      'Open Command Prompt.',
      'Type systeminfo and press Enter; wait a few seconds for the full list.',
      'Read the lines you need: OS Name, OS Version, System Boot Time, Total Physical Memory.',
      'Filter with findstr when only one value matters, for example the RAM line.',
    ],
    faqs: [
      { q: 'What is the cmd command for system info?', a: 'The cmd command for system info is systeminfo. The output covers the Windows version and build, CPU, RAM, install date, boot time, and installed hotfixes.' },
      { q: 'How do I check only my RAM in cmd?', a: 'Filter the report: systeminfo | findstr /C:"Total Physical Memory" prints the single RAM line. On older Windows, wmic memorychip get capacity lists each RAM stick; on Windows 11 use PowerShell: Get-CimInstance Win32_PhysicalMemory | Select-Object Capacity.' },
      { q: 'systeminfo vs msinfo32 — which is better?', a: 'systeminfo is faster and scriptable, so cmd work uses systeminfo. msinfo32 shows more depth (drivers, components, problem devices) in a window, so manual diagnosis uses msinfo32.' },
    ],
    related: ['serial-number', 'system-uptime', 'battery-report'],
    updated: '2026-12-09',
  },
  {
    slug: 'create-admin-account',
    name: 'Create Admin Account',
    task: 'Create a new local user and make that user an administrator',
    command: 'net user NewName StrongPass /add',
    admin: true,
    category: 'Admin',
    intro: 'Two commands create a local admin account: net user NewName StrongPass /add creates the user, and net localgroup administrators NewName /add grants admin rights. Run both in an administrator Command Prompt.',
    howItWorks: 'net user writes a new account into the local security accounts database with the password given in the command. A fresh account starts in the standard Users group. net localgroup then adds the account to the built-in Administrators group, which is the step that grants full rights — account creation alone never grants admin rights.',
    parts: [
      { token: 'net user', meaning: 'The account management command family' },
      { token: 'NewName StrongPass', meaning: 'The new user name and the starting password' },
      { token: '/add', meaning: 'Creates the account (without /add the command edits an existing account)' },
      { token: 'net localgroup administrators NewName /add', meaning: 'The second command that grants administrator rights' },
    ],
    options: [
      { option: 'net user', does: 'Lists every local account on the PC' },
      { option: 'net user NewName *', does: 'Prompts for the password instead of typing the password in the command' },
      { option: 'net localgroup administrators', does: 'Lists the current members of the Administrators group' },
      { option: 'wmic useraccount get name,sid', does: 'Legacy WMIC query (removed on newer Windows 11 builds) listing accounts with security identifiers; PowerShell replacement: Get-LocalUser' },
    ],
    steps: [
      'Open Command Prompt as administrator.',
      'Type net user NewName StrongPass /add and press Enter.',
      'Type net localgroup administrators NewName /add and press Enter.',
      'Sign out and test the new account before relying on the account.',
    ],
    faqs: [
      { q: 'What is the cmd command to create a local admin account?', a: 'Run net user NewName StrongPass /add to create the account, then net localgroup administrators NewName /add to grant admin rights. Both commands need an administrator prompt.' },
      { q: 'How do I add an existing user to the administrators group?', a: 'Run net localgroup administrators UserName /add as administrator. The user gains admin rights at the next sign-in.' },
      { q: 'Is the password visible when I create the account?', a: 'Yes — the password typed in the command stays in the cmd history of the session and in scrollback. Use net user NewName * to type the password at a hidden prompt instead.' },
    ],
    related: ['reset-admin-password', 'run-as-administrator', 'query-user'],
    updated: '2026-12-09',
  },
  {
    slug: 'reset-admin-password',
    name: 'Reset Admin Password',
    task: 'Set a new password for a local account from cmd',
    command: 'net user UserName NewPassword',
    admin: true,
    category: 'Admin',
    intro: 'The command to reset a local admin password is net user UserName NewPassword, run in an administrator Command Prompt. The change applies at once and the account keeps all files and settings.',
    howItWorks: 'net user without /add edits an existing account: the command writes the new password hash into the local accounts database. Because an administrator runs the command, the old password is not needed. The reset covers local accounts only — a Microsoft account password lives on Microsoft servers and changes through the Microsoft account recovery page, never through cmd.',
    parts: [
      { token: 'net user', meaning: 'The account management command family' },
      { token: 'UserName', meaning: 'The exact local account name (see the list with a bare net user)' },
      { token: 'NewPassword', meaning: 'The replacement password — or * to type the password at a hidden prompt' },
    ],
    options: [
      { option: 'net user UserName *', does: 'Prompts for the new password twice, hidden, instead of showing the password in the command' },
      { option: 'net user Administrator /active:yes', does: 'Enables the built-in Administrator account (then set a password for the account)' },
      { option: 'net accounts /maxpwage:unlimited', does: 'Stops local passwords from expiring on this PC' },
    ],
    steps: [
      'Open Command Prompt as administrator (sign in with any working admin account).',
      'Type net user to list the exact account names.',
      'Type net user UserName * and enter the new password twice at the hidden prompt.',
      'Sign in with the account to confirm the new password works.',
    ],
    faqs: [
      { q: 'What is the cmd command to reset a local admin password?', a: 'The command is net user UserName NewPassword from an administrator prompt. Use net user UserName * to hide the password while typing.' },
      { q: 'Can cmd reset a Microsoft account password?', a: 'No. net user changes local accounts only. A Microsoft account password resets through account.microsoft.com or the "I forgot my password" link on the sign-in screen.' },
      { q: 'What if no admin account can sign in?', a: 'Boot from Windows installation media, open the recovery Command Prompt, and enable the built-in Administrator (net user Administrator /active:yes), then restart and sign in with that account to reset the locked one.' },
    ],
    related: ['create-admin-account', 'run-as-administrator', 'query-user'],
    updated: '2026-12-09',
  },
  {
    slug: 'safe-mode',
    name: 'Boot into Safe Mode',
    task: 'Make Windows boot into Safe Mode on the next restart',
    command: 'bcdedit /set {default} safeboot minimal',
    admin: true,
    category: 'Power',
    intro: 'The cmd command to boot into Safe Mode is bcdedit /set {default} safeboot minimal, run as administrator, followed by a restart. Windows then loads Safe Mode until you remove the setting.',
    howItWorks: 'bcdedit edits the Boot Configuration Data (BCD) store that the Windows boot manager reads before loading the OS. The safeboot minimal flag tells the loader to start only core drivers and services — no startup apps, no third-party drivers. Because the flag lives in the BCD store, every restart enters Safe Mode until bcdedit /deletevalue {default} safeboot removes the flag.',
    parts: [
      { token: 'bcdedit', meaning: 'Boot Configuration Data editor, the boot settings tool' },
      { token: '/set {default}', meaning: 'Changes the default Windows boot entry' },
      { token: 'safeboot minimal', meaning: 'The Safe Mode flag: minimal = standard Safe Mode without networking' },
    ],
    options: [
      { option: 'bcdedit /set {default} safeboot network', does: 'Safe Mode with Networking — adds the network drivers and services' },
      { option: 'bcdedit /deletevalue {default} safeboot', does: 'Removes the flag so the next boot is a normal boot' },
      { option: 'msconfig → Boot tab → Safe boot', does: 'The graphical route to the same BCD setting' },
      { option: 'shutdown /r /o /t 0', does: 'Restarts into the recovery menu, where Safe Mode sits under Troubleshoot → Startup Settings' },
    ],
    steps: [
      'Open Command Prompt as administrator.',
      'Type bcdedit /set {default} safeboot minimal and press Enter.',
      'Restart the PC — Windows loads Safe Mode and shows "Safe Mode" in the screen corners.',
      'After fixing the problem, run bcdedit /deletevalue {default} safeboot and restart for a normal boot.',
    ],
    faqs: [
      { q: 'What is the cmd command to boot into Safe Mode?', a: 'The command is bcdedit /set {default} safeboot minimal from an administrator prompt, followed by a restart. Add network instead of minimal for Safe Mode with Networking.' },
      { q: 'Why does my PC keep booting into Safe Mode?', a: 'The safeboot flag stays in the boot settings until removed. Run bcdedit /deletevalue {default} safeboot as administrator, then restart.' },
      { q: 'Can I enter Safe Mode when Windows will not boot at all?', a: 'Interrupt the boot three times (power off as the Windows logo appears) to trigger the recovery environment, then choose Troubleshoot → Advanced options → Startup Settings → Safe Mode.' },
    ],
    related: ['restart-computer', 'shutdown-computer', 'sfc-scannow'],
    updated: '2026-12-09',
  },
);


commands.push(
  {
    slug: 'wifi-password',
    name: 'Wi-Fi Password',
    task: 'See the saved Wi-Fi password of a network your PC joined before',
    command: 'netsh wlan show profile name="WiFiName" key=clear',
    admin: true,
    category: 'Network',
    intro: 'The command to see a saved Wi-Fi password is netsh wlan show profile name="WiFiName" key=clear — replace WiFiName with the exact network name. The password appears on the "Key Content" line of the output.',
    howItWorks: 'Windows stores a profile for every Wi-Fi network the PC joins, and the profile holds the network password in encrypted form. netsh (Network Shell) reads the profile, and the key=clear option tells Windows to decrypt the stored key and print the password in plain text. The command only reveals networks this PC joined before — a network the PC never joined has no saved profile and no password to show.',
    parts: [
      { token: 'netsh wlan', meaning: 'The network shell in wireless mode — manages Wi-Fi adapters and profiles' },
      { token: 'show profile', meaning: 'Displays one saved Wi-Fi profile with all settings' },
      { token: 'name="WiFiName"', meaning: 'The exact saved network name — list names first with netsh wlan show profiles' },
      { token: 'key=clear', meaning: 'Decrypts the stored password and prints the password as plain text' },
    ],
    options: [
      { option: 'netsh wlan show profiles', does: 'Lists every Wi-Fi network this PC has saved — run this first to get the exact name' },
      { option: 'netsh wlan export profile key=clear folder=C:\\WiFi', does: 'Exports all saved profiles with passwords as XML files for backup or a new PC' },
      { option: 'netsh wlan show interfaces', does: 'Shows the network the PC is connected to right now, with signal strength' },
    ],
    steps: [
      'Open Command Prompt as administrator (the password line stays hidden in a normal window).',
      'Type netsh wlan show profiles and note the exact name of your network.',
      'Type netsh wlan show profile name="WiFiName" key=clear with your network name inside the quotes.',
      'Read the password on the "Key Content" line under Security settings.',
    ],
    faqs: [
      { q: 'How do I see my Wi-Fi password using cmd?', a: 'Run netsh wlan show profiles to list saved networks, then run netsh wlan show profile name="WiFiName" key=clear with your network name. The password stands on the Key Content line.' },
      { q: 'Why is the Key Content line missing?', a: 'The Key Content line is missing when the prompt lacks administrator rights, or when the network uses enterprise sign-in (a user name per person) instead of one shared password. Reopen cmd as administrator and try again.' },
      { q: 'Can cmd show the password of a network I never joined?', a: 'No. The command reads a password Windows saved when the PC joined the network. A network the PC never joined has no saved profile, so there is nothing to reveal.' },
    ],
    related: ['mac-address', 'ip-address', 'flush-dns'],
    updated: '2026-12-09',
  },
  {
    slug: 'ping',
    name: 'Ping',
    task: 'Test whether a website or device answers, and how fast',
    command: 'ping google.com',
    admin: false,
    category: 'Network',
    intro: 'The ping command is ping followed by a host name or IP address, for example ping google.com. Windows sends 4 test packets and prints the reply time of each packet in milliseconds.',
    howItWorks: 'ping sends ICMP echo-request packets to a target and waits for echo replies. Each reply proves the target is reachable and measures the round-trip time. The summary at the end shows packets sent, received, and lost, plus minimum, maximum, and average times — the fastest health check a network connection has.',
    parts: [
      { token: 'ping', meaning: 'The ICMP echo test utility built into Windows' },
      { token: 'google.com', meaning: 'The target — any domain name or IP address' },
    ],
    options: [
      { option: 'ping -t google.com', does: 'Pings continuously until you press Ctrl+C — best for spotting dropouts' },
      { option: 'ping -n 10 google.com', does: 'Sends 10 packets instead of the default 4' },
      { option: 'ping 192.168.1.1', does: 'Tests the router itself — the first check when the internet feels down' },
      { option: 'ping -l 1000 google.com', does: 'Sends larger 1000-byte packets to test a connection under load' },
    ],
    steps: [
      'Open Command Prompt.',
      'Type ping google.com and press Enter.',
      'Read the replies: time under 50 ms is good for a nearby server; "Request timed out" means no answer.',
      'Ping your router address (usually 192.168.1.1) when replies fail, to learn whether the fault is inside the home.',
    ],
    faqs: [
      { q: 'What does the ping command do?', a: 'The ping command sends 4 small test packets to a target and measures how long each answer takes. Replies prove reachability; the times show connection speed and stability.' },
      { q: 'What is a good ping result?', a: 'A good ping shows 0% loss with steady times: under 20 ms to a local server, 20–80 ms across a country. Times that jump by hundreds of milliseconds between packets signal a congested or weak connection.' },
      { q: 'Why does ping say "Request timed out"?', a: 'Request timed out means no reply arrived within the waiting time: the target is off, a firewall blocks ICMP, or the path is broken. Test the router next to locate the break.' },
    ],
    related: ['traceroute', 'ip-address', 'netstat'],
    updated: '2026-12-09',
  },
  {
    slug: 'netstat',
    name: 'Netstat',
    task: 'List open connections and the ports your PC is listening on',
    command: 'netstat -ano',
    admin: false,
    category: 'Network',
    intro: 'The netstat command is netstat -ano. The output lists every active connection and listening port with the protocol, local and remote addresses, state, and the PID of the program that owns the connection.',
    howItWorks: 'netstat (network statistics) reads the live TCP and UDP tables of Windows. Each row is one socket: a listening port waiting for connections, or an established connection to a remote address. The -o switch adds the owning process ID, which pairs with tasklist to name the exact program behind a suspicious connection.',
    parts: [
      { token: 'netstat', meaning: 'Network statistics — displays connections, listening ports and routing data' },
      { token: '-a', meaning: 'Shows all connections and listening ports, not only active ones' },
      { token: '-n', meaning: 'Shows raw IP addresses and port numbers instead of resolved names — much faster' },
      { token: '-o', meaning: 'Adds the PID (process ID) that owns each connection' },
    ],
    options: [
      { option: 'netstat -ab', does: 'Shows the program name for each connection (needs an admin prompt)' },
      { option: 'netstat -ano | findstr :443', does: 'Filters the list to connections on port 443 only' },
      { option: 'netstat -r', does: 'Prints the routing table instead of connections' },
    ],
    steps: [
      'Open Command Prompt.',
      'Type netstat -ano and press Enter.',
      'Scan the State column: LISTENING rows are open doors; ESTABLISHED rows are live connections.',
      'Match a suspicious PID with tasklist to name the program, for example tasklist | findstr 1234.',
    ],
    faqs: [
      { q: 'What does netstat -ano show?', a: 'netstat -ano shows every connection and listening port with protocol, addresses, state, and the owning PID. The PID connects a network row to the exact program that opened the connection.' },
      { q: 'How do I find which program uses a port?', a: 'Run netstat -ano, find the port in the Local Address column, note the PID at the row end, then run tasklist | findstr PID to read the program name.' },
      { q: 'What does LISTENING mean in netstat?', a: 'LISTENING means a program on this PC waits for incoming connections on that port. A listening port is normal for services and games; an unknown listener deserves a PID check.' },
    ],
    related: ['ping', 'task-manager', 'ip-address'],
    updated: '2026-12-09',
  },
  {
    slug: 'release-renew-ip',
    name: 'Release & Renew IP',
    task: 'Drop your current IP address and request a fresh one',
    command: 'ipconfig /release && ipconfig /renew',
    admin: false,
    category: 'Network',
    intro: 'The commands to release and renew an IP address are ipconfig /release followed by ipconfig /renew. The first command drops the current address; the second asks the router for a fresh lease.',
    howItWorks: 'The router lends each device an IP address for a set lease time through DHCP. ipconfig /release tells the router the PC gives the address back. ipconfig /renew runs the DHCP handshake again and the router answers with an address — often the same one, but with a fresh lease and fresh gateway and DNS values. The pair fixes address conflicts and stale network settings without a reboot.',
    parts: [
      { token: 'ipconfig /release', meaning: 'Releases the DHCP lease of every adapter — the PC has no IP address after this step' },
      { token: '&&', meaning: 'Runs the second command only after the first command finishes' },
      { token: 'ipconfig /renew', meaning: 'Requests a new DHCP lease from the router' },
    ],
    options: [
      { option: 'ipconfig /release "Wi-Fi"', does: 'Releases only the Wi-Fi adapter instead of all adapters' },
      { option: 'ipconfig /renew "Ethernet"', does: 'Renews only the named adapter' },
      { option: 'ipconfig /flushdns', does: 'Pairs well after a renew: clears stale DNS records for the fresh connection' },
    ],
    steps: [
      'Save anything that needs the connection — the PC goes offline between the two commands.',
      'Open Command Prompt.',
      'Type ipconfig /release and press Enter; wait for the command to finish.',
      'Type ipconfig /renew and read the new IPv4 Address, gateway, and lease lines.',
    ],
    faqs: [
      { q: 'What do ipconfig /release and /renew do?', a: 'ipconfig /release gives the current IP address back to the router. ipconfig /renew requests a fresh DHCP lease, which restores the address, gateway, and DNS values in one handshake.' },
      { q: 'Why does ipconfig /renew time out?', a: 'A renew times out when the PC cannot reach a DHCP server: the router is off, the cable or Wi-Fi dropped, or the adapter has a static address. Check the router, then check the adapter settings for a manual IP.' },
      { q: 'Will renew give me a different IP address?', a: 'Usually the router hands back the same address because the lease database remembers the device. A different address appears when the old lease expired or another device took the address meanwhile.' },
    ],
    related: ['ip-address', 'flush-dns', 'ping'],
    updated: '2026-12-09',
  },
);

const enrichment: Record<string, Partial<Cmd>> = {
  'flush-dns': {
    powershell: {
      command: 'Clear-DnsClientCache',
      note: 'The native PowerShell equivalent of ipconfig /flushdns. It clears the same DNS client resolver cache and prints nothing when it succeeds — silence means it worked. Run Get-DnsClientCache before and after if you want to see the cached records disappear. No administrator rights are needed for either command.',
    },
    sampleOutput: `C:\\> ipconfig /flushdns

Windows IP Configuration

Successfully flushed the DNS Resolver Cache.`,
    troubleshooting: [
      {
        issue: 'The site still fails to load after a successful flush',
        fix: 'The stale record is probably not in the Windows cache. Browsers keep their own DNS cache (Chrome: chrome://net-internals/#dns → Clear host cache), and Chrome/Edge may use DNS-over-HTTPS, which bypasses the Windows resolver entirely. Clear the browser cache, test in a second browser, and restart the router if every device on the network sees the same failure.',
      },
      {
        issue: '"Could not flush the DNS Resolver Cache: Function failed during execution"',
        fix: 'The DNS Client service is stopped or disabled. Press Windows + R, type services.msc, set the DNS Client service to Automatic and start it, then run ipconfig /flushdns again. Some privacy/tweaking tools disable this service, which also breaks the flush.',
      },
      {
        issue: 'Flushing works but the wrong/old address comes back within minutes',
        fix: 'Windows re-queries your configured DNS server, so if that server (often the router or your ISP) still holds the old record, the flush only helps until the next lookup. Wait for the record TTL to expire, or temporarily switch the adapter DNS to a public resolver such as 1.1.1.1 or 8.8.8.8 and flush again to confirm.',
      },
    ],
    guiAlternative:
      'There is no Flush DNS button anywhere in Windows 11 or Windows 10 Settings — this is a command-line-only task. The closest GUI actions are indirect: turning Wi-Fi off and on, disabling and re-enabling the adapter in Settings → Network & internet, or restarting the PC all clear the cache as a side effect, but each takes far longer than running ipconfig /flushdns.',
  },

  'wifi-password': {
    powershell: {
      command: 'netsh wlan show profile name="WiFiName" key=clear',
      note: 'PowerShell has no native cmdlet for reading a saved Wi-Fi key, so the same netsh command is the honest answer — netsh runs unchanged inside PowerShell. Keep the quotes around profile names that contain spaces, and read the password from the "Key Content" line. Listing every saved network first (netsh wlan show profiles) also works identically in PowerShell.',
    },
    sampleOutput: `C:\\> netsh wlan show profile name="HomeWiFi" key=clear

Profile HomeWiFi on interface Wi-Fi:
=======================================================================

Applied: All User Profile

Profile information
-------------------
    Version                : 1
    Type                   : Wireless LAN
    Name                   : HomeWiFi
    Control options        :
        Connection mode    : Connect automatically
        Network broadcast  : Connect only if this network is broadcasting
        AutoSwitch         : Do not switch to other networks
        MAC Randomization  : Disabled

Connectivity settings
---------------------
    Number of SSIDs        : 1
    SSID name              : "HomeWiFi"
    Network type           : Infrastructure
    Radio type             : [ Any Radio Type ]
    Vendor extension       : Not present

Security settings
-----------------
    Authentication         : WPA2-Personal
    Cipher                 : CCMP
    Authentication         : WPA2-Personal
    Cipher                 : GCMP
    Security key           : Present
    Key Content            : MySavedPassword123`,
    troubleshooting: [
      {
        issue: '"Profile \\"WiFiName\\" is not found on the system"',
        fix: 'The name does not match a saved profile — spelling, spaces and capitalisation must match exactly, and the network must be one this PC has joined before. Run netsh wlan show profiles to list the exact saved names, then copy the name from that list into the command.',
      },
      {
        issue: 'The output shows "Security key : Absent" and no Key Content line',
        fix: 'No password is stored for that profile. This happens with open networks (no password to save), enterprise 802.1X networks (you sign in with a username instead of a shared key), or a profile saved before the password was entered. Connect to the network once by typing the password, and the key will be stored for next time.',
      },
      {
        issue: 'The Key Content password is rejected by the phone/laptop you are connecting',
        fix: 'The saved key is the password from when this PC last joined — if the router password was changed since, Windows may still hold the old one until this PC reconnects. Reconnect this PC to the Wi-Fi (forget the network and join again with the new password), then re-run the command to read the updated key.',
      },
    ],
    guiAlternative:
      'Windows 11: Settings → Network & internet → Wi-Fi → Manage known networks → select the network → next to "View Wi-Fi security key" click View and approve the administrator prompt; the password is shown in plain text. Windows 10 has no equivalent Settings page — use Control Panel → Network and Sharing Center → click the Wi-Fi connection → Wireless Properties → Security tab → tick "Show characters" (administrator approval required). Both routes only reveal passwords for networks the PC has already joined, same as the command.',
  },

  'shutdown-computer': {
    powershell: {
      command: 'Stop-Computer -Force',
      note: 'Stop-Computer is the native PowerShell shutdown cmdlet; -Force closes apps without waiting for them, like shutdown /s /f. One honest difference: Stop-Computer has no built-in delay timer. For a timed shutdown in PowerShell either call the classic shutdown /s /t 3600 (it runs fine in PowerShell and the timer is registered with Windows), or use Start-Sleep -Seconds 3600; Stop-Computer — but that only works while the PowerShell window stays open and the PC stays awake.',
    },
    sampleOutput: `C:\\> shutdown /s /t 3600

(no text is printed in the Command Prompt window)

Windows shows a notification instead:
"You're about to be signed out
Windows will shut down in 60 minutes."`,
    troubleshooting: [
      {
        issue: '"Access is denied. (5)" when running the shutdown command',
        fix: 'On your own PC this usually means a policy or another user session is blocking the shutdown; on a remote PC (shutdown /s /m \\\\PCNAME) it means your account is not an administrator on that machine. Run Command Prompt as administrator, and for remote machines use an account with admin rights on the target PC — there is no way around that requirement.',
      },
      {
        issue: '"A system shutdown is already in progress" or the new timer seems to be ignored',
        fix: 'Only one shutdown/restart can be scheduled at a time, so a second shutdown command does not replace the first timer. Cancel the existing schedule with shutdown /a, wait for the "logoff cancelled" notice, then set the new timer.',
      },
      {
        issue: 'The shutdown timer fires but the PC stays on with an app asking to save',
        fix: 'An open program with unsaved work can block the shutdown and hold the PC at the "closing apps" screen. Save and close your work before the timer ends, or add /f (shutdown /s /f /t 3600) to force apps closed — knowing that anything unsaved in them is lost.',
      },
    ],
    guiAlternative:
      'Desktop shortcut: right-click the desktop → New → Shortcut, enter shutdown.exe /s /t 3600 as the location, and name it "Shutdown in 1 hour" — double-clicking starts the timer; make a second shortcut with shutdown.exe /a to cancel it. For a fixed time of day (for example every night at 23:00), use Task Scheduler instead: Create Basic Task → trigger Daily at 23:00 → action Start a program → shutdown.exe with arguments /s /f /t 0.',
    warning:
      'A shutdown closes every open program. With /t 0 there is no countdown and no chance to save, and adding /f force-closes apps even when they ask to save — unsaved documents, downloads and renders are lost. When in doubt, use a timer (for example /t 300) so you have five minutes to save work or cancel with shutdown /a.',
  },

  'sfc-scannow': {
    powershell: {
      command: 'sfc /scannow\nRepair-WindowsImage -Online -RestoreHealth',
      note: 'SFC has no PowerShell cmdlet of its own — sfc /scannow runs as-is inside an elevated (administrator) PowerShell window, exactly as in Command Prompt. The DISM half of the repair does have a native equivalent: Repair-WindowsImage -Online -RestoreHealth does the same job as DISM /Online /Cleanup-Image /RestoreHealth. Run PowerShell as administrator for both.',
    },
    sampleOutput: `C:\\Windows\\System32> sfc /scannow

Beginning system scan.  This process will take some time.

Beginning verification phase of system scan.
Verification 100% complete.

Windows Resource Protection found corrupt files and successfully
repaired them. For online repairs, details are included in the CBS
log file located at windir\\Logs\\CBS\\CBS.log. For example
C:\\Windows\\Logs\\CBS\\CBS.log. For offline repairs, details are
included in the log file provided by the /OFFLOGFILE flag.`,
    troubleshooting: [
      {
        issue: '"You must be an administrator running a console session in order to use the sfc utility"',
        fix: 'The prompt is not elevated. Close it, search for cmd in the Start menu, right-click Command Prompt → Run as administrator, approve the UAC prompt, and run sfc /scannow again. The same applies in PowerShell and Windows Terminal — the window title should say Administrator.',
      },
      {
        issue: '"Windows Resource Protection found corrupt files but was unable to fix some of them"',
        fix: 'SFC restores files from the component store, and that store is itself damaged. Run DISM /Online /Cleanup-Image /RestoreHealth (administrator prompt, PC online), restart, then run sfc /scannow a second time — with a repaired store, the second pass can usually fix what the first could not. See the DISM Restore Health guide for the full order.',
      },
      {
        issue: 'The scan seems stuck, or you need to know exactly which files were repaired',
        fix: 'The percentage often pauses for several minutes (notably around 20–30% and 90%+) — give it up to 45 minutes on a hard drive before treating it as hung, and do not close the window. For details, the CBS.log file at C:\\Windows\\Logs\\CBS\\CBS.log records every repair; extract just the SFC lines with: findstr /c:"[SR]" %windir%\\Logs\\CBS\\CBS.log > "%userprofile%\\Desktop\\sfcdetails.txt" and open sfcdetails.txt.',
      },
    ],
    guiAlternative:
      'There is no SFC button in Settings, and Windows Security is not a substitute — its scans (including Microsoft Defender Offline scan under Virus & threat protection → Scan options) hunt malware, they do not repair system files. The closest GUI repair on Windows 11 is Settings → System → Recovery → "Fix problems using Windows Update" → Reinstall now, which reinstalls the current Windows version while keeping files and apps. It is a heavier fix than SFC, so try sfc /scannow (and DISM) first.',
    warning:
      'Do not close the Command Prompt window, restart, or let the PC sleep while the scan is running — interrupting SFC mid-repair can leave files half-replaced. If SFC repairs files, restart the PC afterwards so the repaired versions are loaded; some repairs only take effect after that restart.',
    combinedNote:
      'SFC and DISM are two halves of one repair, and the order matters. SFC (this guide) checks live system files and restores bad ones from the component store; DISM Restore Health repairs that component store itself, downloading healthy parts from Windows Update. So when sfc /scannow reports corrupt files it was unable to fix, the store it copies from is the problem: run DISM /Online /Cleanup-Image /RestoreHealth first, restart, and then run sfc /scannow again so it has clean source files to restore from. On a first attempt with no prior SFC failure, running SFC alone is fine — bring in DISM only when SFC says it cannot finish the job. Full DISM steps: see the "DISM Restore Health" guide.',
  },

  netstat: {
    powershell: {
      command: 'Get-NetTCPConnection | Sort-Object State, LocalPort',
      note: 'Get-NetTCPConnection is the native PowerShell equivalent of netstat for TCP: it returns objects instead of text, so you can filter and sort — for example Get-NetTCPConnection -State Listen shows only listening ports, and the OwningProcess column is the PID that netstat -ano prints. For UDP endpoints use Get-NetUDPEndpoint. Run PowerShell as administrator to see processes owned by other users and system services.',
    },
    sampleOutput: `C:\\> netstat -ano

Active Connections

  Proto  Local Address          Foreign Address        State           PID
  TCP    0.0.0.0:135            0.0.0.0:0              LISTENING       1104
  TCP    0.0.0.0:445            0.0.0.0:0              LISTENING       4
  TCP    192.168.1.24:52341     142.250.72.14:443      ESTABLISHED     8120
  TCP    192.168.1.24:52342     20.190.151.7:443       ESTABLISHED     8120
  TCP    192.168.1.24:49812     93.184.216.34:80       TIME_WAIT       0
  TCP    [::]:445               [::]:0                 LISTENING       4
  UDP    0.0.0.0:5353           *:*                                    2540
  UDP    192.168.1.24:123       *:*                                    3912`,
    troubleshooting: [
      {
        issue: 'What do LISTENING, ESTABLISHED and TIME_WAIT actually mean?',
        fix: 'LISTENING: a program is waiting for incoming connections on that port (normal for services; the Foreign Address shows 0.0.0.0:0). ESTABLISHED: a live connection is open right now — browsers hold several of these to websites on port 443. TIME_WAIT: the connection has already closed and Windows is holding the port briefly (about 4 minutes) so late packets cannot confuse a new connection; a handful of TIME_WAIT rows is healthy, hundreds can point to an app opening connections too fast. CLOSE_WAIT rows that never clear usually mean the app itself failed to close its side — restart that app.',
      },
      {
        issue: 'You found the port but not which program owns it (or PID shows 0 / a process you cannot identify)',
        fix: 'Use netstat -ano so the PID column is shown, then match the PID with tasklist /FI "PID eq 8120" (replace 8120 with your PID) or the Details tab of Task Manager. Run Command Prompt as administrator or some system processes stay hidden. PID 0 on TIME_WAIT rows is normal — the connection is already gone. netstat -anob also prints the program name directly, but needs an administrator prompt.',
      },
      {
        issue: '"Address already in use" / a program fails to start because its port is taken',
        fix: 'Filter the output to the port in question: netstat -ano | findstr :8080 (replace 8080). The LISTENING row shows the PID of the program already holding the port; identify it with tasklist, then either stop that program or change your program to a free port. Do not kill a PID you do not recognise — check the name first.',
      },
    ],
    guiAlternative:
      'Resource Monitor shows the same information visually: press Windows + R, type resmon, and open the Network tab — "Listening Ports" lists every open port with its program and firewall status, and "TCP Connections" shows live connections with latency and packet loss. It is easier to read than netstat text, but it cannot be scripted or saved to a file, which is where netstat -ano still wins.',
  },

  ping: {
    powershell: {
      command: 'Test-Connection google.com -Count 4',
      note: 'Test-Connection is the native PowerShell equivalent of ping. Instead of text it returns objects with fields such as ResponseTime/Latency and Status, which makes it easy to script (for example, piping to Measure-Object -Average to get mean latency). The classic ping google.com also runs unchanged inside PowerShell if you prefer the familiar output.',
    },
    sampleOutput: `C:\\> ping google.com

Pinging google.com [142.250.72.14] with 32 bytes of data:
Reply from 142.250.72.14: bytes=32 time=18ms TTL=117
Reply from 142.250.72.14: bytes=32 time=17ms TTL=117
Reply from 142.250.72.14: bytes=32 time=19ms TTL=117
Reply from 142.250.72.14: bytes=32 time=17ms TTL=117

Ping statistics for 142.250.72.14:
    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss),
Approximate round trip times in milli-seconds:
    Minimum = 17ms, Maximum = 19ms, Average = 17ms`,
    troubleshooting: [
      {
        issue: '"Request timed out" on every reply',
        fix: 'No answer came back within the timeout. That does not prove the host is down: many servers and firewalls deliberately ignore ping (ICMP echo) while the website works fine. Test a second target that is known to answer (ping 8.8.8.8) and your own router (ping 192.168.1.1, or your gateway from ipconfig). If the router answers but nothing beyond it does, the fault is the internet connection; if even the router times out, check Wi-Fi/cable and the adapter first.',
      },
      {
        issue: '"Ping request could not find host google.com"',
        fix: 'The name could not be resolved to an IP address — a DNS problem, not a connection problem. Confirm by pinging a raw address (ping 8.8.8.8): if that replies, your internet works and DNS is at fault. Run ipconfig /flushdns, then check the DNS server shown by ipconfig /all; switching the adapter DNS to 1.1.1.1 or 8.8.8.8 is a quick test.',
      },
      {
        issue: 'Replies arrive but times are high, jump around, or some packets are lost',
        fix: 'Read the statistics line: 0% loss with steady times is healthy (under ~30 ms to a nearby server, higher for distant ones). Spikes and loss above ~2% cause lag in calls and games and usually mean weak Wi-Fi signal, a busy network, or a struggling router — test again next to the router or over Ethernet to separate Wi-Fi from the line itself. "Destination host unreachable" replies come from your own PC or router and mean there is no route at all, typically a disconnected adapter or a wrong gateway.',
      },
    ],
    guiAlternative:
      'Windows Settings has no built-in ping tool. The closest GUI option is your router: most router admin pages (often http://192.168.1.1) include a Diagnostics section with Ping and Traceroute tests that run from the router itself — useful because it separates "my PC to router" problems from "router to internet" problems. For testing from the PC, ping in Command Prompt (or Test-Connection in PowerShell) remains the standard method.',
  },

  'restore-health': {
    combinedNote:
      'DISM Restore Health and SFC work as a pair, in a specific order. DISM (this guide) repairs the Windows component store — the WinSxS cache of known-good system files — using healthy parts downloaded from Windows Update. SFC then copies from that store to repair the live system files. So when sfc /scannow has already reported corrupt files it was unable to fix, run DISM /Online /Cleanup-Image /RestoreHealth first, restart the PC, and run sfc /scannow again; the second SFC pass succeeds because its repair source is now healthy. If you have not run SFC yet, start with SFC and use DISM only if SFC cannot finish. Full SFC steps: see the "SFC Scannow" guide.',
  },
};

const seoOverrides: Record<string, { seoTitle: string; h1: string; description: string }> = {
  'flush-dns': {
    seoTitle: "How to Flush DNS in CMD (Windows 11 & 10) — cmendm",
    h1: "How to Flush DNS in CMD (Windows 11 & 10)",
    description: "Flush the DNS cache in Windows 11 and 10 with ipconfig /flushdns. Clear stale records, fix sites that won't load, and see the PowerShell equivalent.",
  },
  'mac-address': {
    seoTitle: "How to Find a MAC Address in CMD (Windows 11 & 10) — cmendm",
    h1: "How to Find a MAC Address in CMD (Windows 11 & 10)",
    description: "Find your MAC address in Windows 11 and 10 with getmac /v. See every adapter's physical address for router filtering, DHCP reservations and forms.",
  },
  'serial-number': {
    seoTitle: "How to Get a Serial Number in CMD (Windows 11 & 10) — cmendm",
    h1: "How to Get a Serial Number in CMD (Windows 11 & 10)",
    description: "Get your PC or laptop serial number in Windows 11 and 10 with wmic bios get serialnumber, plus the PowerShell replacement when WMIC is missing.",
  },
  'ip-address': {
    seoTitle: "How to Find Your IP Address in CMD (Windows 11/10) — cmendm",
    h1: "How to Find Your IP Address in CMD (Windows 11 & 10)",
    description: "Find your IP address, gateway and DNS servers in Windows 11 and 10 with ipconfig and ipconfig /all, and learn what a 169.254 address really means.",
  },
  'battery-report': {
    seoTitle: "How to Get a Battery Report in CMD (Windows 11/10) — cmendm",
    h1: "How to Get a Battery Report in CMD (Windows 11 & 10)",
    description: "Generate a Windows 11 and 10 battery health report with powercfg /batteryreport. Compare design and full-charge capacity to measure real wear.",
  },
  'system-uptime': {
    seoTitle: "How to Check System Uptime in CMD (Windows 11 & 10) — cmendm",
    h1: "How to Check System Uptime in CMD (Windows 11 & 10)",
    description: "Check how long your Windows 11 or 10 PC has been running with net statistics workstation, and why Fast Startup can make the uptime figure look wrong.",
  },
  'restart-computer': {
    seoTitle: "How to Restart a PC from CMD (Windows 11 & 10) — cmendm",
    h1: "How to Restart a PC from CMD (Windows 11 & 10)",
    description: "Restart Windows 11 and 10 from Command Prompt with shutdown /r /t 0. Add a delay in seconds, force stuck apps to close, or cancel with shutdown /a.",
  },
  'shutdown-computer': {
    seoTitle: "How to Shut Down a PC from CMD (Windows 11 & 10) — cmendm",
    h1: "How to Shut Down a PC from CMD (Windows 11 & 10)",
    description: "Shut down Windows 11 and 10 now or on a timer with shutdown /s /t. Set a 1-hour shutdown timer, cancel it, and use the PowerShell equivalent.",
  },
  'sfc-scannow': {
    seoTitle: "SFC Scannow Command in Windows 11/10: sfc /scannow — cmendm",
    h1: "SFC Scannow Command in Windows 11/10: sfc /scannow",
    description: "Repair corrupted Windows 11 and 10 system files with sfc /scannow. Read each verdict, check CBS.log, and know when to run DISM Restore Health first.",
  },
  'restore-health': {
    seoTitle: "DISM Restore Health in Windows 11/10: DISM — cmendm",
    h1: "DISM Restore Health Command in Windows 11/10",
    description: "Repair the Windows 11 and 10 component store with DISM /Online /Cleanup-Image /RestoreHealth, then rerun SFC so system file repairs can succeed.",
  },
  'check-disk': {
    seoTitle: "How to Run Check Disk in CMD (Windows 11 & 10) — cmendm",
    h1: "How to Run Check Disk (chkdsk) in CMD (Windows 11 & 10)",
    description: "Scan and repair a drive in Windows 11 and 10 with chkdsk C: /f /r. Fix file-system errors, find bad sectors and schedule the boot-time scan safely.",
  },
  'format-disk': {
    seoTitle: "How to Format a Disk in CMD (Windows 11 & 10) — cmendm",
    h1: "How to Format a Disk in CMD (Windows 11 & 10)",
    description: "Format a drive or USB stick in Windows 11 and 10 with format E: /fs:NTFS /q. Choose NTFS, exFAT or FAT32 and avoid erasing the wrong drive letter.",
  },
  'rename-file': {
    seoTitle: "How to Rename a File in CMD (Windows 11 & 10) — cmendm",
    h1: "How to Rename a File or Folder in CMD (Windows 11 & 10)",
    description: "Rename files and folders in Windows 11 and 10 with the ren command. Handle names with spaces and batch-rename extensions with wildcards like *.txt.",
  },
  'traceroute': {
    seoTitle: "How to Run Traceroute in CMD (Windows 11 & 10) — cmendm",
    h1: "How to Run Traceroute (tracert) in CMD (Windows 11 & 10)",
    description: "Trace the route to a website in Windows 11 and 10 with tracert. Read each hop, spot where latency jumps, and understand stars in the output.",
  },
  'map-network-drive': {
    seoTitle: "How to Map a Network Drive in CMD (Windows 11 & 10) — cmendm",
    h1: "How to Map a Network Drive in CMD (Windows 11 & 10)",
    description: "Map a shared folder as a drive letter in Windows 11 and 10 with net use. Make it persistent, connect with other credentials, and fix error 86.",
  },
  'query-user': {
    seoTitle: "How to Query Logged-On Users in CMD (Windows 11/10) — cmendm",
    h1: "How to Query Logged-On Users in CMD (Windows 11 & 10)",
    description: "See who is logged on to a Windows 11, 10 or server machine with quser. Read session IDs and states, then message or log off a stuck session.",
  },
  'run-as-administrator': {
    seoTitle: "How to Run as Administrator in CMD (Windows 11/10) — cmendm",
    h1: "How to Run as Administrator in CMD (Windows 11 & 10)",
    description: "Start a program or Command Prompt as administrator in Windows 11 and 10 with runas. Understand UAC elevation, /savecred risks and error 1326.",
  },
  'device-manager': {
    seoTitle: "How to Open Device Manager from CMD (Windows 11/10) — cmendm",
    h1: "How to Open Device Manager from CMD (Windows 11 & 10)",
    description: "Open Device Manager in Windows 11 and 10 from Command Prompt with devmgmt.msc, including as administrator for driver updates, disables and fixes.",
  },
  'task-manager': {
    seoTitle: "Task Manager Commands in Windows 11/10: tasklist — cmendm",
    h1: "Task Manager Commands in Windows 11/10: tasklist & taskkill",
    description: "List and kill processes in Windows 11 and 10 with tasklist and taskkill. Find a stuck program's PID, force it closed, and fix Access is denied.",
  },
  'environment-variable': {
    seoTitle: "How to Set an Environment Variable in CMD — cmendm",
    h1: "How to Set an Environment Variable in CMD (Windows 11 & 10)",
    description: "View and set environment variables in Windows 11 and 10 with set and setx. Save JAVA_HOME or PATH changes permanently for user or machine scope.",
  },
  'java-version': {
    seoTitle: "How to Check Java Version in CMD (Windows 11 & 10) — cmendm",
    h1: "How to Check Java Version in CMD (Windows 11 & 10)",
    description: "Check which Java version is installed and active in Windows 11 and 10 with java -version, and fix 'java is not recognized' PATH problems fast.",
  },
  'system-info': {
    seoTitle: "How to Get System Info in CMD (Windows 11 & 10) — cmendm",
    h1: "How to Get System Info in CMD (Windows 11 & 10)",
    description: "Print full PC specifications in Windows 11 and 10 with systeminfo: OS build, RAM, CPU, BIOS, install date and hotfixes, plus filters to save it.",
  },
  'create-admin-account': {
    seoTitle: "Create an Admin Account in CMD (Windows 11 & 10) — cmendm",
    h1: "How to Create an Admin Account in CMD (Windows 11 & 10)",
    description: "Create a local administrator account in Windows 11 and 10 with net user and net localgroup. Set a strong password and verify the new account.",
  },
  'reset-admin-password': {
    seoTitle: "How to Reset a Password in CMD (Windows 11 & 10) — cmendm",
    h1: "How to Reset a Local Password in CMD (Windows 11 & 10)",
    description: "Reset a local account password in Windows 11 and 10 with net user from an administrator prompt, and learn why Microsoft accounts differ here.",
  },
  'safe-mode': {
    seoTitle: "How to Boot into Safe Mode from CMD (Windows 11/10) — cmendm",
    h1: "How to Boot into Safe Mode from CMD (Windows 11 & 10)",
    description: "Boot Windows 11 and 10 into Safe Mode with bcdedit /set safeboot minimal, choose networking or minimal mode, and remove the setting afterwards.",
  },
  'wifi-password': {
    seoTitle: "How to See a Wi-Fi Password in CMD (Windows 11/10) — cmendm",
    h1: "How to See a Saved Wi-Fi Password in CMD (Windows 11 & 10)",
    description: "See the saved Wi-Fi password for a network your Windows 11 or 10 PC joined before, using netsh wlan show profile with key=clear. No extra software.",
  },
  'ping': {
    seoTitle: "Ping Command in Windows 11/10: ping google.com — cmendm",
    h1: "Ping Command in Windows 11/10: ping google.com",
    description: "Test whether a website or device answers in Windows 11 and 10 with ping. Read latency, packet loss and timeouts, and use Test-Connection instead.",
  },
  'netstat': {
    seoTitle: "Netstat Command in Windows 11/10: netstat -ano — cmendm",
    h1: "Netstat Command in Windows 11/10: netstat -ano",
    description: "List open connections and listening ports in Windows 11 and 10 with netstat -ano. Match PIDs to programs and read LISTENING and ESTABLISHED states.",
  },
  'release-renew-ip': {
    seoTitle: "How to Release and Renew IP in CMD (Windows 11/10) — cmendm",
    h1: "How to Release and Renew an IP Address in CMD (Windows 11 & 10)",
    description: "Release and renew your IP address in Windows 11 and 10 with ipconfig /release and /renew. Fix 169.254 addresses and stale DHCP leases safely.",
  },
};

// --- 2026-12-10 audit pass: enrichment, SEO titles, safety warnings, related links ---
for (const c of commands) {
  const e = enrichment[c.slug];
  if (e) Object.assign(c, e);
  const seo = seoOverrides[c.slug];
  if (seo) Object.assign(c, seo);
}
const warnings: Record<string, string> = {
  'format-disk': 'Formatting erases every file on the selected drive permanently. Double-check the drive letter in File Explorer before running format, and back up anything you need first. Never format the C: drive from inside Windows.',
  'check-disk': 'chkdsk /f and /r lock the drive while they run and may schedule the scan for the next restart. Save your work first, and do not power off the PC during a repair scan.',
  'create-admin-account': 'An administrator account has full control of the PC. Create one only on your own machine, use a strong password, and remove the account when it is no longer needed.',
  'reset-admin-password': 'Resetting an account password can lock that account out of encrypted files (EFS) and saved credentials. Only reset passwords on PCs you own or administer.',
  'safe-mode': 'The safeboot flag stays set until you remove it with bcdedit /deletevalue {default} safeboot — the PC will keep booting into Safe Mode until then.',
  'map-network-drive': 'Only map shares from PCs and servers you trust; a mapped drive gives programs on this PC direct file access to that share.',
};
for (const c of commands) if (warnings[c.slug]) c.warning = warnings[c.slug];
const extraRelated: Record<string, string[]> = {
  'task-manager': ['kill-process'],
  'format-disk': ['diskpart', 'robocopy'],
  'flush-dns': ['reset-network', 'nslookup'],
  'create-admin-account': ['list-users'],
  'reset-admin-password': ['list-users'],
  'system-info': ['windows-version'],
  'rename-file': ['robocopy', 'show-hidden-files'],
  'sfc-scannow': ['restore-health'],
  'restore-health': ['sfc-scannow'],
  'ip-address': ['nslookup', 'reset-network'],
  'check-disk': ['diskpart'],
  'query-user': ['list-users'],
};
for (const c of commands) {
  const extra = extraRelated[c.slug];
  if (extra) c.related = [...new Set([...extra, ...c.related])].slice(0, 4);
}

// --- 2026-12-10 audit pass: 8 new guides from competitor gap analysis ---
commands.push(
  {
    slug: 'kill-process',
    name: 'taskkill',
    task: 'Kill a Process',
    command: 'taskkill /PID 1234 /F',
    admin: false,
    category: 'Admin',
    seoTitle: 'How to Kill a Process in CMD (Windows 11 & 10) — cmendm',
    h1: 'How to kill a process in CMD (taskkill)',
    description: 'Kill a frozen or not-responding app in Command Prompt on Windows 11 and 10: find the PID with tasklist, then end it safely with taskkill /PID or /IM.',
    intro: 'Run taskkill /PID 1234 /F in Command Prompt to force-close a process by its process ID, replacing 1234 with the real PID from tasklist. You can also kill by program name with taskkill /IM notepad.exe /F. This is the fastest fix on Windows 11 and Windows 10 when an app is not responding and its window will not close.',
    howItWorks: 'Every running program in Windows gets a unique process ID (PID). The tasklist command lists those PIDs next to each image name, and taskkill sends a termination signal to the one you pick. Adding /F forces the process to end immediately instead of asking it to close politely, which is what you want for a hung app. Killing your own apps needs no administrator rights, but ending a process owned by another user or by Windows itself requires Windows Terminal (Admin) and a UAC prompt.',
    parts: [
      { token: 'taskkill', meaning: 'The built-in Windows command that ends a running process.' },
      { token: '/PID 1234', meaning: 'Targets the process with ID 1234. Find the real ID first with tasklist.' },
      { token: '/IM notepad.exe', meaning: 'Alternative to /PID: targets every process with that image (program) name.' },
      { token: '/F', meaning: 'Force: ends the process immediately, even if it is not responding.' },
    ],
    options: [
      { option: 'tasklist', does: 'Lists all running processes with their image names and PIDs so you can find the one to kill.' },
      { option: 'taskkill /IM chrome.exe /F', does: 'Force-closes every process with that name — useful when one app runs many helper processes.' },
      { option: '/T', does: 'Also ends child processes started by the target, so nothing is left running in the background.' },
      { option: 'tasklist /FI "STATUS eq NOT RESPONDING"', does: 'Filters the list to only the hung, not-responding programs.' },
      { option: 'taskkill /PID 1234', does: 'Without /F, asks the program to close normally first — safer for unsaved work if it still responds.' },
    ],
    steps: [
      'Open Command Prompt from the Start menu (or Windows Terminal) — no administrator rights needed for your own apps.',
      'Type tasklist and press Enter, then find the frozen program and note its PID in the second column.',
      'Run taskkill /PID 1234 /F, replacing 1234 with that PID, and press Enter.',
      'Check for the success message. If you prefer names, run taskkill /IM notepad.exe /F instead.',
      'If you get "Access is denied", reopen Command Prompt as administrator (right-click, Run as administrator, accept the UAC prompt) and repeat the command.',
    ],
    faqs: [
      { q: 'How do I kill a not-responding app that will not close?', a: 'Run tasklist /FI "STATUS eq NOT RESPONDING" to see the hung program and its PID, then end it with taskkill /PID <pid> /F. The /F switch is essential here because a frozen app ignores a normal close request.' },
      { q: 'What is the difference between /PID and /IM?', a: '/PID ends one exact process instance, which is safest when the same program is open several times. /IM ends every process with that image name at once — handy for browsers like chrome.exe that spawn dozens of processes, but it closes all their windows too.' },
      { q: 'Why does taskkill say "Access is denied"?', a: 'The process belongs to another user account or to Windows itself. Open Windows Terminal (Admin) or Command Prompt as administrator and run the command again. If it still refuses, the process is probably a protected system process that should be left alone.' },
      { q: 'Will I lose unsaved work when I force-kill a program?', a: 'Yes, /F ends the process instantly with no save prompt. Try closing the app normally, or taskkill without /F, first. Only force-kill when the program is genuinely frozen and there is nothing left to save.' },
    ],
    related: ['task-manager', 'restart-computer', 'system-info', 'run-as-administrator'],
    updated: '2026-12-10',
    powershell: { command: 'Stop-Process -Id 1234 -Force', note: 'PowerShell equivalent. Use Get-Process to find the Id first, or Stop-Process -Name notepad -Force to kill by name.' },
    sampleOutput: 'C:\\>tasklist /FI "IMAGENAME eq notepad.exe"\n\nImage Name    PID Session Name  Session#  Mem Usage\n============= === ============  ========  =========\nnotepad.exe   1234 Console       1         18,240 K\n\nC:\\>taskkill /PID 1234 /F\nSUCCESS: The process with PID 1234 has been terminated.',
    troubleshooting: [
      { issue: 'ERROR: The process "1234" not found.', fix: 'The PID was wrong or the app already closed. Run tasklist again and copy the current PID — PIDs change every time a program restarts.' },
      { issue: 'Access is denied even as administrator.', fix: 'The process is likely a protected Windows system process. Leave it running and restart Windows instead if the PC is misbehaving.' },
      { issue: 'The app closes but a background copy keeps running.', fix: 'Add /T to end child processes too, or kill by name with /IM so every instance is closed at once.' },
    ],
    warning: 'Never kill svchost.exe, lsass.exe, csrss.exe, smss.exe, winlogon.exe or other Windows system processes — ending them can crash Windows instantly or force a reboot and lose unsaved work. Only kill programs you recognise.',
    guiAlternative: 'Press Ctrl + Shift + Esc to open Task Manager, select the frozen app on the Processes tab, and click End task. Task Manager shows friendly app names, while taskkill is better when the desktop itself is unresponsive or you are working over a remote session.',
  },
  {
    slug: 'diskpart',
    name: 'diskpart',
    task: 'Format a USB Drive with DiskPart',
    command: 'diskpart',
    admin: true,
    category: 'Disk & Files',
    seoTitle: 'How to Format a USB with DiskPart in CMD — cmendm',
    h1: 'How to format a USB drive in CMD (DiskPart)',
    description: 'Format a USB pendrive with DiskPart in Command Prompt on Windows 11 and 10: list disk, clean, create a partition, and format as NTFS, FAT32 or exFAT.',
    intro: 'Run diskpart in an administrator Command Prompt, then use list disk, select disk, clean, create partition primary and format fs=ntfs quick to wipe and reformat a USB pendrive. DiskPart is the Microsoft tool that fixes USB drives Windows Explorer refuses to format, including write-protected and wrong-capacity drives on Windows 11 and Windows 10.',
    howItWorks: 'DiskPart is an interactive disk manager built into Windows that works at the partition level, below File Explorer. The clean command removes every partition and signature from the selected disk, create partition primary makes one fresh partition using the whole drive, and format writes a new NTFS, FAT32 or exFAT file system. Because it operates on whole disks rather than drive letters, it can repair a corrupted pendrive that shows the wrong size or asks to be formatted every time you plug it in.',
    parts: [
      { token: 'diskpart', meaning: 'Starts the interactive DiskPart prompt. It needs administrator rights and triggers a UAC prompt.' },
      { token: 'list disk', meaning: 'Shows every disk with its number and size — use the size to identify your USB drive.' },
      { token: 'select disk 1', meaning: 'Chooses the disk all following commands act on. Replace 1 with your USB disk number.' },
      { token: 'clean', meaning: 'Deletes all partitions and data signatures from the selected disk. There is no undo.' },
      { token: 'format fs=ntfs quick', meaning: 'Formats the new partition as NTFS with a quick format. Use fs=fat32 or fs=exfat if needed.' },
    ],
    options: [
      { option: 'attributes disk clear readonly', does: 'Clears the read-only flag that causes "The disk is write protected" errors on USB drives.' },
      { option: 'format fs=fat32 quick', does: 'FAT32 for maximum compatibility with TVs, car stereos and older devices; 4 GB maximum single file size.' },
      { option: 'format fs=exfat quick', does: 'exFAT for large files on flash drives shared between Windows and macOS.' },
      { option: 'convert gpt / convert mbr', does: 'Switches the partition style after clean: GPT for modern UEFI PCs and disks over 2 TB, MBR for older BIOS systems.' },
      { option: 'assign', does: 'Gives the new partition a drive letter so it appears in File Explorer; add letter=E to choose one.' },
    ],
    steps: [
      'Back up anything on the USB drive — every step after clean permanently erases it. Then plug the drive in.',
      'Open Windows Terminal (Admin) or Command Prompt as administrator, accept the UAC prompt, type diskpart and press Enter.',
      'Type list disk and identify the USB drive by its size (for example 14 GB for a 16 GB pendrive). Note its disk number carefully.',
      'Type select disk 1 (your number), then attributes disk clear readonly if the drive was write-protected, then clean.',
      'Type create partition primary, then format fs=ntfs quick (or fs=fat32 / fs=exfat), then assign.',
      'Type exit, then check File Explorer — the USB drive should appear empty with its full capacity and the new file system.',
    ],
    faqs: [
      { q: 'How do I fix "The disk is write protected" on a USB drive?', a: 'In DiskPart, run select disk <number> followed by attributes disk clear readonly, then continue with clean and format. If the error returns immediately, the flash memory itself is failing and the drive should be replaced.' },
      { q: 'Should I format my pendrive as NTFS, FAT32 or exFAT?', a: 'Use NTFS for Windows-only drives and large files, FAT32 for TVs, printers and car audio (but files are capped at 4 GB), and exFAT for large files you move between Windows and a Mac. For a Windows installation USB, FAT32 is usually required by UEFI firmware.' },
      { q: 'My 64 GB USB only shows 32 GB. Can DiskPart fix it?', a: 'Yes — that usually happens after flashing an ISO image. Run list disk, select the USB, clean, create partition primary, format fs=exfat quick and assign. The full capacity comes back because clean removes the small leftover partition layout.' },
      { q: 'What is the difference between clean and format?', a: 'Format only rewrites the file system inside one partition. Clean deletes the entire partition table, which is why it fixes corrupted layouts and wrong capacities — and why it is more dangerous if you select the wrong disk.' },
    ],
    related: ['format-disk', 'check-disk', 'show-hidden-files', 'robocopy'],
    updated: '2026-12-10',
    powershell: { command: 'Get-Disk | Format-Table Number, FriendlyName, Size', note: 'PowerShell can identify disks with Get-Disk and wipe one with Clear-Disk -Number 1 -RemoveData, then New-Partition and Format-Volume — but DiskPart remains the standard tool for USB repair.' },
    sampleOutput: 'DISKPART> list disk\n\n  Disk ###  Status         Size     Free     Dyn  Gpt\n  --------  -------------  -------  -------  ---  ---\n  Disk 0    Online          476 GB      0 B        *\n  Disk 1    Online           14 GB      0 B\n\nDISKPART> select disk 1\nDisk 1 is now the selected disk.\n\nDISKPART> clean\nDiskPart succeeded in cleaning the disk.',
    troubleshooting: [
      { issue: 'Virtual Disk Service error: The media is write protected.', fix: 'Run attributes disk clear readonly after selecting the disk, then retry clean. A physical lock switch on some SD-card adapters causes the same error.' },
      { issue: 'The USB drive does not appear in list disk.', fix: 'Try another USB port, avoid hubs, and check Device Manager for a faulty device. If Windows never sees the hardware, DiskPart cannot format it.' },
      { issue: 'Format completes but no drive letter appears in Explorer.', fix: 'Run assign in DiskPart, or open Disk Management and use Change Drive Letter and Paths to add one.' },
    ],
    warning: 'clean permanently erases the ENTIRE selected disk with no undo and no Recycle Bin. Double-check the disk number and size in list disk before selecting — choosing your Windows disk (usually Disk 0) will destroy your system and files.',
    guiAlternative: 'Right-click the drive in File Explorer and choose Format for a simple reformat, or open Disk Management (diskmgmt.msc) to delete and recreate partitions visually. Use DiskPart when Explorer fails, the capacity is wrong, or the drive is write-protected.',
  },
  {
    slug: 'robocopy',
    name: 'robocopy',
    task: 'Copy or Mirror a Folder',
    command: 'robocopy "C:\\Source" "D:\\Backup" /E',
    admin: false,
    category: 'Disk & Files',
    seoTitle: 'Robocopy in CMD: Copy & Mirror Folders — cmendm',
    h1: 'How to copy and mirror folders in CMD (robocopy)',
    description: 'Copy or mirror a folder with robocopy in Command Prompt on Windows 11 and 10: /E for subfolders, /MIR to mirror, /L for a safe dry run, plus exit codes.',
    intro: 'Run robocopy "C:\\Source" "D:\\Backup" /E in Command Prompt to copy a folder with all subfolders, including empty ones. Robocopy (Robust File Copy) is the Microsoft backup tool built into Windows 11 and Windows 10 that resumes, retries and skips unchanged files, making it far more reliable than dragging folders in File Explorer or using xcopy.',
    howItWorks: 'Robocopy compares the source and destination file by file using size and timestamps, so repeat runs only copy what changed — ideal for backups to an external drive or network share. The /E switch includes subdirectories, while /MIR mirrors the source exactly, including deleting destination files that no longer exist in the source. It can copy in parallel threads with /MT and automatically retries locked or busy files instead of stopping the whole job like Explorer does.',
    parts: [
      { token: 'robocopy', meaning: 'The built-in Robust File Copy command for copying and mirroring folders.' },
      { token: '"C:\\Source"', meaning: 'The source folder. Quotes protect paths containing spaces.' },
      { token: '"D:\\Backup"', meaning: 'The destination folder. Robocopy creates it if it does not exist.' },
      { token: '/E', meaning: 'Copies all subfolders, including empty ones. Without it only the top-level files are copied.' },
    ],
    options: [
      { option: '/MIR', does: 'Mirrors the source exactly: copies new and changed files AND deletes destination files missing from the source. Perfect for backups, dangerous if paths are swapped.' },
      { option: '/L', does: 'List-only dry run: shows exactly what would be copied or deleted without touching anything. Always run this first with /MIR.' },
      { option: '/MT:16', does: 'Copies with 16 parallel threads for much faster transfers over fast SSDs and networks (default is 8).' },
      { option: '/R:1 /W:1', does: 'Retries a failed file once after 1 second instead of the default 1 million retries — prevents a locked file stalling the job for hours.' },
      { option: '/XO', does: 'Excludes older files, so a newer file in the destination is never overwritten by an older source copy.' },
    ],
    steps: [
      'Open Command Prompt from the Start menu. Administrator rights are only needed for protected folders.',
      'Preview the job first: robocopy "C:\\Source" "D:\\Backup" /E /L and read the file list it prints.',
      'If the preview looks right, run it for real without /L: robocopy "C:\\Source" "D:\\Backup" /E /MT:16 /R:1 /W:1.',
      'For an exact mirror backup, preview with /MIR /L first, check the deletions listed, then run robocopy "C:\\Source" "D:\\Backup" /MIR.',
      'Read the summary table at the end — the Copied, Skipped and FAILED columns tell you whether everything arrived.',
    ],
    faqs: [
      { q: 'What do robocopy exit codes mean?', a: 'Unlike most commands, robocopy codes 0 to 7 are success: 0 means nothing needed copying, 1 means files were copied, and combinations add flags for extras or mismatches. Code 8 or higher means some files failed, and 16 is a serious error such as a wrong path. Scripts should treat anything below 8 as OK.' },
      { q: 'What is the difference between /E and /MIR?', a: '/E copies everything including empty folders but never deletes anything at the destination, so old files pile up. /MIR makes the destination an exact copy of the source, deleting extras — right for a backup mirror, wrong if the destination holds files you still need.' },
      { q: 'Is robocopy better than xcopy or File Explorer?', a: 'Yes for large or repeated jobs. Robocopy skips unchanged files, retries busy files, copies in parallel with /MT, preserves timestamps, and can mirror deletions. Xcopy is a legacy tool Microsoft keeps for compatibility, and Explorer stops or asks questions mid-copy.' },
      { q: 'Can robocopy copy files that are open in another program?', a: 'It retries them, and with /R:1 /W:1 it moves on quickly instead of hanging. Truly locked files such as an open Outlook PST still fail unless you use the /B backup mode from an administrator prompt with the right privileges.' },
    ],
    related: ['rename-file', 'map-network-drive', 'show-hidden-files', 'diskpart'],
    updated: '2026-12-10',
    powershell: { command: 'Copy-Item "C:\\Source" "D:\\Backup" -Recurse -Force', note: 'PowerShell Copy-Item handles simple recursive copies, but it has no mirror, dry-run or skip-unchanged logic — most admins still call robocopy from PowerShell for backups.' },
    sampleOutput: '-------------------------------------------------------------------------------\n   ROBOCOPY     ::     Robust File Copy for Windows\n-------------------------------------------------------------------------------\n\n  Source : C:\\Source\\\n    Dest : D:\\Backup\\\n\n   Files : *.*\n Options : *.* /S /E /DCOPY:DA /COPY:DAT /R:1 /W:1\n\n------------------------------------------------------------------------------\n\n               Total    Copied   Skipped  Mismatch    FAILED    Extras\n    Dirs :        12        12         0         0         0         0\n   Files :       248       248         0         0         0         0\n   Bytes :    1.24 g    1.24 g         0         0         0         0',
    troubleshooting: [
      { issue: 'ERROR 5 (0x00000005) Accessing Destination Directory — Access is denied.', fix: 'The destination is protected or read-only. Check folder permissions, or run Windows Terminal (Admin) and accept the UAC prompt.' },
      { issue: 'The job hangs retrying one locked file forever.', fix: 'Add /R:1 /W:1 so robocopy retries once and moves on; the default is one million retries with 30-second waits.' },
      { issue: 'Files were deleted from the backup unexpectedly.', fix: 'That is /MIR doing its job — it removes destination files that are gone from the source. Preview with /MIR /L next time, and use /E instead if you never want deletions.' },
    ],
    warning: '/MIR deletes files. If you swap the source and destination, robocopy will mirror the empty or wrong folder over your real data. Always run the exact command with /L first and read the list before removing /L.',
    guiAlternative: 'Drag and drop in File Explorer for a one-off small folder, or use Windows Backup / File History in Settings for automatic versioned backups. Robocopy wins for large, scheduled or repeat copies where only changes should transfer.',
  },
  {
    slug: 'reset-network',
    name: 'netsh winsock reset',
    task: 'Reset Network Settings',
    command: 'netsh winsock reset',
    admin: true,
    category: 'Network',
    seoTitle: 'How to Reset Network Settings in CMD — cmendm',
    h1: 'How to reset network settings in CMD (netsh winsock reset)',
    description: 'Reset network settings in Command Prompt on Windows 11 and 10 with netsh winsock reset, netsh int ip reset and ipconfig /flushdns to fix no-internet errors.',
    intro: 'Run netsh winsock reset in an administrator Command Prompt, followed by netsh int ip reset and ipconfig /flushdns, then restart the PC to fully reset the Windows network stack. This sequence fixes stubborn no-internet, DNS and limited-connectivity errors on Windows 11 and Windows 10 when restarting the router and reconnecting Wi-Fi have not helped.',
    howItWorks: 'Winsock is the Windows sockets layer that programs use to talk over TCP/IP; malware, VPN clients and broken antivirus filters can corrupt its catalog so every connection fails. The winsock reset rebuilds that catalog, netsh int ip reset rewrites the TCP/IP stack settings in the registry, and ipconfig /flushdns clears cached DNS answers. Releasing and renewing the IP address then asks the router DHCP server for a fresh lease, and a reboot loads the rebuilt stack cleanly.',
    parts: [
      { token: 'netsh', meaning: 'Network Shell, the built-in Windows tool for configuring network components.' },
      { token: 'winsock reset', meaning: 'Rebuilds the Winsock catalog that apps use for TCP and UDP connections.' },
      { token: 'netsh int ip reset', meaning: 'Resets the TCP/IP stack itself back to Microsoft defaults.' },
      { token: 'ipconfig /flushdns', meaning: 'Clears the DNS resolver cache so stale or wrong DNS answers are forgotten.' },
    ],
    options: [
      { option: 'ipconfig /release', does: 'Gives up the current IP address leased from the router before asking for a new one.' },
      { option: 'ipconfig /renew', does: 'Requests a fresh IP address, gateway and DNS servers from the router DHCP server.' },
      { option: 'netsh int ip reset resetlog.txt', does: 'Same TCP/IP reset, but writes a log file of every registry key it changed for troubleshooting.' },
      { option: 'ipconfig /all', does: 'Shows the current IP address, gateway and DNS servers so you can verify the reset worked.' },
    ],
    steps: [
      'Open Windows Terminal (Admin) or Command Prompt as administrator and accept the UAC prompt — every netsh reset command needs it.',
      'Run ipconfig /release, then ipconfig /renew to get a fresh IP address from the router.',
      'Run ipconfig /flushdns to clear the DNS cache.',
      'Run netsh winsock reset, then netsh int ip reset. Ignore any "Access is denied" line for one registry key if the rest succeeds.',
      'Restart the PC — the reset only takes full effect after a reboot — then reconnect to Wi-Fi and test a website.',
    ],
    faqs: [
      { q: 'Do I really need to restart after netsh winsock reset?', a: 'Yes. Windows itself says "You must restart the computer in order to complete the reset." The rebuilt Winsock catalog and TCP/IP settings load at boot, so skipping the reboot leaves the old broken stack in memory.' },
      { q: 'Will resetting the network remove my saved Wi-Fi passwords?', a: 'The CMD sequence above does not forget Wi-Fi networks or passwords. The Settings Network reset does remove saved Wi-Fi networks, VPN connections and virtual switches, so keep that as the heavier last resort.' },
      { q: 'Can a VPN or antivirus break after a winsock reset?', a: 'Yes — VPN clients and some antivirus web shields install Winsock layered providers that the reset removes. If the VPN stops connecting afterwards, repair or reinstall the VPN app so it re-registers its components.' },
      { q: 'My PC has a static IP. What happens after netsh int ip reset?', a: 'The reset returns the adapter to DHCP, so a manually set static IP, gateway and DNS servers are lost. Note them down with ipconfig /all first and re-enter them after the reboot if your network needs a fixed address.' },
    ],
    related: ['flush-dns', 'release-renew-ip', 'ping', 'nslookup'],
    updated: '2026-12-10',
    powershell: { command: 'Clear-DnsClientCache', note: 'PowerShell clears the DNS cache with Clear-DnsClientCache and restarts an adapter with Restart-NetAdapter, but there is no native PowerShell winsock reset — run the netsh commands from PowerShell (Admin) instead.' },
    sampleOutput: 'C:\\>netsh winsock reset\n\nSuccessfully reset the Winsock Catalog.\nYou must restart the computer in order to complete the reset.\n\nC:\\>netsh int ip reset\nResetting Interface, OK!\nResetting Neighbor, OK!\nResetting Path, OK!\nResetting , OK!\nRestart the computer to complete this action.',
    troubleshooting: [
      { issue: '"The requested operation requires elevation."', fix: 'Command Prompt is not running as administrator. Close it, open Windows Terminal (Admin), accept the UAC prompt and run the commands again.' },
      { issue: 'Resetting , failed. Access is denied.', fix: 'One protected registry key could not be rewritten, often due to antivirus software. The reset usually still works after reboot; if not, temporarily disable the antivirus shield and repeat.' },
      { issue: 'Still no internet after the reset and reboot.', fix: 'Check whether other devices work on the same router, run ping 8.8.8.8 to separate a DNS problem from a connection problem, and update or reinstall the Wi-Fi or Ethernet driver in Device Manager.' },
    ],
    warning: 'A network reset removes custom settings: static IP addresses, manual DNS servers, and Winsock entries added by VPN and antivirus software. Note your current settings with ipconfig /all first, and be ready to repair your VPN client afterwards.',
    guiAlternative: 'Open Settings > Network & internet > Advanced network settings > Network reset > Reset now. This GUI option is stronger than the CMD sequence — it reinstalls network adapters and forgets saved Wi-Fi networks and VPNs — so try the commands first.',
  },
  {
    slug: 'windows-version',
    name: 'winver',
    task: 'Check Windows Version',
    command: 'winver',
    admin: false,
    category: 'System Info',
    seoTitle: 'How to Check Windows Version in CMD — cmendm',
    h1: 'How to check your Windows version in CMD (winver)',
    description: 'Check your Windows version, build and edition in Command Prompt: winver, ver and systeminfo on Windows 11 and 10, plus where to find 24H2 in Settings.',
    intro: 'Run winver in Command Prompt to open the About Windows box showing your Windows edition, version (such as 24H2) and build number. For text you can copy, ver prints the build in the console and systeminfo lists the full OS name, version and install date on Windows 11 and Windows 10.',
    howItWorks: 'Windows describes itself with three different numbers that are easy to confuse. The edition (Home, Pro, Enterprise) is the licence tier, the version (22H2, 23H2, 24H2) is the yearly feature update, and the build (for example 26100.2605) identifies the exact monthly update level. The winver dialog shows all three at a glance, while systeminfo reads the same data from the registry and WMI for scripting or support tickets.',
    parts: [
      { token: 'winver', meaning: 'Opens the About Windows dialog with edition, version and build. Works from CMD, Run and Search.' },
      { token: 'ver', meaning: 'Prints the Windows build number as plain text inside Command Prompt.' },
      { token: 'systeminfo', meaning: 'Lists OS name, OS version, build type, install date and much more hardware detail.' },
    ],
    options: [
      { option: 'systeminfo | findstr /B /C:"OS Name" /C:"OS Version"', does: 'Filters systeminfo down to just the OS name and version lines — fast and copy-friendly.' },
      { option: 'ver', does: 'One-line build check, for example Microsoft Windows [Version 10.0.26100.2605] on Windows 11 24H2.' },
      { option: 'winver', does: 'Best for screenshots: shows edition, version, build and the Microsoft licence holder name.' },
    ],
    steps: [
      'Open Command Prompt from the Start menu — no administrator rights needed.',
      'Type winver and press Enter. Read the Version line (for example 24H2) and the OS Build line in the dialog.',
      'For copyable text, run ver to get the build number in the console.',
      'Run systeminfo | findstr /B /C:"OS Name" /C:"OS Version" if you also need the edition and install details.',
      'Note the edition, version and build together when checking software requirements or talking to support.',
    ],
    faqs: [
      { q: 'Why does ver say 10.0 when I am running Windows 11?', a: 'Microsoft kept the internal kernel version at 10.0 for compatibility, so Windows 11 builds report as 10.0.22000 and higher. A build of 22631 means Windows 11 23H2 and 26100 means 24H2, even though the text starts with 10.0.' },
      { q: 'What is the difference between version, build and edition?', a: 'Edition is Home or Pro, version is the feature release such as 23H2 or 24H2, and build is the precise update level such as 26100.2605. Software requirements usually name a minimum version or build, while features like BitLocker depend on the edition.' },
      { q: 'How do I check the Windows version on a PC that will not boot to the desktop?', a: 'From the recovery Command Prompt, ver reports the recovery environment, not the installed Windows. Instead run reg query "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion" against the offline registry, or check the DisplayVersion and CurrentBuild values there.' },
      { q: 'Where do I find whether Windows is 64-bit?', a: 'systeminfo shows System Type as x64-based PC for 64-bit installs. In Settings > System > About it appears as System type: 64-bit operating system, x64-based processor. Almost all Windows 11 PCs are 64-bit, since Windows 11 has no 32-bit edition.' },
    ],
    related: ['system-info', 'serial-number', 'system-uptime', 'java-version'],
    updated: '2026-12-10',
    powershell: { command: 'Get-ComputerInfo | Select-Object WindowsProductName, WindowsVersion, OsBuildNumber', note: 'PowerShell returns the edition, version (such as 24H2) and build as structured data you can pipe into scripts or export.' },
    sampleOutput: 'C:\\>ver\n\nMicrosoft Windows [Version 10.0.26100.2605]\n\nC:\\>systeminfo | findstr /B /C:"OS Name" /C:"OS Version"\nOS Name:                   Microsoft Windows 11 Pro\nOS Version:                10.0.26100 N/A Build 26100',
    troubleshooting: [
      { issue: 'winver does nothing when run from a script or remote session.', fix: 'winver opens a GUI dialog, so it cannot display in a non-interactive session. Use ver or systeminfo there instead.' },
      { issue: 'systeminfo takes a long time or seems stuck.', fix: 'It also queries hotfixes and network adapters. Use the findstr filter above, or press Ctrl + C and run ver for just the build.' },
      { issue: 'The version shows 22H2 but Windows Update says I am up to date.', fix: 'Your hardware or a safeguard hold may block the newer feature update. Check Settings > Windows Update for a message explaining the hold.' },
    ],
    warning: 'These commands are read-only and safe. Just be careful when sharing screenshots of winver or systeminfo publicly — they can show your registered name, PC name and product ID.',
    guiAlternative: 'Open Settings > System > About to see the edition, version, OS build, install date and device specifications on one page, with a Copy button for support chats.',
  },
  {
    slug: 'list-users',
    name: 'net user',
    task: 'List User Accounts',
    command: 'net user',
    admin: false,
    category: 'Admin',
    seoTitle: 'How to List User Accounts in CMD — cmendm',
    h1: 'How to list user accounts in CMD (net user)',
    description: 'List user accounts in Command Prompt on Windows 11 and 10 with net user: view one account, enable or disable, delete it, and tell local from Microsoft accounts.',
    intro: 'Run net user in Command Prompt to list every local user account on the PC, including hidden built-in accounts. Adding a name, as in net user Mehwish, shows that account in detail, and with administrator rights the same command can enable, disable or delete accounts on Windows 11 and Windows 10.',
    howItWorks: 'The net user command talks to the local Security Accounts Manager (SAM) database where Windows stores local accounts. With no arguments it lists them all; with a username it shows account status, password dates and group memberships. The /active switch enables or disables sign-in without deleting anything, while /delete removes the account. On a work PC joined to Active Directory, net user /domain queries the domain controller instead of the local machine.',
    parts: [
      { token: 'net', meaning: 'The classic Windows network and account administration command family.' },
      { token: 'user', meaning: 'Selects the user-account subcommand of net.' },
      { token: 'net user <name>', meaning: 'Shows full details for one account: active status, last logon, password expiry and groups.' },
    ],
    options: [
      { option: 'net user <name> /active:no', does: 'Disables the account so it cannot sign in, without deleting its files. Use /active:yes to re-enable it. Needs administrator rights.' },
      { option: 'net user <name> /delete', does: 'Deletes the local account permanently. The profile folder under C:\\Users usually remains but becomes inaccessible.' },
      { option: 'net user <name> *', does: 'Prompts to set a new password for the account without showing it on screen.' },
      { option: 'net user /domain', does: 'On an Active Directory PC, lists domain accounts from the domain controller instead of local ones.' },
      { option: 'net localgroup administrators', does: 'Shows which accounts have administrator rights — check this before deleting or disabling anyone.' },
    ],
    steps: [
      'Open Command Prompt from the Start menu. Listing accounts needs no administrator rights.',
      'Run net user to see all local accounts, including Administrator, DefaultAccount and Guest.',
      'Run net user <name> for details on one account, such as whether it is active and when the password was last set.',
      'To disable an account, open Windows Terminal (Admin), accept the UAC prompt, and run net user <name> /active:no.',
      'To remove an account for good, run net user <name> /delete from the same administrator prompt, then confirm with net user that it is gone.',
    ],
    faqs: [
      { q: 'Why do I see Administrator, DefaultAccount and Guest accounts I never created?', a: 'Those are built-in Windows accounts. Administrator and Guest are disabled by default, DefaultAccount is used by the system, and WDAGUtilityAccount appears when Microsoft Defender Application Guard is enabled. Leave them in place; disabling is fine, deleting built-ins is not possible or wise.' },
      { q: 'My Microsoft account is not listed under its email address. Why?', a: 'Windows creates a local profile name from the first part of the email, so mehwish@example.com may appear as a short local username. Run net user <name> and check Settings > Accounts to match the profile to the Microsoft account. net user manages the local side only.' },
      { q: 'What is the difference between disabling and deleting a user?', a: 'Disabling with /active:no blocks sign-in but keeps the account, password and files, so it is reversible — ideal for a staff member on leave. Deleting removes the account permanently and orphans its profile folder, so back up C:\\Users\\<name> first.' },
      { q: 'Can net user show accounts on a work or school PC?', a: 'net user alone shows local accounts on that PC. On a domain-joined machine, net user /domain lists Active Directory accounts, and net user <name> /domain shows one domain account — but changes there need domain admin rights and are normally done by IT.' },
    ],
    related: ['create-admin-account', 'reset-admin-password', 'query-user', 'run-as-administrator'],
    updated: '2026-12-10',
    powershell: { command: 'Get-LocalUser', note: 'PowerShell lists local accounts with Enabled status and last logon in a tidy table. Disable-LocalUser, Enable-LocalUser and Remove-LocalUser are the matching management cmdlets.' },
    sampleOutput: 'C:\\>net user\n\nUser accounts for \\\\DESKTOP-PC\n\n-------------------------------------------------------------------------------\nAdministrator            DefaultAccount           Guest\nMehwish                  WDAGUtilityAccount\nThe command completed successfully.',
    troubleshooting: [
      { issue: 'System error 5 has occurred. Access is denied.', fix: 'Listing works for everyone, but /active, /delete and password changes need an administrator prompt. Open Windows Terminal (Admin) and accept the UAC prompt.' },
      { issue: 'The user name could not be found.', fix: 'Use the local profile name exactly as net user lists it, not the Microsoft account email. Names with spaces need quotes: net user "John Smith".' },
      { issue: 'A disabled account still shows on the sign-in screen.', fix: 'Restart the PC or wait for the sign-in screen to refresh. Confirm with net user <name> that Account active says No.' },
    ],
    warning: 'Deleting an account is permanent and can lock you out of its files, saved passwords and EFS-encrypted data. Never delete or disable the only administrator account on the PC, and back up the profile folder first.',
    guiAlternative: 'Open Settings > Accounts > Other users to add, remove or change account types visually. On Windows Pro, Computer Management (lusrmgr.msc) shows the same local users and groups with enable/disable checkboxes.',
  },
  {
    slug: 'show-hidden-files',
    name: 'attrib',
    task: 'Show Hidden Files',
    command: 'attrib -h -r -s /s /d *.*',
    admin: false,
    category: 'Disk & Files',
    seoTitle: 'How to Show Hidden Files in CMD — cmendm',
    h1: 'How to show hidden files in CMD (attrib)',
    description: 'Show hidden files in Command Prompt on Windows 11 and 10 with attrib -h -r -s /s /d, recover files hidden by a USB shortcut virus, plus H/R/S/A attributes.',
    intro: 'Run attrib -h -r -s /s /d *.* inside a folder in Command Prompt to remove the hidden, read-only and system attributes from every file and subfolder there. This is the classic fix when a USB shortcut virus hides all your real files on a pendrive and leaves only shortcut icons behind on Windows 11 and Windows 10.',
    howItWorks: 'Every file in Windows carries attribute flags: H for hidden, R for read-only, S for system and A for archive (changed since last backup). File Explorer hides H files by default and always hides S files, which malware abuses by setting H and S on your documents and replacing them with infected shortcuts. The attrib command clears those flags in bulk: minus removes an attribute, /s applies it through all subfolders and /d includes the folders themselves.',
    parts: [
      { token: 'attrib', meaning: 'The built-in command that displays and changes file attributes.' },
      { token: '-h -r -s', meaning: 'Clears the hidden, read-only and system flags so files become visible and editable again.' },
      { token: '/s', meaning: 'Applies the change to matching files in the current folder and all subfolders.' },
      { token: '/d', meaning: 'Also processes folders themselves, not just files — needed when whole folders were hidden.' },
      { token: '*.*', meaning: 'Matches every file. Replace with a name like *.docx to unhide only documents.' },
    ],
    options: [
      { option: 'attrib', does: 'With no switches, lists the current attributes of files in the folder so you can see which flags are set.' },
      { option: 'dir /a', does: 'Lists all files including hidden and system ones without changing anything — a safe first look.' },
      { option: '+h +s', does: 'Sets hidden and system again, the reverse operation, if you want to re-hide a folder afterwards.' },
      { option: 'attrib -h -s "My Folder" /d', does: 'Unhides one specific folder by name; quotes handle spaces in the folder name.' },
    ],
    steps: [
      'Plug in the USB drive and scan it first: right-click the drive in File Explorer and choose Scan with Microsoft Defender, deleting any shortcut (.lnk) malware it finds.',
      'Open Command Prompt and switch to the USB drive, for example type E: and press Enter. Confirm the letter in File Explorer first.',
      'Run dir /a to confirm your real files are still there, hidden, before changing anything.',
      'Run attrib -h -r -s /s /d *.* and wait for the prompt to return — large drives can take a minute.',
      'Open the drive in File Explorer: your files and folders should be visible again. Delete any leftover shortcut icons you do not recognise.',
    ],
    faqs: [
      { q: 'My USB shows only shortcuts and my files are gone. Are they deleted?', a: 'Usually not. Shortcut-virus malware sets the hidden and system attributes on your real files and puts infected .lnk shortcuts in their place. Scan with Microsoft Defender first, then attrib -h -r -s /s /d *.* on that drive makes the originals visible again.' },
      { q: 'What do the H, R, S and A attributes actually mean?', a: 'H hides the file from normal Explorer views, S marks it as an operating-system file (hidden even more strongly), R makes it read-only so apps cannot modify it, and A is the archive flag backup tools use to track changed files. Clearing H and S is what unhides; clearing R also makes files editable again.' },
      { q: 'Is it safe to run attrib -h -r -s on my C: drive?', a: 'No — never run it from the root of C:. Unhiding every system file clutters Explorer, and clearing read-only flags on Windows files can break updates and security. Run it only inside the specific folder or USB drive you are recovering.' },
      { q: 'The files reappear but turn hidden again after I reopen the drive. Why?', a: 'The malware is still active on the PC or the drive and re-applies the attributes. Run a full Microsoft Defender scan, remove the .lnk shortcuts and any autorun.inf on the USB, then repeat the attrib command.' },
    ],
    related: ['diskpart', 'check-disk', 'rename-file', 'robocopy'],
    updated: '2026-12-10',
    powershell: { command: 'Get-ChildItem -Force -Recurse', note: 'PowerShell lists hidden and system items with Get-ChildItem -Force. Clearing attributes in bulk is still easier with attrib, which also runs fine inside PowerShell.' },
    sampleOutput: 'E:\\>dir /a\n Volume in drive E is KINGSTON\n Directory of E:\\\n\n10/12/2026  09:41 AM    <DIR>          Documents\n10/12/2026  09:41 AM    <DIR>          Photos\n10/12/2026  09:41 AM             1,024 Documents.lnk\n               1 File(s)          1,024 bytes\n               2 Dir(s)   12,884,901,888 bytes free',
    troubleshooting: [
      { issue: 'Access denied for some files during attrib.', fix: 'Those files are in use or protected. Close programs using the drive, and run Command Prompt as administrator if it is a system folder you own. A few denied system files on a USB can be ignored.' },
      { issue: 'attrib runs but Explorer still does not show the files.', fix: 'Press F5 to refresh Explorer, and check you ran the command on the correct drive letter. Run dir /a to verify the attributes actually cleared.' },
      { issue: 'Only shortcuts are visible and dir /a shows nothing else.', fix: 'The files may genuinely be deleted or the drive is failing. Stop writing to the drive, check its health, and consider file-recovery software before formatting it with DiskPart.' },
    ],
    warning: 'Only run attrib -h -r -s /s /d inside the folder or USB drive you are recovering — never from C:\\ root. And scan a shortcut-virus drive with Microsoft Defender before opening anything on it, or you may reinfect the PC.',
    guiAlternative: 'In File Explorer, open the View menu (Windows 11: View > Show > Hidden items) or Folder Options > View > Show hidden files, folders, and drives. That reveals H files, but S-flagged files stay hidden until you also untick Hide protected operating system files — attrib clears both at once.',
  },
  {
    slug: 'nslookup',
    name: 'nslookup',
    task: 'Check DNS Records',
    command: 'nslookup example.com',
    admin: false,
    category: 'Network',
    seoTitle: 'How to Use Nslookup in CMD (DNS) — cmendm',
    h1: 'How to check DNS records in CMD (nslookup)',
    description: 'Check DNS records in Command Prompt on Windows 11 and 10 with nslookup: MX, TXT, NS and PTR lookups, query 8.8.8.8 or 1.1.1.1 directly, and bypass DNS cache.',
    intro: 'Run nslookup example.com in Command Prompt to see which IP address DNS returns for a domain, and nslookup -type=MX example.com to check its mail records. Nslookup queries a DNS server directly, so it bypasses the Windows DNS cache and the hosts file — exactly what you want when a website works for everyone else but not for you.',
    howItWorks: 'DNS translates domain names into IP addresses and stores other record types: A and AAAA for addresses, MX for mail servers, TXT for verification and SPF records, NS for the authoritative name servers and PTR for reverse lookups. Nslookup sends a query over UDP port 53 (falling back to TCP for large answers) to your configured DNS server, or to one you name such as Google Public DNS 8.8.8.8 or Cloudflare 1.1.1.1. Comparing answers from two servers tells you whether a DNS change has propagated or your local resolver is serving stale data.',
    parts: [
      { token: 'nslookup', meaning: 'The built-in DNS lookup tool in Windows, inherited from classic Unix networking utilities.' },
      { token: 'example.com', meaning: 'The domain name to look up. Replace it with the site or hostname you are checking.' },
      { token: '-type=MX', meaning: 'Asks for a specific record type instead of the default address records.' },
      { token: '8.8.8.8', meaning: 'Optional DNS server to ask directly, bypassing the server your router or ISP assigned.' },
    ],
    options: [
      { option: 'nslookup -type=MX example.com', does: 'Shows the mail servers for the domain with their priority numbers — the first check when email bounces.' },
      { option: 'nslookup -type=TXT example.com', does: 'Shows TXT records such as SPF, DKIM and site-verification strings.' },
      { option: 'nslookup -type=NS example.com', does: 'Lists the authoritative name servers that hold the official DNS records for the domain.' },
      { option: 'nslookup example.com 1.1.1.1', does: 'Asks Cloudflare DNS (1.1.1.1) instead of your default server; use 8.8.8.8 for Google Public DNS.' },
      { option: 'nslookup 8.8.8.8', does: 'Reverse lookup: given an IP address, returns its PTR hostname, here dns.google.' },
    ],
    steps: [
      'Open Command Prompt from the Start menu — nslookup needs no administrator rights.',
      'Run nslookup example.com with your domain to see the DNS server answering and the IP addresses returned.',
      'Check a specific record with nslookup -type=MX example.com (or TXT, NS, AAAA) as needed.',
      'Compare against a public resolver: nslookup example.com 8.8.8.8 and nslookup example.com 1.1.1.1.',
      'If public DNS is correct but your default server is wrong, run ipconfig /flushdns and check the DNS settings on your router or adapter.',
    ],
    faqs: [
      { q: 'Why does nslookup show a different IP than ping for the same site?', a: 'Ping uses the Windows resolver, which checks the local DNS cache and the hosts file first, while nslookup asks the DNS server directly and ignores both. A mismatch usually means a stale cache entry or a hosts-file override — flush with ipconfig /flushdns.' },
      { q: 'What does "Non-authoritative answer" mean?', a: 'It simply means the answer came from a caching resolver such as your router, ISP, 8.8.8.8 or 1.1.1.1 rather than from the domain authoritative name servers. It is normal and not an error; query the NS servers directly if you need the official record.' },
      { q: 'How do I check whether a DNS change has propagated?', a: 'Query several resolvers — your default server, 8.8.8.8 and 1.1.1.1 — and compare. When all three return the new value, propagation is effectively complete. Differences are normal while old records expire based on their TTL.' },
      { q: 'Can nslookup check records for an internal office server?', a: 'Yes, if your PC uses the office or Active Directory DNS server, internal names resolve normally. Querying 8.8.8.8 for an internal hostname will fail because public DNS knows nothing about your private network.' },
    ],
    related: ['flush-dns', 'ping', 'traceroute', 'ip-address'],
    updated: '2026-12-10',
    powershell: { command: 'Resolve-DnsName example.com -Type MX -Server 8.8.8.8', note: 'PowerShell Resolve-DnsName returns structured records you can filter and export, and supports the same record types and custom DNS servers as nslookup.' },
    sampleOutput: 'C:\\>nslookup example.com 8.8.8.8\nServer:  dns.google\nAddress:  8.8.8.8\n\nNon-authoritative answer:\nName:    example.com\nAddresses:  2606:2800:21f:cb07:6820:80da:af6b:8b2c\n          93.184.215.14',
    troubleshooting: [
      { issue: '*** UnKnown can not find example.com: Non-existent domain', fix: 'That is NXDOMAIN: the name does not exist in DNS. Check the spelling, and confirm the domain is registered and its records were actually created.' },
      { issue: 'DNS request timed out. timeout was 2 seconds.', fix: 'The DNS server did not answer — often a firewall blocking UDP port 53, a dead router resolver, or no internet at all. Try nslookup example.com 8.8.8.8 to isolate whether your default server is the problem.' },
      { issue: 'Server failed (SERVFAIL) for one domain only.', fix: 'The domain authoritative name servers are misconfigured or unreachable. Check the NS records with -type=NS; the fix belongs to the domain owner or hosting provider, not your PC.' },
    ],
    warning: 'Nslookup is read-only and safe to run. Just remember that querying a public resolver such as 8.8.8.8 reveals the domain names you look up to that provider, and internal company hostnames should only be queried against your office DNS server.',
    guiAlternative: 'There is no built-in Windows GUI for DNS records. Settings > Network & internet shows which DNS server your adapter uses, and online DNS checker tools can show global propagation, but nslookup remains the direct local test.',
  }
);

// --- 2026-12-10 audit pass (owner: maximum traffic): 4 more guides ---
commands.push(
  {
    slug: 'gpupdate',
    name: 'GPUpdate',
    task: 'Force a Group Policy update right now',
    command: 'gpupdate /force',
    admin: false,
    category: 'Admin',
    intro: 'The command to force a Group Policy update is gpupdate /force. Run the command in Command Prompt on Windows 11 or Windows 10 and Windows reapplies every computer and user policy from the domain controller immediately, instead of waiting for the next background refresh.',
    howItWorks: 'On a domain-joined PC, Windows normally refreshes Group Policy in the background about every 90 minutes, with a random offset so domain controllers are not flooded at once. gpupdate contacts a domain controller in Active Directory, reads the Group Policy Objects (GPOs) linked to the computer and user accounts, and applies any settings that changed. The /force switch reapplies all policy settings, even ones Windows thinks are already up to date, which fixes settings that drifted or were changed locally. Some policies, such as software installation and certain security settings, only apply at startup or logon, so gpupdate may ask for a restart or logoff to finish.',
    parts: [
      { token: 'gpupdate', meaning: 'The built-in Windows utility that refreshes Group Policy settings for the computer and the signed-in user' },
      { token: '/force', meaning: 'Reapplies every policy setting, not only the settings that changed since the last refresh' },
      { token: '/target:computer', meaning: 'Updates computer policies only, skipping the user policies' },
      { token: '/target:user', meaning: 'Updates user policies only, skipping the computer policies' },
      { token: 'gpresult /r', meaning: 'A separate command that reports which GPOs actually applied, used to verify the update worked' },
    ],
    options: [
      { option: 'gpupdate', does: 'Applies only the policy settings that changed since the last refresh — faster than /force' },
      { option: 'gpupdate /target:computer', does: 'Refreshes computer policies only; run Command Prompt as administrator for full effect' },
      { option: 'gpupdate /target:user', does: 'Refreshes user policies only, such as drive mappings and desktop restrictions' },
      { option: 'gpupdate /force /boot', does: 'Forces the update, then restarts the PC if a policy needs a restart to apply' },
      { option: 'gpupdate /force /logoff', does: 'Forces the update, then logs the user off if a policy needs a fresh logon to apply' },
      { option: 'gpresult /r', does: 'Shows the applied GPOs for the user and computer, plus the last time policy was applied' },
    ],
    steps: [
      'Open Command Prompt (Windows + R, type cmd, press Enter). No administrator rights are needed for a normal refresh, but Windows Terminal (Admin) helps when computer policies must change.',
      'Type gpupdate /force and press Enter.',
      'Wait while Windows contacts the domain controller — the update usually finishes in under a minute on the office network or VPN.',
      'Read the result lines: "Computer Policy update has completed successfully" and "User Policy update has completed successfully".',
      'If gpupdate asks for a restart or logoff, save open work and answer Y so the remaining policies apply.',
      'Verify the result with gpresult /r and check that the expected GPO names appear under Applied Group Policy Objects.',
    ],
    faqs: [
      { q: 'What is the difference between gpupdate and gpupdate /force?', a: 'Plain gpupdate applies only policy settings that changed since the last refresh. gpupdate /force reapplies every setting in every GPO, which also repairs settings that were changed locally on the PC. Use /force when a setting looks correct in the GPO but wrong on the machine.' },
      { q: 'Do I need administrator rights to run gpupdate?', a: 'No. Any signed-in user can run gpupdate /force in Command Prompt on Windows 11 and Windows 10, and user policies refresh without a UAC prompt. Refreshing computer policies fully works best from an elevated prompt, such as Windows Terminal (Admin).' },
      { q: 'Why does gpupdate ask me to restart or log off?', a: 'Some Group Policy settings only process at computer startup or user logon — software installation, folder redirection, and certain security policies are common examples. gpupdate applies everything it can immediately and prompts for a restart or logoff only for the settings that must wait.' },
      { q: 'Does gpupdate do anything on a home PC that is not on a domain?', a: 'Very little. gpupdate still runs and reports success, but with no domain controller to contact it only reapplies the local policy stored on the PC. The GPOs from Active Directory exist only on domain-joined work PCs. Local policies are edited in the Local Group Policy Editor (gpedit.msc) on Windows 11 and Windows 10 Pro editions; the Home edition has no Group Policy Editor.' },
    ],
    related: ['system-info', 'whoami-hostname', 'query-user', 'list-users'],
    updated: '2026-12-10',
    seoTitle: 'How to Run GPUpdate in CMD (Windows 11 & 10) — cmendm',
    h1: 'How to Force a Group Policy Update with GPUpdate in CMD',
    description: 'Run gpupdate /force in Command Prompt on Windows 11 and Windows 10 to refresh Group Policy now, verify with gpresult /r, and fix common update errors.',
    powershell: { command: 'Invoke-GPUpdate -Force', note: 'Invoke-GPUpdate comes with the RSAT Group Policy module and can also target remote computers with -Computer. Add -RandomDelayInMinutes 0 to skip the built-in random delay on remote machines.' },
    sampleOutput: 'C:\\> gpupdate /force\nUpdating policy...\n\nComputer Policy update has completed successfully.\n\nUser Policy update has completed successfully.',
    troubleshooting: [
      { issue: 'gpupdate succeeds but the new setting does not appear', fix: 'Run gpresult /r and confirm the GPO is listed under Applied Group Policy Objects. If the GPO is missing, the computer or user account may sit in the wrong organizational unit, or security filtering may exclude the account — both are fixed by the domain administrator in the Group Policy Management Console.' },
      { issue: '"The processing of Group Policy failed" or the domain controller cannot be contacted', fix: 'Check the network first: connect to the office network or VPN, then run ipconfig /all and confirm the DNS server points to the domain DNS. A wrong DNS server is the most common reason a PC cannot find a domain controller.' },
      { issue: 'gpupdate finishes but asks for a restart every time', fix: 'A policy that processes only at startup, such as software installation, keeps requesting the restart until the PC actually restarts once. Save open work, restart, and run gpupdate /force again to confirm the prompt is gone.' },
    ],
    warning: 'The /boot and /logoff switches restart the PC or log the user off without further warning when a policy requires it. Save open work before using them, and never add them to a script running on a machine someone else is using.',
    guiAlternative: 'Windows Settings has no Group Policy refresh button. Signing out and back in refreshes user policies, and restarting refreshes computer policies. Domain administrators can also right-click an organizational unit in the Group Policy Management Console (RSAT) and choose Group Policy Update to push a refresh to every PC in it.',
  },
  {
    slug: 'whoami-hostname',
    name: 'Whoami & Hostname',
    task: 'Find your current username and computer name',
    command: 'whoami && hostname',
    admin: false,
    category: 'System Info',
    intro: 'The command to see your current username and computer name is whoami && hostname. Run the command in Command Prompt on Windows 11 or Windows 10 and the first line shows the signed-in account, while the second line shows the name of the PC.',
    howItWorks: 'whoami asks Windows which account the current session runs under and prints the name in DOMAIN\\username form. On a work PC the prefix is the Active Directory domain; on a home PC the prefix is the computer name itself, which marks a local account. hostname prints the NetBIOS computer name that other devices on the network use to reach the PC. The same two values live in the %USERNAME% and %COMPUTERNAME% environment variables, which scripts and batch files read.',
    parts: [
      { token: 'whoami', meaning: 'Prints the account name of the current session, such as CONTOSO\\alex or DESKTOP-7K2P9QX\\alex' },
      { token: '&&', meaning: 'Runs the second command only after the first one finishes successfully' },
      { token: 'hostname', meaning: 'Prints the computer name of the PC, the name shown in Settings and on the network' },
      { token: '%USERNAME%', meaning: 'Environment variable holding the username alone, without the domain or PC prefix' },
      { token: '%COMPUTERNAME%', meaning: 'Environment variable holding the computer name, matching the hostname output' },
    ],
    options: [
      { option: 'whoami /user', does: 'Shows the username together with the account SID, the unique security identifier Windows uses internally' },
      { option: 'whoami /groups', does: 'Lists every security group the account belongs to, including Administrators and domain groups' },
      { option: 'whoami /priv', does: 'Lists the privileges held by the current session, such as SeShutdownPrivilege' },
      { option: 'whoami /fqdn', does: 'Shows the fully qualified distinguished name of the account in Active Directory (domain PCs only)' },
      { option: 'echo %USERNAME%', does: 'Prints just the username, handy inside batch files and scripts' },
      { option: 'echo %COMPUTERNAME%', does: 'Prints just the computer name from the environment variable' },
    ],
    steps: [
      'Open Command Prompt (Windows + R, type cmd, press Enter). Administrator rights are not needed.',
      'Type whoami && hostname and press Enter.',
      'Read the first line for the account: the part before the backslash is the domain or PC name, the part after it is the username.',
      'Read the second line for the computer name — support teams ask for this name to find the PC on the network.',
      'Run whoami /user when a form or script asks for the account SID, and whoami /groups to check group membership.',
    ],
    faqs: [
      { q: 'What does the part before the backslash in whoami mean?', a: 'The prefix shows where the account lives. A company domain name such as CONTOSO means a domain account managed in Active Directory. The computer name as prefix means a local account stored on the PC itself. The username after the backslash is the same either way.' },
      { q: 'Is hostname the same as the computer name in Settings?', a: 'Yes. hostname prints the same device name shown under Settings, System, About on Windows 11 and Windows 10. After renaming the PC, restart once so hostname, the network name, and Settings all agree.' },
      { q: 'What is the SID shown by whoami /user?', a: 'The SID (security identifier) is the unique number Windows assigns to every account, in the form S-1-5-21-... . Permissions and registry keys reference the SID, so the SID stays valid even after the username is renamed. Administrators use the SID to match accounts across systems.' },
      { q: 'Why does whoami show a different name than the sign-in screen?', a: 'The sign-in screen shows the display name, such as a full name or Microsoft account name, while whoami shows the underlying account username. For Microsoft accounts the local username is often a shortened form of the email address. Both names belong to the same account.' },
    ],
    related: ['list-users', 'query-user', 'system-info', 'environment-variable'],
    updated: '2026-12-10',
    seoTitle: 'Find Username & PC Name in CMD (Windows 11 & 10) — cmendm',
    h1: 'How to Find Your Username and Computer Name with Whoami & Hostname',
    description: 'Use whoami and hostname in Command Prompt on Windows 11 and Windows 10 to find your username, computer name, account SID, and group membership in seconds.',
    powershell: { command: '$env:USERNAME; $env:COMPUTERNAME', note: 'PowerShell also runs whoami and hostname directly. For the full domain account name, [System.Security.Principal.WindowsIdentity]::GetCurrent().Name returns the same value as whoami.' },
    sampleOutput: 'C:\\> whoami && hostname\ncontoso\\alex\nDESKTOP-7K2P9QX',
    troubleshooting: [
      { issue: 'whoami shows the PC name instead of the company domain', fix: 'The session is signed in with a local account, not the domain account. Sign out and sign in with the domain username (DOMAIN\\username) or work email, then run whoami again to confirm the prefix changed.' },
      { issue: 'hostname still shows the old name after renaming the PC', fix: 'Windows applies a new computer name fully only after a restart. Restart the PC, then run hostname again — the output, Settings, and the network name will match.' },
      { issue: 'whoami /groups prints a very long list', fix: 'A long list is normal on domain PCs, where the account inherits many Active Directory groups. Pipe the output to findstr to search it, for example whoami /groups | findstr /i admin to check administrator membership.' },
    ],
    guiAlternative: 'Open Settings, System, About to see the device name, and Settings, Accounts, Your info to see the signed-in account. The command line is faster when a support agent asks for both values, and only whoami /user shows the SID.',
  },
  {
    slug: 'basic-file-commands',
    name: 'Basic File Commands',
    task: 'List, navigate, copy, move, rename and delete files and folders',
    command: 'dir',
    admin: false,
    category: 'Disk & Files',
    intro: 'The basic file commands in CMD are dir, cd, mkdir, copy, move, del, ren, tree and type. Start with dir in Command Prompt on Windows 11 or Windows 10 to list the files in the current folder, then use the rest of the set to navigate folders and copy, move, rename or delete files without opening File Explorer.',
    howItWorks: 'Command Prompt always works inside one current folder, shown in the prompt, and every file command acts on that folder unless a full path is given. Relative paths such as Documents\\report.txt start from the current folder, while absolute paths such as C:\\Users\\Alex\\Documents start from the drive root. Wildcards widen a command: * matches any characters, so *.txt means every text file in the folder. Paths with spaces need double quotes, for example cd "My Documents", or Windows reads each word as a separate argument.',
    parts: [
      { token: 'dir / cd', meaning: 'dir lists the files and folders in the current folder; cd changes the current folder (cd .. moves up one level)' },
      { token: 'mkdir / rd', meaning: 'mkdir creates a new folder; rd removes an empty folder (rd /s removes a folder with everything inside)' },
      { token: 'copy / move', meaning: 'copy duplicates a file to a new location; move relocates a file or folder and removes the original' },
      { token: 'del', meaning: 'Deletes one or more files permanently — deleted files do not go to the Recycle Bin' },
      { token: 'ren', meaning: 'Renames a file or folder in place: ren old.txt new.txt' },
      { token: 'tree / type', meaning: 'tree draws the folder structure as a diagram; type prints the contents of a text file in the window' },
    ],
    options: [
      { option: 'dir /a', does: 'Lists all files including hidden and system files that plain dir hides' },
      { option: 'dir /s /b', does: 'Lists files in the current folder and every subfolder, bare format with full paths only' },
      { option: 'dir /p', does: 'Pauses after each screenful of a long listing; press any key to continue' },
      { option: 'copy /y file.txt D:\\Backup\\', does: 'Copies and overwrites an existing destination file without asking for confirmation' },
      { option: 'del /p *.tmp', does: 'Asks for confirmation before deleting each matching file — a safe way to learn del' },
      { option: 'rd /s /q OldFolder', does: 'Deletes a folder with all contents quietly, with no confirmation prompt' },
    ],
    steps: [
      'Open Command Prompt (Windows + R, type cmd, press Enter) and run dir to see the files in the current folder.',
      'Move into a folder with cd Documents, or use a full path such as cd C:\\Users\\Alex\\Documents. cd .. goes back up one level.',
      'Create a folder with mkdir Reports, then copy a file into it with copy report.txt Reports\\.',
      'Rename a file with ren report.txt report-final.txt, and check the result with dir.',
      'Move a file with move report-final.txt Reports\\, and view a text file without opening an editor with type Reports\\report-final.txt.',
      'Delete a file with del old-notes.txt only after checking the name with dir — the deletion is permanent.',
    ],
    faqs: [
      { q: 'What is the difference between del and rd?', a: 'del deletes files, while rd (rmdir) removes folders. Plain rd only removes an empty folder; rd /s deletes the folder together with every file and subfolder inside it. Neither command uses the Recycle Bin.' },
      { q: 'What is the difference between copy and move?', a: 'copy leaves the original file in place and creates a duplicate at the destination. move relocates the file, so only one copy exists afterwards. On the same drive, move is instant because Windows only updates the folder entry.' },
      { q: 'Why does cd fail on a folder with spaces in the name?', a: 'Command Prompt splits the line at spaces, so cd My Documents looks for a folder called My. Wrap the path in double quotes — cd "My Documents" — and the same rule applies to copy, move, del and ren.' },
      { q: 'Can I undo a file deleted with del?', a: 'No. Files deleted with del or rd /s bypass the Recycle Bin and cannot be restored from Windows. Recovery needs a backup, File History, or a previous version of the folder. Run dir first and read the exact filename before deleting.' },
    ],
    related: ['rename-file', 'robocopy', 'show-hidden-files', 'diskpart'],
    updated: '2026-12-10',
    seoTitle: 'Basic File Commands in CMD (Windows 11 & 10) — cmendm',
    h1: 'Basic File Commands in CMD: dir, cd, copy, move, del and More',
    description: 'Learn the basic CMD file commands for Windows 11 and Windows 10: dir, cd, mkdir, copy, move, del, ren, tree and type, with switches and safe examples.',
    powershell: { command: 'Get-ChildItem', note: 'PowerShell keeps dir, cd, copy, move, del and type as aliases for Get-ChildItem, Set-Location, Copy-Item, Move-Item, Remove-Item and Get-Content, so the same habits work in both shells.' },
    sampleOutput: 'C:\\Users\\Alex\\Documents> dir\n Volume in drive C is Windows\n Directory of C:\\Users\\Alex\\Documents\n\n10/12/2026  09:14 AM    <DIR>          Reports\n10/12/2026  09:02 AM             4,812 report.txt\n10/12/2026  08:47 AM            18,204 notes.txt\n               2 File(s)         23,016 bytes\n               1 Dir(s)  128,450,240,512 bytes free',
    troubleshooting: [
      { issue: '"The system cannot find the path specified"', fix: 'The folder name or path is wrong, or a path with spaces is missing double quotes. Run dir to see the exact names in the current folder, then retry with the quoted full path, for example cd "C:\\Users\\Alex\\My Documents".' },
      { issue: '"Access is denied" when copying, moving or deleting', fix: 'The file is open in another program, or the folder needs administrator rights. Close the program using the file first. For protected system folders, open Windows Terminal (Admin) and approve the UAC prompt, but avoid deleting files inside C:\\Windows unless the exact file is known to be safe.' },
      { issue: '"Could Not Find" after a del or copy command', fix: 'No file matches the name or wildcard pattern in the current folder. Run dir with the same pattern first, such as dir *.tmp, to preview exactly which files the command will touch.' },
    ],
    warning: 'del and rd /s delete permanently — nothing goes to the Recycle Bin and there is no undo. Always run dir with the same pattern first, double-check the folder in the prompt, and be extra careful with wildcards such as del *.* and with rd /s on a path typed from memory.',
    guiAlternative: 'File Explorer does the same jobs with the mouse: open folders by double-clicking, create folders with right-click, New, Folder, and copy, move, rename or delete from the right-click menu. Explorer deletions go to the Recycle Bin, which makes Explorer the safer choice while learning.',
  },
  {
    slug: 'ipconfig',
    name: 'Ipconfig',
    task: 'View and refresh your IP configuration',
    command: 'ipconfig',
    admin: false,
    category: 'Network',
    intro: 'The command to view your IP configuration is ipconfig. Run ipconfig in Command Prompt on Windows 11 or Windows 10 to see the IPv4 address, subnet mask and default gateway of every network adapter, and add switches such as /all, /flushdns, /release and /renew to inspect or refresh the connection.',
    howItWorks: 'ipconfig reads the TCP/IP settings Windows holds for each network adapter — Ethernet, Wi-Fi and virtual adapters. Most home and office PCs receive an IPv4 address, subnet mask, default gateway and DNS server addresses automatically from a DHCP server, usually the router. Plain ipconfig shows the essentials, while ipconfig /all adds the MAC (physical) address, DHCP server, DNS servers and lease times. The /release and /renew switches hand the address back to the DHCP server and request a fresh one, and /flushdns clears the DNS resolver cache.',
    parts: [
      { token: 'ipconfig', meaning: 'The Windows IP configuration utility; with no switches it lists the address, subnet mask and gateway per adapter' },
      { token: '/all', meaning: 'Full detail for every adapter: MAC address, DHCP status, DNS servers, lease obtained and expiry times' },
      { token: 'IPv4 Address', meaning: 'The address of the PC on the local network, such as 192.168.1.42, assigned by the router through DHCP' },
      { token: 'Default Gateway', meaning: 'The router address that traffic leaves through to reach the internet, such as 192.168.1.1' },
      { token: 'DNS Servers', meaning: 'The servers that translate website names into IP addresses, shown by ipconfig /all' },
      { token: 'DHCP Enabled', meaning: 'Yes means the adapter gets its address automatically; No means a static address was set by hand' },
    ],
    options: [
      { option: 'ipconfig /all', does: 'Shows complete configuration for all adapters, including MAC address, DHCP and DNS servers' },
      { option: 'ipconfig /flushdns', does: 'Clears the DNS resolver cache so website names are looked up fresh' },
      { option: 'ipconfig /release', does: 'Releases the current DHCP address — the connection drops until a new address is obtained' },
      { option: 'ipconfig /renew', does: 'Requests a fresh IP address and settings from the DHCP server or router' },
      { option: 'ipconfig /displaydns', does: 'Lists the DNS records currently stored in the local resolver cache' },
      { option: 'ipconfig /registerdns', does: 'Refreshes DHCP leases and re-registers the PC name and address with the DNS server' },
    ],
    steps: [
      'Open Command Prompt (Windows + R, type cmd, press Enter). Administrator rights are not needed for ipconfig.',
      'Type ipconfig and press Enter, then find the adapter in use — usually "Wireless LAN adapter Wi-Fi" or "Ethernet adapter Ethernet".',
      'Read the IPv4 Address for the PC address on the local network and the Default Gateway for the router address.',
      'Run ipconfig /all when DNS servers, the MAC address, or DHCP lease details are needed.',
      'To refresh a stuck connection, run ipconfig /release followed by ipconfig /renew, then ipconfig /flushdns to clear cached DNS records.',
    ],
    faqs: [
      { q: 'What is the difference between ipconfig and ipconfig /all?', a: 'Plain ipconfig shows the IPv4 address, subnet mask and default gateway for each adapter. ipconfig /all adds the MAC (physical) address, host name, DHCP server, DNS servers, and lease times. Support teams usually ask for ipconfig /all because the DNS and DHCP lines reveal most configuration faults.' },
      { q: 'Why does my IPv4 address start with 169.254?', a: 'An address starting with 169.254 is an APIPA self-assigned address. Windows uses it when the adapter cannot reach a DHCP server, which means the router did not answer. Check the cable or Wi-Fi connection, restart the router, then run ipconfig /release and ipconfig /renew.' },
      { q: 'What do IPv4 and IPv6 addresses in ipconfig mean?', a: 'IPv4 is the classic four-part address such as 192.168.1.42 used on local networks. IPv6 is the newer, longer address format, and link-local IPv6 addresses starting with fe80 appear on every adapter. For home troubleshooting, the IPv4 address and default gateway are the lines that matter.' },
      { q: 'Is ipconfig /release safe to run?', a: 'Yes, on a PC in front of you: the connection drops for a few seconds and ipconfig /renew requests a fresh address from the router. Avoid /release on a remote session or server, because the connection carrying the session ends and /renew cannot be typed afterwards.' },
    ],
    related: ['ip-address', 'flush-dns', 'release-renew-ip', 'reset-network'],
    updated: '2026-12-10',
    seoTitle: 'How to Use Ipconfig in CMD (Windows 11 & 10) — cmendm',
    h1: 'How to Use Ipconfig in CMD: /all, /flushdns, /release and /renew',
    description: 'Use ipconfig in Command Prompt on Windows 11 and Windows 10 to find your IPv4 address, gateway and DNS servers, plus /all, /flushdns, /release and /renew.',
    powershell: { command: 'Get-NetIPConfiguration', note: 'Get-NetIPConfiguration shows the same adapter, IPv4, gateway and DNS details in PowerShell; add -Detailed for DHCP and lease information. Get-NetIPAddress lists addresses only.' },
    sampleOutput: 'C:\\> ipconfig\n\nWireless LAN adapter Wi-Fi:\n\n   Connection-specific DNS Suffix  . : home\n   IPv4 Address. . . . . . . . . . . : 192.168.1.42\n   Subnet Mask . . . . . . . . . . . : 255.255.255.0\n   Default Gateway . . . . . . . . . : 192.168.1.1',
    troubleshooting: [
      { issue: 'IPv4 address starts with 169.254 and there is no gateway', fix: 'The DHCP server did not answer, so Windows self-assigned an APIPA address. Reconnect the Wi-Fi or reseat the Ethernet cable, restart the router, then run ipconfig /release and ipconfig /renew. If the address stays 169.254, test with another device to separate a PC fault from a router fault.' },
      { issue: '"Media disconnected" under the adapter', fix: 'Windows sees no link on that adapter: the cable is unplugged, Wi-Fi is switched off or in airplane mode, or the adapter is disabled. Check the physical connection and Settings, Network & internet, then run ipconfig again. Other adapters in the list, such as Bluetooth or virtual adapters, can be ignored.' },
      { issue: 'ipconfig /renew fails or times out', fix: 'The DHCP server is unreachable or the network stack is stuck. Run ipconfig /flushdns, restart the PC and router, and confirm no static address conflicts exist. If renew still fails, the reset-network guide rebuilds the TCP/IP and Winsock settings.' },
    ],
    warning: 'ipconfig /release immediately drops the network connection, including VPN and remote desktop sessions. Only run it at the keyboard of the PC, and always follow it with ipconfig /renew to request a new address.',
    guiAlternative: 'Open Settings, Network & internet, then Wi-Fi or Ethernet and the connected network name to see the IPv4 address, gateway and DNS servers. The Settings page shows one adapter at a time, while ipconfig /all lists every adapter in a single copyable block.',
  }
);

export const categories = [...new Set(commands.map((c) => c.category))];
export const bySlug = (slug: string) => commands.find((c) => c.slug === slug);
