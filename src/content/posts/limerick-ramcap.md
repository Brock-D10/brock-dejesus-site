---
title: "Ranking the Risks at a Nuclear Plant with RAMCAP"
summary: A team risk assessment of the Limerick Generating Station, using the RAMCAP framework to score four threats and decide which to accept, mitigate, or transfer.
date: 2026-05-01
period: Spring 2026
tags: [Risk Assessment, Critical Infrastructure, RAMCAP]
draft: false
---

The **Limerick Generating Station** sits on the Schuylkill River in Pottstown, Pennsylvania. It can produce 2,317 megawatts, enough for more than 2 million homes, and about 250,000 people live within 10 miles of it.

In spring 2026, five of us ran a full risk assessment of the plant using **RAMCAP**, a framework built for exactly this kind of critical infrastructure. Our job was to find the biggest risks, score them, and recommend what the plant should do about each one.

## Why risk management matters here

We opened the presentation with Chernobyl, because it shows what happens when risk management fails at a nuclear plant. The 1986 disaster wasn't a single technical failure. A reactor design with a known flaw, a safety test that bypassed critical systems, and a culture that put schedules ahead of safety all lined up at once. The result was roughly 335,000 people permanently evacuated, a 2,600 km² exclusion zone, and costs in the hundreds of billions of dollars.

Limerick is already well protected. The Nuclear Regulatory Commission requires 24/7 armed security, and the plant has perimeter barriers and intrusion detection, cybersecurity controls, redundant safety systems like diesel generators and backup cooling, and public alarm tests every six months. The question we asked was where risk remains despite all of that.

## What RAMCAP is

RAMCAP stands for **Risk Analysis and Management for Critical Asset Protection**. It was developed by the American Society of Mechanical Engineers for the U.S. Department of Homeland Security, and it's used across water, wastewater, electricity, and nuclear power. It works in seven steps:

1. **Asset characterization:** what are you protecting, and why does it matter?
2. **Threat characterization:** what could go wrong?
3. **Consequence assessment:** how bad would it be?
4. **Vulnerability assessment:** what weaknesses could be exploited?
5. **Threat likelihood:** how likely is it?
6. **Risk and resilience estimation:** put a number on the risk.
7. **Risk management:** decide what to do about it.

We also compared it with two frameworks I use more often in cybersecurity:

| Framework | Best for |
| --- | --- |
| RAMCAP | Big-picture risk planning for infrastructure, covering both physical and cyber threats |
| NIST CSF | Managing and improving a cybersecurity program day to day |
| FAIR | Putting cyber risk in financial terms |

RAMCAP fit best here because Limerick's biggest risks aren't only cyber. Floods and power lines matter just as much as networks.

## The four risks

After mapping the plant's critical systems (reactor coolant, safety injection, radiation monitoring, the grid connection, the Schuylkill River, and the roads in and out), we focused on four risks:

- **Equipment failure**, including aging equipment in the generation process.
- **Insider sabotage**, whether accidental or on purpose.
- **Flooding** from the Schuylkill River.
- **Power grid failure** outside the plant.

## Scoring them

RAMCAP scores risk with a simple formula:

**Risk = Threat likelihood × Vulnerability × Consequence**

| Risk | Score (T × V × C) | Priority | Decision |
| --- | --- | --- | --- |
| Insider sabotage | 18 | Medium/High | Mitigate |
| Power grid failure | 16 | Medium/High | Mitigate |
| Equipment failure | 12 | Medium | Accept |
| Flooding | 4 | Low | Transfer |

The decision column is where the analysis becomes a plan. There are three ways to treat a risk:

- **Accept** it when fixing it would cost more than the risk itself, and keep monitoring it.
- **Mitigate** it when you can lower the likelihood or the impact and the cost is justified.
- **Transfer** it, usually through insurance, when you can't control it but can shift the financial hit.

## What we recommended

**Equipment failure: accept.** No amount of maintenance will stop every breakdown. Regular maintenance keeps the risk down, but spending more to chase it to zero would waste money on a problem that can't be fully solved.

**Power grid failure: mitigate.** If Limerick produced 55,600 MWh a day and sold it at $50 per MWh, a day offline would cost about **$2.78 million** in lost revenue. Our plan was to add or diversify offsite transmission lines, find weak points with grid reliability studies, keep the emergency diesel generators and batteries tested and fueled, and protect transmission lines from storms, flooding, heat, and wildfire.

**Insider sabotage: mitigate.** This was the highest-scoring risk, and it's the one closest to my field. A U.S. government report puts the cost of a nuclear plant shutdown at about $249,000 to $310,000 per day, and industry data puts unscheduled shutdowns at around $1.25 million in total. Our plan used the same controls I'd recommend for any organization worried about insider threats:

- **Personnel reliability:** thorough background checks, periodic reinvestigations, and watching for stressors linked to insider risk.
- **Least privilege:** employees get only the access they actually need.
- **Two-person integrity and separation of duties:** no single person can carry out a high-consequence action alone.
- **Cybersecurity monitoring:** watching for unusual access patterns and privilege escalation, strong authentication and audit logging, and keeping critical systems segmented from everything else.

**Flooding: transfer.** It's extremely hard to fully control the risk of the Schuylkill flooding, so we recommended more natural disaster insurance. Transfer doesn't make a flood less likely, and the plant could still lose time to repairs, but it keeps a disaster from also becoming a financial crisis.

## My part

I owned the second half of the presentation: **risk analysis and management**. That meant rating each risk's threat and vulnerability, deciding whether to accept, mitigate, or transfer it, explaining those three strategies, and building the treatment plans: accepting equipment failure, the grid failure and insider sabotage mitigation plans with their cost figures, and transferring the flood risk through insurance.

## What I took away

The biggest takeaway for me was how much of risk management is deciding what *not* to fix. Equipment failure scored higher than flooding, yet we accepted one and insured the other, because the right answer depends on what each option costs, not just on the score. I also noticed how directly cybersecurity applies outside of IT: least privilege, separation of duties, and monitoring were our strongest defenses against the top risk at a nuclear plant.
