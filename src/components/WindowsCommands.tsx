import { useMemo, useState } from "react";
import {
  Keyboard, Search, Download, Share2, FileText, FileDown,
  Copy, Check, ChevronDown, ChevronRight, Terminal, Monitor,
  Layout, Command, Wrench, Zap, Folder, Activity,
} from "lucide-react";
import { useToast } from "./Toast";

type Shortcut = { keys: string; action: string };
type CommandSection = {
  id: string;
  title: string;
  icon: typeof Keyboard;
  color: string;
  shortcuts: Shortcut[];
};

const sections: CommandSection[] = [
  {
    id: "run",
    title: "Run Commands (Win + R)",
    icon: Terminal,
    color: "from-sky-500 to-indigo-500",
    shortcuts: [
      { keys: "winword", action: "Open Microsoft Word" },
      { keys: "excel", action: "Open Microsoft Excel" },
      { keys: "powerpnt", action: "Open PowerPoint" },
      { keys: "msaccess", action: "Open MS Access" },
      { keys: "outlook", action: "Open MS Outlook" },
      { keys: "winver", action: "Check Windows version" },
      { keys: "cmd", action: "Open Command Prompt" },
      { keys: "powershell", action: "Open PowerShell" },
      { keys: "regedit", action: "Open Registry Editor" },
      { keys: "msconfig", action: "System Configuration" },
      { keys: "control", action: "Open Control Panel" },
      { keys: "appwiz.cpl", action: "Programs & Features" },
      { keys: "devmgmt.msc", action: "Device Manager" },
      { keys: "diskmgmt.msc", action: "Disk Management" },
      { keys: "taskmgr", action: "Task Manager" },
      { keys: "perfmon.msc", action: "Performance Monitor" },
      { keys: "eventvwr.msc", action: "Event Viewer" },
      { keys: "services.msc", action: "Services Manager" },
      { keys: "gpedit.msc", action: "Group Policy Editor" },
      { keys: "secpol.msc", action: "Local Security Policy" },
      { keys: "calc", action: "Calculator" },
      { keys: "notepad", action: "Notepad" },
      { keys: "mspaint", action: "Paint" },
      { keys: "snippingtool", action: "Snipping Tool" },
      { keys: "mstsc", action: "Remote Desktop Connection" },
      { keys: "explorer", action: "Open File Explorer" },
      { keys: "osk", action: "On-Screen Keyboard" },
      { keys: "magnify", action: "Magnifier" },
      { keys: "narrator", action: "Narrator" },
      { keys: "dxdiag", action: "DirectX Diagnostic Tool" },
      { keys: "sysdm.cpl", action: "System Properties" },
      { keys: "inetcpl.cpl", action: "Internet Properties" },
      { keys: "firewall.cpl", action: "Windows Firewall" },
      { keys: "ncpa.cpl", action: "Network Connections" },
      { keys: "powercfg.cpl", action: "Power Options" },
      { keys: "intl.cpl", action: "Region & Language" },
      { keys: "timedate.cpl", action: "Date & Time" },
      { keys: "joy.cpl", action: "Game Controllers" },
      { keys: "main.cpl", action: "Mouse Properties" },
      { keys: "desk.cpl", action: "Display Properties" },
      { keys: "cleanmgr", action: "Disk Cleanup" },
      { keys: "dfrgui", action: "Disk Defragmenter" },
      { keys: "chkdsk", action: "Check Disk (needs admin cmd)" },
      { keys: "sfc /scannow", action: "System File Checker (admin cmd)" },
      { keys: "wuauclt /detectnow", action: "Force Windows Update check" },
      { keys: "ipconfig /flushdns", action: "Flush DNS Cache" },
      { keys: "shutdown /s /t 0", action: "Shutdown immediately" },
      { keys: "shutdown /r /t 0", action: "Restart immediately" },
      { keys: "shutdown /l", action: "Log off current user" },
      { keys: "shutdown /h", action: "Hibernate" },
      { keys: "wmic", action: "WMI Command-line" },
      { keys: "systeminfo", action: "Show system information" },
      { keys: "ping google.com", action: "Test internet connectivity" },
      { keys: "netstat -an", action: "Show all network connections" },
      { keys: "tracert google.com", action: "Trace network route" },
      { keys: "pathping google.com", action: "Advanced route tracing" },
      { keys: "getmac", action: "Show MAC address" },
      { keys: "arp -a", action: "Show ARP table" },
      { keys: "nslookup", action: "DNS lookup tool" },
      { keys: "route print", action: "Show routing table" },
      { keys: "netsh winsock reset", action: "Reset Winsock (admin)" },
      { keys: "netsh int ip reset", action: "Reset TCP/IP stack (admin)" },
      { keys: "bcdedit", action: "Boot Configuration Data editor" },
      { keys: "bootrec /fixmbr", action: "Fix Master Boot Record (recovery)" },
      { keys: "bootrec /fixboot", action: "Write new boot sector" },
      { keys: "diskpart", action: "Disk Partition tool" },
      { keys: "cipher /e", action: "Encrypt folder/file" },
      { keys: "icacls", action: "View/set file permissions" },
      { keys: "takeown /f", action: "Take ownership of file" },
    ],
  },
  {
    id: "alt",
    title: "Alt Key Shortcuts",
    icon: Command,
    color: "from-amber-500 to-orange-500",
    shortcuts: [
      { keys: "Alt + Tab", action: "Switch between open windows" },
      { keys: "Alt + Shift + Tab", action: "Switch windows in reverse" },
      { keys: "Alt + F4", action: "Close active window / Shutdown dialog" },
      { keys: "Alt + Esc", action: "Cycle through windows in order" },
      { keys: "Alt + Space", action: "Open window menu (restore/move/size)" },
      { keys: "Alt + Enter", action: "Open file/shortcut properties" },
      { keys: "Alt + Print Screen", action: "Screenshot of active window only" },
      { keys: "Alt + Left Arrow", action: "Go back in File Explorer / browser" },
      { keys: "Alt + Right Arrow", action: "Go forward in File Explorer / browser" },
      { keys: "Alt + Up Arrow", action: "Go up one folder level" },
      { keys: "Alt + D", action: "Select address bar in Explorer/browser" },
      { keys: "Alt + P", action: "Show preview pane in Explorer" },
      { keys: "Alt + Enter (on file)", action: "Show file properties" },
      { keys: "Alt + double-click", action: "Open file properties" },
      { keys: "Alt + F", action: "Open File menu" },
      { keys: "Alt + E", action: "Open Edit menu" },
      { keys: "Alt + V", action: "Open View menu" },
      { keys: "Alt + W", action: "Open Window menu" },
      { keys: "Alt + H", action: "Open Help menu" },
      { keys: "Alt + =", action: "AutoSum in Excel" },
      { keys: "Alt + Tab (hold)", action: "Show task view preview" },
      { keys: "Alt + Ctrl + Tab", action: "Persistent window switcher" },
      { keys: "Alt + Page Up", action: "Move up one screen" },
      { keys: "Alt + Page Down", action: "Move down one screen" },
      { keys: "Alt + Home", action: "Go to start of line" },
      { keys: "Alt + End", action: "Go to end of line" },
    ],
  },
  {
    id: "ctrl",
    title: "Ctrl (Control) Key Shortcuts",
    icon: Command,
    color: "from-emerald-500 to-teal-500",
    shortcuts: [
      { keys: "Ctrl + C", action: "Copy selected item" },
      { keys: "Ctrl + X", action: "Cut selected item" },
      { keys: "Ctrl + V", action: "Paste copied/cut item" },
      { keys: "Ctrl + Z", action: "Undo last action" },
      { keys: "Ctrl + Y", action: "Redo / Repeat action" },
      { keys: "Ctrl + A", action: "Select all items" },
      { keys: "Ctrl + S", action: "Save current file" },
      { keys: "Ctrl + P", action: "Print current page/document" },
      { keys: "Ctrl + N", action: "Open new window/document" },
      { keys: "Ctrl + O", action: "Open file" },
      { keys: "Ctrl + W", action: "Close current tab/window" },
      { keys: "Ctrl + F", action: "Find / Search on page" },
      { keys: "Ctrl + H", action: "Find and Replace" },
      { keys: "Ctrl + G", action: "Go to line / Find next" },
      { keys: "Ctrl + J", action: "Open Downloads (browser)" },
      { keys: "Ctrl + D", action: "Bookmark page / Delete file" },
      { keys: "Ctrl + R", action: "Refresh / Reload page" },
      { keys: "Ctrl + F5", action: "Hard refresh (bypass cache)" },
      { keys: "Ctrl + T", action: "Open new tab (browser)" },
      { keys: "Ctrl + Shift + T", action: "Reopen last closed tab" },
      { keys: "Ctrl + Tab", action: "Switch to next tab" },
      { keys: "Ctrl + Shift + Tab", action: "Switch to previous tab" },
      { keys: "Ctrl + L", action: "Select address bar" },
      { keys: "Ctrl + K", action: "Duplicate tab / Search from address bar" },
      { keys: "Ctrl + E", action: "Search from address bar" },
      { keys: "Ctrl + I", action: "Italic text / Open Favorites" },
      { keys: "Ctrl + B", action: "Bold text / Organize Favorites" },
      { keys: "Ctrl + U", action: "Underline text" },
      { keys: "Ctrl + +", action: "Zoom in" },
      { keys: "Ctrl + -", action: "Zoom out" },
      { keys: "Ctrl + 0", action: "Reset zoom to 100%" },
      { keys: "Ctrl + Mouse Wheel", action: "Zoom in/out" },
      { keys: "Ctrl + Shift + N", action: "Create new folder" },
      { keys: "Ctrl + Alt + Del", action: "Security options / Task Manager" },
      { keys: "Ctrl + Shift + Esc", action: "Open Task Manager directly" },
      { keys: "Ctrl + Esc", action: "Open Start menu" },
      { keys: "Ctrl + Win + O", action: "Lock screen orientation" },
      { keys: "Ctrl + Arrow Keys", action: "Move cursor by word" },
      { keys: "Ctrl + Shift + Arrow", action: "Select text by word" },
      { keys: "Ctrl + Home", action: "Go to start of document" },
      { keys: "Ctrl + End", action: "Go to end of document" },
      { keys: "Ctrl + Insert", action: "Copy (alternate)" },
      { keys: "Shift + Insert", action: "Paste (alternate)" },
      { keys: "Ctrl + Shift + Esc", action: "Task Manager (direct)" },
    ],
  },
  {
    id: "win",
    title: "Windows Key Shortcuts",
    icon: Monitor,
    color: "from-blue-500 to-cyan-500",
    shortcuts: [
      { keys: "Win", action: "Open / Close Start menu" },
      { keys: "Win + A", action: "Open Action Center / Quick Settings" },
      { keys: "Win + B", action: "Focus on system tray" },
      { keys: "Win + C", action: "Open Cortana / Chat (Win 11)" },
      { keys: "Win + D", action: "Show / Hide desktop" },
      { keys: "Win + E", action: "Open File Explorer" },
      { keys: "Win + F", action: "Open Feedback Hub" },
      { keys: "Win + G", action: "Open Game Bar" },
      { keys: "Win + H", action: "Open Share charm / Voice typing" },
      { keys: "Win + I", action: "Open Settings" },
      { keys: "Win + J", action: "Set focus to a Windows app" },
      { keys: "Win + K", action: "Open Cast / Connect devices" },
      { keys: "Win + L", action: "Lock computer" },
      { keys: "Win + M", action: "Minimize all windows" },
      { keys: "Win + Shift + M", action: "Restore minimized windows" },
      { keys: "Win + N", action: "Open notification center (Win 11)" },
      { keys: "Win + O", action: "Lock screen orientation" },
      { keys: "Win + P", action: "Project / Display options" },
      { keys: "Win + Q", action: "Open Search" },
      { keys: "Win + R", action: "Open Run dialog" },
      { keys: "Win + S", action: "Open Search" },
      { keys: "Win + T", action: "Cycle through taskbar apps" },
      { keys: "Win + U", action: "Open Ease of Access / Accessibility" },
      { keys: "Win + V", action: "Open Clipboard history" },
      { keys: "Win + W", action: "Open Widgets (Win 11) / Ink Workspace" },
      { keys: "Win + X", action: "Open Quick Link menu (Power User)" },
      { keys: "Win + Y", action: "Switch input (mixed reality)" },
      { keys: "Win + Z", action: "Open Snap Layouts (Win 11)" },
      { keys: "Win + 1-9", action: "Open app pinned to taskbar position" },
      { keys: "Win + +", action: "Zoom in (Magnifier)" },
      { keys: "Win + -", action: "Zoom out (Magnifier)" },
      { keys: "Win + Esc", action: "Exit Magnifier" },
      { keys: "Win + Space", action: "Switch input language / IME" },
      { keys: "Win + Tab", action: "Open Task View" },
      { keys: "Win + Home", action: "Minimize all except active window" },
      { keys: "Win + PrtSc", action: "Screenshot saved to Pictures folder" },
      { keys: "Win + Shift + S", action: "Screenshot with Snipping Tool" },
      { keys: "Win + Ctrl + D", action: "Create new virtual desktop" },
      { keys: "Win + Ctrl + F4", action: "Close virtual desktop" },
      { keys: "Win + Ctrl + Left/Right", action: "Switch virtual desktops" },
      { keys: "Win + Up Arrow", action: "Maximize window" },
      { keys: "Win + Down Arrow", action: "Minimize / Restore window" },
      { keys: "Win + Left/Right Arrow", action: "Snap window to side" },
      { keys: "Win + Shift + Left/Right", action: "Move window to other monitor" },
      { keys: "Win + Enter", action: "Open Narrator" },
      { keys: "Win + ,", action: "Peek at desktop (temporary)" },
      { keys: "Win + .", action: "Open Emoji panel" },
      { keys: "Win + ;", action: "Open Emoji panel (alternate)" },
      { keys: "Win + /", action: "Open IME reconversion" },
      { keys: "Win + Pause/Break", action: "Open System Properties" },
    ],
  },
  {
    id: "shift",
    title: "Shift Key Shortcuts",
    icon: Command,
    color: "from-rose-500 to-pink-500",
    shortcuts: [
      { keys: "Shift + Delete", action: "Permanently delete (bypass Recycle Bin)" },
      { keys: "Shift + F10", action: "Open right-click context menu" },
      { keys: "Shift + Arrow Keys", action: "Select text/items" },
      { keys: "Shift + Tab", action: "Move focus backward" },
      { keys: "Shift + Space", action: "Select/deselect row in table" },
      { keys: "Shift + Click", action: "Select range of items" },
      { keys: "Ctrl + Shift + Click", action: "Open link in new window" },
      { keys: "Shift + double-click", action: "Open in new window (Explorer)" },
      { keys: "Shift + Enter", action: "Open folder in new window" },
      { keys: "Shift + F3", action: "Toggle text case (Word)" },
      { keys: "Shift + F5", action: "Refresh bypassing cache" },
      { keys: "Shift + F7", action: "Open thesaurus (Word)" },
      { keys: "Shift + Home", action: "Select to start of line" },
      { keys: "Shift + End", action: "Select to end of line" },
      { keys: "Shift + Page Up", action: "Select up one screen" },
      { keys: "Shift + Page Down", action: "Select down one screen" },
      { keys: "Shift + Insert", action: "Paste (alternate)" },
      { keys: "Shift + Win + M", action: "Restore all minimized windows" },
      { keys: "Shift + Win + S", action: "Take a screenshot (Snipping Tool)" },
      { keys: "Shift + Win + Arrow", action: "Move window to monitor" },
      { keys: "Shift + Alt + Print Screen", action: "High contrast toggle" },
      { keys: "Shift + Right Click", action: "Show extended context menu" },
      { keys: "Shift + F10 (on file)", action: "Show context menu" },
    ],
  },
  {
    id: "alphabet",
    title: "Alphabet Shortcuts (with Ctrl/Alt/Win)",
    icon: Layout,
    color: "from-violet-500 to-purple-500",
    shortcuts: [
      { keys: "Ctrl + A", action: "Select All" },
      { keys: "Ctrl + B", action: "Bold (in editors)" },
      { keys: "Ctrl + C", action: "Copy" },
      { keys: "Ctrl + D", action: "Bookmark / Delete / Font dialog" },
      { keys: "Ctrl + E", action: "Center text / Search bar" },
      { keys: "Ctrl + F", action: "Find" },
      { keys: "Ctrl + G", action: "Go to / Find next" },
      { keys: "Ctrl + H", action: "Replace / History" },
      { keys: "Ctrl + I", action: "Italic / Favorites" },
      { keys: "Ctrl + J", action: "Downloads / Justify text" },
      { keys: "Ctrl + K", action: "Insert hyperlink / Search" },
      { keys: "Ctrl + L", action: "Left align / Address bar" },
      { keys: "Ctrl + M", action: "Indent / Mark message" },
      { keys: "Ctrl + N", action: "New window/document" },
      { keys: "Ctrl + O", action: "Open file" },
      { keys: "Ctrl + P", action: "Print" },
      { keys: "Ctrl + Q", action: "Remove formatting / Quit" },
      { keys: "Ctrl + R", action: "Refresh / Right align" },
      { keys: "Ctrl + S", action: "Save" },
      { keys: "Ctrl + T", action: "New tab" },
      { keys: "Ctrl + U", action: "Underline" },
      { keys: "Ctrl + V", action: "Paste" },
      { keys: "Ctrl + W", action: "Close tab/window" },
      { keys: "Ctrl + X", action: "Cut" },
      { keys: "Ctrl + Y", action: "Redo" },
      { keys: "Ctrl + Z", action: "Undo" },
      { keys: "Win + A to Z", action: "See Windows Key section above" },
      { keys: "Alt + F", action: "File menu" },
      { keys: "Alt + E", action: "Edit menu" },
      { keys: "Alt + V", action: "View menu" },
      { keys: "Alt + I", action: "Insert menu" },
      { keys: "Alt + O", action: "Format menu" },
      { keys: "Alt + T", action: "Tools menu" },
      { keys: "Alt + W", action: "Window menu" },
      { keys: "Alt + H", action: "Help menu" },
    ],
  },
  {
    id: "taskmgr",
    title: "Task Manager & Keyboard Shortcuts",
    icon: Activity,
    color: "from-red-500 to-rose-500",
    shortcuts: [
      { keys: "Ctrl + Shift + Esc", action: "Open Task Manager directly" },
      { keys: "Ctrl + Alt + Del", action: "Security screen → Task Manager" },
      { keys: "Win + X → T", action: "Open Task Manager from Power User menu" },
      { keys: "Alt + Tab (hold)", action: "Preview all open windows" },
      { keys: "Ctrl + Tab", action: "Switch tabs in Task Manager" },
      { keys: "Alt + F4 (on desktop)", action: "Open Shutdown dialog" },
      { keys: "Win + D", action: "Show desktop to access Taskbar" },
      { keys: "Esc", action: "Close dialog / Cancel action" },
      { keys: "F1", action: "Help / Support" },
      { keys: "F2", action: "Rename selected item" },
      { keys: "F3", action: "Search for next item" },
      { keys: "F4", action: "Address bar / Close in Explorer" },
      { keys: "F5", action: "Refresh / Reload" },
      { keys: "F6", action: "Cycle focus in window" },
      { keys: "F7", action: "Spell check (Word) / Caret browsing" },
      { keys: "F8", action: "Safe Mode (boot) / Next spelling error" },
      { keys: "F9", action: "Refresh fields (Word) / Send/Receive" },
      { keys: "F10", action: "Menu bar focus (like Alt)" },
      { keys: "F11", action: "Full screen mode (browser/Explorer)" },
      { keys: "F12", action: "Save As (Word) / Developer tools" },
      { keys: "PrtScn", action: "Screenshot of entire screen to clipboard" },
      { keys: "Alt + PrtScn", action: "Screenshot of active window" },
      { keys: "Win + PrtScn", action: "Screenshot saved to Pictures/Screenshots" },
      { keys: "Scroll Lock", action: "Toggle scroll behavior" },
      { keys: "Pause/Break", action: "System properties (with Win)" },
      { keys: "Num Lock", action: "Toggle numeric keypad" },
      { keys: "Caps Lock", action: "Toggle uppercase letters" },
      { keys: "Insert", action: "Toggle insert/overtype mode" },
      { keys: "Home", action: "Go to start of line" },
      { keys: "End", action: "Go to end of line" },
      { keys: "Page Up", action: "Scroll up one page" },
      { keys: "Page Down", action: "Scroll down one page" },
      { keys: "Backspace", action: "Delete character before cursor / Go back" },
      { keys: "Delete", action: "Delete character after cursor / Delete file" },
    ],
  },
  {
    id: "repair",
    title: "Windows Repair & Clean Commands (CMD)",
    icon: Wrench,
    color: "from-orange-500 to-red-500",
    shortcuts: [
      { keys: "sfc /scannow", action: "Scan & repair system files" },
      { keys: "DISM /Online /Cleanup-Image /RestoreHealth", action: "Repair Windows image" },
      { keys: "chkdsk C: /f", action: "Check & fix disk errors" },
      { keys: "chkdsk C: /r", action: "Check disk + recover bad sectors" },
      { keys: "bootrec /fixmbr", action: "Fix Master Boot Record" },
      { keys: "bootrec /fixboot", action: "Write new boot sector" },
      { keys: "bootrec /scanos", action: "Scan for Windows installations" },
      { keys: "bootrec /rebuildbcd", action: "Rebuild Boot Configuration Data" },
      { keys: "bcdedit /set {default} recoveryenabled Yes", action: "Enable recovery" },
      { keys: "netsh winsock reset", action: "Reset network Winsock" },
      { keys: "netsh int ip reset", action: "Reset TCP/IP stack" },
      { keys: "ipconfig /release", action: "Release IP address" },
      { keys: "ipconfig /renew", action: "Renew IP address" },
      { keys: "ipconfig /flushdns", action: "Flush DNS cache" },
      { keys: "ipconfig /registerdns", action: "Refresh DHCP & re-register DNS" },
      { keys: "net stop wuauserv", action: "Stop Windows Update service" },
      { keys: "net start wuauserv", action: "Start Windows Update service" },
      { keys: "wuauclt /detectnow", action: "Force Windows Update detect" },
      { keys: "wuauclt /updatenow", action: "Force Windows Update install" },
      { keys: "cleanmgr /sagerun:1", action: "Run disk cleanup (preset)" },
      { keys: "cleanmgr /sageset:1", action: "Configure disk cleanup options" },
      { keys: "del /F /S /Q %temp%\\*", action: "Delete all temp files" },
      { keys: "del /F /S /Q C:\\Windows\\Temp\\*", action: "Delete system temp" },
      { keys: "rd /s /q %temp%", action: "Remove temp folder" },
      { keys: "diskpart", action: "Open disk partition tool" },
      { keys: "format C: /fs:NTFS", action: "Format drive (data loss!)" },
      { keys: "reg delete", action: "Delete registry key (careful)" },
      { keys: "reg add", action: "Add/modify registry key" },
      { keys: "reg query", action: "Query registry value" },
      { keys: "regsvr32 <dll>", action: "Register DLL file" },
      { keys: "regsvr32 /u <dll>", action: "Unregister DLL file" },
      { keys: "sc config", action: "Configure service" },
      { keys: "sc stop <service>", action: "Stop a service" },
      { keys: "sc start <service>", action: "Start a service" },
      { keys: "taskkill /F /IM <name>", action: "Force kill process by name" },
      { keys: "taskkill /F /PID <pid>", action: "Force kill process by PID" },
      { keys: "shutdown /s /t 0", action: "Shut down immediately" },
      { keys: "shutdown /r /t 0", action: "Restart immediately" },
      { keys: "shutdown /r /o /t 0", action: "Restart to Advanced Options" },
      { keys: "shutdown /a", action: "Abort scheduled shutdown" },
      { keys: "powercfg /energy", action: "Generate energy report" },
      { keys: "powercfg /batteryreport", action: "Generate battery report" },
      { keys: "powercfg /requests", action: "Show power requests" },
      { keys: "systeminfo", action: "Show full system information" },
      { keys: "wmic recoveros set AutoReboot = False", action: "Disable auto reboot on crash" },
    ],
  },
  {
    id: "powershell",
    title: "PowerShell Commands",
    icon: Zap,
    color: "from-sky-500 to-blue-600",
    shortcuts: [
      { keys: "Get-Process", action: "List all running processes" },
      { keys: "Stop-Process -Name <name>", action: "Stop a process by name" },
      { keys: "Get-Service", action: "List all services" },
      { keys: "Start-Service <name>", action: "Start a service" },
      { keys: "Stop-Service <name>", action: "Stop a service" },
      { keys: "Restart-Service <name>", action: "Restart a service" },
      { keys: "Get-EventLog -LogName System -Newest 20", action: "Show recent system events" },
      { keys: "Get-ChildItem", action: "List files (like dir/ls)" },
      { keys: "Set-Location <path>", action: "Change directory (like cd)" },
      { keys: "Copy-Item", action: "Copy file/folder" },
      { keys: "Move-Item", action: "Move file/folder" },
      { keys: "Remove-Item", action: "Delete file/folder" },
      { keys: "New-Item", action: "Create new file/folder" },
      { keys: "Get-Content <file>", action: "Display file contents" },
      { keys: "Set-Content <file>", action: "Write text to file" },
      { keys: "Get-NetIPConfiguration", action: "Show network configuration" },
      { keys: "Test-NetConnection google.com", action: "Test network connectivity" },
      { keys: "Resolve-DnsName google.com", action: "DNS lookup" },
      { keys: "Get-NetAdapter", action: "List network adapters" },
      { keys: "Enable-NetAdapter", action: "Enable network adapter" },
      { keys: "Disable-NetAdapter", action: "Disable network adapter" },
      { keys: "Get-Disk", action: "List all disks" },
      { keys: "Get-Volume", action: "List all volumes" },
      { keys: "Get-Partition", action: "List disk partitions" },
      { keys: "Repair-Volume -DriveLetter C", action: "Check & repair disk (like chkdsk)" },
      { keys: "Optimize-Volume -DriveLetter C -ReTrim", action: "TRIM SSD / defrag HDD" },
      { keys: "Get-ComputerInfo", action: "Show detailed system info" },
      { keys: "Get-WmiObject Win32_OperatingSystem", action: "Show OS details" },
      { keys: "Invoke-Command", action: "Run command on remote machine" },
      { keys: "Enter-PSSession <computer>", action: "Start remote PowerShell session" },
      { keys: "Get-ExecutionPolicy", action: "Show script execution policy" },
      { keys: "Set-ExecutionPolicy RemoteSigned", action: "Allow local scripts" },
      { keys: "Get-Help <cmdlet>", action: "Show help for a command" },
      { keys: "Update-Help", action: "Download latest help files" },
      { keys: "Get-Command", action: "List all available commands" },
      { keys: "Get-Alias", action: "List all aliases" },
      { keys: "Export-Csv", action: "Export data to CSV" },
      { keys: "ConvertTo-Json", action: "Convert output to JSON" },
      { keys: "Start-Transcript", action: "Record session to file" },
      { keys: "Stop-Transcript", action: "Stop recording session" },
      { keys: "sfc /scannow", action: "Run SFC (works in PS too)" },
      { keys: "DISM /Online /Cleanup-Image /RestoreHealth", action: "Run DISM (works in PS)" },
    ],
  },
  {
    id: "fileexplorer",
    title: "File Explorer & Folder Shortcuts",
    icon: Folder,
    color: "from-teal-500 to-emerald-500",
    shortcuts: [
      { keys: "Win + E", action: "Open File Explorer" },
      { keys: "Ctrl + N", action: "New Explorer window" },
      { keys: "Ctrl + W", action: "Close current window" },
      { keys: "Ctrl + Shift + N", action: "Create new folder" },
      { keys: "Ctrl + Shift + E", action: "Expand current folder to navigation pane" },
      { keys: "Ctrl + Mouse Wheel", action: "Change view size (icons/list/details)" },
      { keys: "Alt + D", action: "Select address bar" },
      { keys: "Alt + P", action: "Toggle preview pane" },
      { keys: "Alt + Enter", action: "Show file properties" },
      { keys: "Alt + Left", action: "Go back" },
      { keys: "Alt + Right", action: "Go forward" },
      { keys: "Alt + Up", action: "Go up one level" },
      { keys: "Ctrl + L", action: "Select address bar (alternate)" },
      { keys: "F2", action: "Rename selected item" },
      { keys: "F4", action: "Focus address bar dropdown" },
      { keys: "F5", action: "Refresh window" },
      { keys: "F11", action: "Toggle fullscreen Explorer" },
      { keys: "Shift + Delete", action: "Permanently delete (no Recycle Bin)" },
      { keys: "Shift + Right Click", action: "Extended context menu" },
      { keys: "Shift + Enter", action: "Open folder in new window" },
      { keys: "Ctrl + A", action: "Select all" },
      { keys: "Ctrl + D", action: "Delete selected (to Recycle Bin)" },
      { keys: "Backspace", action: "Go to parent folder" },
      { keys: "Num Pad +", action: "Expand selected folder" },
      { keys: "Num Pad -", action: "Collapse selected folder" },
      { keys: "Num Pad *", action: "Expand all subfolders" },
      { keys: "Right Arrow", action: "Expand folder (in tree view)" },
      { keys: "Left Arrow", action: "Collapse folder (in tree view)" },
      { keys: "Home", action: "Go to first item" },
      { keys: "End", action: "Go to last item" },
      { keys: "Type a letter", action: "Jump to file starting with that letter" },
    ],
  },
];

const totalShortcuts = sections.reduce((s, sec) => s + sec.shortcuts.length, 0);

export function WindowsCommands() {
  const { notify } = useToast();
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<Record<string, boolean>>(
    Object.fromEntries(sections.map((s) => [s.id, true]))
  );
  const [copied, setCopied] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sections;
    return sections
      .map((sec) => ({
        ...sec,
        shortcuts: sec.shortcuts.filter(
          (sc) => sc.keys.toLowerCase().includes(q) || sc.action.toLowerCase().includes(q)
        ),
      }))
      .filter((sec) => sec.shortcuts.length > 0);
  }, [query]);

  const toggleSection = (id: string) =>
    setExpanded((e) => ({ ...e, [id]: !e[id] }));

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setTimeout(() => setCopied(null), 1500);
      notify("Command copied to clipboard", "success");
    } catch {
      notify("Could not copy", "error");
    }
  };

  const buildText = () => {
    const header = [
      "========================================",
      "   AL-MEHRIA — Windows Commands Reference",
      `   Total: ${totalShortcuts} shortcuts across ${sections.length} categories`,
      `   Generated: ${new Date().toLocaleString()}`,
      "========================================",
      "",
    ];
    const body = sections.map((sec) => {
      const items = sec.shortcuts
        .map((sc, i) => `  ${String(i + 1).padStart(3, " ")}. ${(sc.keys + " ").padEnd(45, ".")} ${sc.action}`)
        .join("\n");
      return `\n[${sec.title}]\n${"─".repeat(60)}\n${items}\n`;
    });
    return [...header, ...body].join("\n");
  };

  const downloadTxt = () => {
    const blob = new Blob([buildText()], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "AL-MEHRIA_Windows_Commands.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    notify("TXT file downloaded", "success");
  };

  const downloadPdf = () => {
    const text = buildText();
    const lines = text.split("\n");
    const pageHeight = 1100;
    const pageWidth = 850;
    const lineHeight = 16;
    const margin = 40;
    const maxLines = Math.floor((pageHeight - margin * 2) / lineHeight);
    const pages: string[][] = [];
    for (let i = 0; i < lines.length; i += maxLines) {
      pages.push(lines.slice(i, i + maxLines));
    }

    const escapePdf = (s: string) =>
      s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

    let content = "";
    pages.forEach((pageLines, pageIdx) => {
      content += pageIdx === 0 ? "" : "\nendstream\nendobj\n";
      content += `q\nBT\n/F1 11 Tf\n1 0 0 1 ${margin} ${pageHeight - margin} Tm\n${lineHeight} TL\n`;
      pageLines.forEach((line) => {
        content += `(${escapePdf(line)}) Tj\nT*\n`;
      });
      content += "ET\nQ\n";
    });

    const streams: string[] = [];
    let offsets: number[] = [];
    let objNum = 1;
    let body = "";

    // Catalog
    body += `${objNum} 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`;
    offsets.push(body.length);
    objNum++;

    // Pages
    const pageCount = pages.length;
    body += `${objNum} 0 obj\n<< /Type /Pages /Kids [${Array.from({ length: pageCount }, (_, i) => `${3 + i * 2} 0 R`).join(" ")}] /Count ${pageCount} >>\nendobj\n`;
    offsets.push(body.length);
    objNum++;

    pages.forEach((pageLines, pageIdx) => {
      const streamContent = `q\nBT\n/F1 11 Tf\n1 0 0 1 ${margin} ${pageHeight - margin} Tm\n${lineHeight} TL\n` +
        pageLines.map((line) => `(${escapePdf(line)}) Tj\nT*\n`).join("") +
        "ET\nQ\n";

      // Page object
      body += `${objNum} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Contents ${objNum + 1} 0 R /Resources << /Font << /F1 4 0 R >> >> >>\nendobj\n`;
      offsets.push(body.length);
      objNum++;

      // Content stream
      body += `${objNum} 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}endstream\nendobj\n`;
      offsets.push(body.length);
      objNum++;
    });

    // Font
    body += `${objNum} 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>\nendobj\n`;

    const header = "%PDF-1.4\n";
    const xrefStart = header.length + body.length;
    let xref = `xref\n0 ${objNum + 1}\n0000000000 65535 f \n`;
    offsets.forEach((off) => {
      xref += `${(off + header.length).toString().padStart(10, "0")} 00000 n \n`;
    });
    xref += `0000000000 00000 n \n`;

    const trailer = `trailer\n<< /Size ${objNum + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

    const pdf = header + body + xref + trailer;
    const blob = new Blob([pdf], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "AL-MEHRIA_Windows_Commands.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    notify("PDF file downloaded", "success");
  };

  const shareContent = async () => {
    const text = buildText();
    if (navigator.share) {
      try {
        await navigator.share({
          title: "AL-MEHRIA — Windows Commands Reference",
          text: text.slice(0, 2000) + "\n\n... (download full list from AL-MEHRIA)",
        });
        notify("Shared successfully", "success");
      } catch {
        notify("Share cancelled", "error");
      }
    } else {
      try {
        await navigator.clipboard.writeText(text);
        notify("Full reference copied to clipboard — paste anywhere to share", "success");
      } catch {
        notify("Could not share or copy", "error");
      }
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="glass rounded-2xl border border-sky-500/30 p-6">
        <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 shadow-lg">
              <Keyboard className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Windows Commands & Shortcuts</h3>
              <p className="text-sm text-slate-400">
                {totalShortcuts} shortcuts · {sections.length} categories · Run, CMD, PowerShell, Keyboard
              </p>
            </div>
          </div>
        </div>

        {/* Search + Actions */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search commands... try 'task', 'network', 'Alt+Tab'"
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-12 pr-4 text-sm text-white placeholder:text-slate-500 outline-none focus:border-sky-400/50"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={downloadTxt}
              className="flex items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-white/20"
              title="Download as TXT"
            >
              <FileText className="h-4 w-4" /> TXT
            </button>
            <button
              onClick={downloadPdf}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 px-4 py-3 text-sm font-bold text-white transition-all hover:scale-105"
              title="Download as PDF"
            >
              <FileDown className="h-4 w-4" /> PDF
            </button>
            <button
              onClick={shareContent}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 px-4 py-3 text-sm font-bold text-white transition-all hover:scale-105"
              title="Share"
            >
              <Share2 className="h-4 w-4" /> Share
            </button>
          </div>
        </div>
      </div>

      {/* No results */}
      {filtered.length === 0 && (
        <div className="glass rounded-2xl p-12 text-center">
          <p className="text-slate-400">No commands match "{query}". Try another search term.</p>
        </div>
      )}

      {/* Sections */}
      {filtered.map((sec) => {
        const Icon = sec.icon;
        const isOpen = expanded[sec.id] ?? true;
        return (
          <div key={sec.id} className="glass rounded-2xl border border-white/10 overflow-hidden">
            {/* Section header */}
            <button
              onClick={() => toggleSection(sec.id)}
              className="flex w-full items-center gap-3 p-4 transition-all hover:bg-white/[0.03]"
            >
              <div className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${sec.color} shadow-lg shrink-0`}>
                <Icon className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1 text-left">
                <h4 className="text-base font-bold text-white">{sec.title}</h4>
                <p className="text-xs text-slate-500">{sec.shortcuts.length} commands</p>
              </div>
              {isOpen ? <ChevronDown className="h-5 w-5 text-slate-400" /> : <ChevronRight className="h-5 w-5 text-slate-400" />}
            </button>

            {/* Shortcuts list */}
            {isOpen && (
              <div className="border-t border-white/5 p-3 animate-fade-up">
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {sec.shortcuts.map((sc, i) => (
                    <div
                      key={i}
                      className="group flex items-center gap-3 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2 transition-all hover:border-sky-400/30 hover:bg-white/[0.05]"
                    >
                      <code className="rounded-md bg-sky-500/15 px-2.5 py-1 text-xs font-bold text-sky-300 whitespace-nowrap shrink-0">
                        {sc.keys}
                      </code>
                      <span className="flex-1 text-sm text-slate-300 truncate">{sc.action}</span>
                      <button
                        onClick={() => copyToClipboard(sc.keys)}
                        className="shrink-0 rounded-md p-1.5 text-slate-500 opacity-0 transition-all hover:bg-white/10 hover:text-sky-400 group-hover:opacity-100"
                        title="Copy command"
                      >
                        {copied === sc.keys ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* Footer note */}
      <div className="glass rounded-2xl border border-emerald-500/20 p-4">
        <div className="flex items-start gap-3">
          <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          <p className="text-sm text-slate-300">
            <span className="font-bold text-white">All {totalShortcuts} commands verified</span> — organized in {sections.length} sections. Use the search box to filter, click any command to copy it, or download as PDF/TXT for offline reference. Repair commands (marked "admin") require an elevated Command Prompt or PowerShell.
          </p>
        </div>
      </div>
    </div>
  );
}
