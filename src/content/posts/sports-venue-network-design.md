---
title: "Designing a Network for 120,000 People on 10 Acres"
summary: How my team designed the network for a large outdoor sports venue, from Wi-Fi coverage and switching to streaming ten events at once, and the security choices behind it.
date: 2026-12-08
tags: [Networking, Network Design, Wireless, Security]
draft: true
---

<!--
  DRAFT. Two things to check before publishing:
  1. "My part" section: tell me what you personally worked on, or delete that section.
  2. "What I took away": my wording, built from the report. Confirm it sounds like you.
  3. Teammates: the post says "a five-person team" without names. Tell me if you want to credit them.
-->

For the final project in IST 220 (Networking and Telecommunications) in fall 2024, my five-person team wrote a full network design and implementation proposal for a fictional client: **Sports Games**, a nearly 60-year-old organization that runs a statewide sports event on a 10-acre site in Nebraska.

The brief sounded simple: give everyone on site a reliable connection, and stream **at least ten events at the same time**. The numbers made it hard. Attendance ranged from 30,000 people to **120,000** at their most recent track event, and the average person on site was 25 years old, which means a lot of phones, a lot of video, and very little patience for buffering.

## The problem: one point of failure

The venue's entire telecommunications setup was four nearby **cell towers**. There was no Wi-Fi at all. Cellular coverage reached the whole site, but relying on it alone meant:

- If a carrier had an outage or was attacked, everyone on that carrier lost service.
- If a tower went down in a storm or for maintenance, part of the venue lost coverage.
- In the worst case, people couldn't reach emergency services.

For an event this size, that's a reliability problem and a safety problem. Our job was to add a network that would keep working even when the towers didn't.

## The design

The proposal is a classic layered network: devices connect at the edge, traffic moves up through switches, and only traffic that needs the internet leaves through a single gateway.

![Logical topology: internet, gateway router, firewall, main switch, relay switches, access points, and cameras with encoders](/images/network-design/topology.webp)

From the top down:

- **Gateway router:** a Ubiquiti EdgeRouter Infinity (ER-8-XG), about $2,000, at the venue entrance where the gigabit broadband connection comes in. We chose it for its packet processing power and because it supports **multiple WAN connections**, so the venue can stay online if one internet provider has problems.
- **Firewall:** Fortinet FortiGate, placed between the gateway and the internal network.
- **Main switch:** a Cisco Catalyst 9500-24X-A, the hub of the whole network, with up to 160 Gbps of switching capacity and 10 Gbps ports. It also has **two power supplies**, so a single failure doesn't take the network down. At $7,700 on sale (normally around $19,000), it was the biggest single line item, and the one we were least willing to cut.
- **Relay switches:** seven Cisco C9200-24P-E switches spread across the high-traffic areas: fields, courts, bleachers, entrances, and concessions. They use **Power over Ethernet** to power the access points through the same cable that carries their data, and they're on backup power. Seven at roughly $1,000 each came to about $7,000.
- **Wireless access points:** Ubiquiti UniFi U6 Enterprise, $279 each, with 2.4, 5, and 6 GHz radios, support for thousands of simultaneous connections, and **WPA3** encryption.

## Covering 10 acres with Wi-Fi

The hardest part to picture was coverage. We modeled the site as a grid, with each access point covering about 5,000 square feet, and overlapped the coverage areas so there would be no dead spots. Each cluster of access points connects to its nearest relay switch, and all seven relay switches connect back to the main switch.

![Coverage map of the 10-acre site: access points in a grid, seven relay switches, the main switch, and the gateway router](/images/network-design/coverage.webp)

In the map, the red X's are access points, the gray squares are relay switches, the large rectangle is the main switch, and the blue circle on the right is the gateway router at the entrance.

## Streaming ten events at once

Streaming drove a lot of the design. We planned for **28 cameras**: 25 fixed at ground level and three overhead for a bird's-eye view. We picked Canon PTZ cameras ($2,000 each) for **4K at 60 frames per second** and remote control.

Raw 4K video is far too large to push across the network, so the cameras feed **seven Haivision Makito X4 encoders**, each compressing four camera feeds at once with very low latency. From there, the streams travel through the relay switches like any other traffic.

To make sure streams didn't fight with everyone's phones for bandwidth, we set **traffic priorities**: live streams first, then photo and video sharing, then everything else.

For distribution, we proposed **LiveBarn**, which costs the venue nothing up front. Attendees add about $15 to their ticket for streaming access, and the venue gets 30% of the streaming revenue back. Each account is limited to one device at a time to prevent account sharing.

## The security side

As a cybersecurity student, this is the part I find most interesting. A bigger network means more ways in, especially when it's open to tens of thousands of strangers. The design handles that in a few layers:

- **Segmentation with VLANs.** The main switch separates traffic into virtual networks, so administration, staff, and emergency services aren't on the same network as the public Wi-Fi and the streams.
- **Least privilege by default.** We picked FortiGate partly because it automatically discovers new devices and gives them minimal access. With this many guests, every new phone should start with the fewest privileges possible.
- **Encrypted Wi-Fi.** The access points use WPA3, so data is protected in transit over the air.
- **Availability as a security goal.** Multiple internet connections, dual power supplies on the main switch, and backup power on the relay switches all keep the network running through failures. Keeping services up is part of security, a lesson I got to test firsthand later in a [Red vs. Blue competition](/writing/red-vs-blue-recap/).

## Rolling it out

Our implementation plan ran about **two months**, mapped out on a Gantt chart in 10-day blocks:

1. Survey and map the site, and confirm the broadband and ISP details are still accurate.
2. Meet with Sports Games' network staff to review the plan, then walk the site together to confirm every device has a place to go.
3. Measure the existing network's bandwidth and latency with a tool like SolarWinds, so we could prove afterward that the upgrade actually helped.
4. Order and install the equipment.
5. Configure and test everything.
6. Train staff on what changed and how to use it.

We also called out the risks: costs running over budget, delivery delays pushing back the timeline, vendors being slow to help, and technical problems that come with installing dozens of devices across 10 acres.

## My part

<!-- CHECK: Tell me what you personally worked on (e.g. a section of the report, the hardware research, the coverage map, the security section), and I'll write this section. Or delete it. -->

## What I took away

<!-- CHECK: My summary of the tradeoffs in the report. Make sure it matches what you'd actually say. -->

The biggest lesson was that network design is a series of tradeoffs. Fiber or Ethernet for internal links is speed against cost. A $7,700 switch is hard to justify until you consider what happens if the hub of the network fails during an event with 120,000 people. And every feature that makes a network easier to use for the public, like open Wi-Fi everywhere, has to be matched with something that keeps it safe.
