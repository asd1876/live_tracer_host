window.LESSONS=window.LESSONS||[];
window.LESSONS.push({
 "id": "C03-A",
 "seg": "C03",
 "mcqNote": "৩টি আপনার প্রশ্নব্যাংকের, ৭টি আপনার নোটের। বিসিএসের নম্বর উৎসে যেমন আছে তেমন রাখা, BPSC প্রশ্নপত্রে মেলানো হয়নি।",
 "secs": [
  {
   "k": "core",
   "name": "সফটওয়্যার",
   "h": "চালু হওয়া ও অনুবাদ",
   "blocks": [
    {
     "t": "html",
     "h": "<p class=\"note\"><b>পদ্ধতি বাছার কারণ:</b> কাজ দেখে দল ঠিক করলে মুখস্থ কমে।</p>"
    },
    {
     "t": "table",
     "k": "t1",
     "head": [
      "অনুবাদক",
      "কাজ"
     ],
     "rows": [
      [
       "Compiler",
       "পুরো প্রোগ্রাম একবারে"
      ],
      [
       "Interpreter",
       "লাইন ধরে"
      ],
      [
       "Assembler",
       "অ্যাসেম্বলি থেকে মেশিন ভাষা"
      ]
     ]
    },
    {
     "t": "html",
     "h": "<h3 style=\"margin-top:22px\">ঠিক ক্রমে চাপুন</h3>"
    },
    {
     "t": "order",
     "k": "c03a.ord",
     "done": "ক্রম ঠিক হয়েছে।",
     "items": [
      "POST",
      "Bootloader",
      "Kernel"
     ]
    },
    {
     "t": "html",
     "h": "<p>ওপরেরটি কম্পিউটার চালু হওয়ার ক্রম। <b>ওপেন সোর্স:</b> Linux, Android, Firefox, LibreOffice, MySQL। Windows নয়। ROM-এ রাখা প্রোগ্রামকে <b>firmware</b> বলে। <b>Virtual memory</b> সহায়ক মেমোরিকে RAM-এর মতো কাজে লাগায়।</p>"
    }
   ]
  },
  {
   "k": "s1",
   "name": "ডেটাবেস",
   "h": "SQL-এর দল",
   "blocks": [
    {
     "t": "table",
     "k": "t2",
     "head": [
      "দল",
      "কমান্ড"
     ],
     "rows": [
      [
       "DDL, গঠন",
       "CREATE, ALTER, DROP, TRUNCATE"
      ],
      [
       "DML, ডেটা",
       "SELECT, INSERT, UPDATE, DELETE"
      ],
      [
       "DCL, অনুমতি",
       "GRANT, REVOKE"
      ],
      [
       "TCL, লেনদেন",
       "COMMIT, ROLLBACK"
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
      "DCL",
      "DDL",
      "DML"
     ],
     "done": "সব মিলেছে।",
     "items": [
      [
       "c03a.s10",
       "ALTER",
       "DDL"
      ],
      [
       "c03a.s11",
       "INSERT",
       "DML"
      ],
      [
       "c03a.s12",
       "GRANT",
       "DCL"
      ],
      [
       "c03a.s13",
       "DROP",
       "DDL"
      ],
      [
       "c03a.s14",
       "UPDATE",
       "DML"
      ],
      [
       "c03a.s15",
       "REVOKE",
       "DCL"
      ]
     ]
    },
    {
     "t": "html",
     "h": "<p><b>Primary key</b> অনন্য, null হয় না। <b>Foreign key</b> অন্য টেবিলের primary key দেখায়। Relational মডেলের জনক <b>E. F. Codd</b>।</p>"
    }
   ]
  },
  {
   "k": "s2",
   "name": "প্রোগ্রামিং",
   "h": "ভাষা ও ফ্লোচার্ট",
   "blocks": [
    {
     "t": "table",
     "k": "t3",
     "head": [
      "ভাষা",
      "কার"
     ],
     "rows": [
      [
       "C",
       "ডেনিস রিচি"
      ],
      [
       "C++",
       "বিয়ার্ন স্ট্রাউস্ট্রুপ"
      ],
      [
       "Java",
       "জেমস গসলিং"
      ],
      [
       "Python",
       "গুইডো ভ্যান রোসাম"
      ]
     ]
    },
    {
     "t": "table",
     "k": "t4",
     "head": [
      "প্রতীক",
      "কাজ"
     ],
     "rows": [
      [
       "ডিম্বাকৃতি",
       "শুরু, শেষ"
      ],
      [
       "আয়ত",
       "প্রক্রিয়া"
      ],
      [
       "রম্বস",
       "সিদ্ধান্ত"
      ],
      [
       "সামান্তরিক",
       "ইনপুট, আউটপুট"
      ]
     ]
    },
    {
     "t": "html",
     "h": "<p>প্রথম উচ্চস্তরের ভাষা <b>FORTRAN (১৯৫৭)</b>। <b>Queue</b>: আগে ঢুকলে আগে বের হয়. <b>Stack</b>: শেষে ঢুকলে আগে বের হয়. O(n) অ্যালগরিদম O(n²)-এর চেয়ে দ্রুত।</p>"
    },
    {
     "t": "drill",
     "fill": {
      "k": "c03a.fill",
      "q": "ফাঁকা ঘর: ফ্লোচার্টে সিদ্ধান্তের প্রতীক ____",
      "opts": [
       "আয়ত",
       "সামান্তরিক",
       "বৃত্ত",
       "রম্বস"
      ],
      "a": "রম্বস",
      "ok": "ঠিক।",
      "no": "মেলেনি। আবার ভাবুন।"
     },
     "pair": {
      "k": "c03a.pair",
      "q": "কোন জোড়াটি ভুল?",
      "opts": [
       "Java: জেমস গসলিং",
       "DELETE: DDL",
       "GRANT: DCL"
      ],
      "a": 1,
      "ok": "ধরেছেন। DELETE হলো DML।",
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
     "h": "<ul><li><b>HTML</b> মার্কআপ ভাষা, প্রোগ্রামিং ভাষা নয়।</li><li><b>DELETE ও DROP</b> আলাদা দলের।</li><li><b>Google Chrome</b> ব্যাংকে ওপেন সোর্স বলা আছে। আসলে ওপেন সোর্স হলো Chromium, তাই নম্বরে রাখিনি।</li></ul>"
    }
   ]
  }
 ],
 "srcs": "ict.sw; ict.db; ict.prog; ict.xqb_ict_6; ict.xqb_ict_7",
 "after": "পরের পাঠ সিলেবাস পাতা থেকে বেছে নিন।",
 "short": "সফটওয়্যার ও ডেটাবেস",
 "title": "সফটওয়্যার, ডেটাবেস ও প্রোগ্রামিং",
 "meta": "কম্পিউটার ও তথ্যপ্রযুক্তি · ১০–১৫ মিনিট",
 "hero": {
  "t": "html",
  "h": "<ul class=\"lines\"><li>DELETE সারি মোছে, DROP টেবিলই মোছে<small>এক শব্দে বড় তফাত।</small></li></ul>"
 },
 "goal": "পাঠ শেষে অনুবাদক, SQL-এর দল আর ভাষার জনক বলতে পারবেন।",
 "diag": [
  {
   "id": "C03-A.d1",
   "p": "C ভাষার জনক?",
   "a": "ডেনিস রিচি"
  },
  {
   "id": "C03-A.d2",
   "p": "পুরো প্রোগ্রাম একবারে অনুবাদ করে?",
   "a": "Compiler"
  },
  {
   "id": "C03-A.d3",
   "p": "Linux কার?",
   "a": "লিনাস টরভাল্ডস"
  }
 ],
 "cards": [
  {
   "id": "C03-A.c1",
   "type": "card",
   "p": "Interpreter কীভাবে অনুবাদ করে?",
   "a": "লাইন ধরে",
   "rp": "একবারে পুরোটা অনুবাদ করে?",
   "ra": "Compiler",
   "hint": "",
   "near": "",
   "sec": "s2",
   "srcs": "ict.sw; ict.db; ict.prog; ict.xqb_ict_6; ict.xqb_ict_7"
  },
  {
   "id": "C03-A.c2",
   "type": "card",
   "p": "ALTER কোন দলের?",
   "a": "DDL",
   "rp": "COMMIT কোন দলের?",
   "ra": "TCL",
   "hint": "",
   "near": "",
   "sec": "s2",
   "srcs": "ict.sw; ict.db; ict.prog; ict.xqb_ict_6; ict.xqb_ict_7"
  },
  {
   "id": "C03-A.c3",
   "type": "card",
   "p": "Primary key null হয়?",
   "a": "না",
   "rp": "অন্য টেবিলের primary key দেখায়?",
   "ra": "Foreign key",
   "hint": "",
   "near": "",
   "sec": "s2",
   "srcs": "ict.sw; ict.db; ict.prog; ict.xqb_ict_6; ict.xqb_ict_7"
  },
  {
   "id": "C03-A.c4",
   "type": "card",
   "p": "Python কার?",
   "a": "গুইডো ভ্যান রোসাম",
   "rp": "জেমস গসলিং কোন ভাষার?",
   "ra": "Java",
   "hint": "",
   "near": "",
   "sec": "s2",
   "srcs": "ict.sw; ict.db; ict.prog; ict.xqb_ict_6; ict.xqb_ict_7"
  },
  {
   "id": "C03-A.c5",
   "type": "card",
   "p": "Queue-র নিয়ম?",
   "a": "আগে ঢুকলে আগে বের",
   "rp": "Stack-এর নিয়ম?",
   "ra": "শেষে ঢুকলে আগে বের",
   "hint": "",
   "near": "",
   "sec": "s2",
   "srcs": "ict.sw; ict.db; ict.prog; ict.xqb_ict_6; ict.xqb_ict_7"
  },
  {
   "id": "C03-A.c6",
   "type": "card",
   "p": "firmware কোথায় থাকে?",
   "a": "ROM-এ",
   "rp": "ROM-ভিত্তিক প্রোগ্রাম?",
   "ra": "firmware",
   "hint": "",
   "near": "",
   "sec": "s2",
   "srcs": "ict.sw; ict.db; ict.prog; ict.xqb_ict_6; ict.xqb_ict_7"
  }
 ],
 "recall": [
  {
   "id": "C03-A.r1",
   "type": "recall",
   "p": "তিন অনুবাদক?",
   "a": "Compiler, Interpreter, Assembler।",
   "sec": "core"
  },
  {
   "id": "C03-A.r2",
   "type": "recall",
   "p": "চার SQL দল?",
   "a": "DDL, DML, DCL, TCL, একটি করে উদাহরণ বলুন।",
   "sec": "core"
  },
  {
   "id": "C03-A.r3",
   "type": "recall",
   "p": "চার ভাষার জনক?",
   "a": "C রিচি, C++ স্ট্রাউস্ট্রুপ, Java গসলিং, Python রোসাম।",
   "sec": "core"
  },
  {
   "id": "C03-A.r4",
   "type": "recall",
   "p": "চার ফ্লোচার্ট প্রতীক?",
   "a": "ডিম্বাকৃতি শুরু-শেষ, আয়ত প্রক্রিয়া, রম্বস সিদ্ধান্ত, সামান্তরিক ইনপুট-আউটপুট।",
   "sec": "core"
  },
  {
   "id": "C03-A.r5",
   "type": "recall",
   "p": "চালু হওয়ার ক্রম?",
   "a": "POST, Bootloader, Kernel।",
   "sec": "core"
  }
 ],
 "mcq": [
  {
   "type": "mcq",
   "src": "ict.sw.0",
   "raw": [
    "Linux অপারেটিং সিস্টেমের উদ্ভাবক কে?",
    [
     "বিল গেটস",
     "লিনাস টরভাল্ডস",
     "ডেনিস রিচি",
     "রিচার্ড স্টলম্যান"
    ],
    1,
    "১৯৯১ সালে।"
   ],
   "o": [
    "বিল গেটস",
    "লিনাস টরভাল্ডস",
    "ডেনিস রিচি",
    "রিচার্ড স্টলম্যান"
   ],
   "a": 1,
   "exam": "আপনার নোটের প্রশ্ন",
   "status": "পরীক্ষায় আসার দাবি নেই",
   "sec": "core",
   "e": "১৯৯১।",
   "near": "",
   "ver": "তথ্য আপনার নোট ও প্রশ্নব্যাংক থেকে নেওয়া, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C03-A.m1",
   "p": "Linux অপারেটিং সিস্টেমের উদ্ভাবক কে?"
  },
  {
   "type": "mcq",
   "src": "ict.sw.1",
   "raw": [
    "Assembler কোন রূপান্তর করে?",
    [
     "উচ্চস্তরের ভাষা থেকে মেশিন ভাষা",
     "অ্যাসেম্বলি ভাষা থেকে মেশিন ভাষা",
     "মেশিন ভাষা থেকে অ্যাসেম্বলি",
     "লাইন ধরে উচ্চস্তরের ভাষা"
    ],
    1,
    "উচ্চস্তরের ভাষা অনুবাদ করে Compiler বা Interpreter।"
   ],
   "o": [
    "উচ্চস্তরের ভাষা থেকে মেশিন ভাষা",
    "অ্যাসেম্বলি ভাষা থেকে মেশিন ভাষা",
    "মেশিন ভাষা থেকে অ্যাসেম্বলি",
    "লাইন ধরে উচ্চস্তরের ভাষা"
   ],
   "a": 1,
   "exam": "আপনার নোটের প্রশ্ন",
   "status": "পরীক্ষায় আসার দাবি নেই",
   "sec": "core",
   "e": "Assembler।",
   "near": "",
   "ver": "তথ্য আপনার নোট ও প্রশ্নব্যাংক থেকে নেওয়া, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C03-A.m2",
   "p": "Assembler কোন রূপান্তর করে?"
  },
  {
   "type": "mcq",
   "src": "ict.sw.2",
   "raw": [
    "কোনটি ওপেন সোর্স নয়?",
    [
     "Linux",
     "Android",
     "Firefox",
     "Windows"
    ],
    3,
    "Microsoft-এর মালিকানাধীন।"
   ],
   "o": [
    "Linux",
    "Android",
    "Firefox",
    "Windows"
   ],
   "a": 3,
   "exam": "আপনার নোটের প্রশ্ন",
   "status": "পরীক্ষায় আসার দাবি নেই",
   "sec": "core",
   "e": "Windows।",
   "near": "",
   "ver": "তথ্য আপনার নোট ও প্রশ্নব্যাংক থেকে নেওয়া, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C03-A.m3",
   "p": "কোনটি ওপেন সোর্স নয়?"
  },
  {
   "type": "mcq",
   "src": "ict.db.0",
   "raw": [
    "কোনটি DDL কমান্ড?",
    [
     "INSERT",
     "UPDATE",
     "ALTER",
     "SELECT"
    ],
    2,
    "বাকিগুলো DML।"
   ],
   "o": [
    "INSERT",
    "UPDATE",
    "ALTER",
    "SELECT"
   ],
   "a": 2,
   "exam": "আপনার নোটের প্রশ্ন",
   "status": "পরীক্ষায় আসার দাবি নেই",
   "sec": "core",
   "e": "ALTER গঠন বদলায়।",
   "near": "",
   "ver": "তথ্য আপনার নোট ও প্রশ্নব্যাংক থেকে নেওয়া, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C03-A.m4",
   "p": "কোনটি DDL কমান্ড?"
  },
  {
   "type": "mcq",
   "src": "ict.db.1",
   "raw": [
    "Primary key সম্পর্কে কোনগুলো সঠিক?\ni. প্রতিটি মান অনন্য\nii. মান null হতে পারে\niii. রেকর্ডকে আলাদাভাবে চেনায়",
    [
     "i ও ii",
     "ii ও iii",
     "i ও iii",
     "i, ii ও iii"
    ],
    2,
    "Primary key null হতে পারে না।"
   ],
   "o": [
    "i ও ii",
    "ii ও iii",
    "i ও iii",
    "i, ii ও iii"
   ],
   "a": 2,
   "exam": "আপনার নোটের প্রশ্ন",
   "status": "পরীক্ষায় আসার দাবি নেই",
   "sec": "core",
   "e": "null হয় না।",
   "near": "",
   "ver": "তথ্য আপনার নোট ও প্রশ্নব্যাংক থেকে নেওয়া, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C03-A.m5",
   "p": "Primary key সম্পর্কে কোনগুলো সঠিক?\ni. প্রতিটি মান অনন্য\nii. মান null হতে পারে\niii. রেকর্ডকে আলাদাভাবে চেনায়"
  },
  {
   "type": "mcq",
   "src": "ict.db.2",
   "raw": [
    "Relational database ধারণার প্রবক্তা কে?",
    [
     "E. F. Codd",
     "Charles Babbage",
     "Dennis Ritchie",
     "Tim Berners-Lee"
    ],
    0,
    "১৯৭০ সালে।"
   ],
   "o": [
    "E. F. Codd",
    "Charles Babbage",
    "Dennis Ritchie",
    "Tim Berners-Lee"
   ],
   "a": 0,
   "exam": "আপনার নোটের প্রশ্ন",
   "status": "পরীক্ষায় আসার দাবি নেই",
   "sec": "core",
   "e": "Codd।",
   "near": "",
   "ver": "তথ্য আপনার নোট ও প্রশ্নব্যাংক থেকে নেওয়া, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C03-A.m6",
   "p": "Relational database ধারণার প্রবক্তা কে?"
  },
  {
   "type": "mcq",
   "src": "ict.prog.1",
   "raw": [
    "ফ্লোচার্টে সিদ্ধান্ত নির্দেশ করতে কোন প্রতীক ব্যবহৃত হয়?",
    [
     "আয়ত",
     "রম্বস",
     "সামান্তরিক",
     "ডিম্বাকৃতি"
    ],
    1,
    "সামান্তরিক ইনপুট/আউটপুট।"
   ],
   "o": [
    "আয়ত",
    "রম্বস",
    "সামান্তরিক",
    "ডিম্বাকৃতি"
   ],
   "a": 1,
   "exam": "আপনার নোটের প্রশ্ন",
   "status": "পরীক্ষায় আসার দাবি নেই",
   "sec": "core",
   "e": "রম্বস।",
   "near": "",
   "ver": "তথ্য আপনার নোট ও প্রশ্নব্যাংক থেকে নেওয়া, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C03-A.m7",
   "p": "ফ্লোচার্টে সিদ্ধান্ত নির্দেশ করতে কোন প্রতীক ব্যবহৃত হয়?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_6.2",
   "raw": [
    "<span class=\"small\">(৪৭তম বিসিএস)</span> কম্পিউটার টার্ন অন এর সময় সঠিক অর্ডার নিচের কোনটি?",
    [
     "POST → Kernel → Bootloader",
     "Kernel → POST → Bootloader",
     "Kernel → Bootloader → POST",
     "POST → Bootloader → Kernel"
    ],
    3,
    "কম্পিউটার চালু করলে প্রথমে POST (Power-On Self Test) যন্ত্রাংশ পরীক্ষা করে, এরপর বুটলোডার চালু হয়ে অপারেটিং সিস্টেমের কার্নেলকে মেমোরিতে তোলে।"
   ],
   "o": [
    "POST → Kernel → Bootloader",
    "Kernel → POST → Bootloader",
    "Kernel → Bootloader → POST",
    "POST → Bootloader → Kernel"
   ],
   "a": 3,
   "exam": "৪৭তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "POST আগে।",
   "near": "",
   "ver": "তথ্য আপনার নোট ও প্রশ্নব্যাংক থেকে নেওয়া, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C03-A.m8",
   "p": "কম্পিউটার টার্ন অন এর সময় সঠিক অর্ডার নিচের কোনটি?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_6.11",
   "raw": [
    "<span class=\"small\">(৩৮তম বিসিএস)</span> ROM ভিত্তিক প্রোগ্রামের নাম কি?",
    [
     "malware",
     "firmware",
     "virus",
     "flip-flop"
    ],
    1,
    "ROM-এ স্থায়ীভাবে লেখা প্রোগ্রামকে ফার্মওয়্যার বলে; যেমন কম্পিউটারের BIOS।"
   ],
   "o": [
    "malware",
    "firmware",
    "virus",
    "flip-flop"
   ],
   "a": 1,
   "exam": "৩৮তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "firmware।",
   "near": "",
   "ver": "তথ্য আপনার নোট ও প্রশ্নব্যাংক থেকে নেওয়া, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C03-A.m9",
   "p": "ROM ভিত্তিক প্রোগ্রামের নাম কি?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_7.4",
   "raw": [
    "<span class=\"small\">(৪১তম বিসিএস)</span> একটি সিস্টেম যেখানে আইটেমগুলো এক প্রান্তে সংযোজিত হয় কিন্তু অন্য প্রান্ত থেকে সরানো হয় তার নাম-",
    [
     "Array",
     "Linked list",
     "Stack",
     "Queue"
    ],
    3,
    "Queue-তে উপাদান এক প্রান্তে (rear) ঢোকে আর অন্য প্রান্ত (front) থেকে বের হয়: First In First Out (FIFO)। Stack-এ একই প্রান্তে ঢোকে ও বের হয়: Last In First Out (LIFO)।"
   ],
   "o": [
    "Array",
    "Linked list",
    "Stack",
    "Queue"
   ],
   "a": 3,
   "exam": "৪১তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "Queue।",
   "near": "",
   "ver": "তথ্য আপনার নোট ও প্রশ্নব্যাংক থেকে নেওয়া, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C03-A.m10",
   "p": "একটি সিস্টেম যেখানে আইটেমগুলো এক প্রান্তে সংযোজিত হয় কিন্তু অন্য প্রান্ত থেকে সরানো হয় তার নাম-"
  }
 ],
 "legacy": {
  "ict.sw.0": "C03-A.m1",
  "ict.sw.1": "C03-A.m2",
  "ict.sw.2": "C03-A.m3",
  "ict.db.0": "C03-A.m4",
  "ict.db.1": "C03-A.m5",
  "ict.db.2": "C03-A.m6",
  "ict.prog.1": "C03-A.m7",
  "ict.xqb_ict_6.2": "C03-A.m8",
  "ict.xqb_ict_6.11": "C03-A.m9",
  "ict.xqb_ict_7.4": "C03-A.m10"
 }
});
