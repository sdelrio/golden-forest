---
title: Window Managers
description: Overview of tiling window managers on Linux, covering X11 window managers (i3, bspwm, awesome) and Wayland-native compositors (Sway, Hyprland, Niri).
date: 20240127
author: sdelrio
tags:
  - linux
  - tooling
---

# Window Managers

A window manager controls how application windows are placed, resized and focused on screen. Tiling window managers arrange windows automatically instead of letting them overlap, and most of the options below can be driven entirely from the keyboard.

On X11 a window manager runs on top of the display server, while on Wayland the compositor handles both display server duties and window management. The sections below are grouped by display server.

## X11 window managers

### i3

[i3](https://i3wm.org/) is a tiling window manager for X11 written from scratch. Windows are arranged in a tree structure with containers, workspaces are assigned to virtual screens for multi-monitor setups, and keybindings use modes (similar to vim) for resizing and other actions. It exposes an IPC interface so external programs can query state and send commands.

- [i3 User's Guide](https://i3wm.org/docs/userguide.html)
- [i3 source code](https://github.com/i3/i3)

#### i3 as WM in xfce4

[Using i3 as WM in xfce4 (without xfdesktop) on Arch](https://github.com/EnricoVogt/xfce4-i3-arch) replaces xfwm4 with i3 while keeping the rest of the Xfce desktop (panel, settings daemon, Thunar).

- Install xfce4 and i3 dependencies
- Set up X to start the xfce4 desktop
- Run `startx`
- Modify the session config to disable session saving, load i3 as the window manager and disable xfdesktop

<iframe width="560" height="315" src="https://www.youtube.com/embed/nZTBxJ_gr8w?si=dIaDvadR8LUl7UmK" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

### bspwm

[bspwm](https://github.com/baskerville/bspwm) is a tiling window manager that represents windows as the leaves of a full binary tree. It only responds to X events and messages on a dedicated socket sent by `bspc`. It does not handle keyboard or pointer input itself; a separate program such as [sxhkd](https://github.com/baskerville/sxhkd) translates keybindings into `bspc` calls. Configuration is a shell script (`$XDG_CONFIG_HOME/bspwm/bspwmrc`) that calls `bspc`.

- [bspwm source code](https://github.com/baskerville/bspwm)
- [sxhkd source code](https://github.com/baskerville/sxhkd)

### awesome

[awesome](https://awesomewm.org/) is a highly configurable framework window manager for X, configured and extended in Lua. It uses tags instead of workspaces: a client can be placed on several tags and several tags can be displayed at once. It implements EWMH, XEmbed, desktop notifications and system tray, and has real multi-head support through XRandR.

- [awesome documentation](https://awesomewm.org/doc/)
- [awesome source code](https://github.com/awesomeWM/awesome)

## Wayland compositors

On Wayland the compositor handles both display server duties and window management, so these projects replace the X11 window manager rather than running on top of one.

### Sway

[Sway](https://swaywm.org/) is a tiling Wayland compositor and a drop-in replacement for i3. It reads your existing i3 configuration and supports most of i3's features plus extras such as Wayland-native output and input configuration. It is built on the wlroots library, which the Sway project also maintains, and is documented through manpages (`man -k sway`).

- [Sway source code](https://github.com/swaywm/sway)
- [Sway wiki](https://github.com/swaywm/sway/wiki)

### Hyprland

[Hyprland](https://hypr.land/) is a dynamic tiling Wayland compositor focused on modern Wayland features, smooth animations and visual customization. Layouts are dynamic rather than fixed containers, with built-in support for master/stack, dwindle and scrolling layouts, plus a plugin system and a dedicated wiki.

- [Hyprland Wiki](https://wiki.hypr.land/)
- [Hyprland source code](https://github.com/hyprwm/Hyprland)

### Niri

[Niri](https://github.com/niri-wm/niri) is a scrollable-tiling Wayland compositor written in Rust. Windows live in columns on an infinite horizontal strip per monitor: opening a new window never resizes existing ones, and workspaces are dynamic and arranged vertically. It includes an overview, tabs, touchpad and mouse gestures, floating windows, and Xwayland support through `xwayland-satellite`.

- [Niri documentation](https://niri-wm.github.io/niri/)
- [Niri source code](https://github.com/niri-wm/niri)

## Comparison

| Window manager | Display server | Tiling model | Notes |
| :--- | :--- | :--- | :--- |
| i3 | X11 | Manual tree of containers | Mature, stable, IPC interface, mode-based keybindings |
| bspwm | X11 | Binary space partitioning tree | Socket-driven via `bspc`, keybindings through sxhkd |
| awesome | X11 | Dynamic, Lua-configured | Tags instead of workspaces, extensible framework |
| Sway | Wayland | Manual tree of containers | Drop-in i3 replacement, uses the i3 config format |
| Hyprland | Wayland | Dynamic | Animations, visual customization, plugin system |
| Niri | Wayland | Scrollable | Infinite strip of columns, dynamic workspaces, overview |

## References

- [i3 Window Manager](https://i3wm.org/)
- [bspwm](https://github.com/baskerville/bspwm)
- [awesome](https://awesomewm.org/)
- [Sway](https://swaywm.org/)
- [Hyprland](https://hypr.land/)
- [Niri](https://github.com/niri-wm/niri)
- [Using i3 as WM in xfce4 on Arch](https://github.com/EnricoVogt/xfce4-i3-arch)
