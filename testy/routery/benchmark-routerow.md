---
layout: test-report
title: "Benchmark routerów Wi-Fi | DevLabStudy"
device_name: "BENCHMARK ROUTERÓW"
category: "Routery i sieci"
test_date: "W trakcie"
description: "Porównanie routerów i urządzeń sieciowych w testach zasięgu, przepustowości, zgodności z OpenWRT i poboru energii."
audio: /nagrania_glosowe/benchmark_routerow/audio/lektor.mp3
permalink: /testy/routery/benchmark-routerow/
---

<style>
    .router-benchmark-table {
        display: block;
        width: 100%;
        overflow-x: auto;
        border-collapse: collapse;
        -webkit-overflow-scrolling: touch;
    }

    .router-benchmark-table th,
    .router-benchmark-table td {
        min-width: 120px;
        padding: 10px 12px;
        border: 1px solid var(--line);
        text-align: left;
        vertical-align: top;
    }

    .router-benchmark-table th:first-child,
    .router-benchmark-table td:first-child {
        min-width: 210px;
    }

    .router-benchmark-table tr[id] {
        scroll-margin-top: 90px;
    }
</style>

<h2>Porównanie routerów</h2>
<p>Wyniki oznaczone jako TODO czekają na uzupełnienie pomiarów. Prędkości podano jako pobieranie i wysyłanie.</p>

<table class="router-benchmark-table">
    <thead>
        <tr>
            <th>Model</th>
            <th>Standard Wi-Fi</th>
            <th>Porty (LAN/WAN)</th>
            <th>OpenWRT</th>
            <th>Prędkość blisko (DL/UL)</th>
            <th>Prędkość przez ścianę (DL/UL)</th>
            <th>Pobór prądu (W)</th>
            <th>Uwagi / Werdykt</th>
        </tr>
    </thead>
    <tbody>
        <tr id="cudy-wr3000"><th scope="row">Cudy WR3000 (AX3000)</th><td>Wi-Fi 6 (TODO)</td><td>TODO</td><td>TODO</td><td>TODO / TODO</td><td>TODO / TODO</td><td>TODO</td><td>TODO — wyniki ze screenów</td></tr>
        <tr id="tp-link-archer-ax20"><th scope="row">TP-Link Archer AX20 (AX1800)</th><td>Wi-Fi 6</td><td>TODO</td><td>TODO</td><td>TODO / TODO</td><td>TODO / TODO</td><td>TODO</td><td>TODO</td></tr>
        <tr id="tp-link-archer-c6-v4"><th scope="row">TP-Link Archer C6 v4</th><td>TODO</td><td>TODO</td><td>TODO</td><td>TODO / TODO</td><td>TODO / TODO</td><td>TODO</td><td>TODO</td></tr>
        <tr id="tp-link-archer-c6-v2"><th scope="row">TP-Link Archer C6 v2 (OpenWRT)</th><td>TODO</td><td>TODO</td><td>Tak</td><td>TODO / TODO</td><td>TODO / TODO</td><td>TODO</td><td>TODO</td></tr>
        <tr id="tp-link-mr6400"><th scope="row">TP-Link MR6400 (LTE)</th><td>TODO</td><td>TODO</td><td>TODO</td><td>TODO / TODO</td><td>TODO / TODO</td><td>TODO</td><td>TODO</td></tr>
        <tr id="mikrotik-rb951g-2hnd"><th scope="row">MikroTik RB951G-2HnD</th><td>Wi-Fi 4 (802.11n)</td><td>TODO</td><td>TODO</td><td>TODO / TODO</td><td>TODO / TODO</td><td>TODO</td><td>TODO</td></tr>
        <tr id="mikrotik-hex-ac-lite"><th scope="row">MikroTik hEX ac lite</th><td>TODO</td><td>TODO</td><td>TODO</td><td>TODO / TODO</td><td>TODO / TODO</td><td>TODO</td><td>TODO</td></tr>
    </tbody>
</table>
