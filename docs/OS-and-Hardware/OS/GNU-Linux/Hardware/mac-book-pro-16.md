---
title: "MacBook Pro 16 (2019) on Linux"
description: "Linux setup notes for the MacBookPro16,1 (A2141): Omarchy support, Ubuntu T2 notes, suspend, Touch ID, GPU switching and shared configuration."
tags: [hardware, linux]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# MacBook Pro 16 (2019) on Linux

Notes for running Linux on the 2019 16-inch MacBook Pro (`MacBookPro16,1`, A2141). Omarchy with the `linux-t2` kernel is the current path; legacy Ubuntu T2 notes are kept alongside. Shared configuration lives in [Common configuration](#common-configuration), and distro-specific steps are split into tabs.

## Hardware

- Intel Core i7 2.6 GHz
- AMD Radeon Pro 5300M 4 GB + Intel UHD 630 (hybrid graphics)
- 16 GB DDR4 2667 MHz
- Apple T2 security chip
- Broadcom BCM4364 Wi-Fi

### VGAs detected

```bash
$ lspci | grep -i " VGA"
00:02.0 VGA compatible controller: Intel Corporation CoffeeLake-H GT2 [UHD Graphics 630]
03:00.0 VGA compatible controller: Advanced Micro Devices, Inc. [AMD/ATI] Navi 14 [Radeon RX 5500/5500M / Pro 5300/5500M] (rev 43)
```

## Common configuration

### apple-gmux.conf

Force the internal panel onto the Intel iGPU on both distros:

```bash title="/etc/modprobe.d/apple-gmux.conf"
# Enable the iGPU by default if present
options apple-gmux force_igd=y
```

:::info Omarchy defaults
Omarchy 4.6.0+ already routes the `MacBookPro16,1` panel to Intel at boot through its install-time hardware setup: it adds `apple_gmux.force_igd=1` to the kernel command line, loads `apple_gmux` and `i915` early from the initramfs (`/etc/mkinitcpio.conf.d/mbp16-1-gpu-order.conf`), and adds `softdep i915 pre: apple_gmux` (`/etc/modprobe.d/mbp16-1-gpu-order.conf`). The `/etc/modprobe.d/apple-gmux.conf` option above remains useful for older Omarchy versions or manual setups, and is required on Ubuntu.
:::

### Sleep mode: S3 deep

Use `deep` (S3), never `s2idle`: the dGPU never reaches D3cold and the machine hangs.

:::info Omarchy defaults
Omarchy's T2 setup (`fix-t2.sh`) already adds `pm_async=off mem_sleep_default=deep` to the kernel command line on T2 Macs, so S3 deep is the default after installation. On Ubuntu, or for verification, set it as below.
:::

Persist it with the kernel arg `mem_sleep_default=deep` (see [Kernel args](#kernel-args)), or test it at runtime:

```bash
$ echo deep | sudo tee /sys/power/mem_sleep
```

Verify:

```bash
$ cat /sys/power/mem_sleep
s2idle [deep]
```

On Broadcom BCM4364 Wi-Fi, S3 still needs the Wi-Fi recovery steps in [Suspend and resume](#suspend-and-resume).

## Installation

<Tabs groupId="distro">
  <TabItem value="omarchy" label="Omarchy">
    - **Try from an external SSD:** unlock in macOS Recovery, open **Startup Security Utility**, set **No Security** and **Allow external boot**, then boot with Option (⌥) and pick **EFI Boot**. The internal disk stays untouched.
    - The installer rewrites the ESP of the target disk ([issue #8271](https://github.com/omacom/omarchy/issues/8271)). Installing to an external SSD does not touch the internal macOS ESP.

    :::warning
    On T1/T2 Macs the Apple coprocessor loads firmware from a directory on the EFI System Partition. A full-disk install that replaces the partition map and creates a fresh ESP can permanently break the Touch Bar, camera and Touch ID. Always keep a macOS ESP intact or install on a separate disk.
    :::
  </TabItem>
  <TabItem value="ubuntu" label="Ubuntu T2">
    Install the Ubuntu T2 version. Add the T2 modules to dracut:

    ```bash
    # cat /etc/dracut.conf.d/t2linux-modules.conf
    force_drivers+=" apple-bce "
    ```
  </TabItem>
</Tabs>

## Suspend and resume

<Tabs groupId="distro">
  <TabItem value="omarchy" label="Omarchy">
    - Use **S3 deep** (`mem_sleep_default=deep`), **not** `s2idle` (see [Common configuration](#sleep-mode-s3-deep)).
    - **Without a kernel patch:** GPU, keyboard, trackpad, Touch Bar and audio work (6+ consecutive cycles), but **Broadcom BCM4364 Wi-Fi dies on wake**.
    - **With the `_TTS(0)` patch:** Wi-Fi also survives. See [t2linux/linux-t2-patches PR #91](https://github.com/t2linux/linux-t2-patches/pull/91).
    - **Workaround without patching the kernel:** `systemd-sleep` hooks that unload `brcmfmac` before sleep and reload it after wake ([Discussion #5862](https://github.com/omacom/omarchy/discussions/5862)). Wi-Fi is back in ~2 s.
  </TabItem>
  <TabItem value="ubuntu" label="Ubuntu T2">
    #### Suspend systemd script

    From [gbrow004's gist](https://gist.github.com/gbrow004/096f845c8fe8d03ef9009fbb87b781a4#suspend).

    ```bash
    $ cat /lib/systemd/system-sleep/rmmod.sh
    #!/bin/sh

    case $1 in
      pre)
        rmmod thunderbolt
        rmmod hid_appletb_kbd
        rmmod hid_appletb_bl
        # rmmod apple_ib_tb
        rmmod brcmfmac_wcc brcmfmac
      ;;
      post)
        modprobe thunderbolt
        modprobe hid_appletb_kbd
        modprobe hid_appletb_bl
        # modprobe apple_ib_tb
        modprobe brcmfmac_wcc brcmfmac
        echo 1 > /sys/bus/pci/devices/0000:04:00.2/rescan
        echo LID0 > /proc/acpi/wakeup 2>/dev/null || true
        echo ARPT > /proc/acpi/wakeup 2>/dev/null || true
      ;;
    esac
    ```

    #### Suspend systemd service

    ```bash
    # cat /etc/systemd/system/suspend-fix-t2.service
    [Unit]
    Description=Disable and Re-Enable Apple BCE Module (and Wi-Fi)
    Before=sleep.target
    StopWhenUnneeded=yes

    [Service]
    User=root
    Type=oneshot
    RemainAfterExit=yes

    #ExecStart=/usr/sbin/modprobe -r brcmfmac_wcc
    #ExecStart=/usr/sbin/modprobe -r brcmfmac
    ExecStart=/usr/sbin/rmmod -f apple-bce

    ExecStop=/usr/sbin/modprobe apple-bce
    #ExecStop=/usr/sbin/modprobe brcmfmac
    #ExecStop=/usr/sbin/modprobe brcmfmac_wcc

    [Install]
    WantedBy=sleep.target
    ```

    #### /proc/acpi/wakeup

    ```bash
    # cat /proc/acpi/wakeup
    Device	S-state	  Status   Sysfs node
    PEG0	  S3	*enabled   pci:0000:00:01.0
    GFX0	  S3	*disabled  pci:0000:03:00.0
                *disabled  auxiliary:acpi.video_bus.0
    PEG1	  S3	*enabled   pci:0000:00:01.1
    XHC2	  S3	*enabled   pci:0000:09:00.0
    PEG2	  S3	*enabled   pci:0000:00:01.2
    XHC3	  S3	*enabled   pci:0000:7f:00.0
    RP01	  S3	*enabled   pci:0000:00:1c.0
    ARPT	  S4	*enabled   pci:0000:05:00.0
    RP17	  S3	*enabled   pci:0000:00:1b.0
    EC	  S4	*disabled  platform:PNP0C09:00
    GPUC	  S3	*disabled  pnp:00:00
    BLTH	  S4	*disabled  serial:serial0-0
    XHC1	  S3	*enabled   pci:0000:00:14.0
    ADP1	  S4	*disabled  platform:ACPI0003:00
    LID0	  S4	*enabled  platform:PNP0C0D:00
    ```
  </TabItem>
</Tabs>

## Hibernation (S4)

- **Does not work.** Hardware limitation of the T2: the BCE controller (which owns the internal keyboard, trackpad and Touch Bar) does not survive a real hibernation.
- Not supported by Omarchy or `linux-t2`.
- Omarchy blocks hibernation setup on T2 by default ([PR #9238](https://github.com/omacom/omarchy/pull/9238)).
- `suspend-then-hibernate` is not viable either: there is no RTC with a wake alarm on T2 ([issue #22847](https://github.com/omacom/omarchy/issues/22847)).
- **Alternative:** power off manually if the laptop will not be used for a while.

## Touch ID

Works under Omarchy. `MacBookPro16,1` is the reference model validated for the full `t2touch` cycle: enrollment, verification, persistence across reboots, lock screen and `sudo` PAM.

1. Install `t2touch` from [macintog/t2touch](https://github.com/macintog/t2touch).
2. Enable Touch ID for sudo under **Setup -> Security -> Touch ID for sudo**.

:::warning
Do not install or enable `t2touch` on a Mac that also runs macOS. On the test machine, after `t2touch` had run, macOS removed the account's Touch ID fingerprints and replaced its keybag and login keychain. Keep password authentication enabled and available.
:::

## GPU

<Tabs groupId="distro">
  <TabItem value="omarchy" label="Omarchy">
    - [apple-gmux.conf](#apple-gmuxconf) routes the internal panel through Intel; the dGPU does not drive the display.
    - `amdgpu.runpm=-2` puts the dGPU in D3cold, with no power draw.
    - Omarchy 4.6.0+ routes the panel and its `apple-gmux`/`i915` boot order to Intel automatically (see [apple-gmux.conf](#apple-gmuxconf) and [issue #22009](https://github.com/omacom/omarchy/issues/22009)).
    - [T2 Hybrid GPU Control](https://github.com/kaiT2en/KaiT2en-Fedora) (KAIT2EN) manages GPU switching from a UI.
    - Bonus: with the dGPU out of the loop, S3 deep is cleaner.
  </TabItem>
  <TabItem value="ubuntu" label="Ubuntu T2">
    #### vgaswitcheroo

    To enable the Internal Graphics Device:

    ```bash
    $ echo IGD | sudo tee /sys/kernel/debug/vgaswitcheroo/switch
    ```

    Then check for the `+` character:

    ```bash
    $ sudo cat /sys/kernel/debug/vgaswitcheroo/switch
    0:IGD:+:Pwr:0000:00:02.0
    1:DIS-Audio: :DynOff:0000:03:00.1
    2:DIS: :Pwr:0000:03:00.0
    ```

    Check the active GPU:

    ```bash
    $ glxinfo | grep "OpenGL renderer"
    OpenGL renderer string: Mesa Intel(R) UHD Graphics 630 (CFL GT2)

    $ DRI_PRIME=0 glxinfo | grep "OpenGL renderer"
    OpenGL renderer string: AMD Radeon Graphics (radeonsi, navi14, ACO, DRM 3.64, 7.0.3-1-t2-resolute)

    $ DRI_PRIME=1 glxinfo | grep "OpenGL renderer"
    OpenGL renderer string: Mesa Intel(R) UHD Graphics 630 (CFL GT2)
    ```

    #### Tools

    ##### intel_gpu_top

    ```bash
    sudo apt install intel-gpu-tools
    ```

    Execute `intel_gpu_top`.

    ##### Radeon Profile

    ```bash
    sudo add-apt-repository ppa:radeon-profile/stable
    sudo apt update
    sudo apt install radeon-profile
    ```

    Execute `radeontop`.
  </TabItem>
</Tabs>

## Kernel args

<Tabs groupId="distro">
  <TabItem value="omarchy" label="Omarchy">
    Omarchy's T2 setup already appends `pm_async=off mem_sleep_default=deep`. The recommended command line is:

    ```bash
    mem_sleep_default=deep acpi_osi=!Darwin acpi_osi=Linux amdgpu.runpm=-2
    ```
  </TabItem>
  <TabItem value="ubuntu" label="Ubuntu T2">
    Execute `sudo update-grub` after editing the file.

    ```bash
    $ grep CMDLINE_LINUX_DEFAULT /etc/default/grub
    GRUB_CMDLINE_LINUX_DEFAULT="quiet splash intel_iommu=on iommu=pt pm_async=off intel.modeset=1 amdgpu.modeset=0 i915.enable_guc=3 pcie_aspm=off acpi_mask_gpe=0x6E"
    ```

    - `intel.modeset=1`
    - `amdgpu.modeset=0`: leave the internal GPU preference
    - `i915.enable_guc=3`
    - `pcie_aspm=off`
    - `acpi_mask_gpe=0x6E`: find an item with hundreds of thousands of calls after wake up. Be careful not to disable the T2 chip.

      ```bash
      $ grep . /sys/firmware/acpi/interrupts/gpe* | grep -v "  0"
      ```
  </TabItem>
</Tabs>

## Alternative opinionated configuration

[CurePortal/opinionated-omarchy-mbp16](https://github.com/CurePortal/opinionated-omarchy-mbp16) is a personal configuration tuned for one `MacBookPro16,1` (Core i9-9980HK), not a standard setup. It differs from this guide in a few ways:

- Forces `s2idle` instead of S3 `deep` (see [Suspend and resume](#suspend-and-resume); this guide recommends `deep`).
- Powers off the dGPU at boot through vgaswitcheroo (`amdgpu-off.service`), instead of relying on `amdgpu.runpm=-2` alone.
- Pins both fans at a fixed speed and disables Turbo Boost, replacing `t2fanrd`.
- Adds machine-specific HiDPI, keyboard backlight, Quickshell and Apple-style boot theming, plus an external T2 audio stack.

## Omarchy references

| Topic | Source |
|---|---|
| Install and setup | [Omarchy manual: Mac support](https://omarchy.org/manual/mac-support) |
| Suspend S3 + Wi-Fi | [Issue #14664](https://github.com/omacom/omarchy/issues/14664), [Discussion #5862](https://github.com/omacom/omarchy/discussions/5862) |
| Hibernation blocked | [Issue #9237](https://github.com/omacom/omarchy/issues/9237), [PR #9238](https://github.com/omacom/omarchy/pull/9238), [Issue #22847](https://github.com/omacom/omarchy/issues/22847) |
| Intel-only GPU | [Issue #22009](https://github.com/omacom/omarchy/issues/22009), [T2 Hybrid GPU Control](https://github.com/kaiT2en/KaiT2en-Fedora) |
| Touch ID | [t2touch](https://github.com/macintog/t2touch) |
| ESP rewrite | [Issue #8271](https://github.com/omacom/omarchy/issues/8271) |
| Machine-tuned config | [CurePortal/opinionated-omarchy-mbp16](https://github.com/CurePortal/opinionated-omarchy-mbp16) |

## References

- [t2linux wiki](https://wiki.t2linux.org/)
- [t2linux state](https://wiki.t2linux.org/state/)
- [t2touch](https://github.com/macintog/t2touch)
- [KAIT2EN](https://kait2en.org/documentation.html)
- [gbrow004 suspend gist](https://gist.github.com/gbrow004/096f845c8fe8d03ef9009fbb87b781a4)
- [takachin MBP2017 Linux suspend note](https://takachin.github.io/mbp2017-linux-note/en/suspend-resume.html)
- [julianlam gist](https://gist.github.com/julianlam/166823c982fd20ee4a748442cc77bbef)
- [Ubuntu bug 1072360](https://bugs.launchpad.net/ubuntu/+source/linux/+bug/1072360)
- [Ask Ubuntu: change /sys/power/mem_sleep](https://askubuntu.com/questions/1469680/how-to-change-sys-power-mem-sleep-nothing-is-able-to-change-it-and-all-advice)
