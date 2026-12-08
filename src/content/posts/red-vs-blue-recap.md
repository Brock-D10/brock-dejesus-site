---
title: "Red vs. Blue: How We Finished First in Service Uptime"
summary: Eight hours defending Windows against Penn State's red team. My team placed 1st in service uptime and 3rd overall out of seven blue teams.
date: 2026-12-08
tags: [Blue Team, Windows, Active Directory, Competition]
draft: true
---

<!--
  DRAFT. Before publishing, check every section marked "CHECK" below.
  Those parts are reasonable guesses, not things you told me happened.
  Change anything that isn't accurate, then set draft: false at the top.
-->

This fall I competed in Penn State's internal CCSO Red vs. Blue competition. Seven blue teams spent eight hours defending their own networks while Penn State's main red team attacked all of us at once. My team finished **first in service uptime** and **third overall**.

## The setup

Each blue team got the same environment and the same job: keep the scored services running while the red team tried to break in, persist, and knock things offline. My team had eight people, and we split up the machines.

My main responsibility was a **Windows 10** machine running **WinRM** and **SMB**. Both were scored services, so I couldn't just turn them off to stay safe. They had to stay reachable the whole time. I also helped defend the team's **Windows Active Directory** server on another box.

The competition also had a second side to it: a **white team** playing the role of company leadership. At points during the day, we had to brief a "C-suite" on what we were seeing, what was happening to the business, and what we should tell customers. Translating technical events into decisions for executives turned out to be one of the hardest skills tested all day.

## The first hour

<!-- CHECK: The specific commands and steps below are still my assumption. Swap in what your hardening scripts actually did. -->

The first hour is where most of the outcome gets decided, because the red team often has a foothold before you do. We didn't improvise it: we walked in with a plan and hardening scripts we'd built ahead of time. On my Windows box, that meant starting with who could log in:

```powershell
Get-LocalUser | Select-Object Name, Enabled, LastLogon
Get-LocalGroupMember -Group "Administrators"
```

Any account I didn't recognize got disabled, and every legitimate account got a new password. Next I looked at what the box was exposing and what was already connected to it:

```powershell
Get-SmbShare
Get-NetTCPConnection -State Established
Get-ScheduledTask | Where-Object State -ne "Disabled"
```

For SMB, I removed shares that didn't need to exist and turned off SMBv1. For WinRM, I made sure only the accounts that needed remote access had it. The goal was to shrink what the red team could use without breaking the services we were scored on.

On the Active Directory side, we went through the same exercise at the domain level: checking who was in Domain Admins and resetting passwords on privileged accounts.

```powershell
Get-ADGroupMember -Identity "Domain Admins"
Get-ADUser -Filter * -Properties LastLogonDate | Select-Object Name, Enabled, LastLogonDate
```

## What the red team tried

<!-- CHECK: I didn't know what attacks you saw. Describe one or two real ones here, e.g. a backdoor account, a scheduled task, a reverse shell, password spraying, a service being stopped. -->

Throughout the day, I kept an eye on failed logons in the Security log to spot password guessing against WinRM and SMB:

```powershell
Get-WinEvent -FilterHashtable @{ LogName = 'Security'; Id = 4625 } -MaxEvents 20
```

## How we kept services up

Our uptime came down to one thing: **preparation**. Most of what decided the day happened before the competition started.

**We did our homework on the red team.** Our OSINT on the red team gave us a good picture of what they were likely to try against us. Instead of reacting to every attack as a surprise, we already knew a lot of what was coming and where to look.

**We had hardening scripts ready.** We built them before the competition, so locking down our machines took minutes instead of the first few hours of the day. That's time the red team didn't get to work with.

**We had a plan for keeping services up.** Everyone knew which services they owned and what had to stay running. When something needed attention, we weren't debating what to do next.

**We took physical security seriously.** Red vs. Blue isn't only about the network. We kept tight control of our room and our machines, so the red team couldn't use physical access as an easy way in.

Put together, that preparation let us harden WinRM, SMB, and Active Directory without breaking them. A service the scoring engine can't reach counts the same as one the red team took down, so keeping things running mattered as much as keeping attackers out.

## What I'd do differently

<!-- CHECK: Placeholder lesson. Replace with what you'd actually change, or add more. -->

- **Prepare for the executive briefings as much as the technical side.** We prepared hard for the attacks. Explaining an incident to leadership in plain language is a separate skill, and next time I'd practice it just as deliberately.

Third overall out of seven, and first in keeping services alive, was a result I'm proud of. The biggest lesson I took away is that a good defense starts well before the attack does.
