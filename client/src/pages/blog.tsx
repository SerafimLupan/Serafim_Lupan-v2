import { Navbar } from "@/components/Navbar";
import { MatrixBackground } from "@/components/MatrixBackground";
import { SectionHeading } from "@/components/SectionHeading";
import { Card } from "@/components/Card";
import { GlitchText } from "@/components/GlitchText";
import { motion } from "framer-motion";
import {
  Calendar,
  BookOpen,
  ChevronLeft,
  Search,
  Filter,
  RotateCcw,
  Clock,
  Tag,
  X,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Copy, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const CodeBlock = ({ children }: any) => {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    const text = children.props.children;
    const textToCopy = Array.isArray(text) ? text.join("") : text;

    await navigator.clipboard.writeText(textToCopy);

    setCopied(true);
    toast({
      title: "DATA_EXTRACTED",
      description: "Code snippet copied to clipboard.",
      className: "bg-black border-primary text-primary font-mono",
    });

    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group">
      <button
        onClick={handleCopy}
        className="absolute right-4 top-4 p-2 bg-black/60 border border-primary/30 text-primary opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-primary hover:text-black z-10"
        title="Copy Code"
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
      </button>
      {children}
    </div>
  );
};

export type BlogCategory =
  | "CTF & Competitions"
  | "Networking & Forensics"
  | "Tools & Resources"
  | "Learning Journey"
  | "Linux & Pentesting"
  | "Web Security & Development";

const CATEGORIES: BlogCategory[] = [
  "CTF & Competitions",
  "Networking & Forensics",
  "Tools & Resources",
  "Learning Journey",
  "Linux & Pentesting",
  "Web Security & Development",
];

interface BlogPost {
  id: string;
  title: string;
  date: string;
  category: BlogCategory;
  summary: string;
  content: string;
}

/*
Structure

  {
    id: "",
    title: "",
    date: "",
    category: "",
    summary: "",
    content: ``
  },
*/

const BLOG_POSTS: BlogPost[] = [
  {
    id: "17",
    title: "SecurITy Challenge - VianuCTF 2026 Qualifiers: #72 Overall with 12/21 Solves",
    date: "2026-12-13 11:45 PM",
    category: "CTF & Competitions",
    summary: "Competed as Tirasp0l in SecurITy Challenge - VianuCTF 2026 Qualifiers (Dec 12-13, 2026), placing #72 overall in Juniors (under 19) with 1180 points, 12/21 challenges solved across Reverse Engineering, Forensics, Crypto, Web, OSINT, and Misc, and 15% accuracy.",
    content: `
# SecurITy Challenge - VianuCTF 2026 Qualifiers: #72 Overall with 12/21 Solves

Competed under the handle **Tirasp0l** in **SecurITy Challenge - VianuCTF 2026 Qualifiers** (held December 12–13, 2026, from Saturday 10:00 AM to Sunday 1:00 PM), finishing **#72 overall** out of 469 participants (282 with a positive score) in the **Juniors (under 19)** category with **1180 points**, **12 / 21 tasks solved**, **15% accuracy**, and weight **35.592**.

---

## Event Overview and Leaderboard Snapshot

Organized by the \"Tudor Vianu\" National College of Computer Science in Bucharest and the Vianu Cybersecurity Club under the UNbreakable Romania umbrella, the Jeopardy-style qualifiers featured 21 tasks across 7 categories, with the top 30 players per category qualifying for the finals.

* **My Result:** Rank #72, 1180 points, 12/21 tasks solved, 15% accuracy, 35.592 weight, Juniors (under 19)
* **Event Scale:** 469 total participants, 282 with positive score, 21 tasks, 7 categories
* **Most Popular Category:** Reverse Engineering (713 solves)
* **Least Popular Category:** OSINT (50 solves)
* **Most / Least Solved Tasks:** \`Noncesense\` (212 solves) vs. \`session-afterlife\` (5 solves)[cite: 1, 2]

---

## Solved Challenges (12 / 21)

Across the two-day qualifier window, I solved 12 of the 21 challenges spanning Web, OSINT, Reverse Engineering, Misc, Cryptography, and Forensics:

* **8 lei** (Web, Medium, +50 pts)
* **Geosint** (OSINT, Medium, +385 pts)
* **imaginary trees** (Reverse Engineering, Easy, +50 pts)
* **Espresso** (Reverse Engineering, Medium, +50 pts)
* **Asterisk** (Misc, Medium, +95 pts)
* **Better CTF Chair** (Misc / Reverse Engineering, Medium, +50 pts)
* **Nexthop** (Reverse Engineering, Hard, +50 pts)
* **Not So Secret Comms** (Cryptography, Medium, +50 pts)
* **Noncesense** (Cryptography, Easy, +50 pts)
* **Here** (Forensics, Easy, +100 pts)
* **Volatile** (Forensics, Easy, +200 pts)
* **MaxMotor** (Reverse Engineering, Hard, +50 pts)[cite: 1, 2]

---

## Unsolved Challenges and Takeaways

Several higher-point Web, Pwn, and Misc challenges remained unsolved—including \`Doomscroller's paradise\` (Web, Easy, +80 pts), \`blackbox\` (Pwn, Hard, +375 pts), \`underworld\` (Pwn, Hard, +465 pts), \`2001\` (Misc, Medium, +65 pts), \`handle with care\` (Pwn, Hard, +50 pts), \`PercentVault\` (Web, Hard, +250 pts), \`FlagLMv0.2\` (Misc, Hard, +90 pts), \`session-afterlife\` (Pwn, Insane, +475 pts), and \`Oldbux\` (Pwn, Hard, +420 pts).

* **Broad Category Coverage:** Picking up solves in Reverse Engineering, Forensics, Cryptography, Web, OSINT, and Misc kept points rolling even on lower-value/dynamic tasks.
* **Precision vs. Trial-and-Error:** A 15% accuracy rate leaves clear room to tighten hypothesis testing and validation before submitting attempts.
* **Next Focus Areas:** Pushing harder on Pwn and trickier Web/Misc tasks to close the gap toward higher-point solves in future CTFs[cite: 1, 2].
`
  },
  {
    id: "16",
    title: "Hardening My Portfolio Site and Adding New Features to /blog",
    date: "2026-12-08 11:25 PM",
    category: "Web Security & Development",
    summary: "Implemented HSTS and anti-clickjacking headers in vercel.json, scrubbed sensitive .env.local history via git-filter-repo, added client-side anti-spam controls on the contact form, and shipped new features and structure updates on /blog.",
    content: `
# Hardening My Portfolio Site and Adding New Features to /blog

After getting the core portfolio site and blog live, the next step was tightening security on the deployment and expanding \`/blog\` so technical write-ups are easier to browse, filter, and read. Rather than treating security and content structure as afterthoughts, I paired header and repository hardening with practical improvements directly on \`/blog\`.

---

## Context and Goal

A personal cybersecurity and engineering site loses credibility fast if security headers are missing, secrets sit in Git history, or blog posts feel like an unorganized wall of text. The goal for this round was twofold:

* **Security hardening:** Lock down transport and framing headers in \`vercel.json\`, add basic anti-spam controls on the contact form, and clean sensitive history out of the Git repository (\`git-filter-repo\`).
* **New \`/blog\` features:** Make \`/blog\` more structured and usable for technical posts—adding filtering/organization, cleaner metadata, and a more readable layout for multi-part engineering and security write-ups.

---

## 1. Security Improvements on the Site

* **HTTP Strict Transport Security (HSTS) and Framing Protection:** Configured \`vercel.json\` headers so browsers enforce HTTPS (\`Strict-Transport-Security\`) and block framing (\`frame-ancestors 'none'\` / anti-clickjacking), then verified responses across the domain and redirects so apex and \`www\` behave consistently.
* **Scrubbing \`.env.local\` from Git History:** Removed tracked/historical \`.env.local\` entries across the commit history using \`git-filter-repo\` and verified the repository state so sensitive local environment variables never linger in past commits.
* **Contact Form Anti-Spam Controls:** Added client-side friction (such as a cooldown timer and honeypot check) on the contact form to cut down casual automated submissions while keeping legitimate messages straightforward.

---

## 2. New Features and Structure on \`/blog\`

* **Better Post Organization and Filtering:** Added category/tag filtering and clearer metadata (\`title\`, \`date\`, \`category\`, \`summary\`) so readers can jump straight to topics like Linux/pentesting, web security, or development instead of scrolling through everything blindly.
* **More Readable Technical Layout:** Structured articles around clear sections, code/command blocks, and scannable summaries so long debugging logs and write-ups stay easy to follow on both desktop and mobile.
* **Versioned Releases with Git Tags:** Tagged the release state in Git (such as \`v1.12.1\`) to keep deployment milestones clear and traceable alongside changes on the site and \`/blog\`.

---

## Key Takeaways

Security hardening on a static/frontend deployment is mostly about getting the basics right—headers, redirect behavior, clean Git history, and sensible form guards—while \`/blog\` works best when navigation and formatting get out of the way of the technical details. Pairing both in a single release keeps the codebase clean and gives new write-ups a proper home.    
`
  },
  {
    id: "15",
    title: "Installing BlackArch (Slim) on VirtualBox: ~8 Hours of Debugging Calamares, pacman Conflicts, and Xfce",
    date: "2026-12-04 2:45 PM",
    category: "Linux & Pentesting",
    summary: "A clean install of BlackArch (Slim) on VirtualBox with Xfce and LightDM took around 8 hours across two days, resolving deprecated [community] repo issues, Calamares job 19 failures, glibc and openjdk/python conflicts, mirror timeouts, and session startup checks.",
    content: `
# Installing BlackArch (Slim) on VirtualBox: ~8 Hours of Debugging Calamares, \`pacman\` Conflicts, and Xfce

Between December 3 and December 4, 2026, I set up a clean installation of BlackArch (Slim) from scratch on a VirtualBox virtual machine, updated the entire system, and configured a working desktop environment with Xfce and LightDM. The whole process took around 8 hours—roughly 5 hours on the first day and 3 hours on the second—largely because booting an older ISO on a rolling-release distribution like Arch/BlackArch immediately creates mismatches between the packaged image, upstream repositories, and current library versions.

---

## Context and Goal

On paper, the objective was straightforward: deploy a fresh BlackArch Slim VM in VirtualBox, run a full system upgrade, and switch from Fluxbox to Xfce with LightDM so the environment would be ready for daily work. In practice, every stage—from the Calamares installer to \`pacman -Syu\` and launching GUI applications inside the desktop session—surfaced a distinct bottleneck.

---

## 1. Calamares and Installation Blockers

Right out of the gate, Calamares failed during initial update preparation with \`pacman exit code 1\`.

* **Deprecated \`[community]\` Repository (\`404\` on \`community.db\`):** Package synchronization failed because \`[community]\` had been dropped upstream from Arch Linux, yet remained enabled in \`/etc/pacman.conf\` on the older ISO image. I removed the \`[community]\` block from \`/etc/pacman.conf\` using \`sed\`, updated \`archlinux-keyring\` and \`blackarch-keyring\`, and ran \`pacman-key --populate\`.
* **Failure at the \`packages\` Stage (Job 19 of 36):** Even after patching the live environment, Calamares failed at the \`packages\` job because it unpacked \`airootfs.sfs\` (which still contained the original \`pacman.conf\`) and ran \`pacman -Sy\` inside the target root. I removed the \`packages\` entry from \`/etc/calamares/settings.conf\`, ran the installer via \`sudo calamares -d\`, and deferred repairing \`pacman.conf\` and performing the full upgrade until the first boot into the installed system.
* **Automating Pre-Calamares Prep (\`prep-calamares.sh\`):** To avoid repeating the same manual fixes on clean installs, I bundled the network check, \`pacman.conf\` cleanup, keyring refresh, and \`packages\` module removal into an executable \`prep-calamares.sh\` script.

---

## 2. Full System Upgrade (\`pacman -Syu\`) and Cascading Package Conflicts

Once inside the installed system, attempting to install individual new packages triggered shared-library mismatches—such as \`GLIBC_2.38 not found\` (\`libm.so.6\` / \`libc.so.6\`) when installing \`fastfetch-2.72.0-1\` against older base packages from the ISO. Switching to a full system upgrade (\`sudo pacman -Syu --noconfirm\`) resolved the partial-upgrade trap, but surfaced a chain of dependency and file conflicts:

* **Java Conflicts (\`jdk-openjdk\` vs. \`jre-openjdk\` and Java 11 / 20):** The upgrade halted on conflicts between \`jdk-openjdk\` and \`jre-openjdk\` (and subsequently Java 11 packages), as \`--noconfirm\` defaulted to \"No\" when prompted to remove conflicting packages. I inspected the installed variants with \`pacman -Qs openjdk\` and force-removed the conflicting packages (\`jre-openjdk\`, \`jre-openjdk-headless\`, \`jdk-openjdk\`, followed by \`jre11-openjdk\` and \`jre11-openjdk-headless\`) using \`sudo pacman -Rdd --noconfirm ...\`.
* **\`python-uvicorn\` / \`python-typing-extensions\` Dependency Conflict:** The transaction failed because \`python-uvicorn\` depended on the legacy package name \`python-typing-extensions\`, while the repositories provided \`python-typing_extensions\` (with an underscore). Removing the outdated package with \`sudo pacman -Rdd --noconfirm python-uvicorn\` unblocked dependency resolution.
* **Mirror Download Timeout (\`mirror.rackspace.com\` on \`gtest-1.18.0-1\`):** Package retrieval stalled at \`532/1695\` due to a port 80 timeout. Because already-downloaded packages remained in the local cache, re-running \`sudo pacman -Syu --noconfirm\` resumed cleanly from the remaining queue (with the option to prioritize faster/reliable mirrors in \`/etc/pacman.d/mirrorlist\` if timeouts recurred).
* **File Ownership Conflict at Verification (\`1695/1695\`):** At the end of transaction checks, \`python-ldapdomaindump\` reported that \`/usr/bin/ldapdomaindump\`, \`/usr/bin/ldd2bloodhound\`, and \`/usr/bin/ldd2pretty\` already existed on disk, owned by the legacy \`ldapdomaindump\` package. Removing \`ldapdomaindump\` via \`sudo pacman -Rdd --noconfirm ldapdomaindump\`, re-running \`sudo pacman -Syu --noconfirm\` against the cached packages, and rebooting (\`sudo reboot\`) completed the upgrade cleanly.

---

## 3. Xfce, LightDM, and Session Application Checks

Moving from Fluxbox to Xfce and LightDM introduced two classic setup pitfalls:

* **Group Selection and Missing \`lightdm.service\`:** Typing \`all\` at \`pacman\`\'s \`Enter a selection (default=all):\` prompt threw an error because it expects numeric indices or an empty \`Enter\` for the default selection. Attempting to enable \`lightdm.service\` before installing the package also returned \`Unit lightdm.service does not exist\`. Installing \`lightdm\` and \`lightdm-gtk-greeter\` explicitly and running \`sudo systemctl enable lightdm && sudo systemctl start lightdm\` brought up the display manager.
* **Diagnosing GUI Apps and Browsers Failing to Launch:** When a browser or GUI application fails silently inside the session, the baseline checks are verifying \`DISPLAY\`, \`XDG_SESSION_TYPE\`, and \`DBUS_SESSION_BUS_ADDRESS\`, confirming IP/DNS connectivity, and launching the binary directly from a terminal (including \`dbus-run-session -- <browser>\`) to capture exact \`stdout\`/\`stderr\` errors.

---

## Key Takeaways After ~8 Hours

When installing a rolling-release distribution from an older snapshot, most of the time is not spent on exotic tuning—it goes into aligning repository definitions, clearing stale packages inherited from the ISO, and stepping through large upgrade transactions until \`pacman -Syu\` finishes cleanly. Once the full upgrade completes and the system reboots onto the updated kernel and \`glibc\`, setting up Xfce, LightDM, and session diagnostics becomes straightforward.
`
  },
  {
    id: "14",
    title: "My progress in CYBERSECURITY",
    date: "2026-11-21 11:30 AM",
    category: "CTF & Competitions",
    summary: "The final results at DefCamp Capture the Flag x TFCCTF 2026 - The Final",
    content: `
Yes, I qualified for **\"DefCamp Capture the Flag x TFC CTF 2026 - The Final\"** with my team **\"motanulfericit\"**: __*me*__, __*motanulfericit*__, __*xDarius*__, __*Cosma Razvan*__ and __*unclesam007*__. The event lasted **8 hours** from *Thursday, November 19, 2026 at 10:10 AM* to *, Thursday, November 19, 2026 at 6:00 PM*. This CTF consisted of 20 challenges, of which we could not solve them, obtaining **15th place internationally** out of 15 teams...
`,
  },
  {
    id: "13",
    title: "My progress in CYBERSECURITY",
    date: "2026-09-25 03:05 PM",
    category: "CTF & Competitions",
    summary: "What is going on with my CYBERSECURITY learning journey? Am I qualified?",
    content: `
Recently, I participated at **\"The DefCamp Capture the Flag (D-CTF) 2026 Qualification Phase\"** with my team **\"motanulfericit\"**: __*me*__, __*motanulfericit*__, __*xDarius*__, __*Cosma Razvan*__ and __*unclesam007*__. The event lasted **48 hours** from *Friday, September 18, 2026 at 1:00 PM* to *Sunday, September 20, 2026 at 1:00 PM*. This CTF consisted of 18 challenges, of which the team solved 17 with a score of **1623 points**, obtaining **13th place internationally** out of 886 teams, of which 323 with positive scores and **2nd place nationally (Romania)** out of 133 Romanian teams.

Team score:
* __motanulfericit__ (Team Leader) - __1520__ pts.;
* __xDarius__ (Member) - __50__ pts.;
* __Cosma Razvan__ (Member) - __53__ pts.;
* __Serafim__ (Member) - __0__ pts.;
* __unclesam007__ (Member) - __0__ pts.

Total: **1623 pts**.

For my first participation, it's a start, I gained experience from this, I learned from my mistakes and it's a reason to motivate me to prepare intensively not only for the upcoming competitions but also for those from last year.
`,
  },
  {
    id: "12",
    title: "My progress in CYBERSECURITY",
    date: "2026-05-12 12:30 PM",
    category: "Learning Journey",
    summary: "What is going on with my CYBERSECURITY learning journey? I participated at Cyber ​​Security Olympiad",
    content: `
On **April 24**, **2026**, I participated in the **Cybersecurity Olympiad**, achieving a score of **42.3251 out of 100**. To qualify for the national stage, I had to have a **minimum of 60 out of 100**.

The results that will show my place in the **10th grade** rankings for **Suceava County**, **Romania**.
      `,
  },
  {
    id: "11",
    title: "My progress in CYBERSECURITY",
    date: "2026-04-30 02:05 PM",
    category: "CTF & Competitions",
    summary: "What is going on with my CYBERSECURITY learning journey? I participated at Cyber ​​Security Olympiad this is my places",
    content: `
On **April 30**, **2026**, I received the results of the **Cybersecurity Olympiad**.

The results:
* __County level__ (Suceava), 10th grade – __3rd__ place;
* __County level__ (Suceava), all grades (9th–12th) – __13th__ place;
* __National level__ (Romania), 10th grade – __63rd__ place;
* __National level__ (Romania), all grades (9th–12th) – __220th__ place.

These results reflected the work I put into preparing for the **Romanian Cybersecurity Olympiad**.
    `,
  },
  {
    id: "10",
    title: "My progress in CYBERSECURITY",
    date: "2026-03-09 12:30 PM",
    category: "CTF & Competitions",
    summary: "What is going on with my CYBERSECURITY learning journey?",
    content: `
I recently participated in **\"UNbreakable Romania Teams - Edition 2026\"** with my team **\"Tsha_lava\"**: me, Dragoș and Bogdan. The competition lasted 48 hours, during which 21 challenges were made available, 11 different categories that we had to solve, with dynamic scoring. Out of 294 teams, 200 obtained a positive score, and our team obtained **43rd** place, solving 8 challenges out of 21.

Team score:
* __Dragoș__ (Team leader) - __413__ pts.;
* __Serafim__ (Member) - __0__ pts.;
* __Bogdan__ (Member) - __835__ pts.

Total: **1,248 pts**.

For my first participation, it's a start, I gained experience from this, I learned from my mistakes and it's a reason to motivate me to prepare intensively not only for the upcoming competitions but also for those from last year.
    `,
  },
  {
    id: "9",
    title: "What competitions will I participate in in the near future?",
    date: "2026-03-05 11:50 AM",
    category: "CTF & Competitions",
    summary: "Where did I sign up and when will they be?",
    content: `
Well, I signed up for many CTF competitions. Chronologically speaking, I signed up for **\"ROCSC 2026\"** (**RO Cyber ​​Security Competition**) in juniors, but to qualify you have to be in the top 25 where I out of 478 total participants and 249 with a positive score came out in 142nd place, for the first time it's a pretty remarkable achievement. Then **\"UNbreakable Romania Teams - Edition 2026\"**, it will start on *Friday, March 6, 2026 at 11:00 AM* and will end on *Sunday, March 8, 2026 at 11:00 AM*, I will participate with my team **\"Tsha_lava\"**, where I am not the leader, but at least I am part of the team and I will give everything for the team. There are 3 in the team: me, Team leader Dragoș and Bogdan. Then I signed up for **\"UNbreakable Romania Bootcamp - 2026 Edition\"**, where obviously it's a bootcamp that prepares us for **\"UNbreakable Romania Individual - 2026 Edition\"**. I also signed up for **\"OSC 2026 - county phase\"** (**Cyber ​​Security Olympics 2026**, county phase) which will start *Friday, April 24, 2026 at 10:00 AM* for me because I study in **Fălticeni**, the evaluation center is in **Suceava**, it turns out that I will participate against those from **Suceava county**. If I come in first place, I will enter the national phase *May 16-19*, *2026*, **Bucharest**.    
    `,
  },
  {
    id: "8",
    title: "Network analysis with Tshark",
    date: "2026-02-26 8:30 PM",
    category: "Networking & Forensics",
    summary: "Network analysis using Tshark on Linux terminal",
    content: `
Tshark is the \"Swiss Army Knife\" for any cybersecurity enthusiast or network administrator. When your \`.pcap\` file is too big for Wireshark or you\'re in a Kali Linux terminal, these commands are essential.

---

## Here\'s a list organized by usage category:

### 1. Quick Inspection (Exploration)

Before filtering, you need to know what you are dealing with.

  - **Protocol Hierarchy (What type of traffic do you have?):**

      \`\`\`bash
      tshark -r file.pcap -z io,phs
      \`\`\`

  - **Listing IP Addresses (Endpoints):**

      \`\`\`bash
      tshark -r file.pcap -z endpoints,ip
      \`\`\`

  - **Displaying the first 10 packets (Summary):**

      \`\`\`bash
      tshark -r file.pcap -c 10
      \`\`\`

---

### 2. Data Extraction (Field Filters)

The most useful feature for reporting or scripting. We use \`-T\` fields to choose exactly which columns we want.

  - **Extract Source, Destination and Port IP:**

      \`\`\`bash
      tshark -r file.pcap -T fields -e ip.src -e ip.dst -e tcp.dstport -E header=y
      \`\`\`

  - **Extract Visited URLs (HTTP):**

      \`\`\`bash
      tshark -r file.pcap -Y http.request -T fields -e http.host -e http.request.uri
      \`\`\`

  - **Extract DNS queries:**

      \`\`\`bash
      tshark -r file.pcap -T fields -e dns.qry.name | sort | uniq -c
      \`\`\`

---

### 3. Security Analysis & CTF

For those times when you are looking for a \"needle in a haystack\".

  - **Search for a specific string in the entire packet (ex: \"flag\", \"password\"):**

      \`\`\`bash
      tshark -r fisier.pcap -Y "frame contains \\"flag\\""
      \`\`\`

  - **Follow a TCP stream (Follow Stream):**
  
      \`\`\`bash
      tshark -r file.pcap -z follow,tcp,ascii,0
      \`\`\`
       
      *(Replace 0 with the desired stream ID).*

  - **Identify TCP retransmissions (sign of latency or attack):**

      \`\`\`bash
      tshark -r file.pcap -Y \"tcp.analysis.retransmission\"
      \`\`\`

  - **Extract User-Agents (to see which browsers/bots are on the network):**

      \`\`\`bash
      tshark -r file.pcap -T fields -e http.user_agent | sort -u
      \`\`\`

### 4. File Manipulation

  - **Saving a subset of data to a new file:**

      \`\`\`bash
      tshark -r large.pcap -Y "ip.addr == 192.168.1.10" -w small.pcap
      \`\`\`

  - **Converting pcap to JSON (useful for ElasticSearch/Splunk):**

      \`\`\`bash
      tshark -r file.pcap -T json > data.json
      \`\`\`

---

Here is a complete Cheat Sheet, structured to be used as a quick reference when you are in the terminal and need precision.

---

Flag               Function             Explanation \n
\`-r <file>\`      **Read**             Read from a \`.pcap\` / \`.pcapng\` file. \n
\`-w <file>\`      **Write**            Write packets (filtered or not) to a new file. \n
\`-Y <filter>\`    **Display Filter**   Wireshark-style filtering  \n
\`-f <filter>\`    **Capture Filter**   BPF filtering (used only for live capture, ex: \`tcp port 80\`). \n
\`-T <format>\`    **Output Format**    Formats: \`fields\`, \`json\`, \`pdml\`, \`ps\`, \`text\`, \`tabs\`. \n
\`-e <field>\`     **Extract Field**    Extract a specific field (requires \`-T fields\`). \n
\`-n\`             **No Resolve**       Disable name resolution (DNS, ports) for speed. \n
\`-x\`             **Hex/ASCII**        Display the full dump in Hex and ASCII. \n
\`-V\`             **Verbose**          Display full details (all layers) of the packet. \n
\`-c <count>\`     **Count**            Stop after processing X packets. \n
\`-z <stat>\`      **Statistics**       Generate reports (ex: \`conv,ip\` or \`io,phs\`). \n
\`-2\`             **Two-pass**         Analyze the file twice (required for some statistics). \n

---

### Filtering Operators (\`-Y\`)

These are used inside the quotes after the \`-Y\` flag to isolate traffic.

**Logical Operators:**

  - \`==\` or \`eq\` : Equality (ex: \`ip.src == 10.0.0.1\`)

  - \`! =\` or \`ne\` : Not equal

  - \`&&\` or \`and\` : Logical "And" (both conditions must be true)

  - \`||\` or \`or\` : Logical "Or" (either condition is true)

  - \`!\` or \`not\` : Negation

**Content Operators:**

  - \`contains\` : Search for a string of characters or bytes (ex: \`http contains "password"\`)

  - \`matches\` : Search using regular expressions (Regex) (ex: \`http.host matches "\.(com|net)"\`)

  - \`in\` : Check membership in a set (ex: \`tcp.port in {80, 443, 8080}\`)

---

### Common Extraction Fields (\`-e\`)

Used with \`-T\` fields to create custom reports or CSVs.

Category               Field(s)(\`-e\`)                   Description                                  \n
**General**            \`frame.number\`                   Frame number                                 \n
**General**             \`frame.time_relative\`            Time elapsed since the start of the capture  \n
**IP**                 \`ip.src\` / \`ip.dst\`            Source / destination IP address              \n
**IP**                 \`ip.proto\`                       Protocol (TCP=6, UDP=17, ICMP=1)             \n
**TCP/UDP**            \`tcp.srcport\` / \`tcp.dstport\`  Source / destination port                    \n
**TCP/UDP**            \`tcp.flags.str\`                  TCP flags (SYN, ACK, FIN, etc.)              \n
**TCP/UDP**            \`tcp.payload\`                    Raw data from the TCP segment                \n
**HTTP**               \`http.request.method\`            Method (GET, POST, PUT)                      \n
**HTTP**               \`http.request.uri\`               URL accessed                                 \n
**HTTP**               \`http.user_agent\`                Browser used                                 \n
**DNS**                \`dns.qry.name\`                   Domain queried                               \n
**DNS**                \`dns.a\`                          IP address returned by DNS                   \n

---

### Output Formatting (\`-E\`)

If you use \`-T\` fields, you need these options to structure the data:

  - \`-E header=y\` : Add field names to the first line.

  - \`-E separator=,\` : Set the separator (comma for CSV,\` \\t \` for tab).

  - \`-E quote=d\` : Put values ​​in quotes (useful for data containing spaces).

  - \`-E occurrence=f\` : If a field occurs multiple times (e.g. multiple IPs), only take the first one.

---

### Quick Examples (Copy-Paste)

  1. **Extract all unique IPs from a file:**

  \`\`\`bash
  tshark -r file.pcap -T fields -e ip.src | sort -u
  \`\`\`

  2. **View all HTTP POST requests (possible passwords/data):**

  \`\`\`bash
  tshark -r file.pcap -Y "http.request.method == POST" -T fields -e ip.src -e http.host -e http.request.uri
  \`\`\`

  3. **Quickly identify the largest data transfer (TCP Conversations):**

  \`\`\`bash
  tshark -r file.pcap -z conv,tcp -q
  \`\`\`

  4. **Raw search for a flag in ASCII (CTF Style):**

  \`\`\`bash
  tshark -r file.pcap -T fields -e frame.data | xxd -r -p | grep "CTF{"
  \`\`\`

---

Exporting objects via \`tshark\` is the equivalent of the **\"File -> Export Objects\"** function in the Wireshark GUI. It is extremely useful for automatically extracting files (images, documents, executables) from a network capture.

The main command uses the \`--export-objects\` parameter.

---

## 1. Basic Syntax

The general syntax is:

\`\`\`bash
tshark -r <input_file> --export-objects <protocol>,<destination_directory>
\`\`\`

  - \`<protocol>\`: Tshark currently supports: \`http\`, \`dicom\`, \`imf\` (emails), \`smb\`, \`tftp\`.

  - \`<destination_directory>\`: The folder where you want the files to be saved. 
  
      **Warning**: The folder must already exist or it will be created by tshark.

## 2. Practical examples:
A. **Export all files from an HTTP traffic (images, html pages, etc.):**

  \`\`\`bash
  mkdir output_http      
  tshark -r trafic.pcap --export-objects http,output_http
  \`\`\`

B. **Export files transferred via SMB (Windows file sharing):**

  \`\`\`bash
  mkdir output_smb
  tshark -r trafic.pcap --export-objects smb,output_smb
  \`\`\`

C. **Export files from a TFTP traffic:**

  \`\`\`bash                                               
  tshark -r trafic.pcap --export-objects tftp,./output_tftp
  \`\`\`
`,
  },
  {
    id: "7",
    title: "CTF tools",
    date: "2026-02-24 5:40 PM",
    category: "Tools & Resources",
    summary: "A list of useful CTF tools",
    content: `
This article is a place where I want to show all the useful *resources/websites/tools* to solve CTF challenges. All the tools will be divided by category, in order to better organize them.

It will contain even some "obvious" links, like the ASCII table and so on, because it is a page indended to be kept open during CTFs: you never know what will come in handy!

---

## Training 🚩
> A list of useful websites to train our skills and knowledge.
- [picoCTF](https://picoctf.org/)
- [capturetheflag](https://capturetheflag.it/risorse/come-imparo)
- [overthewire](https://overthewire.org/wargames/)
- [pwnable](http://pwnable.kr/)

---

## General 📋

### Tools
- [John Hammond - Katana](https://github.com/JohnHammond/ctf-katana): **huge repo of very useful CTF tools**, thank you John, my repo now looks useless 
- [Cyberchef](https://gchq.github.io/CyberChef/): huge tool to perform **every type of calculation of any category**
- [Hex Editor](https://hexed.it/): online **hex editor** for files
- [Online Converter](https://www.rapidtables.com/convert/number/ascii-hex-bin-dec-converter.html): **ASCII/Hex/Dec/Bin/b64 converter** tool online
- [XOR Calculator](http://xor.pw/)
- [Resource Saver](https://chrome.google.com/webstore/detail/save-all-resources/abpdnfjocnmdomablahdcfnoggeeiedb?hl=en-US): Chrome extension to **download all the res of a website**
- [Github Secrets](https://github.com/neodyme-labs/github-secrets): search for **dangling or force-pushed commits** in a Github repo
- [Zip Password Cracker](https://passwordrecovery.io/zip-file-password-removal/): a realy useful and free **online zip password finder**
- [Regex Check](https://www.debuggex.com/): check **regular expressions** online

### Resources
- [ASCII Table](http://www.asciitable.com/)

---

## Cryptography 🔒

### Tools
- [dCode](https://www.dcode.fr): **crypto heaven**
- [QuipQuip](https://quipqiup.com/): online **substitution cipher solver** with frequency analysis, also allows to insert frequency hints
- [Big Numbers Calculator 1](http://www.javascripter.net/math/calculators/100digitbigintcalculator.htm): an online **calculator for huge integers**
- [Big Numbers Calculator 2](https://defuse.ca/big-number-calculator.htm): an online **calculator for huge integers**, worse UI but maybe better performance
- [RSA Calculator](https://www.cryptool.org/en/cto/highlights/rsa-step-by-step): online **RSA parameters calculator with encryption/decryption**, works also with big numbers 
- [Inverse mod N Calculator](https://www.dcode.fr/modular-inverse): compute the **modular inverse of a number**, even with big numbers
- [RsaCtfTool](https://github.com/Ganapati/RsaCtfTool): Python tool to perform **RSA attacks**
- [FactorDB](http://factordb.com/): find **well-known integer factorization**
- [CrackStation](https://crackstation.net/): online **hash cracker** (md5, sha, ...)
- [Vigenere Solver](https://www.guballa.de/vigenere-solver): very good online **Vigenere Cipher solver** with bruteforce
- [Substitution Solver](https://www.guballa.de/substitution-solver): very good online **Substitution Cipher solver** with bruteforce
- [Sage Math](https://sagecell.sagemath.org/): online Sage environment to **perform Crypto calculations**
- [Crunch](https://tools.kali.org/password-attacks/crunch): Linux tool to **create custom dictionaries** for attacks (hash, pd, ..)
- [Online Hash Crack](https://www.onlinehashcrack.com/): big website to **perform hash/pwd cracking and identification** on various files
- [Hash Identifier](https://tools.kali.org/password-attacks/hash-identifier): Linux tool to **perform hash identification**
- [Morse Code Translator](https://morsecode.world/international/translator.html)
- [Dual Tone Decoder](http://dialabc.com/sound/detect/): find **DTMF tones** within audio clips
- [gmpy2](https://gmpy2.readthedocs.io/en/latest/intro.html): Python library for **multiple-precision arithmetic**

### Resources
- [Weird Ciphers](http://www.quadibloc.com/crypto/intro.htm): a list of some **strange cryptography algorithms**
- [Symbolic Ciphers](https://www.dcode.fr/symbols-ciphers): another list of **strange cryptography algorithms**

---

## Steganography 🎨

### Tools
- [Aperi'Solve](https://aperisolve.fr/): **one of the best online tools**, with static analysis and also running zsteg, steghide, exiftool, binwalk, foremost, .. 
- [StegOnline](https://stegonline.georgeom.net): big stego tool, upload image and **modify/extract data**
- [Stegsolve](https://github.com/eugenekolo/sec-tools/tree/master/stego/stegsolve/stegsolve): JAR file to view **hidden text in images**
- [Steg 1](https://stylesuxx.github.io/steganography/): online **encoder/decoder of files in images**
- [Steg 2](https://futureboy.us/stegano/decinput.html): online **encoder/decoder of files in images**, maybe more powerful
- [Images Color picker](https://imagecolorpicker.com/): get **colors from websites/images in Hex/RGB**
- [Stegseek](https://github.com/RickdeJager/stegseek): lightning fast **steghide cracker** that can be used to extract hidden data from files.

### Resources
- [steghide](http://steghide.sourceforge.net/documentation/manpage.php): manual website of the **Steghide** tool
- [zsteg](https://github.com/zed-0xff/zsteg): Ruby tool for steganography purposes

---

## Web 🕸️

### Tools
- [CSP Evaluator](https://csp-evaluator.withgoogle.com/): Google **CSP evaluator** with bypass possibilities
- [Subdomain Finder](https://subdomainfinder.c99.nl/index.php): website to **find subdomains of URLs**, even hidden ones
- [Google Certificates](https://transparencyreport.google.com/https/certificates): search certificates of a website by domain
- [Traversal Archives](https://github.com/jwilk/traversal-archives): samples of archive files in various formats that attempt to exploit (hypothetical) directory travesal bugs

### Resources
- [CSP Cheatsheet](https://six2dez.gitbook.io/pentest-book/enumeration/web/csp): list of **CSPs and relative bypass** possibilities
- [JSONP Endpoints](https://github.com/zigoo0/JSONBee/blob/master/jsonp.txt): list of **well-known JSONP Endpoints**
- [Web Payloads](https://github.com/swisskyrepo/PayloadsAllTheThings): list of **Web Payloads** of various techniques

---

## Pwn 🐛

### Tools
- [Syscall Reference](https://syscalls.w3challs.com/): **x86 / x64 syscalls manual** with registers value
- [Asm/Disasm](https://defuse.ca/online-x86-assembler.htm#disassembly): online **x86 / x64 assembler and disassembler**
- [LibC Check](https://libc.blukat.me/?q=puts%3A0x7f51bf2ee9c0&l=libc6_2.27-3ubuntu1_amd64): find all the **possible libc versions** with symbol name and entry address
- [BinaryNinja](https://cloud.binary.ninja/): online **binary file decompiler**
- [DogBolt](https://dogbolt.org/): online **binary file decompiler** with different options like Ghidra and BinaryNinja

---

## Forensics 🕵️‍♂️

### Tools
- [Forensically](https://29a.ch/photo-forensics/#forensic-magnifier): **online forensic analysis tool** to extract cool data from images, .. 
- [Autopsy](https://www.sleuthkit.org/autopsy/): **file recovery tool** with data carving, ..
- [Foremost](https://tools.kali.org/forensics/foremost): **file recovery tool** based on their magic bytes, headers, ..


---

## OSINT 🌐
- [Mail from LinkedIn](https://skrapp.io/tutorials/linkedin-email-finder): Chrome extension to **find email addresses from Linkedin page**
- [Wayback Machine](https://archive.org/web/): **webpage archive at a certain time**
- [Sherlock](https://github.com/sherlock-project/sherlock): hunt down **social media accounts by username**
- [Email lookup](https://epieos.com/): tool to **retrieve information linked to an email address**

---

## Reversing ↩️

### Tools
- [Online Decompiler](http://www.javadecompilers.com/): online tool to decompile **Java classes, APKs,...**
- [MobSF](https://github.com/MobSF/Mobile-Security-Framework-MobSF): tool to **decompile and reverse APK** files
- [JADX](https://github.com/skylot/jadx): tools for producing Java source code from **Android Dex and APK** files
- NB: strings is useful also on APK files
    `,
  },
  {
    id: "6",
    title: "Cheat Sheets for CTFs",
    date: "2026-02-21 1:40 PM",
    category: "Tools & Resources",
    summary: "Some cheat sheets for CTFs",
    content: `
Capturing the Flag (CTF) is as much about having the right commands at your fingertips as it is about problem-solving. Since you can't memorize everything, a good \"cheat sheet\" is really a collection of specialized lists.

\n\n --- \n\n

A useful list of resources:
  * **[volatility](https://github.com/volatilityfoundation/volatility)**
  * **[Web-CTF-Cheatsheet](https://github.com/w181496/Web-CTF-Cheatsheet)**
  * **[XSS-LOADER](https://github.com/capture0x/XSS-LOADER)**
  * **[reverse-engineering](https://github.com/wtsxDev/reverse-engineering)**
  * **[CTF-Katana](https://github.com/JohnHammond/ctf-katana)**
  * **[PayloadsAllTheThings](https://github.com/swisskyrepo/PayloadsAllTheThings)**
  * **[CTF-CheatSheet](https://github.com/RajChowdhury240/CTF-CheatSheet)**
  * **[HackTricks](https://book.hacktricks.wiki/en/index.html)**
  * **[GTFOBins](https://gtfobins.org/)**

\n\n --- \n\n

Let's be honest: in the heat of a CTF competition (or during a penetration test), your brain is already overloaded with logic, puzzles, and strategies. Trying to remember exactly whether an Nmap flag is \`-sV\` or \`-SV\` is simply a waste of mental energy.

\n\n --- \n\n

Here's why a cheat sheet is not just \"useful\", but almost mandatory: \n\n

1. **Human memory is limited (and betrays under pressure)** \n\n

Cybersecurity commands are often long, complex, and full of special characters. In a CTF, time is the most precious resource. A cheat sheet turns a 5-minute Google search process (where you can get distracted) into a 2-second glance at a spreadsheet.

2. **Standardize the process (Methodology)** \n\n

A good cheat sheet doesn't just contain commands, it also contains a **workflow**.

* *Example*: Did you find an open port 80? You look at the cheat sheet and see the steps: 1. Visit the page, 2. Check \`robots.txt\`, 3. Run \`gobuster\`, 4. Check the page source.
* It helps you not to skip essential steps when you are tired.

3. **Reduce syntax errors** \n\n

Many tools (like \`ffmpeg\`, \`openssl\` or \`sqlmap\`) have extremely fancy syntax. A poorly placed comma or the wrong flag can give you a false negative result (you think the vulnerability does not exist, when in fact you wrote the command incorrectly).

4. **Learning and evolution** \n\n

When you create your own cheat sheet, the writing process helps you better understand what each command does. It is, in essence, a journal of your progress. If you find a new way to break a root privilege, you put it there and next time you are already an \"expert\" on that problem.
  `,
  },
  {
    id: "5",
    title: "Top 10 tool from Kali Linux for CTFs ",
    date: "2026-02-19 2:25 PM",
    category: "Tools & Resources",
    summary: "A presentation of top 10 tool from Kali Linux for CTFs",
    content: `
In the world of Capture The Flag (CTF) competitions, your speed and familiarity with your toolkit are just as important as your technical knowledge. Kali Linux comes pre-loaded with hundreds of tools, but these 10 are the \"bread and butter\" for solving challenges across most categories.

 \n\n --- \n\n

### 1. Nmap (Network Mapper) \n\n
The undisputed king of **Reconnaissance**. In \"Boot-to-Root\" or network-based CTFs, Nmap is almost always your first step. It helps you discover open ports, services, and OS versions.

  * **CTF Pro Tip:** Use the \`-sC -sV\` flags to run default scripts and version detection simultaneously. \n\n

### 2. Burp Suite \n\n
The go-to tool for **Web Exploitation**. It acts as a proxy between your browser and the target server, allowing you to intercept, modify, and replay HTTP requests. 

  * **Key Feature:** The **Repeater** module is essential for manually testing payloads on a specific web form or header. \n\n

### 3. Ghidra / Radare2 \n\n
Essential for **Reverse Engineering (RE)**. Ghidra (developed by the NSA) provides a powerful decompiler that turns complex binary code back into human-readable C-like code. If you prefer the command line, **Radare2** is its lightweight, high-speed rival.

### 4. Pwntools \n\n
A Python library specifically designed for **Binary Exploitation (Pwn)**. It automates the \"boring\" parts of exploit development, like converting integers to little-endian strings or managing remote socket connections. 
  * **Best For:** Creating rapid scripts to send overflow payloads to a vulnerable service. 
    
\n\n  ### 5. Wireshark \n\n
The gold standard for **Network Forensics**. Many CTFs give you a \`.pcap\` file and ask you to find a hidden flag within the traffic. Wireshark allows you to filter and inspect every packet to see what was communicated. \n\n

### 6. John the Ripper / Hashcat \n\n
The heavy hitters for **Password Cracking**. When you find a hash (MD5, SHA256, etc.) in a database or a \`/etc/shadow file\`, these tools use wordlists like \`rockyou.txt\` to brute-force the plaintext password. 

   * **Distinction:** Use Hashcat if you have a powerful GPU; use John for quick CPU-based cracking. \n\n

### 7. SQLmap \n\n
An automated tool for **Database Exploitation**. If you find a potential SQL injection point, SQLmap can automatically dump the entire database, find the \"users\" table, and extract the flag for you. \n\n

### 8. Binwalk / ExifTool \n\n
The primary tools for **Forensics and Steganography**. 

  * **Binwalk:** Scans files (like images) for hidden embedded files (like a secret ZIP or another image). 
  * **ExifTool:** Reads the metadata of a file, where flags are often hidden in the \"Comment\" or \"Author\" fields. \n\n

### 9. Metasploit Framework (MSF) \n\n
The \"Swiss Army Knife\" of **Exploitation**. While some CTFs discourage its use (to test your manual skills), Metasploit is invaluable for quickly launching known exploits or generating reverse shell payloads using \`msfvenom\`. \n\n

### 10. CyberChef \n\n
Technically a web-based utility (but pre-installed/bookmarked in Kali), CyberChef is the \"Cyber Swiss Army Knife.\" It is perfect for **Cryptography** and **Encoding challenges**. 

  * **Common Use:** Decoding nested Base64 strings, XORing data, or converting Hex to string in seconds. 
  `,
  },
  {
    id: "4",
    title: "My progress in CYBERSECURITY",
    date: "2026-02-13 1:30 PM",
    category: "Learning Journey",
    summary: "What is going on with my CYBERSECURITY learning journey?",
    content: `
## My Progress
Well, yesterday, February 12th, for the preparation of **UNbreakable in Bootcamp** I continued the course I started on February 11th. I finished Modules 3, 4, 5 and 6, all in one evening from 9 PM to around 12 AM. Modules 3 and 4 were from the **\"Threats\"** category, and 5 and 6 from the **\"Career\"** category. It was very informative, I did a speedrun, the fact that I didn't write it down in a notebook saved me some time, I mean if you still have and write down the terms, some information, well the same situation was repeated as with Module 2 that I had learned in one evening, because I had written down the terms in my notebook, and rightly so because Module 2 had many terms and their definitions.\n\n
 --- \n\n ### Module 3 Social Engineering Attacks and Techniques \n\n Terms such as: \n * **What are social engineering attacks and techniques?** - Social engineering is the term used to summarize all malicious activities carried out through human interactions. Social engineering techniques are built on the basis of psychological manipulation methods and applied by attackers or malicious employees with the aim of obtaining unauthorized access, critical data or executing illicit money transfers. \n * **What are the steps in a social engineering attack?** \n * **Social engineering attack techniques** \n * **Baiting** - Baiting attacks use a false promise to pique the victim's greed or curiosity. This technique aims to lure users into a trap that steals their personal information or infects their operating systems with malware. \n * **Scareware** - This type of attack involves bombarding victims with false alarms and fictitious threats. Users are tricked into believing that their system is infected with malware, leading them to install software that has no real benefit, software that is malware in itself. \n * **Pretexting** - This attack involves obtaining information through a series of clever lies. \n * **Phishing** - This type of attack is one of the most popular social engineering techniques, which represents a great risk for small and large companies, therefore training employees in this direction is a vital step. \n * **Spear phishing** - This type of attack is very similar in execution to phishing attack techniques, the difference between them is that spear phishing involves an additional step, namely obtaining information about the potential victim, which can be a system, individual, company, etc., using technologies and tools such as: OSINT, Shodan, Frida, etc. \n * **Methods for preventing social engineering attacks** - Social engineers manipulate human feelings, such as curiosity or fear, to carry out attack schemes and lure victims into their traps, therefore, be careful whenever you feel alarmed by an email, attracted by an offer displayed on a website, etc.
\n\n --- \n\n ### Module 4 Modern Threats: Gaming, Disinformation, and Deepfakes \n\n Terms like:
* **Why are these threats important to you?** - For starters, as a student or college student, you probably spend a lot of time online: playing games, using social media, watching news and video content. It is essential to understand the modern threats that can directly affect you.
* **1. Threats in gaming**:
  * Account hijacking
  * Cheating and malware in games
  * Scams in item trading
* **2. Online disinformation and manipulation** - Disinformation is not just about fake news - it is a cyber weapon used to manipulate opinions, influence elections, create panic, or destroy reputations. Understanding this phenomenon is part of cybersecurity:
  * What is disinformation?
  * Disinformation techniques
  * How to identify disinformation?
* **3. Deepfakes: Reality in Danger** - Deepfakes are videos or images created with artificial intelligence that look extremely realistic. The technology has become so advanced that it is almost impossible to distinguish a deepfake from a real video without specialized tools:
  * What are deepfakes?
  * Risks and malicious uses
  * How to identify deepfakes?
* **Protection and responsibility**:
  * **Why will these threats increase in the future?**
  * **More accessible AI** - The technology is becoming cheaper and easier to use
  * **New platforms** - Every new platform (metaverse, VR, etc.) brings new vulnerabilities
  * **Growing gaming ecosystem** - As gaming grows, the more attractive it becomes for attackers
  * **Information warfare** - Nation states use disinformation as a weapon
  
---

\n\n ### Module 5 Career Paths and Specializations in Cybersecurity \n\n Terms like:
* **Why are there so many options?** - For Beginners Cybersecurity is a vast field with many different niches. You don't have to know everything - in fact, specialization is often more valuable than general knowledge. Find your passion and build expertise there!
* **Main Career Categories**: 

    > **1. Red Team (Ethical Attackers / Penetration Testing)**: 
    >> What they do: Simulate attacks to test system security 
    >> 
    >> * **Penetration Tester** - Tests the security of applications, networks, systems 
    >> * **Ethical Hacker** - Finds vulnerabilities legally and ethically 
    >> * **Bug Bounty Hunter** - Searches for vulnerabilities for financial rewards 
    >> * **Red Team Operator** - Be part of a team that simulates real attackers \n\n 
    >> 
    >> Skills needed: Programming, networking, operating systems, creativity, lateral thinking \n\n
    >> 
    >> Average salary (Romania): 5,000-15,000 RON/month (junior-mid), 15,000-30,000+ RON/month (senior) \n\n
    >> 
    >> Perfect for: People who love puzzles, creative thinking, and want to "break" things (legally!)  \n\n

    > **2. Blue Team (Defenders / Security Operations)** 
    >> 
    >> What they do: Protect organizations from attacks, monitor and respond to incidents 
    >> 
    >> * **Security Analyst** - Monitors systems for threats, analyzes alerts 
    >> * **SOC Analyst** - Works in the Security Operations Center, the first line of defense 
    >> * **Incident Response Specialist** - Responds to active cyber attacks 
    >> * **Threat Hunter** - Actively searches for hidden threats in systems 
    >> * **Security Engineer** - Builds and maintains security systems \n\n 
    >> 
    >> Skills needed: Networking, operating systems, log analysis, SIEM tools, patience 
    >> 
    >> Average salary (Romania): 5,000-15,000 RON/month (junior), 15,000-30,000+ RON/month (senior) 
    >> 
    >> Perfect for: Organized, detail-oriented people who want to protect and help \n\n

    > **3. Purple Team (Hybrid)**
    >>
    >>What they do: Combine attack and defense to improve security
    >>
    >> * **Security Consultant** - Provides strategic security consulting
    >> * **Security Architect** - Designs security architectures
    >> * **DevSecOps Engineer** - Integrates security into the development process \n\n
    >>
    >> Perfect for: People who understand both attack and defense and want to build solutions \n\n
    
    > **4. Technical Specializations**
    >> * **Web Application Security** \n\n
    >>> - Web Vulnerability Expertise (OWASP Top 10)
    >>> - Web Application Security Testing
    >>> - Perfect if you love web programming \n\n
    
    >> * **Mobile Security** \n\n
    >>> - Mobile Application Security (iOS, Android)
    >>> - Mobile Malware Analysis
    >>> - Perfect if you're passionate about mobile \n\n
    
    >> * **Cloud Security** \n\n
    >>> - Cloud Infrastructure Security (AWS, Azure, GCP)
    >>> - Highly sought after in the future - the cloud is growing rapidly
    >>> - Perfect for the future - everything is moving to the cloud \n\n
    
    >> * **Cryptography** \n\n
    >>> - Cryptographic Algorithm Development and Analysis
    >>> - Highly technical, requires advanced mathematics
    >>> - Perfect if you love math and complex puzzles \n\n
    
    >> * **Reverse Engineering & Malware Analysis** \n\n
    >>> - Analyze malware to understand how it works
    >>> - Malicious code disassembly and debugging
    >>> - Perfect if you're passionate about low-level programming \n\n
    
    >> * **Digital Forensics** \n\n
    >>> - Digital investigations, evidence analysis
    >>> - Work with the police or private companies
    >>> - Perfect if you like solving mysteries and finding evidence \n\n
    
    >> * **IoT Security** \n\n
    >>> - Security of IoT devices (smart home, wearables, etc.)
    >>> - Fast growing field
    >>> - Perfect if you are passionate about hardware and embedded systems \n\n

    > **5. Non-Technical Careers (But Still Important!)** \n\n
    >> * **Security Awareness & Training** \n\n
    >>> - Educate people about security
    >>> - Develop training programs
    >>> - Perfect if you like teaching and communicating \n\n
    
    >> * **Compliance & Risk Management** \n\n 
    >>> - Ensure compliance with regulations (GDPR, etc.)
    >>> - Assess security risks
    >>> - Perfect if you are organized and like working with processes \n\n
    
    >> * **Security Sales & Business Development** \n\n
    >>> - Sell security solutions
    >>> - Build customer relationships
    >>> - Perfect if you are sociable and like business \n\n
    
* **Emerging Niches in the Future**

    * AI Security Specialist
    * Quantum Security Researcher
    * Supply Chain Security
    
* **How ​​to Choose Your Path?**

    * Thinking Questions
    * Exploration Strategy
    
* **Career Development: From Beginner to Expert**

    > **Typical Levels** \n\n
    >>
    >> - Junior (0-2 years) - Learn, work under supervision, solve simple problems
    >> - Mid-level (2-5 years) - Work independently, solve complex problems, maintain systems
    >> - Senior (5-10 years) - Design solutions, maintain teams, work on strategic problems
    >> - Expert/Principal (10+ years) - Set technical direction, research, innovate \n\n
    
    > **Useful (but not mandatory!) Certifications** \n\n
    >>
    >> - For beginners: CompTIA Security+, CEH (Certified Ethical Hacker)
    >> - For intermediates: OSCP (Offensive Security), CISSP, GSEC
    >> - For advanced: OSCE, GSE, SANS certifications
    >> - Important note: Certifications help, but practical experience and portfolio are more important! \n\n

* **Opportunities in Romania vs International**

    > **Romanian market** \n\n
    >> - Fast growing market
    >> - Many international companies have teams in Romania
    >> - Competitive salaries for the regional level
    >> - Remote work opportunities for international companies \n\n

    > **International opportunities** \n\n
    >> - Higher salaries in the USA, Switzerland, UK
    >> - More specialization opportunities
    >> - Possibility of relocation or remote work
    >> - Valuable experience for your CV \n\n

* **The future of security careers** - Cybersecurity is one of the safest career fields. The demand for specialists is growing faster than the supply, and technology will continue to evolve, constantly creating new needs.

---

\n\n ### Module 6 Developing a Business or Startup in Cybersecurity \n\n Terms like:
* **What is a Startup?** - A startup is a company, partnership, or temporary organization that exists to seek a replicable and scalable business model. An important characteristic that differentiates a startup from a company at the beginning of its journey is the potential for exponential growth, which is why, generally, when we hear the term startup, we think of a company that develops technology.
* **What are the development stages that a startup goes through?**
    - 1 Finding the idea
    - 2 Forming the team
    - 3 Market testing
    - 4 Creating a prototype
    - 5 Developing the business model
    - 6 **Developing the marketing strategy** - The marketing strategy describes the way in which the startup aims to sustainably develop its competitive advantage over the long term, by understanding and serving customer needs.
    - 7 **Attracting funding** - In order to test product and business hypotheses more quickly, to grow faster, and to develop a valuable team more quickly, startups may choose to attract external funding.
    - 8 **Scaling** - After a startup reaches the point of product-market fit (proving that it is developing a valuable product that is bought by a large enough category of people or companies so that the company can be profitable) it is time for the team to focus on scaling the business.
    - 9 Exit strategy
    `,
  },
  {
    id: "3",
    title: "My progress in CYBERSECURITY",
    date: "2026-02-12 12:10 PM",
    category: "Learning Journey",
    summary: "What is going on with my CYBERSECURITY learning journey?",
    content: "## My Progress \n\n Well, yesterday, February 11th, for the preparation of **UNbreakable in Bootcamp** I started some courses, the first course I started was **\"Introduction to Cybersecurity\"** where I only completed Module 2. Are you wondering, why one Module in one day? In fact, I took the Module around 8:00 PM, after finishing my college classes at 7:30 PM and I finished around 12:00 AM. \n\n --- \n\n ## What did I learn in the first module? \n\n I learned things that I actually knew, but I didn't know them as deeply as it was explained in the course. There were many sections, such as: \n * Why is cybersecurity relevant to you? \n * What will you learn in this course? \n * What you will NOT learn in this course \n * Glossary of essential terms \n\n --- \n\n ## Then some terms that we absolutely need to know \n\n ### Fundamental security terms: \n * **Vulnerability** - A weakness or flaw in a system, application, or process that can be exploited by attackers to gain unauthorized access or cause damage. \n * **Exploit** - A code, script, or technique that uses a vulnerability to gain unauthorized access, steal data, or cause damage to a system. \n * **Malware** - Malicious software (virus, trojan, ransomware, spyware, etc.) designed to harm, steal information, or gain unauthorized access to systems.\n * **Penetration Testing (Pentesting)** - Authorized and legal testing of the security of a system to identify vulnerabilities before real attackers discover them. \n * **Firewall** - A security system that monitors and controls network traffic (incoming and outgoing) based on predefined security rules. \n * **Encryption** - The process of transforming data into an encoded format that cannot be read without a decryption key, protecting the confidentiality of information. \n * **Hash** - A mathematical function that transforms data of any size into a fixed-length string of characters (e.g. MD5, SHA-256), used to verify data integrity. \n * **Zero-day** - A vulnerability unknown to the public or the software manufacturer, which has no patch available, making it extremely dangerous. \n * **Patch** - A software update that corrects a vulnerability or improves the security of a system. \n\n ### Terms about attacks and threats: \n * **Phishing** - A social engineering attack where attackers send fake emails, messages, or links that appear legitimate in order to steal credentials or install malware. \n * **Ransomware** - A type of malware that encrypts a victim's files and demands a sum of money (ransom) to decrypt them. \n * **DDoS (Distributed Denial of Service)** - An attack that overloads a server or network with excessive traffic, making it inaccessible to legitimate users. \n * **Brute-force attack** - An attack method that tries all possible password combinations until it finds the correct one, using automation. \n * **Keylogger** - Malicious software that records every keystroke on the keyboard, used to steal passwords and sensitive information. \n * **Social Engineering** - The psychological manipulation of people to obtain confidential information or cause victims to perform actions that compromise security. \n\n ### Defense and Protection Terms: \n * **Antivirus** - Software that detects, prevents, and removes malware from a system. \n * **SIEM (Security Information and Event Management)** - System that collects, analyzes, and reports security events across the entire IT infrastructure. \n * **IDS/IPS** - Intrusion Detection System (detects attacks) and Intrusion Prevention System (detects and blocks attacks) - systems that monitor the network for suspicious activity. \n * **2FA/MFA** - Two-Factor Authentication / Multi-Factor Authentication - authentication that requires two or more verification methods (password + SMS code, e.g.). \n * **VPN (Virtual Private Network)** - An encrypted connection that creates a secure \"tunnel\" for internet traffic, protecting data and hiding the IP address. \n\n ### Competition and Learning Terms: \n * **CTF (Capture The Flag)** - Cybersecurity competitions where participants solve practical challenges to find \"flags\" (secret codes), learning by doing. \n * **Flag** - In the context of CTFs, a secret code (usually in the format CTF{...} or flag{...}) that represents the solution to a challenge. \n * **Write-up** - Written documentation explaining how a CTF challenge or vulnerability was solved, used for learning and sharing knowledge. \n * **Bug Bounty** - Programs where companies offer financial rewards for finding and reporting vulnerabilities in their applications. \n\n ### Intelligence and Research Terms: \n * **OSINT (Open Source Intelligence)** - The collection and analysis of information from publicly available sources (websites, social media, public databases) for security purposes. \n * **Reconnaissance** - The reconnaissance phase in which attackers gather information about a target before launching an attack. \n * **Footprinting** - The process of gathering information about an organization or system to identify potential entry points. \n\n ### Modern terms (2025): \n * **Deepfake** - Video, audio, or images created with artificial intelligence that look extremely realistic, often used for manipulation or disinformation. \n * **AI Security** - The field that deals with the security of artificial intelligence systems and the use of AI for defense or cyberattacks. \n * **Adversarial AI** - Attacks against AI systems that exploit vulnerabilities in machine learning models. \n * **Disinformation** - False or misleading information intentionally distributed to manipulate opinions, create panic, or influence decisions. \n * **Cloud Security** - The security of data, applications, and infrastructure stored or run in the cloud (AWS, Azure, Google Cloud, etc.). \n\n ### Terms about teams and roles: \n * **Red Team** - The team that simulates attackers to test the security of a system (penetration testers, ethical hackers). \n * **Blue Team** - The defense team that protects the organization, monitors threats, and responds to incidents (security analysts, SOC operators). \n * **Purple Team** - The hybrid team that combines attack (Red) and defense (Blue) to improve overall security. \n * **White Hat Hacker** - Ethical hacker who finds vulnerabilities with permission and reports them for correction. \n * **Black Hat Hacker** - Malicious hacker who exploits vulnerabilities for personal or malicious gain. \n\n And finally a quiz to check if we learned anything.",
  },
  {
    id: "2",
    title: "How I learn CYBERSECURTY",
    date: "2026-02-11 8:25 PM",
    category: "Learning Journey",
    summary: "How, when and where I learnd CYBERSECURTY?",
    content: "## When did I start learning CYBERSECURITY? \n\n Well, I started learning the field of Cyber Security at the end of 2023. \n\n --- \n\n ## Where did I learn and where am I learning now? \n\n There are many platforms and sources where I learned, such as: \n * [TryHackMe](https://tryhackme.com) \n * [CyberEdu](https://cyber-edu.co) \n * [HackTheBox](https://hackthebox.com) \n * [HackerRank](https://www.hackerrank.com) \n * [Burp Suite Web Security Academy](https://portswigger.net/web-security) \n\n ## Where am I currently studying and what am I learning? \n\n I am currently participating in [UNbreakable Romania Bootcamp - 2026 Edition](https://app.cyber-edu.co/competition/unr26-bootcamp?tenant=unbreakable) and [UNbreakable Romania Teams - 2026 Edition](https://app.cyber-edu.co/competition/unr26-echipe?tenant=unbreakable). I am participating because I want to gain experience and develop in the field. \n\n ## Where would I like to participate in the future? \n\n In the future I want to participate in the **County Cybersecurity Olympiad** and **ROCSC 2026 - Qualification**",
  },
  {
    id: "1",
    title: "My progress in CYBERSECURITY",
    date: "2026-02-11 11:25 PM",
    category: "Learning Journey",
    summary: "What is going on with my CYBERSECURITY learning journey?",
    content: "## My Progress \n\n Well, is fun. Today I implemnted the **blog section** to be able to note my progress on the path to learning and progressing in **CYBERSECURITY**",
  },
];

function parsePostDateTime(dateStr: string) {
  const [datePart, timePart, meridiem] = dateStr.trim().split(" ");
  const year = datePart?.split("-")[0] ?? "";

  let hour24 = "";
  let time24 = "";

  if (timePart && meridiem) {
    const [rawHour, rawMin] = timePart.split(":");
    let h = parseInt(rawHour, 10);
    if (meridiem.toUpperCase() === "PM" && h !== 12) h += 12;
    if (meridiem.toUpperCase() === "AM" && h === 12) h = 0;
    hour24 = String(h).padStart(2, "0");
    time24 = `${hour24}:${rawMin?.padStart(2, "0") ?? "00"}`;
  }

  return { date: datePart ?? "", year, hour24, time24 };
}

function stripMarkdown(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, (block) =>
      block.replace(/```[a-z]*\n?/gi, "").replace(/```/g, " ")
    )
    .replace(/[#>*_`~\[\]\(\)|-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeRegExp(str: string) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlightText(text: string, query: string) {
  const q = query.trim();
  if (!q) return text;
  const regex = new RegExp(`(${escapeRegExp(q)})`, "gi");
  const parts = text.split(regex);
  return parts.map((part, idx) =>
    part.toLowerCase() === q.toLowerCase() ? (
      <mark
        key={idx}
        className="bg-primary text-black font-bold px-0.5 rounded-none"
      >
        {part}
      </mark>
    ) : (
      part
    )
  );
}

function getContentSnippet(post: BlogPost, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return null;

  const plainContent = stripMarkdown(post.content);
  const idx = plainContent.toLowerCase().indexOf(q);
  if (idx === -1) return null;

  const start = Math.max(0, idx - 65);
  const end = Math.min(plainContent.length, idx + q.length + 85);
  const prefix = start > 0 ? "..." : "";
  const suffix = end < plainContent.length ? "..." : "";

  return `${prefix}${plainContent.slice(start, end)}${suffix}`;
}

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedYear, setSelectedYear] = useState<string>("ALL");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedHour, setSelectedHour] = useState<string>("ALL");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  // Shortcut `/` sau `Ctrl+K` pentru focus rapid pe search bar (fără a bloca Ctrl+F)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (!isTyping && e.key === "/") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const availableYears = useMemo(() => {
    const years = new Set<string>();
    BLOG_POSTS.forEach((p) => {
      const { year } = parsePostDateTime(p.date);
      if (year) years.add(year);
    });
    return Array.from(years).sort().reverse();
  }, []);

  const availableHours = useMemo(() => {
    const hours = new Set<string>();
    BLOG_POSTS.forEach((p) => {
      const { hour24 } = parsePostDateTime(p.date);
      if (hour24) hours.add(hour24);
    });
    return Array.from(hours).sort();
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: BLOG_POSTS.length };
    CATEGORIES.forEach((cat) => {
      counts[cat] = BLOG_POSTS.filter((p) => p.category === cat).length;
    });
    return counts;
  }, []);

  const hasActiveFilters =
    query.trim() !== "" ||
    selectedCategory !== "ALL" ||
    selectedYear !== "ALL" ||
    selectedDate !== "" ||
    selectedHour !== "ALL";

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("ALL");
    setSelectedYear("ALL");
    setSelectedDate("");
    setSelectedHour("ALL");
  };

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();

    return BLOG_POSTS.filter((post) => {
      const parsed = parsePostDateTime(post.date);

      if (selectedCategory !== "ALL" && post.category !== selectedCategory) {
        return false;
      }
      if (selectedYear !== "ALL" && parsed.year !== selectedYear) {
        return false;
      }
      if (selectedDate && parsed.date !== selectedDate) {
        return false;
      }
      if (selectedHour !== "ALL" && parsed.hour24 !== selectedHour) {
        return false;
      }

      if (q) {
        const plainContent = stripMarkdown(post.content).toLowerCase();
        const matchesTitle = post.title.toLowerCase().includes(q);
        const matchesSummary = post.summary.toLowerCase().includes(q);
        const matchesContent =
          plainContent.includes(q) || post.content.toLowerCase().includes(q);

        if (!matchesTitle && !matchesSummary && !matchesContent) {
          return false;
        }
      }

      return true;
    });
  }, [query, selectedCategory, selectedYear, selectedDate, selectedHour]);

  const filterSidebarContent = (
    <div className="space-y-6 bg-black/70 backdrop-blur-md border border-primary/25 p-5">
      <div className="flex items-center justify-between border-b border-primary/20 pb-3">
        <span className="text-xs font-bold tracking-widest text-primary uppercase flex items-center gap-2">
          <Filter className="h-3.5 w-3.5" /> QUERY_FILTERS
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs text-gray-400 hover:text-primary flex items-center gap-1 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        )}
      </div>

      {/* Categorii */}
      <div>
        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5 mb-3">
          <Tag className="h-3.5 w-3.5 text-primary" /> Category
        </label>
        <div className="flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory("ALL")}
            className={`flex items-center justify-between px-3 py-2 text-xs text-left border transition-all cursor-pointer ${
              selectedCategory === "ALL"
                ? "bg-primary text-black border-primary font-bold"
                : "bg-black/40 text-gray-300 border-primary/20 hover:border-primary/60"
            }`}
          >
            <span>ALL_LOGS</span>
            <span className="font-mono">{categoryCounts.ALL}</span>
          </button>

          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`flex items-center justify-between px-3 py-2 text-xs text-left border transition-all cursor-pointer ${
                  active
                    ? "bg-primary text-black border-primary font-bold"
                    : "bg-black/40 text-gray-300 border-primary/20 hover:border-primary/60"
                }`}
              >
                <span className="truncate pr-2">{cat}</span>
                <span className="font-mono shrink-0">{categoryCounts[cat]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filtru An + Oră */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
            Year
          </label>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="w-full bg-black/70 border border-primary/30 text-white text-xs px-2.5 py-2 focus:outline-none focus:border-primary"
          >
            <option value="ALL">All</option>
            {availableYears.map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1">
            <Clock className="h-3 w-3 text-primary" /> Hour (24h)
          </label>
          <select
            value={selectedHour}
            onChange={(e) => setSelectedHour(e.target.value)}
            className="w-full bg-black/70 border border-primary/30 text-white text-xs px-2.5 py-2 focus:outline-none focus:border-primary"
          >
            <option value="ALL">Any</option>
            {availableHours.map((hr) => (
              <option key={hr} value={hr}>
                {hr}:00
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Filtru Dată exactă */}
      <div>
        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
          Exact Date
        </label>
        <div className="flex items-center gap-2">
          <Input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-black/70 border-primary/30 focus:border-primary text-white text-xs rounded-none h-9"
          />
          {selectedDate && (
            <button
              type="button"
              onClick={() => setSelectedDate("")}
              title="Clear date"
              className="p-2 border border-primary/30 text-primary hover:bg-primary/10 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-gray-300 font-mono overflow-x-hidden selection:bg-primary selection:text-black">
      <MatrixBackground />
      <Navbar />

      <main className="pt-28 pb-24 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {!selectedPost ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <SectionHeading title="ENCRYPTED_LOGS" align="left" />

              {/* Search Bar stil Ctrl+F / F3 (sub navbar / deasupra feed-ului, vizibil pe toate ecranele) */}
              <div className="mt-8 mb-6 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                <div className="relative flex-1">
                  <Search className="h-4 w-4 text-primary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <Input
                    ref={searchInputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Grep title, summary, or full post content (tshark, nmap, DefCamp, 1623)..."
                    className="pl-10 pr-24 bg-black/75 border-primary/40 focus:border-primary text-white rounded-none h-11 text-sm"
                  />
                  <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                    {query && (
                      <button
                        type="button"
                        onClick={() => setQuery("")}
                        className="text-gray-400 hover:text-primary p-1 cursor-pointer"
                        title="Clear search"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                    <span className="hidden md:inline-block text-[10px] px-1.5 py-0.5 border border-primary/30 text-primary/80 bg-primary/5">
                      Ctrl+K / /
                    </span>
                  </div>
                </div>

                {/* Buton toggle filtre doar pe mobil / tabletă */}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setMobileFiltersOpen((prev) => !prev)}
                  className="lg:hidden border-primary/40 text-primary hover:bg-primary/10 rounded-none h-11 px-4 justify-between"
                >
                  <span className="flex items-center gap-2 text-xs font-bold">
                    <Filter className="h-4 w-4" /> Filters
                  </span>
                  <span className="text-xs ml-2 text-primary/80">
                    {mobileFiltersOpen ? "HIDE" : "SHOW"}
                  </span>
                </Button>
              </div>

              {/* Panou filtre pe mobil */}
              {mobileFiltersOpen && (
                <div className="lg:hidden mb-6">{filterSidebarContent}</div>
              )}

              {/* Rezumat rezultate active */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-400 border-b border-primary/15 pb-3">
                <span>
                  Showing{" "}
                  <strong className="text-primary">{filteredPosts.length}</strong>{" "}
                  of <strong className="text-white">{BLOG_POSTS.length}</strong>{" "}
                  logs
                  {query.trim() && (
                    <>
                      {" "}
                      matching <span className="text-primary">"{query.trim()}"</span>
                    </>
                  )}
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-primary hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" /> Clear all filters
                  </button>
                )}
              </div>

              {/* Layout principal: Sidebar sticky pe desktop + Lista de postări */}
              <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 items-start">
                <aside className="hidden lg:block lg:sticky lg:top-24">
                  {filterSidebarContent}
                </aside>

                <div className="grid gap-6">
                  {filteredPosts.length === 0 ? (
                    <Card className="p-8 text-center border-primary/25 bg-black/60">
                      <p className="text-primary font-bold mb-2">
                        NO_MATCHING_LOGS_FOUND
                      </p>
                      <p className="text-sm text-gray-400 mb-5">
                        Nu am găsit niciun articol care să se potrivească cu
                        filtrele sau termenul căutat în conținut.
                      </p>
                      <Button
                        type="button"
                        onClick={resetFilters}
                        variant="outline"
                        className="border-primary text-primary hover:bg-primary/10 rounded-none"
                      >
                        Reset Filters
                      </Button>
                    </Card>
                  ) : (
                    filteredPosts.map((post, idx) => {
                      const snippet = getContentSnippet(post, query);

                      return (
                        <Card
                          key={post.id}
                          delay={idx * 0.05}
                          className="cursor-pointer group border-primary/20 hover:border-primary/60 transition-all"
                        >
                          <div onClick={() => setSelectedPost(post)}>
                            <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                              <div className="flex flex-wrap items-center gap-3">
                                <span className="text-primary text-xs flex items-center gap-1.5">
                                  <Calendar className="h-3.5 w-3.5" /> {post.date}
                                </span>
                                <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 bg-primary/10 text-primary border border-primary/30">
                                  {post.category}
                                </span>
                              </div>
                              <BookOpen className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>

                            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                              {highlightText(post.title, query)}
                            </h3>

                            <p className="text-gray-400 text-sm">
                              {highlightText(post.summary, query)}
                            </p>

                            {/* Snippet din interiorul articolului când se caută un termen */}
                            {snippet && (
                              <div className="mt-4 p-3 bg-primary/5 border-l-2 border-primary text-xs text-gray-300 leading-relaxed">
                                <span className="text-primary font-bold mr-2">
                                  [CONTENT_MATCH]
                                </span>
                                {highlightText(snippet, query)}
                              </div>
                            )}
                          </div>
                        </Card>
                      );
                    })
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-4xl mx-auto bg-black/40 backdrop-blur-md p-6 sm:p-8 border border-primary/20"
            >
              <Button
                variant="ghost"
                onClick={() => setSelectedPost(null)}
                className="mb-8 text-primary hover:text-white hover:bg-primary/10 p-0"
              >
                <ChevronLeft className="mr-2 h-4 w-4" /> RETURN_TO_FILES
              </Button>

              <div className="mb-8">
                <div className="mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-primary/10 text-primary border border-primary/30">
                    {selectedPost.category}
                  </span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  <GlitchText text={selectedPost.title} />
                </h1>
                <div className="text-primary text-sm font-bold border-b border-primary/20 pb-4">
                  TIMESTAMP: {selectedPost.date}
                </div>
              </div>

              <div
                className="prose prose-invert prose-primary max-w-none  
                                  prose-headings:text-primary  
                                  prose-strong:text-white 
                                  
                                  prose-code:text-black 
                                  prose-code:bg-primary/80 
                                  prose-code:px-1.5 
                                  prose-code:py-0.5 
                                  prose-code:rounded-md
                                  prose-code:font-bold
          
                                  prose-code:before:content-none 
                                  prose-code:after:content-none
                
                                  prose-blockquote:border-l-0 
                                  prose-blockquote:pl-10 
                                  prose-blockquote:italic
                                  prose-blockquote:text-gray-400"
              >
                <ReactMarkdown
                  components={{
                    pre: ({ node, ...props }) => <CodeBlock {...props} />,
                    code: ({ node, inline, ...props }: any) => {
                      return inline ? (
                        <code
                          {...props}
                          className="bg-primary/20 text-primary px-1 rounded"
                        />
                      ) : (
                        <code {...props} />
                      );
                    },
                  }}
                >
                  {selectedPost.content}
                </ReactMarkdown>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}