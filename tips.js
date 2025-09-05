// tips.js

const ipv4Tips = {
    'IP Address': 'The IPv4 address assigned to the host. Example: 192.168.1.1',
    'Prefix / CIDR': 'Indicates network bits. Example: /24 = 255.255.255.0',
    'IP Class': 'Determined by first octet. A:1-126, B:128-191, C:192-223, D:224-239, E:240-254',
    'IP Scope / Type': 'Public or Private range. Unicast, Multicast, Loopback, etc.',
    'IP in Binary': 'Convert each octet to 8-bit binary. Example: 192 = 11000000',
    'Subnet Mask': 'Defines network vs host bits. Example: 255.255.255.0',
    'Subnet Mask in Binary': 'Binary form of subnet mask. Example: 255.255.255.0 = 11111111.11111111.11111111.00000000',
    'Wildcard Mask': 'Inverse of subnet mask. Example: 255.255.255.0 → 0.0.0.255',
    'Network Bits': 'Number of bits for network part (CIDR value)',
    'Host Bits': 'Number of bits for host part (32 - CIDR)',
    'Network Address': 'All host bits = 0. Identifies the network.',
    'First Usable IP': 'Network address + 1',
    'Last Usable IP': 'Broadcast address - 1',
    'Total Usable IPs': '2^(host bits) - 2',
    'Broadcast Address': 'All host bits = 1. Used to broadcast to the network.',
    'Next Subnet Address': 'Increment network address by subnet size.',
    'Subnet Increment': 'The increment between subnets in the octet containing subnet bits.',
    'Number of Subnets Possible': '2^(bits borrowed)',
    'Bits Borrowed for Subnetting': 'Extra bits taken from host portion to create subnets',
    'Hosts per Subnet': '2^(host bits) - 2',
    'Total Hosts in Network': '2^(32-CIDR)',
    'Binary Network Address': 'Network address in binary form',
    'CIDR Summary': 'Combination of network address and CIDR. Example: 192.168.1.0/24'
};
