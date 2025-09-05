// calculator.js

function ipv4Calculator(ip, cidr) {
    const octets = ip.split('.').map(Number);

    // Subnet mask
    let mask = Array(4).fill(0);
    for(let i=0; i<4; i++){
        if(cidr >= (i+1)*8) mask[i] = 255;
        else if(cidr > i*8) mask[i] = 256 - Math.pow(2, 8 - (cidr - i*8));
    }

    // Network & Broadcast
    const network = octets.map((o,i)=> o & mask[i]).join('.');
    const broadcast = octets.map((o,i)=> (o & mask[i]) | (255-mask[i])).join('.');

    // First & Last usable
    const firstUsable = octets.slice(); firstUsable[3] += 1;
    const lastUsable = octets.map((o,i)=> (o & mask[i]) | (255-mask[i])); lastUsable[3] -= 1;

    const hostBits = 32 - cidr;
    const totalUsable = Math.pow(2, hostBits) - 2;

    // IP Class
    const ipClass = octets[0]<128?'A':octets[0]<192?'B':octets[0]<224?'C':octets[0]<240?'D':'E';

    // Scope
    let scope = 'Public';
    if(octets[0]===10 || (octets[0]===172 && octets[1]>=16 && octets[1]<=31) || (octets[0]===192 && octets[1]===168)) scope='Private';

    // Binary representations
    const ipBinary = octets.map(o => o.toString(2).padStart(8,'0')).join('.');
    const maskBinary = mask.map(o => o.toString(2).padStart(8,'0')).join('.');
    const wildcard = mask.map(o => 255-o).join('.');
    const networkBinary = octets.map((o,i)=> (o & mask[i]).toString(2).padStart(8,'0')).join('.');

    // Next subnet & increment
    const nextSubnet = octets.slice(); nextSubnet[0] += 1; nextSubnet[1] = 0; nextSubnet[2] = 0; nextSubnet[3] = 0;
    const subnetIncrement = `1 in the ${Math.floor(cidr/8)+1}th octet (for /${cidr})`;

    const bitsBorrowed = 0;
    const subnetsPossible = `Depends on bits borrowed (e.g., /${cidr} → /${cidr+8} → subnets)`;
    const totalHostsNetwork = Math.pow(2, 32 - cidr);

    return {
        'IP Info': {
            'IP Address': ip,
            'Prefix / CIDR': '/' + cidr,
            'IP Class': ipClass,
            'IP Scope / Type': scope + ', Unicast',
            'IP in Binary': ipBinary
        },
        'Subnet Info': {
            'Subnet Mask': mask.join('.'),
            'Subnet Mask in Binary': maskBinary,
            'Wildcard Mask': wildcard,
            'Network Bits': Math.min(cidr,8),
            'Host Bits': hostBits,
            'Bits Borrowed for Subnetting': bitsBorrowed,
            'Hosts per Subnet': totalUsable
        },
        'Network Info': {
            'Network Address': network,
            'Binary Network Address': networkBinary,
            'First Usable IP': firstUsable.join('.'),
            'Last Usable IP': lastUsable.join('.'),
            'Total Usable IPs': totalUsable,
            'Broadcast Address': broadcast,
            'Next Subnet Address': nextSubnet.join('.'),
            'Subnet Increment': subnetIncrement,
            'Number of Subnets Possible': subnetsPossible,
            'Total Hosts in Network': totalHostsNetwork,
            'CIDR Summary': ip + '/' + cidr
        }
    };
}
