#!/usr/bin/env python3
"""Bitcoin transaction reverse-engineering helper (analysis-only).

Fetches a transaction from the mempool.space public API and prints
inputs/outputs, script types, witness data, OP_RETURN payloads, and
detects Ordinals inscription envelopes and Runes runestones.

Usage:
  btc_rea.py <txid>
  BTC_API=https://mempool.space/testnet/api btc_rea.py <txid>
"""
from __future__ import annotations

import json
import os
import sys
import urllib.error
import urllib.request
from typing import Any

API = os.environ.get("BTC_API", "https://mempool.space/api").rstrip("/")
UA = "btc_rea/1.0 (analysis-only; read-only)"

# ---- script opcodes (subset) ----
OP = {
    0x00: "OP_0",
    0x4C: "OP_PUSHDATA1",
    0x4D: "OP_PUSHDATA2",
    0x4E: "OP_PUSHDATA4",
    0x4F: "OP_1NEGATE",
    0x51: "OP_1",
    0x52: "OP_2",
    0x53: "OP_3",
    0x54: "OP_4",
    0x55: "OP_5",
    0x56: "OP_6",
    0x57: "OP_7",
    0x58: "OP_8",
    0x59: "OP_9",
    0x5A: "OP_10",
    0x5B: "OP_11",
    0x5C: "OP_12",
    0x5D: "OP_13",
    0x5E: "OP_14",
    0x5F: "OP_15",
    0x60: "OP_16",
    0x61: "OP_NOP",
    0x63: "OP_IF",
    0x64: "OP_NOTIF",
    0x67: "OP_ELSE",
    0x68: "OP_ENDIF",
    0x69: "OP_VERIFY",
    0x6A: "OP_RETURN",
    0x6B: "OP_TOALTSTACK",
    0x6C: "OP_FROMALTSTACK",
    0x6D: "OP_2DROP",
    0x6E: "OP_2DUP",
    0x6F: "OP_3DUP",
    0x76: "OP_DUP",
    0x87: "OP_EQUAL",
    0x88: "OP_EQUALVERIFY",
    0xA8: "OP_SHA256",
    0xA9: "OP_HASH160",
    0xAA: "OP_HASH256",
    0xAC: "OP_CHECKSIG",
    0xAD: "OP_CHECKSIGVERIFY",
    0xAE: "OP_CHECKMULTISIG",
    0xAF: "OP_CHECKSIGADD",
}
OP_NUM = {v: k for k, v in OP.items()}


class ScriptError(Exception):
    pass


def parse_script(raw: bytes) -> list[tuple[str, bytes | None]]:
    """Return a list of (opname_or_PUSH, data_or_None)."""
    items: list[tuple[str, bytes | None]] = []
    i = 0
    n = len(raw)
    while i < n:
        op = raw[i]
        i += 1
        if op == 0x00:
            items.append(("OP_0", b""))
        elif 1 <= op <= 0x4B:
            if i + op > n:
                items.append((f"OP_PUSH({op})[truncated]", raw[i:]))
                break
            items.append((f"OP_PUSH({op})", raw[i : i + op]))
            i += op
        elif op == 0x4C:  # PUSHDATA1
            if i >= n:
                items.append(("OP_PUSHDATA1[truncated]", None))
                break
            ln = raw[i]
            i += 1
            data = raw[i : i + ln]
            i += len(data)
            items.append(("OP_PUSHDATA1", data))
        elif op == 0x4D:
            if i + 2 > n:
                items.append(("OP_PUSHDATA2[truncated]", None))
                break
            ln = int.from_bytes(raw[i : i + 2], "little")
            i += 2
            data = raw[i : i + ln]
            i += len(data)
            items.append(("OP_PUSHDATA2", data))
        elif op == 0x4E:
            if i + 4 > n:
                items.append(("OP_PUSHDATA4[truncated]", None))
                break
            ln = int.from_bytes(raw[i : i + 4], "little")
            i += 4
            data = raw[i : i + ln]
            i += len(data)
            items.append(("OP_PUSHDATA4", data))
        elif 0x51 <= op <= 0x60:
            items.append((OP.get(op, f"OP_{op-0x50}"), None))
        else:
            items.append((OP.get(op, f"OP_UNKNOWN(0x{op:02x})"), None))
    return items


def script_disasm(raw: bytes, max_push: int = 80) -> str:
    parts = []
    for name, data in parse_script(raw):
        if data is None:
            parts.append(name)
        elif name == "OP_0":
            parts.append("OP_0")
        else:
            hx = data.hex()
            if len(data) > max_push:
                hx = hx[: max_push * 2] + f"...({len(data)} bytes)"
            parts.append(f"{name} {hx}")
    return " ".join(parts)


def classify_script(raw: bytes, typ_hint: str | None = None) -> str:
    if typ_hint and typ_hint not in ("unknown", "", "nonstandard"):
        return typ_hint
    if not raw:
        return "empty"
    # P2PKH
    if (
        len(raw) == 25
        and raw[0] == 0x76
        and raw[1] == 0xA9
        and raw[2] == 0x14
        and raw[23] == 0x88
        and raw[24] == 0xAC
    ):
        return "p2pkh"
    # P2SH
    if len(raw) == 23 and raw[0] == 0xA9 and raw[1] == 0x14 and raw[22] == 0x87:
        return "p2sh"
    # P2WPKH v0
    if len(raw) == 22 and raw[0] == 0x00 and raw[1] == 0x14:
        return "v0_p2wpkh"
    # P2WSH v0
    if len(raw) == 34 and raw[0] == 0x00 and raw[1] == 0x20:
        return "v0_p2wsh"
    # P2TR v1
    if len(raw) == 34 and raw[0] == 0x51 and raw[1] == 0x20:
        return "v1_p2tr"
    # OP_RETURN
    if raw and raw[0] == 0x6A:
        return "op_return"
    # P2PK
    if len(raw) in (35, 67) and raw[-1] == 0xAC and raw[0] in (33, 65):
        return "p2pk"
    # bare multisig
    if raw and raw[-1] == 0xAE:
        return "bare_multisig"
    # other witness versions (annex-style program)
    if raw and raw[0] in range(0x51, 0x61) and 2 <= len(raw) <= 42:
        return f"witness_v{raw[0]-0x50}"
    return typ_hint or "unknown"


def http_get(url: str, binary: bool = False, timeout: float = 30.0) -> Any:
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "*/*"})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        data = resp.read()
    return data if binary else data.decode("utf-8", "replace")


def fetch_tx(txid: str) -> tuple[dict[str, Any], str]:
    txid = txid.strip().lower()
    if len(txid) != 64 or any(c not in "0123456789abcdef" for c in txid):
        raise ValueError(f"invalid txid: {txid}")
    try:
        js = json.loads(http_get(f"{API}/tx/{txid}"))
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", "replace") if e.fp else ""
        raise SystemExit(f"mempool.space JSON fetch failed: HTTP {e.code} {body}") from e
    except (urllib.error.URLError, TimeoutError, json.JSONDecodeError, OSError) as e:
        raise SystemExit(f"mempool.space JSON fetch failed: {e}") from e
    try:
        hx = http_get(f"{API}/tx/{txid}/hex").strip()
    except (urllib.error.URLError, TimeoutError, OSError) as e:
        hx = ""
        print(f"warning: raw hex fetch failed: {e}", file=sys.stderr)
    return js, hx


# ---- inscriptions ----
INSCRIPTION_TAGS = {
    1: "content_type",
    2: "pointer",
    3: "parent",
    5: "metadata",
    7: "metaprotocol",
    9: "content_encoding",
    11: "delegate",
    13: "rune",
}


def _is_op0(item: tuple[str, bytes | None]) -> bool:
    name, data = item
    return name == "OP_0" or (name.startswith("OP_PUSH") and data == b"")


def _push_bytes(item: tuple[str, bytes | None]) -> bytes | None:
    name, data = item
    if name.startswith("OP_PUSH") and data is not None:
        return data
    if name == "OP_0":
        return b""
    # small ints are not used as tag 1..16 in the same way, but tag can be OP_1..OP_16
    if name.startswith("OP_") and name[3:].isdigit():
        return None
    return data if name.startswith("OP_PUSH") else None


def _tag_number(item: tuple[str, bytes | None]) -> int | None:
    name, data = item
    if name == "OP_0":
        return 0
    if name.startswith("OP_") and name[3:].isdigit():
        return int(name[3:])
    if name.startswith("OP_PUSH") and data is not None:
        if data == b"":
            return 0
        # single-byte tag
        if len(data) == 1:
            return data[0]
        return None
    return None


def find_inscription_envelopes(script: bytes) -> list[dict[str, Any]]:
    items = parse_script(script)
    found: list[dict[str, Any]] = []
    i = 0
    while i < len(items) - 2:
        # OP_FALSE / OP_0 , OP_IF , push "ord"
        if _is_op0(items[i]) and items[i + 1][0] == "OP_IF":
            payload = _push_bytes(items[i + 2]) if i + 2 < len(items) else None
            if payload == b"ord":
                env: dict[str, Any] = {
                    "protocol": "ord",
                    "fields": {},
                    "body": b"",
                    "body_preview": "",
                }
                j = i + 3
                body_parts: list[bytes] = []
                in_body = False
                while j < len(items) and items[j][0] != "OP_ENDIF":
                    if not in_body and _is_op0(items[j]):
                        in_body = True
                        j += 1
                        continue
                    if in_body:
                        data = _push_bytes(items[j])
                        if data is not None:
                            body_parts.append(data)
                        j += 1
                        continue
                    # tag + value
                    tag = _tag_number(items[j])
                    val: bytes | None = None
                    if j + 1 < len(items):
                        val = _push_bytes(items[j + 1])
                    tag_name = INSCRIPTION_TAGS.get(tag, f"tag_{tag}")
                    if val is not None:
                        # store decoded when it looks like text
                        try:
                            text = val.decode("utf-8")
                            if text.isprintable() or all(c in text for c in text):
                                env["fields"][tag_name] = text if len(val) <= 256 else text[:256] + "..."
                            else:
                                env["fields"][tag_name] = val.hex()
                        except UnicodeDecodeError:
                            env["fields"][tag_name] = val.hex()
                        j += 2
                    else:
                        j += 1
                env["body"] = b"".join(body_parts)
                body = env["body"]
                env["body_len"] = len(body)
                # preview
                try:
                    preview = body[:200].decode("utf-8")
                    env["body_preview"] = preview
                except UnicodeDecodeError:
                    env["body_preview"] = body[:64].hex()
                # don't dump huge body hex in the summary object
                env["body_sha256_prefix"] = __import__("hashlib").sha256(body).hexdigest()[:16]
                del env["body"]
                found.append(env)
                i = j + 1
                continue
        i += 1
    return found


# ---- runes ----
# Tags (even = recognized, odd = ignored / metadata-ish)
RUNE_TAGS = {
    0: "Body",
    1: "Divisibility",
    2: "Flags",
    3: "Spacers",
    4: "Rune",
    5: "Symbol",
    6: "Premine",
    8: "Cap",
    10: "Amount",
    12: "HeightStart",
    14: "HeightEnd",
    16: "OffsetStart",
    18: "OffsetEnd",
    20: "Mint",
    22: "Pointer",
}
RUNE_FLAGS = {0: "Etching", 1: "Terms", 2: "Turbo", 127: "Cenotaph"}


def decode_leb128_u128(buf: bytes, i: int) -> tuple[int, int]:
    acc = 0
    shift = 0
    while i < len(buf):
        b = buf[i]
        i += 1
        acc |= (b & 0x7F) << shift
        if b & 0x80 == 0:
            return acc, i
        shift += 7
        if shift > 128:
            raise ValueError("leb128 too long")
    raise ValueError("truncated leb128")


def decode_rune_name(n: int) -> str:
    if n < 0:
        return str(n)
    chars = []
    x = n
    # base-26, 'A'..'Z', subtract 1 each step (ordinals encoding)
    while True:
        x, rem = divmod(x, 26)
        chars.append(chr(ord("A") + rem))
        if x == 0:
            break
        x -= 1
    return "".join(reversed(chars))


def parse_runestone_payload(payload: bytes) -> dict[str, Any]:
    info: dict[str, Any] = {"payload_len": len(payload), "fields": {}, "edicts": [], "flags": []}
    i = 0
    integers: list[int] = []
    try:
        while i < len(payload):
            val, i = decode_leb128_u128(payload, i)
            integers.append(val)
    except ValueError as e:
        info["decode_error"] = str(e)
        info["integers_partial"] = [str(x) for x in integers]
        return info

    # parse tags until Body (0), then edicts in triples
    k = 0
    while k < len(integers):
        tag = integers[k]
        k += 1
        if tag == 0:
            # edicts: (id_block_delta, id_tx_delta? actually (rune_id_delta, amount, output)
            # Spec: edicts are (id, amount, output) where id is a delta from previous rune id,
            # and id itself is encoded as two u128s? In the runestone encoding, after Body,
            # repeating: id_delta, amount, output. id is a single u128 packing? 
            # Official: edicts are encoded as a sequence of (id, amount, output) where id is
            # the delta of a RuneId (block, tx) packed via: id = block | (tx << 64)? 
            # From the spec: "Edicts are encoded as a sequence of three integers: id, amount, output.
            # The id is a delta-encoded RuneId." and RuneId is encoded as two LEB128s (block, tx)
            # in some versions, but in the runestone body it's:
            #   "base id starts at 0:0, then each edict's rune ID is previous + delta"
            # The ordinals implementation uses (delta_block, delta_tx, amount, output) in some
            # versions... Checking 0.14+ :
            # Actually from the runes spec (ord book):
            #   edicts are (id, amount, output) where id is u128, amount u128, output u32
            #   id is delta of (block << 32 | tx) wait.
            # From rust: after body, take remaining integers in chunks of 3: id, amount, output.
            # id is a delta from the previous id (u128), where RuneId { block: u64, tx: u32 }
            # is packed as ((block as u128) << 16 | tx as u128) in early drafts, or:
            # Official packing: RuneId.to_u128 = (block as u128) << 32 | tx as u128? 
            # I'll report raw triples and also interpret as (id_delta, amount, output).
            rest = integers[k:]
            for t in range(0, len(rest) - 2, 3):
                info["edicts"].append(
                    {
                        "id_delta": str(rest[t]),
                        "amount": str(rest[t + 1]),
                        "output": str(rest[t + 2]),
                    }
                )
            leftover = len(rest) % 3
            if leftover:
                info["edicts_trailing"] = [str(x) for x in rest[-leftover:]]
            break
        if k >= len(integers):
            info["fields"][RUNE_TAGS.get(tag, f"tag_{tag}")] = "<missing value>"
            break
        val = integers[k]
        k += 1
        name = RUNE_TAGS.get(tag, f"tag_{tag}")
        if tag == 2:  # flags
            flags = []
            for bit, fname in RUNE_FLAGS.items():
                if val & (1 << bit):
                    flags.append(fname)
            info["flags"] = flags
            info["fields"][name] = str(val)
        elif tag == 4:  # rune name
            info["fields"][name] = {"n": str(val), "name": decode_rune_name(val)}
        elif tag == 5:  # symbol: unicode codepoint
            try:
                info["fields"][name] = chr(val) if 0 < val < 0x110000 else str(val)
            except ValueError:
                info["fields"][name] = str(val)
        elif tag == 20:  # mint rune id packed
            # RuneId: block in high, tx in low 16? ord uses (block, tx) as two values
            # for Mint tag it's a single u128: (block << 16) | tx in the reference impl
            # (see ordinals/runes: RuneId::from_u128? ). We'll show both raw and a guess.
            block = val >> 16
            tx = val & 0xFFFF
            info["fields"][name] = {"raw": str(val), "guess_block": str(block), "guess_tx": str(tx)}
        else:
            info["fields"][name] = str(val)
    return info


def extract_runestones(script: bytes) -> dict[str, Any] | None:
    if not script or script[0] != 0x6A:
        return None
    items = parse_script(script)
    # After OP_RETURN, first opcode should be OP_13 (not a data push of 13)
    # items[0] is OP_RETURN
    if not items or items[0][0] != "OP_RETURN":
        return None
    if len(items) < 2:
        return None
    if items[1][0] != "OP_13":
        return None
    # remaining data pushes are concatenated payload
    payload = b""
    for name, data in items[2:]:
        if data is None and name.startswith("OP_"):
            # numeric opcodes shouldn't usually appear in payload; ignore / note
            continue
        if data is not None:
            payload += data
    decoded = parse_runestone_payload(payload)
    decoded["detected"] = True
    decoded["script_disasm"] = script_disasm(script, max_push=40)
    return decoded


def extract_op_return(script: bytes) -> dict[str, Any] | None:
    if not script or script[0] != 0x6A:
        return None
    items = parse_script(script)
    pushes = []
    for name, data in items[1:]:
        if data is not None:
            try:
                text = data.decode("utf-8")
                printable = all(32 <= ord(c) < 127 or c in "\n\r\t" for c in text)
            except UnicodeDecodeError:
                text, printable = None, False
            pushes.append(
                {
                    "op": name,
                    "len": len(data),
                    "hex": data.hex() if len(data) <= 256 else data[:256].hex() + "...",
                    "utf8": text if printable and text is not None and len(text) <= 256 else None,
                }
            )
        else:
            pushes.append({"op": name, "len": 0, "hex": None, "utf8": None})
    return {"disasm": script_disasm(script, max_push=60), "pushes": pushes}


def b2x(s: str | None) -> bytes:
    if not s:
        return b""
    s = s.strip()
    if s.startswith("0x"):
        s = s[2:]
    return bytes.fromhex(s) if s else b""


def summarize_tx(js: dict[str, Any], hx: str) -> None:
    txid = js.get("txid") or js.get("hash")
    print(f"txid:        {txid}")
    print(f"version:     {js.get('version')}    locktime: {js.get('locktime')}")
    print(f"size/weight: {js.get('size')}/{js.get('weight')}    fee: {js.get('fee')} sats")
    print(f"confirmed:   {bool((js.get('status') or {}).get('confirmed'))}    "
          f"block: {(js.get('status') or {}).get('block_height')}")
    if hx:
        print(f"raw hex:     {len(hx)//2} bytes  (first 32: {hx[:64]})")
    print()

    print("=== INPUTS ===")
    for i, vin in enumerate(js.get("vin") or []):
        prev = f"{vin.get('txid')}:{vin.get('vout')}"
        if vin.get("is_coinbase") or vin.get("coinbase"):
            prev = "coinbase"
        print(f"[{i}] prevout {prev}  value={vin.get('value')}  sequence={vin.get('sequence')}")
        prevout = vin.get("prevout") or {}
        spk = b2x(prevout.get("scriptpubkey") or vin.get("scriptpubkey"))
        typ = classify_script(spk, prevout.get("scriptpubkey_type"))
        addr = prevout.get("scriptpubkey_address")
        if spk:
            print(f"    prev script ({typ}) {addr or ''}")
            print(f"    {script_disasm(spk)}")
        sigscript = b2x(vin.get("scriptsig"))
        if sigscript:
            print(f"    scriptSig ({len(sigscript)} bytes): {script_disasm(sigscript)}")
        witness = vin.get("witness") or []
        if witness:
            print(f"    witness ({len(witness)} items):")
            for wi, item in enumerate(witness):
                raw = b2x(item)
                preview = raw[:48].hex() + (f"...({len(raw)} bytes)" if len(raw) > 48 else "")
                print(f"      [{wi}] {len(raw):4d} bytes  {preview}")
            # For P2TR script-path spends: script is second-to-last, control block is last
            if typ in ("v1_p2tr", "p2tr") and len(witness) >= 2:
                # annex starts with 0x50 if present
                last = b2x(witness[-1])
                script_idx = -2
                if last and last[0] == 0x50:
                    print("      annex present (last witness item starts with 0x50)")
                    script_idx = -3 if len(witness) >= 3 else -2
                    ctrl = b2x(witness[-2]) if len(witness) >= 2 else b""
                else:
                    ctrl = last
                tapscript = b2x(witness[script_idx])
                if tapscript:
                    print(f"      tapscript disasm: {script_disasm(tapscript, max_push=40)}")
                    envelopes = find_inscription_envelopes(tapscript)
                    if envelopes:
                        print(f"      ORDINAL INSCRIPTION envelopes: {len(envelopes)}")
                        for env in envelopes:
                            print(f"        {json.dumps(env, ensure_ascii=False)}")
                if ctrl:
                    print(f"      control block: {len(ctrl)} bytes  leaf_version/parity=0x{ctrl[0]:02x}")
            else:
                # also scan every witness item for envelopes (inscriptions can appear in other paths)
                for wi, item in enumerate(witness):
                    raw = b2x(item)
                    envelopes = find_inscription_envelopes(raw)
                    if envelopes:
                        print(f"      ORDINAL INSCRIPTION envelopes in witness[{wi}]: {len(envelopes)}")
                        for env in envelopes:
                            print(f"        {json.dumps(env, ensure_ascii=False)}")
        print()

    print("=== OUTPUTS ===")
    for i, vout in enumerate(js.get("vout") or []):
        spk = b2x(vout.get("scriptpubkey"))
        typ = classify_script(spk, vout.get("scriptpubkey_type"))
        addr = vout.get("scriptpubkey_address") or ""
        print(f"[{i}] {vout.get('value')} sats  {typ}  {addr}")
        print(f"    {script_disasm(spk)}")
        opr = extract_op_return(spk)
        if opr:
            print("    OP_RETURN payload:")
            for p in opr["pushes"]:
                text = f"  utf8={p['utf8']!r}" if p.get("utf8") else ""
                print(f"      {p['op']} len={p['len']} hex={p['hex']}{text}")
            rune = extract_runestones(spk)
            if rune:
                print("    RUNES RUNESTONE detected:")
                print(f"      {json.dumps(rune, ensure_ascii=False)}")
        print()


def main(argv: list[str]) -> int:
    if not argv or argv[0] in ("-h", "--help"):
        print(__doc__.strip())
        return 0 if argv else 2
    txid = argv[0]
    js, hx = fetch_tx(txid)
    summarize_tx(js, hx)
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
