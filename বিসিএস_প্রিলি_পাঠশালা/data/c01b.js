window.LESSONS=window.LESSONS||[];
window.LESSONS.push({
 "id": "C01-B",
 "seg": "C01",
 "mcqNote": "৯টি আপনার প্রশ্নব্যাংকের। বিসিএসের নম্বর উৎসে যেমন আছে তেমন রাখা, BPSC প্রশ্নপত্রে মেলানো হয়নি।",
 "secs": [
  {
   "k": "core",
   "name": "প্রসেসর",
   "h": "ভেতরে কে কী করে",
   "blocks": [
    {
     "t": "html",
     "h": "<p class=\"note\"><b>পদ্ধতি বাছার কারণ:</b> যন্ত্রের নাম নয়, কাজ দিয়ে প্রশ্ন আসে। তাই প্রতিটির পাশে এক লাইনের কাজ।</p>"
    },
    {
     "t": "table",
     "k": "t1",
     "head": [
      "অংশ",
      "কাজ"
     ],
     "rows": [
      [
       "ALU",
       "হিসাব ও তুলনা"
      ],
      [
       "Control Unit",
       "নির্দেশ চালায়"
      ],
      [
       "Register",
       "সবচেয়ে দ্রুত, ছোট, CPU-র ভেতরে"
      ],
      [
       "Cache",
       "RAM ও CPU-র মাঝে"
      ],
      [
       "Bus",
       "Address, Data, Control: তিন পথ"
      ],
      [
       "GPU",
       "একসঙ্গে অনেক হিসাব; ছবি, AI মডেল"
      ]
     ]
    },
    {
     "t": "html",
     "h": "<p><b>RISC</b> কম ও সরল নির্দেশ, স্মার্টফোনে (ARM)। <b>CISC</b> জটিল নির্দেশ, x86 কম্পিউটারে। গতি বাড়ায় RAM, cache, register; <b>ROM-এর আকার গতি বাড়ায় না</b>।</p>"
    }
   ]
  },
  {
   "k": "s1",
   "name": "ডিভাইস",
   "h": "ভেতরে না বাইরে",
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
       "শুধু ইনপুট",
       "Keyboard, Mouse, Microphone, Scanner, Webcam"
      ],
      [
       "শুধু আউটপুট",
       "Monitor, Printer, Speaker, Projector, Plotter"
      ],
      [
       "দুটিই",
       "Touch screen, Modem, Pen drive, Network card"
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
      "আউটপুট",
      "ইনপুট"
     ],
     "done": "সব মিলেছে।",
     "items": [
      [
       "c01b.s10",
       "Microphone",
       "ইনপুট"
      ],
      [
       "c01b.s11",
       "Plotter",
       "আউটপুট"
      ],
      [
       "c01b.s12",
       "Scanner",
       "ইনপুট"
      ],
      [
       "c01b.s13",
       "Projector",
       "আউটপুট"
      ]
     ]
    }
   ]
  },
  {
   "k": "s2",
   "name": "মেমোরি ও পূর্ণরূপ",
   "h": "ছোট তালিকা",
   "blocks": [
    {
     "t": "table",
     "k": "t3",
     "head": [
      "কী",
      "তথ্য"
     ],
     "rows": [
      [
       "RAM",
       "প্রাথমিক, বিদ্যুৎ গেলে মুছে যায়"
      ],
      [
       "ROM",
       "প্রাথমিক, থেকে যায়"
      ],
      [
       "SSD",
       "চলমান অংশ নেই, HDD-র চেয়ে দ্রুত"
      ],
      [
       "Flash memory",
       "এমবেডেড যন্ত্র, পেনড্রাইভ"
      ],
      [
       "Pixel",
       "Picture Element"
      ],
      [
       "SCSI",
       "Small Computer System Interface"
      ],
      [
       "USB",
       "Universal Serial Bus"
      ]
     ]
    },
    {
     "t": "drill",
     "fill": {
      "k": "c01b.fill",
      "q": "ফাঁকা ঘর: ALU কাজ করে ____",
      "opts": [
       "স্থায়ী সংরক্ষণের",
       "ছবি ছাপার",
       "হিসাব ও তুলনার",
       "নেটওয়ার্ক জোড়ার"
      ],
      "a": "হিসাব ও তুলনার",
      "ok": "ঠিক।",
      "no": "মেলেনি। আবার ভাবুন।"
     },
     "pair": {
      "k": "c01b.pair",
      "q": "কোন জোড়াটি ভুল?",
      "opts": [
       "OCR: লেখা পড়া",
       "MICR: MCQ খাতা",
       "GPU: একসঙ্গে অনেক হিসাব"
      ],
      "a": 1,
      "ok": "ধরেছেন। MICR ব্যাংকের চেকে, MCQ খাতা OMR।",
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
     "h": "<ul><li><b>1 KB = 1024 byte</b>। 1000 নয়, যখন হিসাব বাইনারিতে।</li><li><b>Google Chrome</b> আর Chromium এক নয়। খোলা উৎসের হলো Chromium। তাই Chrome নিয়ে প্রশ্ন নম্বরে রাখিনি।</li><li>‘সবচেয়ে দ্রুত storage’ চাইলে SSD, ‘সবচেয়ে কম access time-এর memory’ চাইলে <b>Register</b>।</li></ul>"
    }
   ]
  }
 ],
 "srcs": "ict.xqb_ict_2; ict.xqb_ict_3",
 "after": "পরের পাঠ সিলেবাস পাতা থেকে বেছে নিন।",
 "short": "প্রসেসর ও ডিভাইস",
 "title": "প্রসেসর, ইনপুট-আউটপুট ও মেমোরি: দ্বিতীয় ধাপ",
 "meta": "কম্পিউটার ও তথ্যপ্রযুক্তি · ১০–১৫ মিনিট",
 "hero": {
  "t": "html",
  "h": "<ul class=\"lines\"><li>OMR, OCR, MICR<small>দাগ, অক্ষর, চৌম্বক কালি।</small></li></ul>"
 },
 "goal": "যন্ত্রাংশের কাজ আর পূর্ণরূপ দ্রুত বলা।",
 "diag": [
  {
   "id": "C01-B.d1",
   "p": "GPU-র পূর্ণরূপ?",
   "a": "Graphics Processing Unit"
  },
  {
   "id": "C01-B.d2",
   "p": "Touch screen ইনপুট না আউটপুট?",
   "a": "দুটিই"
  },
  {
   "id": "C01-B.d3",
   "p": "ALU-র ফল কোথায় থাকে?",
   "a": "Register"
  }
 ],
 "cards": [
  {
   "id": "C01-B.c1",
   "type": "card",
   "p": "Pixel",
   "a": "Picture Element",
   "rp": "Picture Element-এর ছোট রূপ",
   "ra": "Pixel",
   "hint": "",
   "near": "",
   "sec": "s2",
   "srcs": "ict.xqb_ict_2; ict.xqb_ict_3"
  },
  {
   "id": "C01-B.c2",
   "type": "card",
   "p": "RISC",
   "a": "কম ও সরল নির্দেশ",
   "rp": "স্মার্টফোনের CPU ধরন",
   "ra": "RISC",
   "hint": "",
   "near": "",
   "sec": "s2",
   "srcs": "ict.xqb_ict_2; ict.xqb_ict_3"
  },
  {
   "id": "C01-B.c3",
   "type": "card",
   "p": "GPU",
   "a": "Graphics Processing Unit",
   "rp": "AI মডেল চালাতে সবচেয়ে জরুরি যন্ত্রাংশ",
   "ra": "GPU",
   "hint": "",
   "near": "",
   "sec": "s2",
   "srcs": "ict.xqb_ict_2; ict.xqb_ict_3"
  },
  {
   "id": "C01-B.c4",
   "type": "card",
   "p": "SCSI",
   "a": "Small Computer System Interface",
   "rp": "Small Computer System Interface",
   "ra": "SCSI",
   "hint": "",
   "near": "",
   "sec": "s2",
   "srcs": "ict.xqb_ict_2; ict.xqb_ict_3"
  },
  {
   "id": "C01-B.c5",
   "type": "card",
   "p": "Benchmarking",
   "a": "কর্মক্ষমতা মাপা",
   "rp": "কর্মক্ষমতা মাপার পরীক্ষা",
   "ra": "Benchmarking",
   "hint": "",
   "near": "",
   "sec": "s2",
   "srcs": "ict.xqb_ict_2; ict.xqb_ict_3"
  },
  {
   "id": "C01-B.c6",
   "type": "card",
   "p": "Flash memory",
   "a": "পেনড্রাইভ, এমবেডেড যন্ত্র",
   "rp": "পেনড্রাইভের মেমোরি",
   "ra": "Flash memory",
   "hint": "",
   "near": "",
   "sec": "s2",
   "srcs": "ict.xqb_ict_2; ict.xqb_ict_3"
  }
 ],
 "recall": [
  {
   "id": "C01-B.r1",
   "type": "recall",
   "p": "তিন ধরনের bus",
   "a": "Address, Data, Control",
   "sec": "core"
  },
  {
   "id": "C01-B.r2",
   "type": "recall",
   "p": "Plotter কোন ধরনের যন্ত্র",
   "a": "আউটপুট",
   "sec": "core"
  },
  {
   "id": "C01-B.r3",
   "type": "recall",
   "p": "বিদ্যুৎ গেলে কোন মেমোরি মুছে যায়",
   "a": "RAM",
   "sec": "core"
  },
  {
   "id": "C01-B.r4",
   "type": "recall",
   "p": "ছাপা লেখা সরাসরি ইনপুট নেয়",
   "a": "OCR",
   "sec": "core"
  },
  {
   "id": "C01-B.r5",
   "type": "recall",
   "p": "2 KB কত byte",
   "a": "2048",
   "sec": "core"
  }
 ],
 "mcq": [
  {
   "type": "mcq",
   "src": "ict.xqb_ict_2.0",
   "raw": [
    "<span class=\"small\">(৫০তম বিসিএস)</span> ʻPixelʼ দ্বারা কী বুঝায়?",
    [
     "Pixie land",
     "Person length",
     "Pixure length",
     "Picture element"
    ],
    3,
    "Pixel = Picture Element। এটি পর্দার ছবির ক্ষুদ্রতম একক বিন্দু; অসংখ্য পিক্সেল মিলে ছবি তৈরি হয়।"
   ],
   "o": [
    "Pixie land",
    "Person length",
    "Pixure length",
    "Picture element"
   ],
   "a": 3,
   "exam": "৫০তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "Pixel হলো Picture Element।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C01-B.m1",
   "p": "‘Pixel’ দ্বারা কী বুঝায়?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_2.4",
   "raw": [
    "<span class=\"small\">(৪৭তম বিসিএস)</span> কোন CPU আর্কিটেকচার স্মার্টফোনে বেশি ব্যবহৃত হয়?",
    [
     "X86",
     "X64",
     "Qualcomm",
     "RISC"
    ],
    3,
    "স্মার্টফোনের প্রায় সব প্রসেসর ARM নকশার, আর ARM হলো RISC (Reduced Instruction Set Computer) আর্কিটেকচার; এতে বিদু্যৎ কম লাগে। x86 ও x64 ডেস্কটপ-ল্যাপটপে ব্যবহৃত CISC আর্কিটেকচার; Qualcomm একটি কোম্পানি।"
   ],
   "o": [
    "X86",
    "X64",
    "Qualcomm",
    "RISC"
   ],
   "a": 3,
   "exam": "৪৭তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "স্মার্টফোনে ARM চলে, যা RISC।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C01-B.m2",
   "p": "কোন CPU আর্কিটেকচার স্মার্টফোনে বেশি ব্যবহৃত হয়?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_2.7",
   "raw": [
    "<span class=\"small\">(৪৬তম বিসিএস)</span> নিচের কোনটি কম্পিউটার সিস্টেমের কর্মক্ষমতায় কোনো ভূমিকা রাখে না?",
    [
     "Size of RAM",
     "Size of ROM",
     "Size of Cache Memory",
     "Size of Register"
    ],
    1,
    "RAM, ক্যাশ ও রেজিস্টার প্রোগ্রাম চলার সময় সরাসরি ব্যবহৃত হয়, তাই এগুলোর আকার গতিতে প্রভাব ফেলে। ROM-এ শুধু কম্পিউটার চালু করার স্থায়ী নির্দেশ থাকে; এর আকার কর্মক্ষমতায় ভূমিকা রাখে না।"
   ],
   "o": [
    "Size of RAM",
    "Size of ROM",
    "Size of Cache Memory",
    "Size of Register"
   ],
   "a": 1,
   "exam": "৪৬তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "ROM-এর আকার প্রোগ্রামের গতিতে ভূমিকা রাখে না।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C01-B.m3",
   "p": "নিচের কোনটি কম্পিউটার সিস্টেমের কর্মক্ষমতায় কোনো ভূমিকা রাখে না?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_2.9",
   "raw": [
    "<span class=\"small\">(৪৫তম বিসিএস)</span> নিচের কোনটি ALU -এর আউটপুট রাখার জন্য ব্যবহৃত হয়?",
    [
     "Register",
     "ROM",
     "Flags",
     "Output Unit"
    ],
    0,
    "ALU গাণিতিক ও যুক্তিমূলক কাজের ফলাফল রেজিস্টারে রাখে (সাধারণত অ্যাকুমুলেটর রেজিস্টারে)। Flag শুধু ফলাফলের অবস্থা জানায়, যেমন শূন্য বা ক্যারি হয়েছে কি না।"
   ],
   "o": [
    "Register",
    "ROM",
    "Flags",
    "Output Unit"
   ],
   "a": 0,
   "exam": "৪৫তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "ALU-র ফল register-এ যায়।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C01-B.m4",
   "p": "নিচের কোনটি ALU -এর আউটপুট রাখার জন্য ব্যবহৃত হয়?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_2.12",
   "raw": [
    "<span class=\"small\">(৪৩তম বিসিএস)</span> নিচের কোনটি output device নয়?",
    [
     "monitor",
     "microphone",
     "printer",
     "speaker"
    ],
    1,
    "মাইক্রোফোন শব্দকে কম্পিউটারে পাঠায়, তাই এটি ইনপুট ডিভাইস। মনিটর, প্রিন্টার ও স্পিকার আউটপুট ডিভাইস।"
   ],
   "o": [
    "monitor",
    "microphone",
    "printer",
    "speaker"
   ],
   "a": 1,
   "exam": "৪৩তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "Microphone ইনপুট যন্ত্র।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C01-B.m5",
   "p": "নিচের কোনটি output device নয়?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_2.13",
   "raw": [
    "<span class=\"small\">(৪৪তম, ৪০তম বিসিএস)</span> নিচের কোনটি একই সাথে ইনপুট ও আউটপুট হিসেবে কাজ করে?",
    [
     "Mouse",
     "Microphone",
     "Touch Screen",
     "Printer"
    ],
    2,
    "টাচ স্ক্রিনে স্পর্শ করে নির্দেশ দেওয়া যায় (ইনপুট), আবার একই পর্দায় ফলাফল দেখা যায় (আউটপুট)।"
   ],
   "o": [
    "Mouse",
    "Microphone",
    "Touch Screen",
    "Printer"
   ],
   "a": 2,
   "exam": "৪৪তম, ৪০তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "Touch screen দেখায়ও, ছোঁয়াও নেয়।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C01-B.m6",
   "p": "নিচের কোনটি একই সাথে ইনপুট ও আউটপুট হিসেবে কাজ করে?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_2.15",
   "raw": [
    "<span class=\"small\">(৪০তম বিসিএস)</span> মুদ্রিত লেখা সরাসরি ইনপুট নেয়ার জন্য নীচের কোনটি ব্যবহৃত হয়?",
    [
     "OMR",
     "OCR",
     "MICR",
     "Scanner"
    ],
    1,
    "OCR (Optical Character Reader) ছাপা বা লেখা অক্ষর পড়ে সম্পাদনাযোগ্য টেক্সটে পরিণত করে। OMR পড়ে ভরাট করা বৃত্ত (যেমন MCQ উত্তরপত্র), MICR পড়ে চেকের চৌম্বক কালির অক্ষর।"
   ],
   "o": [
    "OMR",
    "OCR",
    "MICR",
    "Scanner"
   ],
   "a": 1,
   "exam": "৪০তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "OCR ছাপা অক্ষর চেনে, OMR শুধু দাগ।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C01-B.m7",
   "p": "মুদ্রিত লেখা সরাসরি ইনপুট নেয়ার জন্য নীচের কোনটি ব্যবহৃত হয়?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_3.4",
   "raw": [
    "<span class=\"small\">(৪৩তম বিসিএস)</span> নিচের কোন মেমোরিটিতে Access Time সবচেয়ে কম?",
    [
     "Registers",
     "SSD",
     "RAM",
     "Cache memory"
    ],
    0,
    "গতির ক্রম (দ্রুত থেকে ধীর): রেজিস্টার → ক্যাশ মেমোরি → RAM → SSD → হার্ডডিস্ক। রেজিস্টার প্রসেসরের ভেতরেই থাকে, তাই সবচেয়ে দ্রুত।"
   ],
   "o": [
    "Registers",
    "SSD",
    "RAM",
    "Cache memory"
   ],
   "a": 0,
   "exam": "৪৩তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "Register CPU-র ভেতরে, তাই সবচেয়ে কম সময় লাগে।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C01-B.m8",
   "p": "নিচের কোন মেমোরিটিতে Access Time সবচেয়ে কম?"
  },
  {
   "type": "mcq",
   "src": "ict.xqb_ict_3.7",
   "raw": [
    "<span class=\"small\">(৩৬তম বিসিএস)</span> নিচের কোন উক্তিটি সঠিক?",
    [
     "১ কিলোবাইট = ১০২৪ বাইট",
     "১ মেগাবাইট = ১০২৪ বাইট",
     "১ কিলোবাইট = ১০০০ বাইট",
     "১ মেগাবাইট = ১০০০ বাইট"
    ],
    0,
    "১০ ১ কিলোবাইট = ২ = ১০২৪ বাইট এবং ১ মেগাবাইট = ১০২৪ কিলোবাইট।"
   ],
   "o": [
    "১ কিলোবাইট = ১০২৪ বাইট",
    "১ মেগাবাইট = ১০২৪ বাইট",
    "১ কিলোবাইট = ১০০০ বাইট",
    "১ মেগাবাইট = ১০০০ বাইট"
   ],
   "a": 0,
   "exam": "৩৬তম বিসিএস",
   "status": "উৎসে BCS দাবি আছে, প্রশ্নপত্রে মেলানো হয়নি",
   "sec": "core",
   "e": "1 KB = 2¹⁰ = 1024 byte।",
   "near": "",
   "ver": "তথ্য আপনার নোট, প্রশ্নব্যাংক ও Claude-এর সাধারণ জ্ঞান থেকে লেখা, বাইরের উৎসে আলাদা করে মেলানো বাকি",
   "id": "C01-B.m9",
   "p": "নিচের কোন উক্তিটি সঠিক?"
  }
 ],
 "legacy": {
  "ict.xqb_ict_2.0": "C01-B.m1",
  "ict.xqb_ict_2.4": "C01-B.m2",
  "ict.xqb_ict_2.7": "C01-B.m3",
  "ict.xqb_ict_2.9": "C01-B.m4",
  "ict.xqb_ict_2.12": "C01-B.m5",
  "ict.xqb_ict_2.13": "C01-B.m6",
  "ict.xqb_ict_2.15": "C01-B.m7",
  "ict.xqb_ict_3.4": "C01-B.m8",
  "ict.xqb_ict_3.7": "C01-B.m9"
 }
});
