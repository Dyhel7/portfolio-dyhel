/* Keluaran contoh dari lab. Semua alamat memakai rentang privat. */
export const routerMenus = [
  {
    name: "Interfaces",
    commands: ["/interface print", "/interface bridge print"],
  },
  { name: "IP", commands: ["/ip address print", "/ip dhcp-server lease print"] },
  { name: "Firewall", commands: ["/ip firewall nat print"] },
  { name: "Routing", commands: ["/ip route print", "/ping 10.10.10.1 count=3"] },
  { name: "PPPoE", commands: ["/ppp active print"] },
  { name: "System", commands: ["/system resource print"] },
];

export const routerOutput: Record<string, string> = {
  "/interface print": `Flags: R - RUNNING
 #    NAME      TYPE    MTU
 0 R  ether1    ether   1500   ;;; ke internet
 1 R  ether2    ether   1500   ;;; ke LAN
 2 R  bridge1   bridge  1500`,
  "/interface bridge print": `Flags: R - RUNNING
 0 R name="bridge1" mtu=auto protocol-mode=rstp
     fast-forward=yes vlan-filtering=no`,
  "/ip address print": `Columns: ADDRESS, NETWORK, INTERFACE
 # ADDRESS          NETWORK       INTERFACE
 0 10.10.10.2/30    10.10.10.0    ether1
 1 192.168.88.1/24  192.168.88.0  bridge1`,
  "/ip dhcp-server lease print": `Columns: ADDRESS, HOST-NAME, SERVER, STATUS
 # ADDRESS         HOST-NAME  SERVER  STATUS
 0 192.168.88.10   pc-lab     dhcp1   bound
 1 192.168.88.11   winbox-vm  dhcp1   bound`,
  "/ip firewall nat print": `Flags: X - disabled
 0   chain=srcnat action=masquerade
     out-interface=ether1`,
  "/ip route print": `Flags: D - DYNAMIC; A - ACTIVE; c - CONNECT, s - STATIC
     DST-ADDRESS      GATEWAY      DISTANCE
 As  0.0.0.0/0        10.10.10.1   1
 DAc 10.10.10.0/30    ether1       0
 DAc 192.168.88.0/24  bridge1      0`,
  "/ping 10.10.10.1 count=3": `  SEQ HOST          SIZE TTL TIME
    0 10.10.10.1      56  64 1ms
    1 10.10.10.1      56  64 1ms
    2 10.10.10.1      56  64 1ms
    sent=3 received=3 packet-loss=0%`,
  "/ppp active print": `Columns: NAME, SERVICE, ADDRESS, UPTIME
 # NAME       SERVICE  ADDRESS       UPTIME
 0 lab-user1  pppoe    172.16.10.2   2h14m
 1 lab-user2  pppoe    172.16.10.3   47m12s`,
  "/system resource print": `             uptime: 3h12m
            version: 7 (CHR)
        free-memory: 172.4MiB
       total-memory: 256.0MiB
          cpu-count: 1
           cpu-load: 2%`,
};
