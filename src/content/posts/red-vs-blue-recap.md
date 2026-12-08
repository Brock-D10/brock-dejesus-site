---
title: "Red vs. Blue: How We Finished First in Service Uptime"
summary: Eight hours defending Windows against Penn State's red team. My team placed 1st in service uptime and 3rd overall out of seven blue teams.
date: 2026-10-01
period: Fall 2026
tags: [Blue Team, Windows, Active Directory, Competition]
draft: false
---

This fall I competed in Penn State's internal CCSO Red vs. Blue competition. Seven blue teams spent eight hours defending their own networks while Penn State's main red team attacked all of us at once. My team finished **first in service uptime** and **third overall**.

## The setup

Each blue team got the same environment and the same job: keep the scored services running while the red team tried to break in, persist, and knock things offline. My team had eight people, and we split up the machines.

My main responsibility was a **Windows 10** machine running **WinRM** and **SMB**. Both were scored services, so I couldn't just turn them off to stay safe. They had to stay reachable the whole time. I also helped defend the team's **Windows Active Directory** server on another box.

The competition also had a second side to it: a **white team** playing the role of company leadership. At points during the day, we had to brief a "C-suite" on what we were seeing, what was happening to the business, and what we should tell customers. Translating technical events into decisions for executives is its own skill, and it was tested just as hard as the technical work.

## Before the competition

Most of our result was decided before the clock started.

**We did our homework on the red team.** Our OSINT gave us a good picture of the tools and techniques they were likely to use, so a lot of what happened that day wasn't a surprise.

**We wrote a playbook.** For my Windows box, I put together a hardening playbook organized in phases: baseline assessment, SMB hardening, WinRM hardening, credential defense, privilege escalation, persistence, detection and logging, and verification. The rule at the top was simple: SMB and WinRM can't be turned off, so the goal is to shrink them to the smallest possible attack surface.

**We built hardening scripts and a step-by-step action plan.** My plan covered what to run, in what order, and what to watch for afterward, down to the exact Windows event IDs that matter:

| Event ID | What it tells you |
| --- | --- |
| 4720 | A new user account was created |
| 4724 | An admin or script reset a user's password |
| 4624 | A successful logon (type 3 = network/SMB, type 10 = RDP) |
| 4625 | A failed logon, a sign of password guessing |
| 4104 | PowerShell script block logging: the full text of scripts being run |

## The first hour

My first move wasn't hardening. It was **finding the attacker**. Before running the hardening script, I checked which outside machines were already connected to the ports I was defending (445 for SMB, 5985/5986 for WinRM, and 3389 for RDP):

```powershell
Get-NetTCPConnection -State Established |
  Where-Object { $_.LocalPort -in 445, 3389, 5985, 5986 } |
  Select-Object LocalAddress, LocalPort, RemoteAddress, RemotePort,
    @{N="Process";E={(Get-Process -Id $_.OwningProcess).Name}}
```

Then I checked the logs for failed logons. One source IP failing repeatedly across several usernames is password guessing:

```powershell
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625} -MaxEvents 20 |
  Select-Object TimeCreated,
    @{N="TargetUser";E={$_.Properties[5].Value}},
    @{N="SourceIP";E={$_.Properties[18].Value}}
```

I also checked for successful remote logons (event 4624, logon types 3 and 10) to catch anyone who had already gotten in.

With the attacker's IP in hand, I ran the hardening script. It:

- **Blocked the attacker's IP** on the SMB, WinRM, and RDP ports with targeted firewall rules, so the services stayed up for everyone else.
- **Disabled SMBv1**, which is behind old remote exploits like EternalBlue.
- **Listed every SMB share and every member of the local Administrators group** so I could verify each one.
- **Turned on PowerShell script block logging**, so any script the red team ran would be recorded in full (event 4104).
- **Checked for recent password resets** (event 4724), a common sign that someone has taken over an account.

Then I removed anyone from the Administrators group who didn't belong there:

```powershell
Remove-LocalGroupMember -Group "Administrators" -Member "SuspectUsername"
```

## Staying ahead of them

After the initial lockdown, the job turned into monitoring and hunting for persistence. I kept checking failed logons, active SMB sessions (`Get-SmbSession`), open connections, and the PowerShell logs for malicious scripts.

For persistence, I watched the two places attackers like to hide: **startup registry keys** and **scheduled tasks**.

```powershell
# Programs set to run at startup for every user
Get-ItemProperty "HKLM:\Software\Microsoft\Windows\CurrentVersion\Run"
Get-ItemProperty "HKLM:\Software\Microsoft\Windows\CurrentVersion\RunOnce"

# Scheduled tasks that didn't come from Microsoft
Get-ScheduledTask | Where-Object { $_.TaskPath -notlike "\Microsoft*" } |
  Select-Object TaskName, State,
    @{N="Action";E={$_.Actions.Execute + " " + $_.Actions.Arguments}}
```

A task running something like `powershell.exe -nop -w hidden -c ...`, or launching a file from a strange path, is a red flag. Those got disabled and deleted on the spot.

## What the red team threw at us

The red team didn't just try to get in. A lot of their attacks were aimed directly at **availability**, the exact thing we were scored on:

- **Stopping services** outright.
- **Changing the ports services ran on**, so the scoring engine couldn't find them.
- **Adding firewall rules** that blocked the ports our services depended on.
- **Password skimmers** to capture credentials as people typed them.
- **Scripts that kept moving their beacons** (the implants that report back to them) to new locations to avoid detection.
- **Forged "golden certificates"** on the domain controller. With a stolen certificate authority key, an attacker can create certificates that let them sign in as any user, and resetting passwords doesn't stop it. It's one of the hardest kinds of persistence to remove.

Seeing that list afterward made it clear why our preparation paid off. When the attacks are aimed at taking services down, the team that can spot the change and restore the service fastest wins on uptime.

## How we kept services up

Our uptime came down to **preparation**:

- **OSINT on the red team** meant we knew much of what was coming.
- **Hardening scripts built ahead of time** meant locking down took minutes, not hours.
- **A clear plan** meant everyone knew which services they owned and what to do when something broke.
- **Strong physical security** meant we kept tight control of our room and our machines, so physical access was never an easy way in.

We hardened WinRM, SMB, and Active Directory without breaking them. A service the scoring engine can't reach counts the same as one the red team took down, so keeping things running mattered as much as keeping attackers out.

## What I'd do differently

In the debrief, we got recommendations that I'm taking into the next competition:

- **Rotate passwords more often** during the competition, not just at the start.
- **Update services** and check credential stores like **LSASS** and PAM for tampering.
- **Watch common system binaries** for anything not behaving the way it should.
- **Use firewalls more aggressively**, with tighter restrictions than blocking a single IP.
- **Hunt persistence more broadly**: scheduled tasks and cron jobs, plus everything else an attacker can use to come back.
- **Audit services, processes, and users** on a regular cycle.
- **Build more scripts and tools** ahead of time.
- **Back up system configurations** and use those backups to restore quickly.

The last one stands out most to me. A known-good config backup would have been the fastest answer to stopped services, changed ports, and rogue firewall rules.

Third overall out of seven, and first in keeping services alive, was a result I'm proud of. The biggest lesson I took away is that a good defense starts well before the attack does.
