#!/usr/bin/env python3
"""Henter skoleskema fra en lokal aula-mcp og sender det til Home Assistant som sensorer.

Kører på samme maskine som aula-mcp (fx Aula-huskelistens Oracle-server) via en systemd-timer.
Indstillinger læses fra miljøet (sættes i /etc/aula-skema/skema.env):

  HA_URL        Home Assistant-adressen, fx https://xxxx.ui.nabu.casa
  HA_TOKEN      Langtidsholdbart adgangstoken fra HA (Profil > Sikkerhed)
  AULA_MCP_URL  Standard http://127.0.0.1:7878/mcp
  SKEMA_BOERN     Valgfri: "navn=profilId,navn=profilId". Uden den tages alle børn med deres fornavn.
  KOMMEGAA_BOERN  Valgfri: børn til komme/gå, samme format. Uden den bruges SKEMA_BOERN.

sensor.skoleskema_<navn> har attributten lessons med denne og næste uges timer.
sensor.kommegaa_<navn> har dagens komme/gå-status (Kommet, Gået, Syg …) og tider.
"""
import json
import os
import re
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone
from zoneinfo import ZoneInfo

TZ = ZoneInfo("Europe/Copenhagen")
MCP = os.environ.get("AULA_MCP_URL", "http://127.0.0.1:7878/mcp")
HA_URL = os.environ.get("HA_URL", "").rstrip("/")
HA_TOKEN = os.environ.get("HA_TOKEN", "")


class Mcp:
    def __init__(self, url):
        self.url = url
        self.sid = None
        self.n = 0

    def _post(self, payload, want_reply=True):
        data = json.dumps(payload).encode()
        req = urllib.request.Request(self.url, data=data, method="POST")
        req.add_header("Content-Type", "application/json")
        req.add_header("Accept", "application/json, text/event-stream")
        if self.sid:
            req.add_header("Mcp-Session-Id", self.sid)
        with urllib.request.urlopen(req, timeout=60) as r:
            self.sid = r.headers.get("Mcp-Session-Id") or self.sid
            body = r.read().decode("utf-8", "replace")
            ctype = r.headers.get("Content-Type", "")
        if not want_reply or not body.strip():
            return None
        if "text/event-stream" in ctype:
            msgs = [json.loads(l[5:].strip()) for l in body.splitlines() if l.startswith("data:") and l[5:].strip()]
            msgs = [m for m in msgs if m.get("id") == payload.get("id")] or msgs
            return msgs[-1] if msgs else None
        return json.loads(body)

    def call(self, method, params=None):
        self.n += 1
        res = self._post({"jsonrpc": "2.0", "id": self.n, "method": method, "params": params or {}})
        if res is None:
            raise RuntimeError(f"Intet svar på {method}")
        if "error" in res:
            raise RuntimeError(f"{method}: {res['error'].get('message')}")
        return res["result"]

    def start(self):
        self.call("initialize", {"protocolVersion": "2025-03-26", "capabilities": {}, "clientInfo": {"name": "aula-skema", "version": "1"}})
        self._post({"jsonrpc": "2.0", "method": "notifications/initialized"}, want_reply=False)

    def tool(self, name, args):
        r = self.call("tools/call", {"name": name, "arguments": args})
        texts = [c.get("text", "") for c in r.get("content", []) if c.get("type") == "text"]
        if r.get("isError"):
            raise RuntimeError(" ".join(texts)[:300])
        txt = "".join(texts)
        try:
            return json.loads(txt)
        except json.JSONDecodeError:
            raise RuntimeError(f"Uventet svar fra {name}: {txt[:200]}")


def slug(name):
    s = name.strip().split()[0].lower() if name.strip() else "barn"
    s = s.replace("æ", "ae").replace("ø", "oe").replace("å", "aa")
    return re.sub(r"[^a-z0-9]+", "_", s).strip("_") or "barn"


def local(iso):
    return datetime.fromisoformat(iso.replace("Z", "+00:00")).astimezone(TZ)


def ha(method, path, body=None):
    req = urllib.request.Request(f"{HA_URL}/api/{path}", method=method, data=json.dumps(body).encode() if body is not None else None)
    req.add_header("Authorization", f"Bearer {HA_TOKEN}")
    req.add_header("Content-Type", "application/json")
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read() or b"null")


def publish(name, child_name, state, lessons, status, msg=""):
    eid = f"sensor.skoleskema_{name}"
    if lessons is None:  # behold de sidste timer, hvis noget fejler
        try:
            lessons = ha("GET", f"states/{eid}").get("attributes", {}).get("lessons", [])
        except Exception:
            lessons = []
    attrs = {
        "friendly_name": f"Skoleskema {child_name.split()[0] if child_name else name}",
        "icon": "mdi:school-outline",
        "status": status,
        "message": msg,
        "updated": datetime.now(TZ).isoformat(timespec="minutes"),
        "lessons": lessons,
    }
    ha("POST", f"states/{eid}", {"state": state, "attributes": attrs})


STATUS = {0: "Ikke kommet", 1: "Syg", 2: "Fri", 3: "Kommet", 4: "På tur", 5: "Sover", 6: "Fritidsaktivitet", 7: "Kommet", 8: "Gået"}


def parse_map(var):
    out = {}
    for part in filter(None, (os.environ.get(var) or "").split(",")):
        k, _, v = part.partition("=")
        if v.strip().isdigit():
            out[int(v)] = slug(k)
    return out


def hhmm(t):
    return t[:5] if t else ""


def kommegaa(m, tools, kids):
    t_pres = next((t for t in tools if re.search(r"presence.?today", t)), None)
    t_ctx = next((t for t in tools if re.search(r"notifications", t)), None)
    if not t_pres or not kids:
        return
    try:
        data = m.tool(t_pres, {"childIds": list(kids)})
    except Exception:
        # Ældre aula-mcp sætter ikke profilkonteksten før presence-kald (Aula svarer 403).
        # Et notifikationskald sætter den, og så virker presence bagefter.
        if not t_ctx:
            raise
        m.tool(t_ctx, {})
        data = m.tool(t_pres, {"childIds": list(kids)})
    for d in data or []:
        pid = (d.get("institutionProfile") or {}).get("id")
        name = kids.get(pid)
        if not name:
            continue
        st = STATUS.get(d.get("status"), "Ukendt")
        attrs = {
            "friendly_name": f"Komme/gå {name.capitalize()}",
            "icon": "mdi:human-child",
            "status_code": d.get("status"),
            "check_in": hhmm(d.get("checkInTime")),
            "check_out": hhmm(d.get("checkOutTime")),
            "planned_in": "" if d.get("isDefaultEntryTime") else hhmm(d.get("entryTime")),
            "planned_out": "" if d.get("isDefaultExitTime") else hhmm(d.get("exitTime")),
            "exit_with": d.get("exitWith") or "",
            "comment": d.get("comment") or "",
            "updated": datetime.now(TZ).isoformat(timespec="minutes"),
        }
        ha("POST", f"states/sensor.kommegaa_{name}", {"state": st, "attributes": attrs})
        print(f"{name}: komme/gå {st}")


def main():
    if not HA_URL or not HA_TOKEN:
        sys.exit("HA_URL og HA_TOKEN skal være sat (se /etc/aula-skema/skema.env).")
    m = Mcp(MCP)
    m.start()
    tools = [t["name"] for t in m.call("tools/list").get("tools", [])]
    t_disc = next((t for t in tools if re.search(r"discover", t)), None)
    t_cal = next((t for t in tools if re.search(r"calendar.?events", t)), None)
    if not t_disc or not t_cal:
        sys.exit(f"Fandt ikke Aula-værktøjerne. Har: {tools}")

    wanted = parse_map("SKEMA_BOERN")
    kg = parse_map("KOMMEGAA_BOERN") or dict(wanted)

    try:
        man = m.tool(t_disc, {})
    except Exception as e:
        for pid, name in wanted.items():
            publish(name, name, "fejl", None, "login", f"Aula svarer ikke: {e}. Log måske ind med MitID igen.")
        raise

    children = [(c["id"], c.get("name", "")) for c in man.get("children", [])]
    if not kg:
        kg = {pid: slug(nm) for pid, nm in children}
    try:
        kommegaa(m, tools, kg)
    except Exception as e:
        print(f"komme/gå: fejl: {e}", file=sys.stderr)
    if wanted:
        children = [(pid, nm) for pid, nm in children if pid in wanted]
    today = datetime.now(TZ).date().isoformat()
    for pid, nm in children:
        name = wanted.get(pid) or slug(nm)
        try:
            evs = []
            for rng in ("this_week", "next_week"):
                evs += m.tool(t_cal, {"profileIds": [pid], "range": rng}) or []
            lessons, seen = [], set()
            for e in evs:
                if e.get("type") != "lesson" or not e.get("startDateTime"):
                    continue
                s, en = local(e["startDateTime"]), local(e.get("endDateTime") or e["startDateTime"])
                title = (e.get("title") or "").strip()
                key = (s.isoformat(), title)
                if key in seen:
                    continue
                seen.add(key)
                les = e.get("lesson") or {}
                teachers = [p.get("teacherInitials") for p in les.get("participants") or [] if p.get("teacherInitials")]
                item = {"d": s.date().isoformat(), "s": s.strftime("%H:%M"), "e": en.strftime("%H:%M"), "t": title}
                if les.get("lessonStatus") and les.get("lessonStatus") != "normal":
                    item["x"] = les["lessonStatus"]
                if teachers:
                    item["l"] = ",".join(teachers[:2])
                lessons.append(item)
            lessons.sort(key=lambda x: (x["d"], x["s"], x["t"]))
            n_today = len({x["s"] for x in lessons if x["d"] == today})
            publish(name, nm, n_today, lessons, "ok")
            print(f"{name}: {len(lessons)} timer sendt ({n_today} i dag)")
        except Exception as e:
            publish(name, nm, "fejl", None, "fejl", str(e)[:200])
            print(f"{name}: fejl: {e}", file=sys.stderr)


if __name__ == "__main__":
    try:
        main()
    except urllib.error.HTTPError as e:
        sys.exit(f"HTTP-fejl {e.code} fra {e.url}. Er HA_URL og HA_TOKEN rigtige?")
