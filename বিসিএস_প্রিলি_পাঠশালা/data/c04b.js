window.LESSONS=window.LESSONS||[];
window.LESSONS.push({
 "id": "C04-B",
 "seg": "C04",
 "mcqNote": "৯টি আপনার প্রশ্নব্যাংকের। বিসিএসের নম্বর উৎসে যেমন আছে তেমন রাখা, BPSC প্রশ্নপত্রে মেলানো হয়নি।",
 "secs": [
  {
   "k": "core",
   "name": "প্রোটোকল",
   "h": "একটি ই-মেইলের গল্প",
   "blocks": [
    {
     "t": "html",
     "h": "<p class=\"note\"><b>পদ্ধতি বাছার কারণ:</b> একটি ই-মেইল পাঠানোর গল্প ধরলে চারটি প্রোটোকল একবারেই মনে থাকে।</p>"
    },
    {
     "t": "html",
     "h": "<p>আপনি ঠিকানা লিখলেন, <b>DNS</b> তার IP বের করল। <b>SMTP</b> চিঠি পাঠাল। বন্ধু <b>POP3</b> দিয়ে নামাল অথবা <b>IMAP</b> দিয়ে সার্ভারে রেখেই পড়ল।</p>"
    },
    {
     "t": "table",
     "k": "t1",
     "head": [
      "প্রোটোকল",
      "কাজ"
     ],
     "rows": [
      [
       "HTTPS",
       "নিরাপদ ওয়েব, অনলাইন লেনদেন"
      ],
      [
       "FTP",
       "ফাইল আদান-প্রদান"
      ],
      [
       "DHCP",
       "নিজে থেকে IP দেয়"
      ],
      [
       "ARP",
       "IP থেকে MAC ঠিকানা"
      ],
      [
       "SNMP",
       "নেটওয়ার্ক দেখাশোনা"
      ],
      [
       "H.323",
       "VoIP, ভিডিও কল"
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
      "ই-মেইল",
      "ওয়েব"
     ],
     "done": "সব মিলেছে।",
     "items": [
      [
       "c04b.s10",
       "SMTP",
       "ই-মেইল"
      ],
      [
       "c04b.s11",
       "HTTPS",
       "ওয়েব"
      ],
      [
       "c04b.s12",
       "IMAP",
       "ই-মেইল"
      ],
      [
       "c04b.s13",
       "HTTP",
       "ওয়েব"
      ]
     ]
    }
   ]
  },
  {
   "k": "s1",
   "name": "নাম আলাদা করুন",
   "h": "সার্ভার, ব্রাউজার, সার্চ",
   "blocks": [
    {
     "t": "table",
     "k": "t2",
     "head": [
      "দল",
      "উদাহরণ"
     ],
     "rows": [
      [
       "Web server",
       "Apache, IIS, Nginx"
      ],
      [
       "Web browser",
       "Chrome, Firefox, Safari, Edge"
      ],
      [
       "Search engine",
       "Google, Bing, Yahoo, DuckDuckGo"
      ],
      [
       "ঠিকানা",
       "URL; ই-মেইলে @"
      ]
     ]
    },
    {
     "t": "html",
     "h": "<p><b>WWW</b> হলো জোড়া লাগানো পাতার জগৎ (টিম বার্নার্স-লি), <b>Internet</b> হলো নেটওয়ার্কের নেটওয়ার্ক।</p>"
    }
   ]
  },
  {
   "k": "s2",
   "name": "তারহীন",
   "h": "দূরত্ব ধরে",
   "blocks": [
    {
     "t": "html",
     "h": "<h3 style=\"margin-top:22px\">ঠিক ক্রমে চাপুন</h3>"
    },
    {
     "t": "order",
     "k": "c04b.ord",
     "done": "ক্রম ঠিক হয়েছে।",
     "items": [
      "NFC",
      "Bluetooth",
      "Wi-Fi",
      "WiMAX"
     ]
    },
    {
     "t": "table",
     "k": "t3",
     "head": [
      "প্রযুক্তি",
      "তথ্য"
     ],
     "rows": [
      [
       "Bluetooth",
       "PAN; ছোট নেটওয়ার্ক Piconet"
      ],
      [
       "RFID",
       "Radio Frequency Identification"
      ],
      [
       "GPRS",
       "General Packet Radio Service"
      ],
      [
       "GPS",
       "স্যাটেলাইটের সংকেত লাগে"
      ],
      [
       "Triangulation",
       "তিন টাওয়ার থেকে জায়গা বের করা"
      ]
     ]
    },
    {
     "t": "drill",
     "fill": {
      "k": "c04b.fill",
      "q": "ফাঁকা ঘর: ফাইল পাঠানোর প্রোটোকল ____",
      "opts": [
       "SMTP",
       "DNS",
       "FTP",
       "DHCP"
      ],
      "a": "FTP",
      "ok": "ঠিক।",
      "no": "মেলেনি। আবার ভাবুন।"
     },
     "pair": {
      "k": "c04b.pair",
      "q": "কোন জোড়াটি ভুল?",
      "opts": [
       "Apache: web server",
       "Safari: search engine",
       "Bing: search engine"
      ],
      "a": 1,
      "ok": "ধরেছেন। Safari Apple-এর ব্রাউজার।",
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
     "h": "<ul><li><b>Safari</b> ব্রাউজার, <b>Yahoo ও Bing</b> সার্চ ইঞ্জিন।</li><li><b>Router</b> আলাদা নেটওয়ার্ক জোড়ে, <b>Gateway</b> আলাদা প্রোটোকলের নেটওয়ার্ক জোড়ে, <b>Switch</b> এক নেটওয়ার্কের যন্ত্র জোড়ে।</li><li>Keyboard থেকে CPU: <b>simplex</b>। ওয়াকিটকি: <b>half duplex</b>। ফোন: <b>full duplex</b>।</li></ul>"
    }
   ]
  }
 ],
 "srcs": "ict.xqb_ict_10; ict.xqb_ict_9; ict.xqb_ict_11",
 "after": "পরের পাঠ সিলেবাস পাতা থেকে বেছে নিন।",
 "short": "ওয়েব, ই-মেইল ও তারহীন",
 "title": "ওয়েব, ই-মেইল প্রোটোকল ও তারহীন প্রযুক্তি",
 "meta": "কম্পিউটার ও তথ্যপ্রযুক্তি · ১০–১৫ মিনিট",
 "hero": {
  "t": "html",
  "h": "<ul class=\"lines\"><li>SMTP পাঠায়, POP3 নামায়<small>IMAP সার্ভারেই রাখে।</small></li></ul>"
 },
 "goal": "প্রোটোকলের কাজ, তারহীন প্রযুক্তির দূরত্ব আর সার্ভার-ব্রাউজারের নাম আলাদা করা।",
 "diag": [
  {
   "id": "C04-B.d1",
   "p": "নাম থেকে IP বের করে?",
   "a": "DNS"
  },
  {
   "id": "C04-B.d2",
   "p": "Bluetooth কোন ধরনের নেটওয়ার্ক?",
   "a": "PAN"
  },
  {
   "id": "C04-B.d3",
   "p": "প্রথম ওয়েব ব্রাউজার?",
   "a": "WorldWideWeb"
  }
 ],
 "cards": [
  {
   "id": "C04-B.c1",
   "type": "card",
   "p": "DNS",
   "a": "নাম থেকে IP",
   "rp": "নাম থেকে IP করে",
   "ra": "DNS",
   "hint": "",
   "near": "",
   "sec": "s2",
   "srcs": "ict.xqb_ict_10; ict.xqb_ict_9; ict.xqb_ict_11"
  },
  {
   "id": "C04-B.c2",
   "type": "card",
   "p": "SMTP",
   "a": "ই-মেইল পাঠায়",
   "rp": "ই-মেইল পাঠানোর প্রোটোকল",
   "ra": "SMTP",
   "hint": "",
   "near": "",
   "sec": "s2",
   "srcs": "ict.xqb_ict_10; ict.xqb_ict_9; ict.xqb_ict_11"
  },
  {
   "id": "C04-B.c3",
   "type": "card",
   "p": "DHCP",
   "a": "নিজে থেকে IP দেয়",
   "rp": "নিজে থেকে IP দেয়",
   "ra": "DHCP",
   "hint": "",
   "near": "",
   "sec": "s2",
   "srcs": "ict.xqb_ict_10; ict.xqb_ict_9; ict.xqb_ict_11"
  },
  {
   "id": "C04-B.c4",
   "type": "card",
   "p": "Piconet",
   "a": "Bluetooth নেটওয়ার্ক",
   "rp": "Bluetooth-এর ছোট নেটওয়ার্ক",
   "ra": "Piconet",
   "hint": "",
   "near": "",
   "sec": "s2",
   "srcs": "ict.xqb_ict_10; ict.xqb_ict_9; ict.xqb_ict_11"
  },
  {
   "id": "C04-B.c5",
   "type": "card",
   "p": "Star topology",
   "a": "মাঝে Hub বা Switch",
   "rp": "মাঝে Hub থাকে",
   "ra": "Star topology",
   "hint": "",
   "near": "",
   "sec": "s2",
   "srcs": "ict.xqb_ict_10; ict.xqb_ict_9; ict.xqb_ict_11"
  },
  {
   "id": "C04-B.c6",
   "type": "card",
   "p": "8.8.8.8",
   "a": "Google DNS",
   "rp": "Google-এর DNS ঠিকানা",
   "ra": "8.8.8.8",
   "hint": "",
   "near": "",
   "sec": "s2",
   "srcs": "ict.xqb_ict_10; ict.xqb_ict_9; ict.xqb_ict_11"
  }
 ],
 "recall": [
  {
   "id": "C04-B.r1",
   "type": "recall",
   "p": "ওয়াকিটকি কোন mode",
   "a": "half duplex",
   "sec": "core"
  },
  {
   "id": "C04-B.r2",
   "type": "recall",
   "p": "IMAP চিঠি কোথায় রাখে",
   "a": "সার্ভারে",
   "sec": "core"
  },
  {
   "id": "C04-B.r3",
   "type": "recall",
   "p": "Internet কী",
   "a": "নেটওয়ার্কের নেটওয়ার্ক",
   "sec": "core"
  },
  {
   "id": "C04-B.r4",
   "type": "recall",
   "p": "RFID-এর পূর্ণরূপ",
   "a": "Radio Frequency Identification",
   "sec": "core"
  },
  {
   "id": "C04-B.r5",
   "type": "recall",
   "p": "IIS কোন কোম্পানির web server",
   "a": "Microsoft",
   "sec": "core"
  }
 ],
 "mcq": [
  {
   "type": "mcq",
   "src": "ict.xqb_ict_10.2",
   "raw": [
    "<span class=\"small\">(৪৭তম বিসিএস)</span> ই-কমার্সে সুরক্ষিত অনলাইন লেনদেনে প্রধানত কোন প্রটোকল ব্যবহৃত হয়?",
    [
     "DHCP",
     "SMTP",
     "HTTPS",
     "ARP"
    ],
    2,
    "HTTPS = HTTP Secure। এতে ব্রাউজার ও সার্ভারের মধ্যে ডেটা এনক্রিপ্ট হয়ে যায় (SSL/TLS), ফলে মাঝপথে কেউ পড়তে বা বদলাতে পারে না। তাই অনলাইন লেনদেনে এটি ব্যবহৃত হয়।"
   ],
   "o": [
    "DHCP",
    "SMTP",
    "HTTPS",
    "ARP"
   ],
   "a": 2,
   "exam": "৪৭তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "HTTPS-এ তথ্য এনক্রিপ্ট হয়ে যায়।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C04-B.m1",
   "p": "ই-কমার্সে সুরক্ষিত অনলাইন লেনদেনে প্রধানত কোন প্রটোকল ব্যবহৃত হয়?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_10.3",
   "raw": [
    "<span class=\"small\">(৪৬তম বিসিএস)</span> নিচের কোনটি সার্চ ইঞ্জিন নয়?",
    [
     "Bing",
     "Google",
     "Yahoo",
     "Safari"
    ],
    3,
    "Safari অ্যাপলের ওয়েব ব্রাউজার। Bing, Google ও Yahoo সার্চ ইঞ্জিন।"
   ],
   "o": [
    "Bing",
    "Google",
    "Yahoo",
    "Safari"
   ],
   "a": 3,
   "exam": "৪৬তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "Safari ব্রাউজার।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C04-B.m2",
   "p": "নিচের কোনটি সার্চ ইঞ্জিন নয়?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_10.11",
   "raw": [
    "<span class=\"small\">(৪৩তম বিসিএস)</span> DNS সার্ভারের কাজ হচ্ছে ____ কে ____ address এ পরিবর্তন করা।",
    [
     "Email, DNS",
     "MAC Address, IP",
     "Domain name, IP",
     "Email, IP"
    ],
    2,
    "DNS (Domain Name System) ডোমেইন নাম (যেমন google.com) থেকে তার IP ঠিকানা বের করে দেয়; একে ইন্টারনেটের ফোনবুক বলা যায়।"
   ],
   "o": [
    "Email, DNS",
    "MAC Address, IP",
    "Domain name, IP",
    "Email, IP"
   ],
   "a": 2,
   "exam": "৪৩তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "DNS ডোমেইন নামকে IP ঠিকানায় বদলায়।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C04-B.m3",
   "p": "DNS সার্ভারের কাজ হচ্ছে ____ কে ____ address এ পরিবর্তন করা।"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_10.13",
   "raw": [
    "<span class=\"small\">(৪১তম বিসিএস)</span> Apache এক ধরনের-",
    [
     "Database Management System (DBMS)",
     "Web Server",
     "Web Browser",
     "Protocol"
    ],
    1,
    "Apache HTTP Server একটি জনপ্রিয় ওপেন সোর্স ওয়েব সার্ভার সফটওয়্যার।"
   ],
   "o": [
    "Database Management System (DBMS)",
    "Web Server",
    "Web Browser",
    "Protocol"
   ],
   "a": 1,
   "exam": "৪১তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "Apache ওয়েব সার্ভার।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C04-B.m4",
   "p": "Apache এক ধরনের-"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_10.16",
   "raw": [
    "<span class=\"small\">(৪০তম বিসিএস)</span> H.323 Protocol সাধারণত কি কাজে ব্যবহৃত হয়?",
    [
     "File transfer",
     "VoIP",
     "Data Security",
     "File download"
    ],
    1,
    "H.323 হলো ITU-র একটি মান, যা ইন্টারনেটের মাধ্যমে কথা বলা (VoIP) ও ভিডিও কনফারেন্সে ব্যবহৃত হয়।"
   ],
   "o": [
    "File transfer",
    "VoIP",
    "Data Security",
    "File download"
   ],
   "a": 1,
   "exam": "৪০তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "H.323 ইন্টারনেটে কথা ও ভিডিওর জন্য।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C04-B.m5",
   "p": "H.323 Protocol সাধারণত কি কাজে ব্যবহৃত হয়?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_9.6",
   "raw": [
    "<span class=\"small\">(৪৩তম বিসিএস)</span> Keyboard এবং CPU এর মধ্যে কোন পদ্ধতিতে data transmission হয়?",
    [
     "Simplex",
     "Duplex",
     "Half duplex",
     "Triplex"
    ],
    0,
    "সিমপ্লেক্সে ডেটা শুধু এক দিকে যায়। কিবোর্ড থেকে ডেটা শুধু CPU-র দিকে যায়, উল্টো দিকে নয়। হাফ-ডুপ্লেক্সে দুই দিকে যায় কিন্তু একসাথে নয় (ওয়াকিটকি); ফুল-ডুপ্লেক্সে একসাথে দুই দিকে (টেলিফোন)। <span class=\"small\">সূত্র: তথ্য ও যোগাযোগ প্রযুক্তি, একাদশ-দ্বাদশ শ্রেণি (এনসিটিবি)</span>"
   ],
   "o": [
    "Simplex",
    "Duplex",
    "Half duplex",
    "Triplex"
   ],
   "a": 0,
   "exam": "৪৩তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "Keyboard শুধু পাঠায়, CPU ফেরত পাঠায় না।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C04-B.m6",
   "p": "Keyboard এবং CPU এর মধ্যে কোন পদ্ধতিতে data transmission হয়?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_11.0",
   "raw": [
    "<span class=\"small\">(৫০তম বিসিএস)</span> মোবাইল ফোন অপারেটররা কোন অ্যালগরিদম ব্যবহার করে লোকেশন ট্র্যাক করে?",
    [
     "Shortest Path",
     "Triangulation",
     "Nearest-neighbour",
     "Encryption"
    ],
    1,
    "ট্রায়াঙ্গুলেশন পদ্ধতিতে অন্তত তিনটি মোবাইল টাওয়ার থেকে ফোনের দূরত্ব মেপে তার অবস্থান বের করা হয়।"
   ],
   "o": [
    "Shortest Path",
    "Triangulation",
    "Nearest-neighbour",
    "Encryption"
   ],
   "a": 1,
   "exam": "৫০তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "তিন টাওয়ারের দূরত্ব মিলিয়ে জায়গা বের করা হয়।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C04-B.m7",
   "p": "মোবাইল ফোন অপারেটররা কোন অ্যালগরিদম ব্যবহার করে লোকেশন ট্র্যাক করে?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_11.2",
   "raw": [
    "<span class=\"small\">(৪৬তম বিসিএস)</span> Cellular Data Network এর ক্ষেত্রে GPRS বলতে কী বুঝায়?",
    [
     "Global Positioning Radio Service",
     "General Positioning Radio Service",
     "Global Packet Radio Service",
     "General Packet Radio Service"
    ],
    3,
    "GPRS = General Packet Radio Service; ২জি নেটওয়ার্কে প্যাকেট আকারে ডেটা পাঠানোর প্রযুক্তি (২.৫জি)।"
   ],
   "o": [
    "Global Positioning Radio Service",
    "General Positioning Radio Service",
    "Global Packet Radio Service",
    "General Packet Radio Service"
   ],
   "a": 3,
   "exam": "৪৬তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "GPRS = General Packet Radio Service।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C04-B.m8",
   "p": "Cellular Data Network এর ক্ষেত্রে GPRS বলতে কী বুঝায়?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_11.3",
   "raw": [
    "<span class=\"small\">(৪৪তম বিসিএস)</span> Piconet কী?",
    [
     "Wifi network",
     "Wide Area network",
     "Bluetooth Network",
     "5G Network"
    ],
    2,
    "একটি মাস্টার ও কয়েকটি স্লেভ ডিভাইস নিয়ে গঠিত ছোট ব্লুটুথ নেটওয়ার্ককে পিকোনেট বলে; এতে সর্বোচ্চ ৮টি ডিভাইস সক্রিয় থাকতে পারে। একাধিক পিকোনেট মিলে হয় স্ক্যাটারনেট। <span class=\"small\">সূত্র: তথ্য ও যোগাযোগ প্রযুক্তি, একাদশ-দ্বাদশ শ্রেণি (এনসিটিবি)</span>"
   ],
   "o": [
    "Wifi network",
    "Wide Area network",
    "Bluetooth Network",
    "5G Network"
   ],
   "a": 2,
   "exam": "৪৪তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "একটি master ও কয়েকটি slave মিলে Bluetooth piconet।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C04-B.m9",
   "p": "Piconet কী?"
  }
 ],
 "legacy": {
  "ict.xqb_ict_10.2": "C04-B.m1",
  "ict.xqb_ict_10.3": "C04-B.m2",
  "ict.xqb_ict_10.11": "C04-B.m3",
  "ict.xqb_ict_10.13": "C04-B.m4",
  "ict.xqb_ict_10.16": "C04-B.m5",
  "ict.xqb_ict_9.6": "C04-B.m6",
  "ict.xqb_ict_11.0": "C04-B.m7",
  "ict.xqb_ict_11.2": "C04-B.m8",
  "ict.xqb_ict_11.3": "C04-B.m9"
 }
});
