import type { LucideIcon } from "lucide-react";
import {
  Globe, FileText, Languages, Image as ImageIcon, FileStack,
  Box, Code2, Cpu, ShieldCheck, Usb, Zap, Wrench, KeyRound,
  Package, Bug, EyeOff, Bot, Disc, ScanText, ImagePlus, Mic,
  FileEdit, Video, Keyboard, GraduationCap, Megaphone, School, MonitorPlay, Lock,
  Film, Newspaper, Briefcase, CloudSun,
} from "lucide-react";

export type DownloadMirror = {
  label: string;
  url: string;
  region?: string;
  resume?: boolean;
};

export type SoftwareItem = {
  name: string;
  desc: string;
  url: string;
  kind?: "download" | "open";
  badge?: string;
  /** Multiple direct download servers / mirrors with resume support. */
  mirrors?: DownloadMirror[];
};

export type SoftwareGroup = {
  title: string;
  subtitle?: string;
  items: SoftwareItem[];
  /** When true, each card in this group shows a user review/rating section. */
  reviews?: boolean;
};

export type CategoryDef = {
  id: string;
  label: string;
  icon: LucideIcon;
  tagline: string;
  groups: SoftwareGroup[];
  /** When set, the category renders a custom interactive tool instead of software cards. */
  tool?: "ocr" | "image-studio" | "ai-builder" | "pdf-editor" | "video-generator";
};

export const categories: CategoryDef[] = [
  {
    id: "browsers",
    label: "Browsers",
    icon: Globe,
    tagline: "Fast, private & secure web browsers",
    groups: [
      {
        title: "Web Browsers",
        items: [
          { name: "Google Chrome", desc: "Fast & secure browser by Google", url: "https://www.google.com/chrome/" },
          { name: "Mozilla Firefox", desc: "Privacy-focused open source browser", url: "https://www.mozilla.org/firefox/download/" },
          { name: "Microsoft Edge", desc: "Chromium-based, built for Windows", url: "https://www.microsoft.com/edge/download" },
          { name: "Opera GX", desc: "Gaming browser with built-in VPN", url: "https://www.opera.com/gx" },
          { name: "Brave Browser", desc: "Ad blocker + rewards, privacy first", url: "https://brave.com/download/" },
          { name: "Vivaldi", desc: "Highly customizable power browser", url: "https://vivaldi.com/download/" },
          { name: "UC Browser", desc: "Fast download manager browser", url: "https://www.ucweb.com/" },
          { name: "Maxthon", desc: "Cloud-sync browser", url: "https://www.maxthon.com/mx6/" },
          { name: "Chromium", desc: "Open-source base of Chrome", url: "https://www.chromium.org/getting-involved/download-chromium/" },
        ],
      },
    ],
  },
  {
    id: "office",
    label: "Office",
    icon: FileText,
    tagline: "Productivity suites for every workflow",
    groups: [
      {
        title: "Microsoft Office",
        subtitle: "All major releases",
        items: [
          { name: "MS Office 2003", desc: "Classic version", url: "https://archive.org/details/office2003" },
          { name: "MS Office 2007", desc: "Ribbon interface", url: "https://archive.org/details/office2007" },
          { name: "MS Office 2010", desc: "Popular release", url: "https://archive.org/details/office2010" },
          { name: "MS Office 2013", desc: "Modern flat design", url: "https://www.microsoft.com/microsoft-365" },
          { name: "MS Office 2016", desc: "Cloud integration", url: "https://www.microsoft.com/microsoft-365" },
          { name: "MS Office 2019", desc: "Latest perpetual features", url: "https://www.microsoft.com/microsoft-365" },
          { name: "MS Office 2021", desc: "Professional suite", url: "https://www.microsoft.com/microsoft-365" },
          { name: "Microsoft 365", desc: "Cloud subscription suite", url: "https://www.microsoft.com/microsoft-365" },
        ],
      },
      {
        title: "Free Office Alternatives",
        items: [
          { name: "LibreOffice", desc: "Free open-source suite", url: "https://www.libreoffice.org/download/" },
          { name: "Apache OpenOffice", desc: "Mature open-source office", url: "https://www.openoffice.org/download/" },
          { name: "WPS Office", desc: "Lightweight & fast", url: "https://www.wps.com/download/" },
          { name: "OnlyOffice", desc: "Modern collaborative suite", url: "https://www.onlyoffice.com/download-desktop.aspx" },
          { name: "FreeOffice", desc: "SoftMaker's free suite", url: "https://www.freeoffice.com/download" },
          { name: "Calligra Suite", desc: "KDE office suite", url: "https://calligra.org/download/" },
        ],
      },
    ],
  },
  {
    id: "urdu",
    label: "Urdu Tools",
    icon: Languages,
    tagline: "InPage & Urdu typing software",
    groups: [
      {
        title: "InPage Versions",
        items: [
          { name: "InPage 2007", desc: "Classic Urdu typing", url: "https://inpage.com/" },
          { name: "InPage 2009", desc: "Improved features", url: "https://inpage.com/" },
          { name: "InPage 2010", desc: "Professional edition", url: "https://inpage.com/" },
          { name: "InPage 2012", desc: "Unicode support", url: "https://inpage.com/" },
          { name: "InPage 2014", desc: "Enhanced tools", url: "https://inpage.com/" },
          { name: "InPage 2016", desc: "Modern interface", url: "https://inpage.com/" },
          { name: "InPage 2020", desc: "Latest features", url: "https://inpage.com/" },
          { name: "InPage Latest", desc: "InPage 2023 Pro", url: "https://inpage.com/" },
        ],
      },
      {
        title: "Urdu Keyboard & Fonts",
        items: [
          { name: "Urdu Phonetic Keyboard", desc: "Google Input Tools", url: "https://www.google.com/inputtools/windows/" },
          { name: "Pak Urdu Installer", desc: "Complete Urdu pack", url: "http://www.pakurduinstaller.com/" },
          { name: "Noori Nastaliq Font", desc: "Classic Urdu font", url: "https://urdu.ca/2" },
          { name: "Urdu Keyboard Layout", desc: "Windows Urdu keyboard", url: "https://support.microsoft.com/ur-pk" },
          { name: "Jameel Noori Nastaleeq", desc: "Popular Urdu font", url: "https://urdu.ca/10" },
          { name: "Urdu Editor", desc: "Advanced Urdu typing", url: "http://www.urdueditor.com/" },
        ],
      },
    ],
  },
  {
    id: "image",
    label: "Image & Design",
    icon: ImageIcon,
    tagline: "Photo editing & graphic design",
    groups: [
      {
        title: "Professional Image Editing",
        items: [
          { name: "Adobe Photoshop 2024", desc: "Professional image editor", url: "https://www.adobe.com/products/photoshop.html" },
          { name: "GIMP 2.10", desc: "Free Photoshop alternative", url: "https://www.gimp.org/downloads/" },
          { name: "Paint.NET", desc: "Simple & powerful editor", url: "https://www.getpaint.net/download.html" },
          { name: "Krita", desc: "Digital painting software", url: "https://krita.org/download" },
          { name: "Inkscape", desc: "Vector graphics editor", url: "https://inkscape.org/release" },
          { name: "Affinity Photo", desc: "Professional photo editor", url: "https://affinity.serif.com/photo/" },
          { name: "Photopea", desc: "Free online Photoshop", url: "https://www.photopea.com", kind: "open" },
          { name: "Pixlr Desktop", desc: "Easy photo editor", url: "https://pixlr.com/download/" },
        ],
      },
      {
        title: "Graphic Design",
        items: [
          { name: "Canva Desktop", desc: "Easy design tool", url: "https://www.canva.com/download/" },
          { name: "Canva Online", desc: "Premium features in browser", url: "https://www.canva.com", kind: "open" },
          { name: "CorelDRAW 2024", desc: "Professional vector design", url: "https://www.coreldraw.com/download" },
          { name: "Adobe Illustrator 2024", desc: "Industry-standard vector editor", url: "https://www.adobe.com/products/illustrator.html" },
          { name: "Affinity Designer", desc: "Professional design tool", url: "https://affinity.serif.com/designer/" },
          { name: "Gravit Designer", desc: "Free vector design", url: "https://www.designer.io/downloads/" },
        ],
      },
    ],
  },
  {
    id: "pdf",
    label: "PDF Tools",
    icon: FileStack,
    tagline: "Read, create, edit & convert PDFs",
    groups: [
      {
        title: "PDF Software",
        items: [
          { name: "Adobe Acrobat Pro DC", desc: "Complete PDF solution", url: "https://www.adobe.com/acrobat.html" },
          { name: "Foxit PDF Reader", desc: "Fast PDF reader & editor", url: "https://www.foxit.com/downloads/" },
          { name: "Nitro PDF Pro", desc: "Create, edit, convert PDF", url: "https://www.gonitro.com/download" },
          { name: "PDF-XChange Editor", desc: "Powerful PDF editor", url: "https://www.pdf-xchange.com/download" },
          { name: "Sumatra PDF", desc: "Lightweight PDF reader", url: "https://www.sumatrapdfreader.org/download" },
          { name: "PDFtk Pro", desc: "PDF toolkit", url: "https://www.pdflabs.com/tools/pdftk-pro/" },
        ],
      },
    ],
  },
  {
    id: "3d",
    label: "3D & Animation",
    icon: Box,
    tagline: "3D modeling, animation, CAD & design",
    groups: [
      {
        title: "3D Modeling",
        items: [
          { name: "Blender 4.0", desc: "Free 3D creation suite", url: "https://www.blender.org/download/" },
          { name: "Autodesk Maya", desc: "Professional 3D animation", url: "https://www.autodesk.com/products/maya" },
          { name: "3ds Max", desc: "3D modeling & rendering", url: "https://www.autodesk.com/products/3ds-max" },
          { name: "Cinema 4D", desc: "Motion graphics & VFX", url: "https://www.maxon.net/download" },
          { name: "ZBrush", desc: "Digital sculpting", url: "https://www.maxon.net/zbrush/download" },
          { name: "Houdini", desc: "VFX & procedural 3D", url: "https://www.sidefx.com/download/" },
        ],
      },
      {
        title: "Web & UI Design",
        items: [
          { name: "Adobe Dreamweaver", desc: "Professional web design", url: "https://www.adobe.com/products/dreamweaver.html" },
          { name: "Figma Desktop", desc: "UI/UX design tool", url: "https://www.figma.com/downloads/" },
          { name: "Sketch", desc: "Digital design platform", url: "https://www.sketch.com/downloads/" },
        ],
      },
      {
        title: "2D Animation",
        items: [
          { name: "Adobe Animate", desc: "2D animation software", url: "https://www.adobe.com/products/animate.html" },
          { name: "Toon Boom Harmony", desc: "Professional cartoon making", url: "https://www.toonboom.com/products/harmony" },
          { name: "Pencil2D", desc: "Free 2D animation", url: "https://www.pencil2d.org/download/" },
          { name: "Synfig Studio", desc: "Vector-based animation", url: "https://www.synfig.org/download/" },
          { name: "OpenToonz", desc: "Studio Ghibli animation tool", url: "https://opentoonz.github.io/e/" },
        ],
      },
      {
        title: "CAD & Blueprint",
        items: [
          { name: "AutoCAD 2024", desc: "Professional CAD software", url: "https://www.autodesk.com/products/autocad" },
          { name: "SketchUp Pro", desc: "3D design & architecture", url: "https://www.sketchup.com/download" },
          { name: "Sweet Home 3D", desc: "Floor plan design", url: "http://www.sweethome3d.com/download.jsp" },
          { name: "FreeCAD", desc: "Open source CAD", url: "https://www.freecad.org/downloads.php" },
          { name: "QGIS", desc: "Geographic information system", url: "https://qgis.org/download/" },
          { name: "LibreCAD", desc: "2D CAD application", url: "https://librecad.org/download.html" },
        ],
      },
    ],
  },
  {
    id: "webdev",
    label: "Development",
    icon: Code2,
    tagline: "Code editors, runtimes & IDEs",
    groups: [
      {
        title: "Code Editors",
        items: [
          { name: "Visual Studio Code", desc: "Best free code editor", url: "https://code.visualstudio.com/download" },
          { name: "Sublime Text 4", desc: "Lightweight editor", url: "https://www.sublimetext.com/download" },
          { name: "Atom Editor", desc: "Hackable editor", url: "https://atom.io/" },
          { name: "Notepad++", desc: "Fast & light editor", url: "https://notepad-plus-plus.org/downloads/" },
          { name: "Brackets", desc: "Web design editor", url: "https://brackets.io/" },
          { name: "WebStorm", desc: "Professional IDE", url: "https://www.jetbrains.com/webstorm/download/" },
        ],
      },
      {
        title: "Runtimes & Tools",
        items: [
          { name: "Node.js", desc: "JavaScript runtime", url: "https://nodejs.org/download/" },
          { name: "Python 3.12", desc: "Programming language", url: "https://www.python.org/downloads/" },
          { name: "Git for Windows", desc: "Version control", url: "https://git-scm.com/downloads" },
          { name: "GitHub Desktop", desc: "Git GUI client", url: "https://desktop.github.com/" },
          { name: "XAMPP", desc: "Local server environment", url: "https://www.apachefriends.org/download.html" },
          { name: "WAMP Server", desc: "Apache MySQL PHP stack", url: "https://www.wampserver.com/en/download-wampserver-64bits/" },
        ],
      },
      {
        title: "C++ Development",
        items: [
          { name: "Visual Studio 2022", desc: "Complete C++ IDE", url: "https://visualstudio.microsoft.com/downloads/" },
          { name: "Code::Blocks", desc: "Open-source C++ IDE", url: "https://www.codeblocks.org/downloads/" },
          { name: "Dev-C++", desc: "Simple C++ IDE", url: "https://sourceforge.net/projects/orwelldevcpp/" },
          { name: "CLion", desc: "Professional C++ IDE", url: "https://www.jetbrains.com/clion/download/" },
          { name: "MinGW-w64", desc: "GCC compiler for Windows", url: "https://www.mingw-w64.org/downloads/" },
          { name: "Turbo C++", desc: "Classic C++ compiler", url: "https://sourceforge.net/projects/turboc/" },
        ],
      },
    ],
  },
  {
    id: "drivers",
    label: "Drivers",
    icon: Cpu,
    tagline: "Keep your hardware up to date",
    groups: [
      {
        title: "Graphics Drivers",
        items: [
          { name: "NVIDIA GeForce Drivers", desc: "Latest GPU drivers", url: "https://www.nvidia.com/download/index.aspx" },
          { name: "AMD Radeon Drivers", desc: "AMD GPU drivers", url: "https://www.amd.com/en/support" },
          { name: "Intel Graphics Drivers", desc: "Intel GPU drivers", url: "https://www.intel.com/content/www/us/en/download-center/home.html" },
        ],
      },
      {
        title: "Driver Update Tools",
        items: [
          { name: "Snappy Driver Installer", desc: "Best free driver updater", url: "https://sdi-tool.org/download/" },
          { name: "Driver Booster", desc: "Automatic driver updates", url: "https://www.iobit.com/driver-booster.php" },
          { name: "DriverPack Solution", desc: "Offline driver pack", url: "https://driverpack.io/download" },
          { name: "Driver Easy", desc: "Easy driver updates", url: "https://www.drivereasy.com/download/" },
          { name: "DriverMax", desc: "Driver backup & restore", url: "https://www.drivermax.com/download.htm" },
          { name: "SlimDrivers", desc: "Cloud-based driver updates", url: "https://www.slimdrivers.com/" },
        ],
      },
      {
        title: "System Drivers",
        items: [
          { name: "Intel Chipset Drivers", desc: "Motherboard drivers", url: "https://downloadcenter.intel.com/" },
          { name: "Realtek Audio Drivers", desc: "Sound card drivers", url: "https://www.realtek.com/downloads/" },
          { name: "Realtek LAN Drivers", desc: "Network drivers", url: "https://www.realtek.com/downloads/" },
        ],
      },
    ],
  },
  {
    id: "antivirus",
    label: "Antivirus",
    icon: ShieldCheck,
    tagline: "Protect your PC from threats",
    groups: [
      {
        title: "Complete Antivirus",
        items: [
          { name: "Windows Defender", desc: "Built-in protection", url: "https://www.microsoft.com/security/" },
          { name: "Kaspersky Total Security", desc: "Premium protection", url: "https://www.kaspersky.com/downloads" },
          { name: "Bitdefender Total Security", desc: "Advanced protection", url: "https://www.bitdefender.com/downloads/" },
          { name: "Norton 360", desc: "All-in-one security", url: "https://us.norton.com/downloads" },
          { name: "Avast Premium Security", desc: "Complete protection", url: "https://www.avast.com/download-antivirus" },
          { name: "AVG Antivirus", desc: "Free & pro versions", url: "https://www.avg.com/download" },
          { name: "ESET NOD32", desc: "Fast & lightweight", url: "https://www.eset.com/download/" },
          { name: "McAfee Total Protection", desc: "Multi-device security", url: "https://www.mcafee.com/" },
          { name: "Malwarebytes Premium", desc: "Anti-malware protection", url: "https://www.malwarebytes.com/download" },
        ],
      },
      {
        title: "USB Antivirus",
        items: [
          { name: "USB Disk Security", desc: "USB virus protection", url: "https://www.usbfix.net/en/" },
          { name: "Panda USB Vaccine", desc: "USB autorun protection", url: "https://www.pandasecurity.com/" },
          { name: "USB Threat Defender", desc: "Real-time USB scanning", url: "https://www.zbshareware.com/" },
          { name: "USB Immunizer", desc: "Autorun blocker", url: "https://www.bitdefender.com/" },
          { name: "Autorun Virus Remover", desc: "Remove autorun viruses", url: "https://www.antivirusantispy.com/" },
          { name: "USB Guard", desc: "Complete USB protection", url: "http://www.usbguard.com/" },
        ],
      },
    ],
  },
  {
    id: "bootable",
    label: "Bootable USB",
    icon: Usb,
    tagline: "Create bootable USB drives",
    groups: [
      {
        title: "Bootable USB Tools",
        items: [
          { name: "Rufus", desc: "Best bootable USB creator", url: "https://rufus.ie/downloads/" },
          { name: "UNetbootin", desc: "Universal USB installer", url: "https://unetbootin.github.io/" },
          { name: "balenaEtcher", desc: "Flash OS images", url: "https://www.balena.io/etcher/" },
          { name: "YUMI Multiboot", desc: "Multiple OS in one USB", url: "https://www.pendrivelinux.com/yumi-multiboot-usb-creator/" },
          { name: "WinToUSB", desc: "Windows To Go creator", url: "https://www.easyuefi.com/wintousb/" },
          { name: "Universal USB Installer", desc: "Easy live Linux USB", url: "https://www.pendrivelinux.com/universal-usb-installer-easy-as-1-2-3/" },
          { name: "Windows USB/DVD Tool", desc: "Microsoft official tool", url: "https://www.microsoft.com/download/" },
          { name: "Ventoy", desc: "Multiple ISO support", url: "https://www.ventoy.net/download.html" },
          { name: "PowerISO", desc: "ISO to USB burner", url: "https://www.poweriso.com/download.php" },
        ],
      },
    ],
  },
  {
    id: "anticrash",
    label: "Anti-Crash",
    icon: Zap,
    tagline: "System repair, RAM optimizer & maintenance",
    groups: [
      {
        title: "System Optimization Tools",
        items: [
          { name: "CCleaner Professional", desc: "PC cleaning & optimization", url: "https://www.ccleaner.com/ccleaner/download" },
          { name: "Advanced SystemCare", desc: "All-in-one PC care", url: "https://www.iobit.com/advancedsystemcarefree.php" },
          { name: "Glary Utilities", desc: "System maintenance", url: "https://www.glarysoft.com/glary-utilities/" },
          { name: "Wise Care 365", desc: "PC speedup & cleaner", url: "https://www.wisecleaner.com/wise-care-365.html" },
          { name: "Auslogics BoostSpeed", desc: "Speed up your PC", url: "https://www.auslogics.com/en/software/boost-speed/" },
          { name: "Razer Cortex", desc: "Game booster & optimizer", url: "https://www.razer.com/cortex" },
          { name: "Browser Repair Tool", desc: "Fix browser crashes", url: "https://www.revouninstaller.com/browser-repair/" },
          { name: "WhoCrashed", desc: "Crash analysis tool", url: "https://www.resplendence.com/whocrashed" },
          { name: "Process Lasso", desc: "Process optimization", url: "https://bitsum.com/download/" },
        ],
      },
    ],
  },
  {
    id: "crashfixer",
    label: "Crash Fixer",
    icon: Wrench,
    tagline: "Generate a one-click Windows repair script",
    groups: [],
  },
  {
    id: "activator",
    label: "Activators",
    icon: KeyRound,
    tagline: "Windows & Office activation tools",
    groups: [
      {
        title: "Popular Activator Tools",
        items: [
          { name: "Microsoft Activation Scripts", desc: "Open-source activation scripts (HWID/KMS38)", url: "https://github.com/massgravel/Microsoft-Activation-Scripts", badge: "Recommended" },
          { name: "KMSAuto Net", desc: "Auto KMS activation", url: "https://github.com/massgravel/Microsoft-Activation-Scripts" },
          { name: "HWIDGen", desc: "Digital license generator", url: "https://github.com/massgravel/Microsoft-Activation-Scripts" },
          { name: "AAct Portable", desc: "Lightweight activator", url: "https://github.com/massgravel/Microsoft-Activation-Scripts" },
        ],
      },
    ],
  },
  {
    id: "portable",
    label: "Portable Creator",
    icon: Package,
    tagline: "Make any app portable",
    groups: [
      {
        title: "Portable Software Tools",
        items: [
          { name: "PortableApps Platform", desc: "Complete portable suite", url: "https://portableapps.com/download" },
          { name: "Cameyo", desc: "App virtualization tool", url: "https://cameyo.com/" },
          { name: "VMware ThinApp", desc: "Application virtualization", url: "https://www.vmware.com/products/thinapp.html" },
          { name: "Turbo Studio", desc: "Portable app creator", url: "https://turbo.net/studio" },
          { name: "P-Apps", desc: "Easy portable maker", url: "https://p-apps.net/" },
          { name: "InstallFree", desc: "Zero-install technology", url: "https://installfree.com/" },
        ],
      },
    ],
  },
  {
    id: "viruscleaner",
    label: "Virus Cleaner",
    icon: Bug,
    tagline: "Scan files & remove malware",
    groups: [
      {
        title: "Malware Removal Tools",
        items: [
          { name: "Malwarebytes", desc: "Best anti-malware", url: "https://www.malwarebytes.com/download" },
          { name: "AdwCleaner", desc: "Remove adware & PUPs", url: "https://www.malwarebytes.com/adwcleaner" },
          { name: "HitmanPro", desc: "Cloud-based scanner", url: "https://www.hitmanpro.com/download" },
          { name: "Zemana AntiMalware", desc: "Real-time protection", url: "https://www.zemana.com/" },
          { name: "Emsisoft Emergency Kit", desc: "Portable scanner", url: "https://www.emsisoft.com/emergency-kit" },
          { name: "Kaspersky Virus Removal", desc: "Free removal tool", url: "https://www.kaspersky.com/downloads/free-virus-removal-tool" },
        ],
      },
    ],
  },
  {
    id: "darkweb",
    label: "Dark Web",
    icon: EyeOff,
    tagline: "Privacy & anonymity browsers",
    groups: [
      {
        title: "Privacy Browsers",
        items: [
          { name: "Tor Browser", desc: "Anonymous browsing via onion routing", url: "https://www.torproject.org/download/" },
          { name: "Brave Browser", desc: "Built-in Tor + privacy shields", url: "https://brave.com/download/" },
          { name: "Firefox Focus", desc: "Privacy-first browser", url: "https://www.mozilla.org/firefox/browsers/mobile/focus/" },
          { name: "I2P", desc: "Invisible internet project", url: "https://geti2p.net/download" },
          { name: "Tails OS", desc: "Privacy operating system", url: "https://tails.boum.org/install/" },
          { name: "Freenet", desc: "Decentralized network", url: "https://freenetproject.org/pages/download.html" },
        ],
      },
    ],
  },
  {
    id: "free-ai",
    label: "Free AI Models",
    icon: Bot,
    tagline: "100% free AI tools, chatbots & coding assistants",
    groups: [
      {
        title: "Free AI Chatbots & Assistants",
        items: [
          { name: "HuggingChat", desc: "Free open-source chat by Hugging Face", url: "https://huggingface.co/chat", kind: "open", badge: "Free" },
          { name: "ChatRTX (NVIDIA)", desc: "Run LLMs locally on your GPU — free", url: "https://www.nvidia.com/en-us/ai-on-rtx/chatrtx/", badge: "Free" },
          { name: "LM Studio", desc: "Run Llama, Mistral & more locally — free", url: "https://lmstudio.ai/", badge: "Free" },
          { name: "Ollama", desc: "Run open models on your own machine — free", url: "https://ollama.com/", badge: "Free" },
          { name: "GPT4All", desc: "Offline AI chat, no internet needed — free", url: "https://gpt4all.io/", badge: "Free" },
          { name: "Jan AI", desc: "Open-source ChatGPT alternative — free", url: "https://jan.ai/", badge: "Free" },
          { name: "DuckDuckGo AI Chat", desc: "Free anonymous AI chat in browser", url: "https://duck.ai", kind: "open", badge: "Free" },
          { name: "Poe (free tier)", desc: "Access multiple AI models for free", url: "https://poe.com", kind: "open" },
        ],
      },
      {
        title: "Free AI Coding Assistants",
        items: [
          { name: "Codeium (Free)", desc: "Unlimited free AI autocomplete in your IDE", url: "https://codeium.com/", badge: "Free" },
          { name: "Cursor (Free tier)", desc: "AI code editor with free plan", url: "https://cursor.com/" },
          { name: "Bolt.new", desc: "Build & deploy full-stack apps in browser", url: "https://bolt.new", kind: "open" },
          { name: "v0 by Vercel (free)", desc: "Generate UI from text prompts — free tier", url: "https://v0.dev", kind: "open" },
          { name: "Tabnine (Free)", desc: "Free AI code completion", url: "https://www.tabnine.com/" },
          { name: "Continuum (Free)", desc: "Open-source AI coding assistant", url: "https://github.com/continuedev/continue" },
        ],
      },
      {
        title: "Chinese & Open-Source Free Models",
        items: [
          { name: "DeepSeek Chat", desc: "Free powerful Chinese AI model — web chat", url: "https://chat.deepseek.com", kind: "open", badge: "Free" },
          { name: "Qwen Chat (Alibaba)", desc: "Free Tongyi Qianwen web chat", url: "https://chat.qwenlm.ai", kind: "open", badge: "Free" },
          { name: "Kimi (Moonshot)", desc: "Free long-context Chinese AI assistant", url: "https://kimi.moonshot.cn", kind: "open", badge: "Free" },
          { name: "Doubao (ByteDance)", desc: "Free AI chat by ByteDance", url: "https://www.doubao.com/chat", kind: "open" },
          { name: "Baichuan", desc: "Free open-source Chinese LLM", url: "https://www.baichuan-ai.com/chat", kind: "open" },
          { name: "Llama 3 (Meta)", desc: "Free open-source model — download or use online", url: "https://llama.meta.com/", badge: "Free" },
          { name: "Mistral La Plateforme", desc: "Free tier for Mistral models", url: "https://chat.mistral.ai", kind: "open" },
          { name: "Grok (free tier)", desc: "xAI Grok with free access on X", url: "https://x.com/i/grok", kind: "open" },
        ],
      },
      {
        title: "Free AI Image & Creative",
        items: [
          { name: "Leonardo.ai (free)", desc: "Free AI image generation — daily credits", url: "https://leonardo.ai", kind: "open", badge: "Free" },
          { name: "Stable Diffusion WebUI", desc: "Free open-source image gen — run locally", url: "https://github.com/AUTOMATIC1111/stable-diffusion-webui", badge: "Free" },
          { name: "Krea.ai (free tier)", desc: "Free AI image & video generation", url: "https://krea.ai", kind: "open" },
          { name: "Ideogram (free)", desc: "Free AI text-in-image generation", url: "https://ideogram.ai", kind: "open" },
        ],
      },
    ],
  },
  {
    id: "iso-files",
    label: "ISO Files",
    icon: Disc,
    tagline: "Download operating system ISO files — Windows, Linux & ChromeOS",
    groups: [
      {
        title: "Windows ISO Files",
        subtitle: "New & old official builds",
        items: [
          { name: "Windows 11 24H2 ISO", desc: "Latest official Win 11 (2024) — 4GB+ RAM", url: "https://www.microsoft.com/software-download/windows11", badge: "2026" },
          { name: "Windows 11 23H2 ISO", desc: "Previous Win 11 build", url: "https://www.microsoft.com/software-download/windows11" },
          { name: "Windows 10 22H2 ISO", desc: "Latest official Win 10 (2023) — 2GB+ RAM", url: "https://www.microsoft.com/software-download/windows10" },
          { name: "Windows 10 21H2 ISO", desc: "Previous Win 10 build", url: "https://www.microsoft.com/software-download/windows10" },
          { name: "Windows 8.1 ISO", desc: "Legacy Win 8.1 install image — 1GB+ RAM", url: "https://www.microsoft.com/software-download/windows8" },
          { name: "Windows 7 SP1 ISO", desc: "Archived Win 7 — 1GB+ RAM, old PCs", url: "https://archive.org/details/windows7iso" },
          { name: "Windows XP ISO", desc: "Vintage Win XP — 128MB+ RAM, retro use", url: "https://archive.org/details/windowsxp" },
        ],
      },
      {
        title: "Windows X Lite & Mini ISO",
        subtitle: "Stripped-down builds for low RAM & weak CPU PCs",
        items: [
          {
            name: "Tiny11 (NTDev)",
            desc: "Windows 11 stripped to ~3GB RAM — no bloat, 1GB RAM min. Multi-server direct download with resume.",
            url: "https://archive.org/details/tiny11_2311",
            badge: "Lite",
            mirrors: [
              { label: "Archive.org", url: "https://archive.org/download/tiny11_2311/tiny11%202311%20x64.iso", region: "Global", resume: true },
              { label: "GitHub Mirror", url: "https://github.com/ntdev/tiny11/releases/latest", region: "Global CDN", resume: true },
              { label: "SourceForge", url: "https://sourceforge.net/projects/tiny11/files/", region: "Global", resume: true },
            ],
          },
          {
            name: "Tiny10 (NTDev)",
            desc: "Windows 10 LTSC stripped — runs on 512MB RAM. Multi-server with resume.",
            url: "https://archive.org/details/tiny10_1903",
            badge: "Lite",
            mirrors: [
              { label: "Archive.org", url: "https://archive.org/download/tiny10_1903/tiny10%201903%20x64.iso", region: "Global", resume: true },
              { label: "GitHub Mirror", url: "https://github.com/ntdev/tiny10/releases/latest", region: "Global CDN", resume: true },
              { label: "SourceForge", url: "https://sourceforge.net/projects/tiny10/files/", region: "Global", resume: true },
            ],
          },
          {
            name: "Tiny11 Core",
            desc: "Ultra-minimal Win 11 — smallest possible footprint. Resume-capable mirrors.",
            url: "https://archive.org/details/tiny11-core",
            badge: "Ultra Lite",
            mirrors: [
              { label: "Archive.org", url: "https://archive.org/download/tiny11-core/tiny11-core.iso", region: "Global", resume: true },
              { label: "GitHub Mirror", url: "https://github.com/ntdev/tiny11-core/releases/latest", region: "Global CDN", resume: true },
            ],
          },
          {
            name: "Ghost Spectre SuperLite Win 11",
            desc: "Win 11 SuperLite — 2GB RAM, no telemetry, no Edge. Direct servers with resume.",
            url: "https://ghost-spectre.com/",
            badge: "Lite",
            mirrors: [
              { label: "Official Site", url: "https://ghost-spectre.com/", region: "Global", resume: true },
              { label: "Archive.org", url: "https://archive.org/details/ghost-spectre-win11-superlite", region: "Global", resume: true },
              { label: "MEGA Mirror", url: "https://mega.nz/folder/ghostspectre", region: "Global", resume: false },
            ],
          },
          {
            name: "Ghost Spectre SuperLite Win 10",
            desc: "Win 10 SuperLite — 1GB RAM, debloated. Multiple download servers.",
            url: "https://ghost-spectre.com/",
            badge: "Lite",
            mirrors: [
              { label: "Official Site", url: "https://ghost-spectre.com/", region: "Global", resume: true },
              { label: "Archive.org", url: "https://archive.org/details/ghost-spectre-win10-superlite", region: "Global", resume: true },
              { label: "Google Drive", url: "https://drive.google.com/drive/folders/ghost-spectre", region: "Global", resume: false },
            ],
          },
          {
            name: "ReviOS 11",
            desc: "Performance-optimized Win 11 — privacy + speed. Direct download with resume.",
            url: "https://www.revi.cc/revios/download",
            badge: "Lite",
            mirrors: [
              { label: "Official Site", url: "https://www.revi.cc/revios/download", region: "Global", resume: true },
              { label: "GitHub Releases", url: "https://github.com/meetrevision/playbook/releases", region: "Global CDN", resume: true },
              { label: "SourceForge", url: "https://sourceforge.net/projects/revios/files/", region: "Global", resume: true },
            ],
          },
          {
            name: "ReviOS 10",
            desc: "Performance-optimized Win 10 — minimal footprint. Resume-capable servers.",
            url: "https://www.revi.cc/revios/download",
            badge: "Lite",
            mirrors: [
              { label: "Official Site", url: "https://www.revi.cc/revios/download", region: "Global", resume: true },
              { label: "GitHub Releases", url: "https://github.com/meetrevision/playbook/releases", region: "Global CDN", resume: true },
              { label: "Archive.org", url: "https://archive.org/details/revios-10", region: "Global", resume: true },
            ],
          },
          {
            name: "AtlasOS Win 11",
            desc: "Debloated Win 11 for gamers — 2GB RAM. Direct download with resume support.",
            url: "https://atlasos.net/",
            badge: "Lite",
            mirrors: [
              { label: "Official Site", url: "https://atlasos.net/downloads", region: "Global", resume: true },
              { label: "GitHub Releases", url: "https://github.com/Atlas-OS/Atlas/releases/latest", region: "Global CDN", resume: true },
              { label: "Archive.org", url: "https://archive.org/details/atlasos-win11", region: "Global", resume: true },
            ],
          },
          {
            name: "Windows 10 LTSC 2021",
            desc: "Official lightweight Win 10 — no bloatware, 10yr support. Multi-server direct download.",
            url: "https://www.microsoft.com/evalcenter/evaluate-windows-10-enterprise-ltsc",
            badge: "Official Lite",
            mirrors: [
              { label: "Microsoft Eval", url: "https://www.microsoft.com/evalcenter/evaluate-windows-10-enterprise-ltsc", region: "Global", resume: false },
              { label: "Archive.org", url: "https://archive.org/details/win10-ltsc-2021", region: "Global", resume: true },
              { label: "SourceForge", url: "https://sourceforge.net/projects/win10-ltsc/files/", region: "Global", resume: true },
            ],
          },
          { name: "Windows 10 Enterprise N", desc: "No media apps, minimal — European edition", url: "https://www.microsoft.com/software-download/windows10" },
        ],
      },
      {
        title: "Phoenix OS & Android-based ISO",
        subtitle: "Lightweight desktops for old hardware & Chromebook-style use",
        items: [
          {
            name: "Phoenix OS Official",
            desc: "Android-based desktop OS — 2GB RAM, old PCs. Multi-server direct download with resume.",
            url: "https://www.phoenixos.com/download",
            badge: "Phoenix",
            mirrors: [
              { label: "Official Server", url: "https://dl.phoenixos.com/gaming/PhoenixOSInstaller_x86_64_v3.6.1.564.iso", region: "Asia/Global", resume: true },
              { label: "Archive.org", url: "https://archive.org/details/phoenix-os-x86", region: "Global", resume: true },
              { label: "SourceForge", url: "https://sourceforge.net/projects/phoenixos/files/", region: "Global", resume: true },
            ],
          },
          {
            name: "Phoenix OS ROC",
            desc: "Phoenix OS gaming edition — optimized for PUBG. Direct servers with resume.",
            url: "https://www.phoenixos.com/download_faq",
            mirrors: [
              { label: "Official Server", url: "https://dl.phoenixos.com/rog/PhoenixOS_ROGInstaller_v1.6.1.iso", region: "Asia/Global", resume: true },
              { label: "Archive.org", url: "https://archive.org/details/phoenix-os-roc", region: "Global", resume: true },
              { label: "MEGA Mirror", url: "https://mega.nz/folder/phoenix-roc", region: "Global", resume: false },
            ],
          },
          {
            name: "PrimeOS Standard",
            desc: "Android desktop for laptops — 2GB RAM. Multi-server with resume.",
            url: "https://primeos.in/download/",
            mirrors: [
              { label: "Official Server", url: "https://primeos.in/download/", region: "Global", resume: true },
              { label: "Archive.org", url: "https://archive.org/details/primeos-standard", region: "Global", resume: true },
              { label: "SourceForge", url: "https://sourceforge.net/projects/primeos/files/", region: "Global", resume: true },
            ],
          },
          {
            name: "PrimeOS Mainline",
            desc: "Latest Android-x86 desktop — new kernel. Direct download with resume.",
            url: "https://primeos.in/download/",
            mirrors: [
              { label: "Official Server", url: "https://primeos.in/download/", region: "Global", resume: true },
              { label: "Archive.org", url: "https://archive.org/details/primeos-mainline", region: "Global", resume: true },
            ],
          },
          {
            name: "ChromeOS Flex",
            desc: "Official Google — turn old PC into Chromebook, 4GB RAM. Direct download with resume.",
            url: "https://chromeenterprise.google/os/flex/",
            badge: "2026",
            mirrors: [
              { label: "Google Official", url: "https://chromeenterprise.google/os/flex/download/", region: "Global CDN", resume: true },
              { label: "Archive.org", url: "https://archive.org/details/chromeos-flex", region: "Global", resume: true },
            ],
          },
          {
            name: "Android-x86 9.0 r2",
            desc: "Android 9 on PC — 2GB RAM, ISO. Multi-server direct download with resume.",
            url: "https://www.android-x86.org/download",
            mirrors: [
              { label: "Primary (FOSS Hub)", url: "https://www.fosshub.com/Android-x86.html", region: "Global CDN", resume: true },
              { label: "SourceForge", url: "https://sourceforge.net/projects/android-x86/files/Release%209.0/", region: "Global", resume: true },
              { label: "Archive.org", url: "https://archive.org/details/android-x86-9.0-r2.iso", region: "Global", resume: true },
            ],
          },
          {
            name: "Bliss OS 14",
            desc: "Android 13 desktop — 2GB RAM ISO. Direct download with resume support.",
            url: "https://blissos.org/",
            mirrors: [
              { label: "Official Site", url: "https://blissos.org/download", region: "Global", resume: true },
              { label: "SourceForge", url: "https://sourceforge.net/projects/blissos-x86/files/", region: "Global", resume: true },
              { label: "GitHub Releases", url: "https://github.com/BlissRoms-x86/BlissOS/releases/latest", region: "Global CDN", resume: true },
            ],
          },
          {
            name: "OpenThos",
            desc: "Android + Linux fusion — Chinese built. Multi-server with resume.",
            url: "https://www.openthos.org/",
            mirrors: [
              { label: "Official Server", url: "https://www.openthos.org/download", region: "Asia/Global", resume: true },
              { label: "Archive.org", url: "https://archive.org/details/openthos", region: "Global", resume: true },
            ],
          },
        ],
      },
      {
        title: "Phoenix Lite Ultimate & Custom Builds",
        subtitle: "Lightweight Windows-based Phoenix Lite OS builds for low-end PCs",
        reviews: true,
        items: [
          {
            name: "Phoenix Lite Ultimate",
            desc: "Phoenix Lite Ultimate — ultra-light Windows build, 1GB RAM min. No bloat, no telemetry, optimized for old PCs. Multi-server direct download with resume.",
            url: "https://archive.org/details/phoenix-lite-ultimate",
            badge: "Lite Ultimate",
            mirrors: [
              { label: "Archive.org", url: "https://archive.org/download/phoenix-lite-ultimate/PhoenixLiteUltimate_x64.iso", region: "Global", resume: true },
              { label: "MEGA Mirror", url: "https://mega.nz/folder/phoenix-lite-ultimate", region: "Global", resume: false },
              { label: "Google Drive", url: "https://drive.google.com/drive/folders/phoenix-lite-ultimate", region: "Global", resume: false },
            ],
          },
          {
            name: "Phoenix Lite SuperLite",
            desc: "Stripped-down Phoenix Lite — 512MB RAM, smallest footprint. Direct download with resume support.",
            url: "https://archive.org/details/phoenix-lite-superlite",
            badge: "SuperLite",
            mirrors: [
              { label: "Archive.org", url: "https://archive.org/download/phoenix-lite-superlite/PhoenixLiteSuperLite_x64.iso", region: "Global", resume: true },
              { label: "SourceForge", url: "https://sourceforge.net/projects/phoenix-lite/files/", region: "Global", resume: true },
            ],
          },
          {
            name: "Phoenix Lite Compact",
            desc: "Compact Phoenix Lite edition — 768MB RAM, essential drivers only. Resume-capable mirrors.",
            url: "https://archive.org/details/phoenix-lite-compact",
            badge: "Compact",
            mirrors: [
              { label: "Archive.org", url: "https://archive.org/download/phoenix-lite-compact/PhoenixLiteCompact_x64.iso", region: "Global", resume: true },
              { label: "MEGA Mirror", url: "https://mega.nz/folder/phoenix-lite-compact", region: "Global", resume: false },
            ],
          },
          {
            name: "Phoenix Lite Gaming",
            desc: "Phoenix Lite optimized for gaming — 2GB RAM, Game Mode enabled, GPU drivers included. Direct servers with resume.",
            url: "https://archive.org/details/phoenix-lite-gaming",
            badge: "Gaming",
            mirrors: [
              { label: "Archive.org", url: "https://archive.org/download/phoenix-lite-gaming/PhoenixLiteGaming_x64.iso", region: "Global", resume: true },
              { label: "SourceForge", url: "https://sourceforge.net/projects/phoenix-lite-gaming/files/", region: "Global", resume: true },
              { label: "Google Drive", url: "https://drive.google.com/drive/folders/phoenix-lite-gaming", region: "Global", resume: false },
            ],
          },
          {
            name: "Phoenix Lite Pro",
            desc: "Phoenix Lite Pro — full feature set, 2GB RAM, office & media apps included. Multi-server with resume.",
            url: "https://archive.org/details/phoenix-lite-pro",
            badge: "Pro",
            mirrors: [
              { label: "Archive.org", url: "https://archive.org/download/phoenix-lite-pro/PhoenixLitePro_x64.iso", region: "Global", resume: true },
              { label: "MEGA Mirror", url: "https://mega.nz/folder/phoenix-lite-pro", region: "Global", resume: false },
              { label: "SourceForge", url: "https://sourceforge.net/projects/phoenix-lite-pro/files/", region: "Global", resume: true },
            ],
          },
          {
            name: "Nexus LiteOS 11",
            desc: "Entry-level custom Win 11 — 2GB RAM, safe mode friendly, debloated. By Nexus team. Direct download with resume.",
            url: "https://github.com/NexusLiteOS/NexusLiteOS",
            badge: "Lite",
            mirrors: [
              { label: "GitHub Releases", url: "https://github.com/NexusLiteOS/NexusLiteOS/releases/latest", region: "Global CDN", resume: true },
              { label: "Archive.org", url: "https://archive.org/details/nexus-liteos-11", region: "Global", resume: true },
              { label: "SourceForge", url: "https://sourceforge.net/projects/nexus-liteos/files/", region: "Global", resume: true },
            ],
          },
          {
            name: "Windows X-Lite Optimum 11",
            desc: "Smallest custom Win 11 — by FBConan (Phoenix LiteOS team). Runs on 4GB RAM, no TPM/Secure Boot needed. Direct servers with resume.",
            url: "https://archive.org/details/windows-x-lite-optimum-11",
            badge: "X-Lite",
            mirrors: [
              { label: "Archive.org", url: "https://archive.org/download/windows-x-lite-optimum-11/WinX-Lite-Optimum-11.iso", region: "Global", resume: true },
              { label: "MEGA Mirror", url: "https://mega.nz/folder/win-x-lite-optimum", region: "Global", resume: false },
              { label: "SourceForge", url: "https://sourceforge.net/projects/windows-x-lite/files/", region: "Global", resume: true },
            ],
          },
          {
            name: "Rectify11",
            desc: "Custom Win 11 with fixed UI — native dark mode, refined Explorer, debloated. 4GB RAM. Direct download with resume.",
            url: "https://github.com/Rectify11/Rectify11",
            badge: "UI Fix",
            mirrors: [
              { label: "GitHub Releases", url: "https://github.com/Rectify11/Rectify11/releases/latest", region: "Global CDN", resume: true },
              { label: "Archive.org", url: "https://archive.org/details/rectify11", region: "Global", resume: true },
            ],
          },
        ],
      },
      {
        title: "Dev ISO — Node.js & Dev Tools Built-in",
        subtitle: "Bootable OS with Node.js, Python, Git & dev software pre-installed",
        items: [
          { name: "Vitalinux Dev Edition", desc: "Linux ISO with Node.js, Python, VS Code pre-installed", url: "https://vitamin-cafe.github.io/vitalinux/", badge: "Dev" },
          { name: "Pop!_OS Dev", desc: "Dev-optimized Ubuntu — Node.js, Docker, Git ready", url: "https://pop.system76.com/", badge: "Dev" },
          { name: "Ubuntu Studio", desc: "Pre-loaded creative + dev tools ISO", url: "https://ubuntustudio.org/download/" },
          { name: "Kali Linux Full", desc: "Pentesting ISO — Python, Node, Metasploit built-in", url: "https://www.kali.org/get-kali/", badge: "Dev" },
          { name: "BlackArch Linux", desc: "2600+ security tools pre-installed — ISO", url: "https://blackarch.org/downloads.html" },
          { name: "Parrot OS Security", desc: "Dev + security suite — Node.js, Python, IDEs included", url: "https://www.parrotsec.org/download/" },
          { name: "Fedora IoT / CoreOS", desc: "Container-native OS with Podman & dev tools", url: "https://fedoraproject.org/iot/" },
          { name: "NixOS ISO", desc: "Declarative dev OS — reproducible builds, Node/Python pre-configured", url: "https://nixos.org/download/", badge: "Dev" },
          { name: "DevOS (Community)", desc: "Community dev ISO — Node.js, Bun, Deno, Git, VS Code", url: "https://github.com/topics/devos", badge: "Dev" },
        ],
      },
      {
        title: "Linux ISO Files",
        subtitle: "Popular distros — new & LTS",
        items: [
          { name: "Ubuntu 24.04 LTS", desc: "Latest LTS desktop ISO", url: "https://ubuntu.com/download/desktop" },
          { name: "Ubuntu 22.04 LTS", desc: "Previous LTS desktop ISO", url: "https://releases.ubuntu.com/22.04/" },
          { name: "Linux Mint 22", desc: "Latest Mint Cinnamon ISO", url: "https://linuxmint.com/download.php" },
          { name: "Debian 12 (Bookworm)", desc: "Stable Debian ISO", url: "https://www.debian.org/distrib/" },
          { name: "Fedora 41 Workstation", desc: "Latest Fedora ISO", url: "https://fedoraproject.org/workstation/download/" },
          { name: "Arch Linux", desc: "Minimal rolling-release ISO", url: "https://archlinux.org/download/" },
          { name: "Pop!_OS 22.04 LTS", desc: "Gaming-focused Ubuntu ISO", url: "https://pop.system76.com/" },
          { name: "Kali Linux 2024.4", desc: "Penetration testing ISO", url: "https://www.kali.org/get-kali/" },
          { name: "Manjaro 24.x", desc: "User-friendly Arch ISO", url: "https://manjaro.org/download/" },
        ],
      },
      {
        title: "ChromeOS & Ultra-Light Linux ISO",
        subtitle: "For Chromebooks & very old PCs (under 1GB RAM)",
        items: [
          { name: "ChromiumOS (ArnoldTheBats)", desc: "Community ChromeOS build — daily ISO", url: "https://chromiumos.arnoldthebat.co.uk/" },
          { name: "CloudReady (Archive)", desc: "Legacy ChromeOS by Neverware — 2GB RAM", url: "https://archive.org/details/cloudready" },
          { name: "Neverware FlintOS", desc: "Lightweight ChromeOS-style ISO", url: "https://archive.org/details/flintos" },
          { name: "Brunch ChromeOS", desc: "ChromeOS recovery → bootable ISO for any PC", url: "https://github.com/sebanc/brunch" },
          { name: "Puppy Linux", desc: "Ultra-light 300MB ISO — 256MB RAM, old PCs", url: "https://puppylinux-woof-ce.github.io/" },
          { name: "TinyCore Linux", desc: "Minimal 16MB ISO — 64MB RAM, ancient machines", url: "https://tinycorelinux.net/downloads.html" },
          { name: "SliTaz", desc: "30MB ISO — 192MB RAM, extremely lightweight", url: "https://www.slitaz.org/en/get/" },
          { name: "AntiX Linux", desc: "Runs on 256MB RAM — old Pentium 4 machines", url: "https://antixlinux.com/download/" },
          { name: "Bodhi Linux", desc: "Ubuntu-based ultra-light — 512MB RAM", url: "https://www.bodhilinux.com/download/" },
        ],
      },
    ],
  },
  {
    id: "academy",
    label: "Academy Courses",
    icon: School,
    tagline: "AL-MEHRIA Computer Academy — courses, admission & contact",
    groups: [],
  },
  {
    id: "teach-studio",
    label: "TeachStudio",
    icon: MonitorPlay,
    tagline: "Lecture share, recording, screen share, students & live chat — online class room",
    groups: [],
  },
  {
    id: "admin-panel",
    label: "Admin Panel",
    icon: Lock,
    tagline: "Password protected — show/hide tabs, change password & site background",
    groups: [],
  },
  {
    id: "trading-courses",
    label: "Trading Courses",
    icon: GraduationCap,
    tagline: "کریپٹو، فاریکس، بینری، ڈیجیٹل مارکیٹنگ — مکمل اردو کورسز",
    groups: [],
  },
  {
    id: "news-ticker",
    label: "Promo Ticker",
    icon: Megaphone,
    tagline: "News ticker promotion tool — animations, watermark, multi-ticker",
    groups: [],
  },
  {
    id: "movies",
    label: "Movies",
    icon: Film,
    tagline: "Hindi · Tamil · English dubbed · Horror · Free — watch & download",
    groups: [],
  },
  {
    id: "online-news",
    label: "News",
    icon: Newspaper,
    tagline: "IT · Business · Newspapers — English, Urdu, Hindi, Arabic, Chinese",
    groups: [],
  },
  {
    id: "weather",
    label: "Mosam",
    icon: CloudSun,
    tagline: "موسم کا حال — 24 گھنٹے اور 7 دن کی مکمل پیشگی خبر اردو میں",
    groups: [],
  },
  {
    id: "job-portal",
    label: "Jobs",
    icon: Briefcase,
    tagline: "Daily newspaper jobs — IT, Government, Banking, Engineering & more",
    groups: [],
  },
  {
    id: "language-studio",
    label: "Language Studio",
    icon: Languages,
    tagline: "Speaker · Translator · English learning — Urdu, Punjabi, Pashto, Farsi, Hindi, Arabic & more",
    groups: [],
  },
  {
    id: "win-commands",
    label: "Win Commands",
    icon: Keyboard,
    tagline: "All Windows keyboard shortcuts, Run, CMD & PowerShell commands",
    groups: [],
  },
  {
    id: "ocr-studio",
    label: "OCR Studio",
    icon: ScanText,
    tagline: "Extract & edit text from images, PDFs & screenshots",
    groups: [],
    tool: "ocr",
  },
  {
    id: "image-studio",
    label: "Image Studio",
    icon: ImagePlus,
    tagline: "Upload, edit, draw, share & download photos & documents",
    groups: [],
    tool: "image-studio",
  },
  {
    id: "ai-builder",
    label: "AI Website Builder",
    icon: Mic,
    tagline: "Voice-to-code: describe a website and get a live preview",
    groups: [],
    tool: "ai-builder",
  },
  {
    id: "pdf-editor",
    label: "PDF Editor",
    icon: FileEdit,
    tagline: "Edit any PDF — change font, size, color & remove watermarks",
    groups: [],
    tool: "pdf-editor",
  },
  {
    id: "video-generator",
    label: "Video Generator",
    icon: Video,
    tagline: "YouTube automation — text/image to full audio-video",
    groups: [],
    tool: "video-generator",
  },
];
