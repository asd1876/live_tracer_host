window.LESSONS=window.LESSONS||[];
window.LESSONS.push({
 "id": "C04-A",
 "seg": "C04",
 "mcqNote": "৭টি আপনার প্রশ্নব্যাংকের, ৩টি আপনার নোটের। বিসিএসের নম্বর উৎসে যেমন আছে তেমন রাখা, BPSC প্রশ্নপত্রে মেলানো হয়নি।",
 "secs": [
  {
   "k": "core",
   "name": "OSI",
   "h": "সাত স্তর, নিচ থেকে",
   "blocks": [
    {
     "t": "html",
     "h": "<p class=\"note\"><b>পদ্ধতি বাছার কারণ:</b> সাত স্তর একটি সারি। সারির ওপর যন্ত্র বসালে দুটিই মনে থাকে।</p>"
    },
    {
     "t": "html",
     "h": "<h3 style=\"margin-top:22px\">ঠিক ক্রমে চাপুন</h3>"
    },
    {
     "t": "order",
     "k": "c04a.ord",
     "done": "ক্রম ঠিক হয়েছে।",
     "items": [
      "Physical",
      "Data Link",
      "Network",
      "Transport",
      "Session",
      "Presentation",
      "Application"
     ]
    },
    {
     "t": "html",
     "h": "<p class=\"exp\"><b>মনে রাখার বাক্য:</b> Please Do Not Throw Sausage Pizza Away.</p>"
    },
    {
     "t": "table",
     "k": "t1",
     "head": [
      "স্তর",
      "যন্ত্র বা প্রোটোকল"
     ],
     "rows": [
      [
       "Physical",
       "Hub, Repeater"
      ],
      [
       "Data Link",
       "Switch, Bridge"
      ],
      [
       "Network",
       "Router"
      ],
      [
       "Transport",
       "TCP, UDP"
      ]
     ]
    },
    {
     "t": "html",
     "h": "<h3 style=\"margin-top:22px\">কোনটি কোথায়?</h3>"
    },
    {
     "t": "sort",
     "wide": true,
     "opts": [
      "Data Link",
      "Network",
      "Physical",
      "Transport"
     ],
     "done": "সব মিলেছে।",
     "items": [
      [
       "c04a.s10",
       "Hub",
       "Physical"
      ],
      [
       "c04a.s11",
       "Switch",
       "Data Link"
      ],
      [
       "c04a.s12",
       "Router",
       "Network"
      ],
      [
       "c04a.s13",
       "TCP",
       "Transport"
      ],
      [
       "c04a.s14",
       "UDP",
       "Transport"
      ],
      [
       "c04a.s15",
       "Bridge",
       "Data Link"
      ]
     ]
    }
   ]
  },
  {
   "k": "s1",
   "name": "সংখ্যা",
   "h": "পোর্ট, বিট, মান",
   "blocks": [
    {
     "t": "table",
     "k": "t2",
     "head": [
      "নাম",
      "সংখ্যা"
     ],
     "rows": [
      [
       "HTTP, HTTPS",
       "80, 443"
      ],
      [
       "FTP",
       "20, 21"
      ],
      [
       "SSH",
       "22"
      ],
      [
       "SMTP",
       "25"
      ],
      [
       "DNS",
       "53"
      ],
      [
       "IPv4, IPv6",
       "৩২, ১২৮ বিট"
      ],
      [
       "MAC ঠিকানা",
       "৪৮ বিট"
      ],
      [
       "Wi-Fi, Ethernet, Bluetooth",
       "802.11, 802.3, 802.15"
      ]
     ]
    },
    {
     "t": "html",
     "h": "<p><b>DNS</b> নামকে IP বানায়। <b>SMTP</b> মেইল পাঠায়। <b>Modem</b> ডিজিটাল ও অ্যানালগ বদলায়। <b>Mesh</b> সবচেয়ে নির্ভরযোগ্য ও দামি, <b>Star</b> সবচেয়ে প্রচলিত। পরিধি: PAN, LAN, MAN, WAN। ARPANET ১৯৬৯, WWW টিম বার্নার্স-লি ১৯৮৯। GPS-এ অন্তত ৪টি স্যাটেলাইট।</p>"
    },
    {
     "t": "drill",
     "fill": {
      "k": "c04a.fill",
      "q": "ফাঁকা ঘর: মেইল পাঠানোর প্রোটোকল ____",
      "opts": [
       "SMTP",
       "FTP",
       "DNS",
       "SSH"
      ],
      "a": "SMTP",
      "ok": "ঠিক।",
      "no": "মেলেনি। আবার ভাবুন।"
     },
     "pair": {
      "k": "c04a.pair",
      "q": "কোন জোড়াটি ভুল?",
      "opts": [
       "HTTP: 80",
       "SMTP: 21",
       "DNS: 53"
      ],
      "a": 1,
      "ok": "ধরেছেন। SMTP 25, FTP 20 ও 21।",
      "no": "এই জোড়াটি ঠিক আছে। আবার খুঁজুন।"
     }
    }
   ]
  },
  {
   "k": "cards",
   "name": "শুধু মুখস্থ",
   "h": "শুধু যা মুখস্থ",
   "blocks": [
    {
     "t": "cards"
    }
   ]
  },
  {
   "k": "trap",
   "name": "এখানে ভুল হয়",
   "h": "এখানে ভুল হয়",
   "blocks": [
    {
     "t": "html",
     "h": "<ul><li><b>Switch ও Router-এর স্তর</b> অদলবদল হয়।</li><li><b>Mbps</b> মানে megabits, megabytes নয়।</li><li><b>Safari</b> ব্রাউজার, সার্চ ইঞ্জিন নয়।</li></ul>"
    }
   ]
  }
 ],
 "srcs": "ict.net; ict.xqb_ict_9; ict.xqb_ict_10; ict.xqb_ict_11",
 "after": "পরের পাঠ সিলেবাস পাতা থেকে বেছে নিন।",
 "short": "নেটওয়ার্ক ও ইন্টারনেট",
 "title": "নেটওয়ার্ক, প্রোটোকল ও মোবাইল",
 "meta": "কম্পিউটার ও তথ্যপ্রযুক্তি · ১০–১৫ মিনিট",
 "hero": {
  "t": "html",
  "h": "<ul class=\"lines\"><li>Hub ১, Switch ২, Router ৩<small>নিচ থেকে OSI স্তরের নম্বর।</small></li></ul>"
 },
 "goal": "পাঠ শেষে OSI-র সাত স্তর, পোর্ট আর IP-র বিট বলতে পারবেন।",
 "diag": [
  {
   "id": "C04-A.d1",
   "p": "Router কোন স্তরে?",
   "a": "Network"
  },
  {
   "id": "C04-A.d2",
   "p": "IPv6 কত বিট?",
   "a": "১২৮"
  },
  {
   "id": "C04-A.d3",
   "p": "HTTPS-এর পোর্ট?",
   "a": "443"
  }
 ],
 "cards": [
  {
   "id": "C04-A.c1",
   "type": "card",
   "p": "TCP আর UDP?",
   "a": "TCP নির্ভরযোগ্য, UDP দ্রুত",
   "rp": "TCP কোন স্তরে?",
   "ra": "Transport",
   "hint": "",
   "near": "",
   "sec": "s1",
   "srcs": "ict.net; ict.xqb_ict_9; ict.xqb_ict_10; ict.xqb_ict_11"
  },
  {
   "id": "C04-A.c2",
   "type": "card",
   "p": "IPv4 কত বিট?",
   "a": "৩২",
   "rp": "১২৮ বিট কার?",
   "ra": "IPv6",
   "hint": "",
   "near": "",
   "sec": "s1",
   "srcs": "ict.net; ict.xqb_ict_9; ict.xqb_ict_10; ict.xqb_ict_11"
  },
  {
   "id": "C04-A.c3",
   "type": "card",
   "p": "DNS-এর কাজ?",
   "a": "নামকে IP করা",
   "rp": "নামকে IP করে?",
   "ra": "DNS",
   "hint": "",
   "near": "",
   "sec": "s1",
   "srcs": "ict.net; ict.xqb_ict_9; ict.xqb_ict_10; ict.xqb_ict_11"
  },
  {
   "id": "C04-A.c4",
   "type": "card",
   "p": "Switch কোন স্তরে?",
   "a": "Data Link",
   "rp": "Router কোন স্তরে?",
   "ra": "Network",
   "hint": "",
   "near": "",
   "sec": "s1",
   "srcs": "ict.net; ict.xqb_ict_9; ict.xqb_ict_10; ict.xqb_ict_11"
  },
  {
   "id": "C04-A.c5",
   "type": "card",
   "p": "Piconet কী?",
   "a": "Bluetooth নেটওয়ার্ক",
   "rp": "802.15 কার মান?",
   "ra": "Bluetooth",
   "hint": "",
   "near": "",
   "sec": "s1",
   "srcs": "ict.net; ict.xqb_ict_9; ict.xqb_ict_10; ict.xqb_ict_11"
  },
  {
   "id": "C04-A.c6",
   "type": "card",
   "p": "RFID?",
   "a": "Radio Frequency Identification",
   "rp": "GPRS?",
   "ra": "General Packet Radio Service",
   "hint": "",
   "near": "",
   "sec": "s1",
   "srcs": "ict.net; ict.xqb_ict_9; ict.xqb_ict_10; ict.xqb_ict_11"
  }
 ],
 "recall": [
  {
   "id": "C04-A.r1",
   "type": "recall",
   "p": "সাত স্তর নিচ থেকে?",
   "a": "Physical, Data Link, Network, Transport, Session, Presentation, Application।",
   "sec": "core"
  },
  {
   "id": "C04-A.r2",
   "type": "recall",
   "p": "পাঁচ পোর্ট?",
   "a": "HTTP 80, HTTPS 443, FTP 20 ও 21, SMTP 25, DNS 53।",
   "sec": "core"
  },
  {
   "id": "C04-A.r3",
   "type": "recall",
   "p": "তিন ঠিকানার বিট?",
   "a": "IPv4 ৩২, IPv6 ১২৮, MAC ৪৮।",
   "sec": "core"
  },
  {
   "id": "C04-A.r4",
   "type": "recall",
   "p": "তিন IEEE মান?",
   "a": "Wi-Fi 802.11, Ethernet 802.3, Bluetooth 802.15।",
   "sec": "core"
  },
  {
   "id": "C04-A.r5",
   "type": "recall",
   "p": "ARPANET ও WWW-র সাল?",
   "a": "১৯৬৯ ও ১৯৮৯।",
   "sec": "core"
  }
 ],
 "mcq": [
  {
   "type": "mcq",
   "src": "ict.net.0",
   "raw": [
    "Router OSI মডেলের কোন স্তরে কাজ করে?",
    [
     "Physical",
     "Data Link",
     "Network",
     "Transport"
    ],
    2,
    "Switch কাজ করে Data Link স্তরে।"
   ],
   "o": [
    "Physical",
    "Data Link",
    "Network",
    "Transport"
   ],
   "a": 2,
   "exam": "আপনার নোটের প্রশ্ন",
   "status": "পরীক্ষায় আসার দাবি নেই",
   "sec": "core",
   "e": "তৃতীয় স্তর।",
   "near": "",
   "ver": "তথ্য আপনার নোট ও প্রশ্নব্যাংক থেকে নেওয়া, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C04-A.m1",
   "p": "Router OSI মডেলের কোন স্তরে কাজ করে?"
  },
  {
   "type": "mcq",
   "src": "ict.net.1",
   "raw": [
    "সবচেয়ে নির্ভরযোগ্য কিন্তু ব্যয়বহুল টপোলজি কোনটি?",
    [
     "Bus",
     "Star",
     "Ring",
     "Mesh"
    ],
    3,
    "প্রতিটি নোড প্রতিটির সাথে যুক্ত।"
   ],
   "o": [
    "Bus",
    "Star",
    "Ring",
    "Mesh"
   ],
   "a": 3,
   "exam": "আপনার নোটের প্রশ্ন",
   "status": "পরীক্ষায় আসার দাবি নেই",
   "sec": "core",
   "e": "Mesh।",
   "near": "",
   "ver": "তথ্য আপনার নোট ও প্রশ্নব্যাংক থেকে নেওয়া, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C04-A.m2",
   "p": "সবচেয়ে নির্ভরযোগ্য কিন্তু ব্যয়বহুল টপোলজি কোনটি?"
  },
  {
   "type": "mcq",
   "src": "ict.net.2",
   "raw": [
    "কোন জোড়টি সঠিক নয়?",
    [
     "HTTP: 80",
     "HTTPS: 443",
     "DNS: 53",
     "SMTP: 21"
    ],
    3,
    "SMTP 25; 21 FTP-র।"
   ],
   "o": [
    "HTTP: 80",
    "HTTPS: 443",
    "DNS: 53",
    "SMTP: 21"
   ],
   "a": 3,
   "exam": "আপনার নোটের প্রশ্ন",
   "status": "পরীক্ষায় আসার দাবি নেই",
   "sec": "core",
   "e": "SMTP 25।",
   "near": "",
   "ver": "তথ্য আপনার নোট ও প্রশ্নব্যাংক থেকে নেওয়া, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C04-A.m3",
   "p": "কোন জোড়টি সঠিক নয়?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_9.1",
   "raw": [
    "<span class=\"small\">(৪৬তম বিসিএস)</span> নিচের কোন নেটওয়ার্কটি সবচেয়ে বেশি জায়গা ব্যাপ্তি হয়?",
    [
     "LAN",
     "WAN",
     "MAN",
     "PAN"
    ],
    1,
    "ব্যাপ্তির ক্রম: PAN (কয়েক মিটার) &lt; LAN (একটি ভবন বা ক্যাম্পাস) &lt; MAN (একটি শহর) &lt; WAN (দেশ বা মহাদেশজুড়ে)। ইন্টারনেট সবচেয়ে বড় WAN।"
   ],
   "o": [
    "LAN",
    "WAN",
    "MAN",
    "PAN"
   ],
   "a": 1,
   "exam": "৪৬তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "WAN।",
   "near": "",
   "ver": "তথ্য আপনার নোট ও প্রশ্নব্যাংক থেকে নেওয়া, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C04-A.m4",
   "p": "নিচের কোন নেটওয়ার্কটি সবচেয়ে বেশি জায়গা ব্যাপ্তি হয়?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_9.2",
   "raw": [
    "<span class=\"small\">(৪৬তম বিসিএস)</span> নেটওয়ার্ক ট্রান্সমিশন রেট বোঝাতে ব্যবহৃত ʻMbPSʼ এর পূর্ণরূপ কী?",
    [
     "Megabytes per second",
     "Megabits per second",
     "Millibits per second",
     "কোনোটিই নয়"
    ],
    1,
    "Mbps = Megabits per second। ছোট হাতের b মানে বিট; বড় হাতের B হলে বাইট (MBps = Megabytes per second)।"
   ],
   "o": [
    "Megabytes per second",
    "Megabits per second",
    "Millibits per second",
    "কোনোটিই নয়"
   ],
   "a": 1,
   "exam": "৪৬তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "bits, bytes নয়।",
   "near": "",
   "ver": "তথ্য আপনার নোট ও প্রশ্নব্যাংক থেকে নেওয়া, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C04-A.m5",
   "p": "নেটওয়ার্ক ট্রান্সমিশন রেট বোঝাতে ব্যবহৃত ‘MbPS’ এর পূর্ণরূপ কী?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_9.5",
   "raw": [
    "<span class=\"small\">(৪৩তম বিসিএস)</span> নিচের কোন ডিভাইসটি ডিজিটাল সিগন্যালকে অ্যানালগ সিগন্যালে পরিবর্তনে ব্যবহৃত হয়?",
    [
     "Router",
     "Switch",
     "Modem",
     "HUB"
    ],
    2,
    "মডেম = Modulator + Demodulator। পাঠানোর সময় ডিজিটাল সংকেতকে অ্যানালগে (মডুলেশন) এবং গ্রহণের সময় অ্যানালগকে ডিজিটালে (ডিমডুলেশন) বদলায়।"
   ],
   "o": [
    "Router",
    "Switch",
    "Modem",
    "HUB"
   ],
   "a": 2,
   "exam": "৪৩তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "Modem।",
   "near": "",
   "ver": "তথ্য আপনার নোট ও প্রশ্নব্যাংক থেকে নেওয়া, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C04-A.m6",
   "p": "নিচের কোন ডিভাইসটি ডিজিটাল সিগন্যালকে অ্যানালগ সিগন্যালে পরিবর্তনে ব্যবহৃত হয়?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_10.0",
   "raw": [
    "<span class=\"small\">(৫০তম বিসিএস)</span> Transmission Control Protocol (TCP) OSI রেফারেন্স মডেলের কোন লেয়ারের প্রোটোকল?",
    [
     "অ্যাপ্লিকেশন লেয়ার",
     "নেটওয়ার্ক লেয়ার",
     "ট্রান্সপোর্ট লেয়ার",
     "ডেটালিঙ্ক লেয়ার"
    ],
    2,
    "TCP ট্রান্সপোর্ট লেয়ারের প্রোটোকল; এটি ডেটা নির্ভুলভাবে ও সঠিক ক্রমে পৌঁছানো নিশ্চিত করে। IP নেটওয়ার্ক লেয়ারের এবং HTTP, FTP ও SMTP অ্যাপ্লিকেশন লেয়ারের প্রোটোকল।"
   ],
   "o": [
    "অ্যাপ্লিকেশন লেয়ার",
    "নেটওয়ার্ক লেয়ার",
    "ট্রান্সপোর্ট লেয়ার",
    "ডেটালিঙ্ক লেয়ার"
   ],
   "a": 2,
   "exam": "৫০তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "Transport।",
   "near": "",
   "ver": "তথ্য আপনার নোট ও প্রশ্নব্যাংক থেকে নেওয়া, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C04-A.m7",
   "p": "Transmission Control Protocol (TCP) OSI রেফারেন্স মডেলের কোন লেয়ারের প্রোটোকল?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_10.1",
   "raw": [
    "<span class=\"small\">(৫০তম বিসিএস)</span> HTTPS কোন বৈশিষ্ট্য HTTP-এর সাথে যোগ করে?",
    [
     "Security",
     "Standardization",
     "Software",
     "Sense"
    ],
    0,
    "HTTPS = HTTP Secure। এতে ব্রাউজার ও সার্ভারের মধ্যে ডেটা এনক্রিপ্ট হয়ে যায় (SSL/TLS), ফলে মাঝপথে কেউ পড়তে বা বদলাতে পারে না।"
   ],
   "o": [
    "Security",
    "Standardization",
    "Software",
    "Sense"
   ],
   "a": 0,
   "exam": "৫০তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "TLS এনক্রিপশন।",
   "near": "",
   "ver": "তথ্য আপনার নোট ও প্রশ্নব্যাংক থেকে নেওয়া, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C04-A.m8",
   "p": "HTTPS কোন বৈশিষ্ট্য HTTP-এর সাথে যোগ করে?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_10.8",
   "raw": [
    "<span class=\"small\">(৪৪তম বিসিএস)</span> ইন্টারনেট যোগাযোগ ব্যবস্থায় Hostname কে IP Address এ অনুবাদ করে-",
    [
     "PTP Server",
     "Firewall",
     "DNS Server",
     "Gateway"
    ],
    2,
    "DNS (Domain Name System) ডোমেইন নাম (যেমন google.com) থেকে তার IP ঠিকানা বের করে দেয়; একে ইন্টারনেটের ফোনবুক বলা যায়।"
   ],
   "o": [
    "PTP Server",
    "Firewall",
    "DNS Server",
    "Gateway"
   ],
   "a": 2,
   "exam": "৪৪তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "DNS।",
   "near": "",
   "ver": "তথ্য আপনার নোট ও প্রশ্নব্যাংক থেকে নেওয়া, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C04-A.m9",
   "p": "ইন্টারনেট যোগাযোগ ব্যবস্থায় Hostname কে IP Address এ অনুবাদ করে-"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_11.6",
   "raw": [
    "<span class=\"small\">(৪৩তম বিসিএস)</span> নিচের কোনটি Bluetooth এর IEEE standard?",
    [
     "IEEE 802.15",
     "IEEE 802.1",
     "IEEE 802.3",
     "IEEE 802.11"
    ],
    0,
    "ব্লুটুথের মান IEEE 802.15 (WPAN)। IEEE 802.11 ওয়াই-ফাই, 802.3 ইথারনেট এবং 802.16 ওয়াইম্যাক্সের মান। <span class=\"small\">সূত্র: তথ্য ও যোগাযোগ প্রযুক্তি, একাদশ-দ্বাদশ শ্রেণি (এনসিটিবি)</span>"
   ],
   "o": [
    "IEEE 802.15",
    "IEEE 802.1",
    "IEEE 802.3",
    "IEEE 802.11"
   ],
   "a": 0,
   "exam": "৪৩তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "802.15।",
   "near": "",
   "ver": "তথ্য আপনার নোট ও প্রশ্নব্যাংক থেকে নেওয়া, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C04-A.m10",
   "p": "নিচের কোনটি Bluetooth এর IEEE standard?"
  }
 ],
 "legacy": {
  "ict.net.0": "C04-A.m1",
  "ict.net.1": "C04-A.m2",
  "ict.net.2": "C04-A.m3",
  "ict.xqb_ict_9.1": "C04-A.m4",
  "ict.xqb_ict_9.2": "C04-A.m5",
  "ict.xqb_ict_9.5": "C04-A.m6",
  "ict.xqb_ict_10.0": "C04-A.m7",
  "ict.xqb_ict_10.1": "C04-A.m8",
  "ict.xqb_ict_10.8": "C04-A.m9",
  "ict.xqb_ict_11.6": "C04-A.m10"
 }
});
