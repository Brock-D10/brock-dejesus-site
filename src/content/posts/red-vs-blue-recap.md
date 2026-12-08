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

<!-- CHECK: I assumed these first steps. Replace with what you actually did first. -->

The first hour is where most of the outcome gets decided, because the red team often has a foothold before you do. On my Windows box, I started by figuring out who could log in:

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

<!-- CHECK: My guess at why your uptime was best. Replace with your own explanation. -->

Looking back, I think our uptime came from treating availability as the priority, not an afterthought. It's tempting in a competition like this to lock everything down as hard as possible, but a service the scoring engine can't reach counts the same as a service the red team took down. We hardened around WinRM and SMB instead of shutting them off, and when something did go down, getting it back up came before hunting for whoever broke it.

## What I'd do differently

<!-- CHECK: Placeholder lessons. Replace with what you'd actually change. -->

- **Prepare scripts before the day.** Having account audits and service checks ready as scripts would have saved time in the first hour.
- **Prepare for the executive briefings.** Explaining an incident to leadership in plain language is a separate skill, and it's worth practicing as much as the technical side.

Third overall out of seven, and first in keeping services alive, was a result I'm proud of. I'm looking forward to the next one.
