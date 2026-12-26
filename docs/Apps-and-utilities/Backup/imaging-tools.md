---
title: Imaging and Cloning Tools
description: "Disk imaging and system deployment tools: Clonezilla for local bare-metal backup and restore, and FOG for PXE-based network imaging across a fleet."
tags: [tooling, backup, storage]
---

# Imaging and Cloning Tools

These tools capture a machine's disk or partitions as an image and write it back to the same hardware or another machine. Clonezilla is a local, bootable imaging tool; FOG is a server-based deployment system that images machines over the network.

## Clonezilla

[Clonezilla](https://clonezilla.org/) is a free, open-source (GPLv2) partition and disk imaging/cloning program for system deployment, bare-metal backup and recovery.

- **Saves used blocks**: For supported filesystems, [Partclone](https://partclone.org/) copies only occupied blocks, which makes imaging faster and the image smaller. Unsupported filesystems fall back to a sector-by-sector copy with `dd`.
- **Boots from live media**: Clonezilla live runs from a CD/DVD or USB drive and is intended for single-machine backup and restore.
- **Stores images in several places**: The image can live on a local disk, or on an SSH, Samba, NFS or WebDAV server. Images can be encrypted.
- **Multi-machine cloning**: Massive deployment (40+ machines) is handled by Clonezilla lite server (unicast, broadcast, multicast, BitTorrent) or Clonezilla SE, which is part of DRBL and supports PXE and Wake-on-LAN.
- **Limits worth knowing**: The target partition must be at least as large as the source, the partition being imaged must be unmounted, and Clonezilla cannot mount an image to restore a single file.

Links:

- [Clonezilla homepage](https://clonezilla.org/)
- [Download Clonezilla](https://clonezilla.org/downloads.php)
- [Step-by-step documentation](https://clonezilla.org/clonezilla-live-doc.php)
- [2016 talk: Unattended System Deployment for Cloud and Big Data Computing Environment](https://clonezilla.org/lecture-materials/019_OSC_Tokyo_Fall_2016/slides/OSC2016-Tokyo-Fall.pdf)

## FOG

[FOG](https://fogproject.org/) is a free, open-source Linux-based imaging solution that captures, deploys and manages Windows, Linux and macOS machines. It is aimed at network-based deployment of many hosts rather than single-machine backups.

- **Network boot, no media**: Clients boot over PXE and download a small Linux environment from a TFTP/HTTP server; no boot disks or CDs are needed.
- **Web interface**: Imaging jobs, hosts and deployment settings are managed through a PHP web UI on the FOG server.
- **Flexible imaging**: Supports partition, full disk, multiple disk, resizable and raw image types, and can multicast an image to many clients at once.
- **Fleet management**: Beyond imaging, it offers snapins to run software installs or scripts on clients, hostname and domain joining, printer management, disk wiping and a client agent for remote management from the web UI.

Links:

- [FOG Project homepage](https://fogproject.org/)
- [FOG documentation](https://docs.fogproject.org/)
- [What is FOG?](https://docs.fogproject.org/en/latest/introduction/)
- [Source code on GitHub](https://github.com/FOGProject/fogproject)
- [Introduction to FOG, the open-source Ghost equivalent (linuxhint)](https://linuxhint.com/introduction-to-free-open-source-ghost/)

## References

- [Clonezilla: What is Clonezilla?](https://clonezilla.org/)
- [Clonezilla step-by-step documentation](https://clonezilla.org/clonezilla-live-doc.php)
- [FOG documentation: What is FOG](https://docs.fogproject.org/en/latest/introduction/)
- [FOG Project source code](https://github.com/FOGProject/fogproject)
- [Partclone](https://partclone.org/)
