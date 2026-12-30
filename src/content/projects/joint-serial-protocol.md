---
title: Serial protocol for robot joint controllers
summary: A UART protocol and C++ library that let Linux read or change any shared value in the joint firmware at run time, built for fast development on test rigs.
period: "2026"
featured: true
order: 3
tags: [embedded, software]
highlights:
  - "Any value the firmware shares can be read or changed from Linux or Python while it runs, with no rebuild"
  - "One schema file defines every field for the STM32, the Linux library and the Python tools"
  - "Batched, checksummed packets for up to eight joints on one link, with lost packets detected"
role: Protocol design, and the libraries for both ends
team: Solo, at Clutterbot
tools: [C++20, STM32, UART, COBS, CRC32, pybind11, GoogleTest]
myPart:
  - Designed the protocol and wrote the transport library for both the STM32 and Linux
  - Wrote the schema system, and the Linux client with its Python bindings
  - Added error counters, bandwidth reporting and log events to the transport
cover: ../../assets/projects/joint-serial-protocol/packet-cover.svg
coverAlt: Diagram of a packet, made of a header, repeated fields with a joint bitmap, and a CRC32
videos: []
draft: false
---

## The problem

The [joint firmware](/projects/joint-motor-controller/) and its Linux tools changed constantly while they were being developed. With a fixed message format, every new value to watch or tune meant changing the format, rebuilding both sides and flashing again. The comms code was shared by the firmware and every Linux tool, so each change touched all of them. Six joints shared one link.

The protocol was mostly for development and test rigs, so I made it flexible at run time and kept packets small.

## How it works

Every value the firmware shares is a field, defined once in a schema file. On the STM32 the schema becomes a fixed table with no heap allocation. On Linux it becomes a lookup by name, so a Python tool can read or set any field without new code on either side.

A packet is a batch of fields to read or to write.

<figure>

![A packet: a one-byte header with a read or write flag and a sequence number, then for each field a field ID, a joint bitmap for arrays and the values, then a CRC32. An example reply carries the position of joints 0 and 2 with the bitmap 0000 0101. On the wire, each COBS-encoded packet sits between zero bytes](../../assets/projects/joint-serial-protocol/packet.svg)

<figcaption>The packet layout, an example reply, and the framing on the wire.</figcaption>
</figure>

- A field that holds a value per joint carries a bitmap of the joints included, so a packet can carry one joint without sending all six.
- A reply echoes the sequence number of its request. Each side counts gaps in the sequence to detect lost packets.
- COBS framing removes every zero byte from inside a packet, so a zero only ever marks the end of one. After a corrupted byte, the receiver finds the next packet at the next zero.
- The CRC32 uses the same settings as the STM32's hardware CRC unit, so the firmware checks packets in hardware.

Because a tool asks for fields by ID instead of expecting a fixed message, firmware and tools from slightly different versions could often still work together, as long as new fields were added at the end of the schema. That made it simpler to know when an update was really needed. Identity, heartbeat and health fields sit in a fixed core range, separate from the application's fields, so they stay the same across versions.

## On the STM32

Bytes arrive from the UART by DMA into a lock-free ring buffer, and the main loop decodes whole packets from it, so the receive interrupt never waits on the control loop. The number of packets handled per pass is capped, so a flood of messages cannot starve the control loop.

Log events are tokenised, so each is sent as a 7-byte ID and values rather than as text, over the same link or as text on a separate debug UART. A repeated event is sent once, then for the next second only counted, so a fault inside a 500 Hz loop cannot flood the link. The board also reports how much of the UART's bandwidth it is using in each direction.

## On Linux

The C++ client runs the link on its own thread, sends the heartbeat the firmware watches for, detects a lost connection and notices when the board comes back. A verified write sets a field and reads it back to confirm it. Python bindings through pybind11 expose all of it. The tuning tools and the encoder calibration are built on them, and I ported the [life-test rig](/projects/actuator-life-test-rigs/) software to them.

The link was set by the hardware. The bench boards used USB to UART, and on the robot the compute unit's UART pins connect directly, so the bench setup imitated the robot. It ran at 115200 baud, and the client supports up to 921600 as headroom if the joints ever saturated the link.

The library has no hardware dependencies, so the framing, checksum and ring buffer are unit tested on a PC in CI.

## Why these choices

I treated the link as one that would lose or corrupt bytes now and then, because we had seen comms dropouts before without finding their cause. That made getting back in step after an error the first requirement. With a length prefix, one corrupted length byte can leave the receiver misreading everything after it until something else resynchronises it. With COBS, the next zero byte always marks a packet boundary. SLIP-style escaping also resynchronises, but its overhead grows with every control byte in the data, so a packet's size depends on its contents. COBS adds at most one byte in every 254, which is small and predictable. I had also seen it work reliably on my university VEXU robots. COBS/R, a variant that often saves one more byte, is a compile-time option I added to benchmark it, not to run on the robot.

On the STM32 we used, the hardware CRC unit only calculates CRC32, so the check costs the processor almost nothing. A software CRC16 would save two bytes per packet, and I kept that in reserve in case the link ran short of bandwidth.

## What I would change

- **Flash firmware over the same link.** The core fields were meant to be shared with a bootloader, possibly in two stages so the bootloader could update itself. I designed for it but did not build it.
- **Check the schema version when connecting.** The fields for it exist, but nothing checks them yet. Field IDs also come from their position in the schema file, so adding a field in the middle renumbers the fields after it.
- **Acknowledge writes in the protocol,** instead of the host reading each value back.
- **Choose the joints per field in a batch.** The packet format gives every array field its own joint bitmap, but the Linux client applies one bitmap to every array field in a batch.
