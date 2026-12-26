window.LESSONS=window.LESSONS||[];
window.LESSONS.push({
 "id": "C03-B",
 "seg": "C03",
 "mcqNote": "১০টি আপনার প্রশ্নব্যাংকের। বিসিএসের নম্বর উৎসে যেমন আছে তেমন রাখা, BPSC প্রশ্নপত্রে মেলানো হয়নি।",
 "secs": [
  {
   "k": "core",
   "name": "OS",
   "h": "কে কোন দলে",
   "blocks": [
    {
     "t": "html",
     "h": "<p class=\"note\"><b>পদ্ধতি বাছার কারণ:</b> এক সারির দোকান ভাবলে শিডিউলিং আর একটি হাজিরা খাতা ভাবলে ডেটাবেস দুটোই ছবি হয়ে যায়।</p>"
    },
    {
     "t": "html",
     "h": "<p><b>System software</b> যন্ত্র চালায়, <b>Application software</b> আপনার কাজ করে। OS ছাড়া কম্পিউটার চালু হয়ে কাজের অবস্থায় আসে না।</p>"
    },
    {
     "t": "html",
     "h": "<h3 style=\"margin-top:22px\">কোনটি কোথায়?</h3>"
    },
    {
     "t": "sort",
     "wide": true,
     "opts": [
      "Application software",
      "System software"
     ],
     "done": "সব মিলেছে।",
     "items": [
      [
       "c03b.s10",
       "Linux",
       "System software"
      ],
      [
       "c03b.s11",
       "Mozilla Firefox",
       "Application software"
      ],
      [
       "c03b.s12",
       "Android",
       "System software"
      ],
      [
       "c03b.s13",
       "MS Word",
       "Application software"
      ],
      [
       "c03b.s14",
       "iOS",
       "System software"
      ],
      [
       "c03b.s15",
       "Photoshop",
       "Application software"
      ]
     ]
    },
    {
     "t": "table",
     "k": "t1",
     "head": [
      "কথা",
      "অর্থ"
     ],
     "rows": [
      [
       "Virtual memory",
       "ডিস্কের অংশকে RAM-এর মতো ব্যবহার"
      ],
      [
       "Defragmentation",
       "ছড়ানো ফাইলের টুকরো পাশাপাশি আনা"
      ],
      [
       "Booting",
       "OS মেমোরিতে তোলা"
      ],
      [
       "Multitasking",
       "একসঙ্গে অনেক প্রোগ্রাম, DOS পারে না"
      ],
      [
       "API",
       "Application Programming Interface"
      ]
     ]
    }
   ]
  },
  {
   "k": "s1",
   "name": "শিডিউলিং",
   "h": "কার পালা কখন",
   "blocks": [
    {
     "t": "table",
     "k": "t2",
     "head": [
      "নিয়ম",
      "কীভাবে চলে",
      "দুর্বলতা"
     ],
     "rows": [
      [
       "FCFS",
       "যে আগে আসে",
       "বড় কাজে পেছনের সবাই আটকে যায়"
      ],
      [
       "SJF",
       "ছোট কাজ আগে",
       "বড় কাজ পড়ে থাকতে পারে"
      ],
      [
       "Priority",
       "গুরুত্ব ধরে",
       "কম গুরুত্বের কাজ পড়ে থাকতে পারে"
      ],
      [
       "Round-robin",
       "সবাই সমান সময় পায়",
       "বারবার বদলাতে সময় যায়"
      ]
     ]
    },
    {
     "t": "html",
     "h": "<p>পালা না পেয়ে পড়ে থাকার নাম <b>Starvation</b>। Round-robin-এ এটি হয় না, তাই time-sharing OS-এ এটি ভালো।</p>"
    },
    {
     "t": "drill",
     "fill": {
      "k": "c03b.fill",
      "q": "ফাঁকা ঘর: পালা না পেয়ে কাজ পড়ে থাকাকে বলে ____।",
      "opts": [
       "Deadlock",
       "Booting",
       "Paging",
       "Starvation"
      ],
      "a": "Starvation",
      "ok": "ঠিক।",
      "no": "মেলেনি। আবার ভাবুন।"
     },
     "pair": {
      "k": "c03b.pair",
      "q": "কোন জোড়াটি ভুল?",
      "opts": [
       "Row: Tuple",
       "Column: Relation",
       "Table: Relation"
      ],
      "a": 1,
      "ok": "ধরেছেন। Column হলো Attribute বা Field।",
      "no": "এই জোড়াটি ঠিক আছে। আবার খুঁজুন।"
     }
    }
   ]
  },
  {
   "k": "s2",
   "name": "ডেটাবেস",
   "h": "খাতার নাম",
   "blocks": [
    {
     "t": "table",
     "k": "t3",
     "head": [
      "হাজিরা খাতা",
      "ডেটাবেসের নাম"
     ],
     "rows": [
      [
       "পুরো ছক",
       "Table বা Relation"
      ],
      [
       "একজনের সারি",
       "Row, Record বা Tuple"
      ],
      [
       "একটি কলাম",
       "Column, Field বা Attribute"
      ],
      [
       "রোল নম্বর",
       "Primary key, দুবার হয় না"
      ],
      [
       "অন্য ছকের রোল",
       "Foreign key"
      ]
     ]
    },
    {
     "t": "html",
     "h": "<h3 style=\"margin-top:22px\">ঠিক ক্রমে চাপুন</h3>"
    },
    {
     "t": "order",
     "k": "c03b.ord",
     "done": "ক্রম ঠিক হয়েছে।",
     "items": [
      "Field",
      "Record",
      "Table",
      "Database"
     ]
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
     "h": "<ul><li><b>Oracle ও MySQL</b> ডেটাবেস সফটওয়্যার, ভাষার নাম <b>SQL</b>।</li><li>Virtual memory জায়গা বাড়ায়, <b>গতি বাড়ায় না</b>। ডিস্ক RAM-এর চেয়ে ধীর।</li><li><b>Deadlock</b>: দুই কাজ একে অন্যের জন্য আটকে। <b>Starvation</b>: একটি কাজ পালা পায় না।</li></ul>"
    }
   ]
  }
 ],
 "srcs": "ict.xqb_ict_6; ict.xqb_ict_7; ict.xqb_ict_8",
 "after": "পরের পাঠ সিলেবাস পাতা থেকে বেছে নিন।",
 "short": "OS, শিডিউলিং ও রিলেশন",
 "title": "OS-এর কাজ, শিডিউলিং ও রিলেশনাল ডেটাবেস",
 "meta": "কম্পিউটার ও তথ্যপ্রযুক্তি · ১০–১৫ মিনিট",
 "hero": {
  "t": "html",
  "h": "<ul class=\"lines\"><li>Round-robin-এ কেউ না খেয়ে থাকে না।<small>Table = Relation, Row = Tuple।</small></li></ul>"
 },
 "goal": "OS কী কাজ করে, কোন শিডিউলিং কখন ভালো আর টেবিলের কোন অংশের কী নাম, তা বলা।",
 "diag": [
  {
   "id": "C03-B.d1",
   "p": "ডেটাবেসে Table-এর আরেক নাম?",
   "a": "Relation"
  },
  {
   "id": "C03-B.d2",
   "p": "Android কোন kernel-এ চলে?",
   "a": "Linux"
  },
  {
   "id": "C03-B.d3",
   "p": "Browser কোন ধরনের software?",
   "a": "Application"
  }
 ],
 "cards": [
  {
   "id": "C03-B.c1",
   "type": "card",
   "p": "Tuple",
   "a": "Row বা Record",
   "rp": "Row-এর আরেক নাম",
   "ra": "Tuple",
   "hint": "",
   "near": "",
   "sec": "s2",
   "srcs": "ict.xqb_ict_6; ict.xqb_ict_7; ict.xqb_ict_8"
  },
  {
   "id": "C03-B.c2",
   "type": "card",
   "p": "Attribute",
   "a": "Column বা Field",
   "rp": "Column-এর আরেক নাম",
   "ra": "Attribute",
   "hint": "",
   "near": "",
   "sec": "s2",
   "srcs": "ict.xqb_ict_6; ict.xqb_ict_7; ict.xqb_ict_8"
  },
  {
   "id": "C03-B.c3",
   "type": "card",
   "p": "Round-robin",
   "a": "সবাই সমান সময় পায়",
   "rp": "Starvation নেই এমন শিডিউলিং",
   "ra": "Round-robin",
   "hint": "",
   "near": "",
   "sec": "s2",
   "srcs": "ict.xqb_ict_6; ict.xqb_ict_7; ict.xqb_ict_8"
  },
  {
   "id": "C03-B.c4",
   "type": "card",
   "p": "Primary key",
   "a": "প্রতি সারির আলাদা পরিচয়",
   "rp": "যে কলামের মান দুবার হয় না",
   "ra": "Primary key",
   "hint": "",
   "near": "",
   "sec": "s2",
   "srcs": "ict.xqb_ict_6; ict.xqb_ict_7; ict.xqb_ict_8"
  },
  {
   "id": "C03-B.c5",
   "type": "card",
   "p": "Defragmentation",
   "a": "ফাইলের টুকরো পাশাপাশি আনে",
   "rp": "ছড়ানো ফাইল গোছানো",
   "ra": "Defragmentation",
   "hint": "",
   "near": "",
   "sec": "s2",
   "srcs": "ict.xqb_ict_6; ict.xqb_ict_7; ict.xqb_ict_8"
  }
 ],
 "recall": [
  {
   "id": "C03-B.r1",
   "type": "recall",
   "p": "API-এর পূর্ণরূপ",
   "a": "Application Programming Interface",
   "sec": "core"
  },
  {
   "id": "C03-B.r2",
   "type": "recall",
   "p": "মাল্টিটাস্কিং পারে না এমন OS",
   "a": "DOS",
   "sec": "core"
  },
  {
   "id": "C03-B.r3",
   "type": "recall",
   "p": "একটি open source DBMS",
   "a": "MySQL",
   "sec": "core"
  },
  {
   "id": "C03-B.r4",
   "type": "recall",
   "p": "Foreign key কোথাকার key",
   "a": "অন্য টেবিলের primary key",
   "sec": "core"
  },
  {
   "id": "C03-B.r5",
   "type": "recall",
   "p": "পুরো প্রোগ্রাম একবারে অনুবাদ করে",
   "a": "Compiler",
   "sec": "core"
  }
 ],
 "mcq": [
  {
   "type": "mcq",
   "src": "ict.xqb_ict_6.1",
   "raw": [
    "<span class=\"small\">(৪৭তম বিসিএস)</span> অপারেটিং সিস্টেমে ভার্চুয়াল মেমোরি ব্যবহার করা হয়-",
    [
     "অনেক বেশি ডেটা সংরক্ষণের জন্য",
     "ক্লাউডে ডেটা সংরক্ষণের জন্য",
     "সেকেন্ডারি স্টোরেজ ব্যবহার করে RAM বাড়াতে",
     "এক্সটারনাল মেমোরি সংযোগের জন্য"
    ],
    2,
    "RAM ভরে গেলে অপারেটিং সিস্টেম হার্ডডিস্ক বা SSD-র একটি অংশকে RAM-এর মতো ব্যবহার করে; একে ভার্চুয়াল মেমোরি বলে। এতে RAM- এর চেয়ে বড় প্রোগ্রামও চালানো যায়।"
   ],
   "o": [
    "অনেক বেশি ডেটা সংরক্ষণের জন্য",
    "ক্লাউডে ডেটা সংরক্ষণের জন্য",
    "সেকেন্ডারি স্টোরেজ ব্যবহার করে RAM বাড়াতে",
    "এক্সটারনাল মেমোরি সংযোগের জন্য"
   ],
   "a": 2,
   "exam": "৪৭তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "ডিস্কের অংশকে RAM-এর মতো কাজে লাগায়।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C03-B.m1",
   "p": "অপারেটিং সিস্টেমে ভার্চুয়াল মেমোরি ব্যবহার করা হয়-"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_6.5",
   "raw": [
    "<span class=\"small\">(৪৪তম বিসিএস)</span> নিচের কোনটি System Software নয়?",
    [
     "Linux",
     "Android",
     "Mozilla Firefox",
     "Apple iOS"
    ],
    2,
    "লিনাক্স, অ্যান্ড্রয়েড ও iOS অপারেটিং সিস্টেম, অর্থাৎ সিস্টেম সফটওয়্যার। Mozilla Firefox একটি ওয়েব ব্রাউজার, যা অ্যাপ্লিকেশন সফটওয়্যার।"
   ],
   "o": [
    "Linux",
    "Android",
    "Mozilla Firefox",
    "Apple iOS"
   ],
   "a": 2,
   "exam": "৪৪তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "Firefox ব্রাউজার, তাই application software।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C03-B.m2",
   "p": "নিচের কোনটি System Software নয়?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_6.7",
   "raw": [
    "<span class=\"small\">(৪৩তম বিসিএস)</span> নিচের Job Scheduling Policy সমূহের মধ্যে কোনটি Starvation থেকে মুক্ত?",
    [
     "Priority Scheduling",
     "Shortest Job First",
     "Youngest Job First",
     "Round-robin"
    ],
    3,
    "রাউন্ড-রবিন পদ্ধতিতে প্রতিটি কাজ পালাক্রমে নির্দিষ্ট সময় (টাইম স্লাইস) পায়, তাই কোনো কাজ অনির্দিষ্টকাল অপেক্ষায় থাকে না। Priority বা Shortest Job First পদ্ধতিতে কিছু কাজ বারবার পিছিয়ে পড়তে পারে; একে starvation বলে।"
   ],
   "o": [
    "Priority Scheduling",
    "Shortest Job First",
    "Youngest Job First",
    "Round-robin"
   ],
   "a": 3,
   "exam": "৪৩তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "সবাই পালা করে সময় পায়।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C03-B.m3",
   "p": "নিচের Job Scheduling Policy সমূহের মধ্যে কোনটি Starvation থেকে মুক্ত?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_6.8",
   "raw": [
    "<span class=\"small\">(৪৩তম বিসিএস)</span> নিচের কোনটি multi-tasking operating system নয়?",
    [
     "Windows",
     "Linux",
     "Windows NT",
     "DOS"
    ],
    3,
    "DOS-এ একবারে একটি প্রোগ্রামই চালানো যায় (সিঙ্গেল-টাস্কিং)। উইন্ডোজ, লিনাক্স ও উইন্ডোজ NT মাল্টিটাস্কিং।"
   ],
   "o": [
    "Windows",
    "Linux",
    "Windows NT",
    "DOS"
   ],
   "a": 3,
   "exam": "৪৩তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "DOS এক সময়ে একটি কাজ চালায়।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C03-B.m4",
   "p": "নিচের কোনটি multi-tasking operating system নয়?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_6.12",
   "raw": [
    "<span class=\"small\">(৩৮তম বিসিএস)</span> ডিস্ক ডিফ্রাগমেন্টেশান ব্যবহৃত হয়-",
    [
     "ভাইরাস ধ্বংসের জন্য",
     "খারাপ সেক্টরসমূহ পরীক্ষা করতে",
     "ডিস্কের ফাইলগুলোকে পুনর্বিন্যস্ত করতে",
     "ডিস্ক ফরমেট করতে"
    ],
    2,
    "ব্যবহার করতে করতে ফাইলের অংশগুলো ডিস্কের বিভিন্ন জায়গায় ছড়িয়ে পড়ে। ডিফ্র্যাগমেন্টেশন সেগুলোকে পাশাপাশি সাজিয়ে দেয়, ফলে ফাইল দ্রুত পড়া যায়।"
   ],
   "o": [
    "ভাইরাস ধ্বংসের জন্য",
    "খারাপ সেক্টরসমূহ পরীক্ষা করতে",
    "ডিস্কের ফাইলগুলোকে পুনর্বিন্যস্ত করতে",
    "ডিস্ক ফরমেট করতে"
   ],
   "a": 2,
   "exam": "৩৮তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "ছড়ানো টুকরো গুছিয়ে রাখে।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C03-B.m5",
   "p": "ডিস্ক ডিফ্রাগমেন্টেশান ব্যবহৃত হয়-"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_7.1",
   "raw": [
    "<span class=\"small\">(৪৬তম বিসিএস)</span> নিচের কোন বিবৃতিটি কম্পাইলার সম্পর্কিত সঠিক?",
    [
     "এটি Interpreter-এর চেয়ে অনুবাদ করতে বেশি সময় লাগে",
     "এটি প্রতি লাইন প্রোগ্রাম পড়ে এবং অনুবাদ করে",
     "এটি একবারে পুরো প্রোগ্রাম অনুবাদ করে",
     "এটি মেশিন প্রোগ্রামকে সোর্স প্রোগ্রামে রূপান্তর করে"
    ],
    2,
    "কম্পাইলার পুরো প্রোগ্রাম একবারে পড়ে মেশিন কোডে অনুবাদ করে। ইন্টারপ্রেটার এক লাইন করে অনুবাদ করে ও চালায়। <span class=\"small\">সূত্র: তথ্য ও যোগাযোগ প্রযুক্তি, একাদশ-দ্বাদশ শ্রেণি (এনসিটিবি)</span>"
   ],
   "o": [
    "এটি Interpreter-এর চেয়ে অনুবাদ করতে বেশি সময় লাগে",
    "এটি প্রতি লাইন প্রোগ্রাম পড়ে এবং অনুবাদ করে",
    "এটি একবারে পুরো প্রোগ্রাম অনুবাদ করে",
    "এটি মেশিন প্রোগ্রামকে সোর্স প্রোগ্রামে রূপান্তর করে"
   ],
   "a": 2,
   "exam": "৪৬তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "Compiler পুরোটা একবারে, interpreter লাইন ধরে।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C03-B.m6",
   "p": "নিচের কোন বিবৃতিটি কম্পাইলার সম্পর্কিত সঠিক?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_7.3",
   "raw": [
    "<span class=\"small\">(৪১তম বিসিএস)</span> API মানে-",
    [
     "Advanced Processing Information",
     "Application Processing Information",
     "Application Programming Interface",
     "Application Processing Interface"
    ],
    2,
    "API = Application Programming Interface; এর মাধ্যমে একটি সফটওয়্যার অন্য সফটওয়্যারের সুবিধা ব্যবহার করে।"
   ],
   "o": [
    "Advanced Processing Information",
    "Application Processing Information",
    "Application Programming Interface",
    "Application Processing Interface"
   ],
   "a": 2,
   "exam": "৪১তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "API = Application Programming Interface।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C03-B.m7",
   "p": "API মানে-"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_8.1",
   "raw": [
    "<span class=\"small\">(৪৫তম বিসিএস)</span> DBMS -এর পূর্ণরূপ কী?",
    [
     "Data Backup Management System",
     "Database Management Service",
     "Database Management System",
     "Data of Binary Management System"
    ],
    2,
    "DBMS = Database Management System; ডেটাবেস তৈরি, নিয়ন্ত্রণ ও ব্যবহারের সফটওয়্যার। যেমন MySQL, Oracle।"
   ],
   "o": [
    "Data Backup Management System",
    "Database Management Service",
    "Database Management System",
    "Data of Binary Management System"
   ],
   "a": 2,
   "exam": "৪৫তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "DBMS = Database Management System।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C03-B.m8",
   "p": "DBMS -এর পূর্ণরূপ কী?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_8.3",
   "raw": [
    "<span class=\"small\">(৪৩তম বিসিএস)</span> নিচের কোনটি Open Source DBMS?",
    [
     "MySQL",
     "Microsoft SQL Server",
     "Microsoft Access",
     "Oracle"
    ],
    0,
    "MySQL ওপেন সোর্স DBMS। Microsoft SQL Server, Access ও Oracle মালিকানাধীন।"
   ],
   "o": [
    "MySQL",
    "Microsoft SQL Server",
    "Microsoft Access",
    "Oracle"
   ],
   "a": 0,
   "exam": "৪৩তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "MySQL-এর উৎস কোড খোলা। বাকিগুলো বাণিজ্যিক।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C03-B.m9",
   "p": "নিচের কোনটি Open Source DBMS?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_8.4",
   "raw": [
    "<span class=\"small\">(৪০তম বিসিএস)</span> একটি রিলেশনাল ডাটাবেস মডেলে নিচের কোনটি দ্বারা Relation প্রকাশ করা হয়?",
    [
     "Tuples",
     "Attributes",
     "Tables",
     "Rows"
    ],
    2,
    "রিলেশনাল ডেটাবেসে তথ্য টেবিলে থাকে, আর টেবিলকেই Relation বলে। টেবিলের সারি হলো Tuple (রেকর্ড) এবং কলাম হলো Attribute (ফিল্ড)।"
   ],
   "o": [
    "Tuples",
    "Attributes",
    "Tables",
    "Rows"
   ],
   "a": 2,
   "exam": "৪০তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "Relation মানে table। Tuple হলো row।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C03-B.m10",
   "p": "একটি রিলেশনাল ডাটাবেস মডেলে নিচের কোনটি দ্বারা Relation প্রকাশ করা হয়?"
  }
 ],
 "legacy": {
  "ict.xqb_ict_6.1": "C03-B.m1",
  "ict.xqb_ict_6.5": "C03-B.m2",
  "ict.xqb_ict_6.7": "C03-B.m3",
  "ict.xqb_ict_6.8": "C03-B.m4",
  "ict.xqb_ict_6.12": "C03-B.m5",
  "ict.xqb_ict_7.1": "C03-B.m6",
  "ict.xqb_ict_7.3": "C03-B.m7",
  "ict.xqb_ict_8.1": "C03-B.m8",
  "ict.xqb_ict_8.3": "C03-B.m9",
  "ict.xqb_ict_8.4": "C03-B.m10"
 }
});
