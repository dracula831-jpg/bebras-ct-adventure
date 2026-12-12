// ==========================================================================
// Bebras 國際運算思維大冒險 - 歷屆題庫資料庫 (questions.js)
// 全部 18 題均已內建 SVG 視覺圖示，可直接於 GitHub 編輯擴充新題目！
// ==========================================================================
window.BEBRAS_QUESTIONS = [
  {
    "id": "2014-01",
    "year": "2014",
    "title": "1. 翻煎餅 (Pancake Sorting)",
    "category": "演算法與排序",
    "level": "高級組・難 (答對率 30.33%)",
    "story": "小海狸布魯斯煎了一疊煎餅，共有六片。他可以利用鍋鏟把煎餅翻面。只要把鍋鏟塞到其中一片煎餅底下，就可以把鍋鏟上面所有的煎餅一起翻過來。\n布魯斯希望調整煎餅的順序，讓越大塊的煎餅放在越下面（由上到下為 1 到 6 號）。",
    "diagram": "<svg width=\"360\" height=\"130\" viewBox=\"0 0 360 130\" style=\"font-family: 'Noto Sans TC', sans-serif;\"><text x=\"15\" y=\"18\" font-size=\"12\" fill=\"#0369a1\" font-weight=\"bold\">目前煎餅疊（由上至下：2 → 4 → 6 → 1 → 5 → 3）</text><rect x=\"135\" y=\"28\" width=\"50\" height=\"11\" rx=\"5\" fill=\"#fbbf24\" stroke=\"#b45309\"/><text x=\"160\" y=\"37\" font-size=\"9\" text-anchor=\"middle\" font-weight=\"bold\">2</text><rect x=\"115\" y=\"42\" width=\"90\" height=\"11\" rx=\"5\" fill=\"#f59e0b\" stroke=\"#b45309\"/><text x=\"160\" y=\"51\" font-size=\"9\" text-anchor=\"middle\" font-weight=\"bold\">4</text><rect x=\"95\" y=\"56\" width=\"130\" height=\"11\" rx=\"5\" fill=\"#d97706\" stroke=\"#78350f\"/><text x=\"160\" y=\"65\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">6</text><line x1=\"75\" y1=\"70\" x2=\"265\" y2=\"70\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"270\" y=\"74\" font-size=\"11\" fill=\"#dc2626\" font-weight=\"bold\">← 鍋鏟插入翻轉上方</text><rect x=\"145\" y=\"74\" width=\"30\" height=\"11\" rx=\"5\" fill=\"#fde68a\" stroke=\"#b45309\"/><text x=\"160\" y=\"83\" font-size=\"9\" text-anchor=\"middle\" font-weight=\"bold\">1</text><rect x=\"105\" y=\"88\" width=\"110\" height=\"11\" rx=\"5\" fill=\"#f59e0b\" stroke=\"#b45309\"/><text x=\"160\" y=\"97\" font-size=\"9\" text-anchor=\"middle\" font-weight=\"bold\">5</text><rect x=\"125\" y=\"102\" width=\"70\" height=\"11\" rx=\"5\" fill=\"#fbbf24\" stroke=\"#b45309\"/><text x=\"160\" y=\"111\" font-size=\"9\" text-anchor=\"middle\" font-weight=\"bold\">3</text></svg>",
    "prompt": "要把這疊煎餅反轉成「越小越上面、越大越下面」的正確順序，最少需要翻幾次呢？",
    "options": [
      "A) 4 次",
      "B) 5 次",
      "C) 6 次",
      "D) 7 次"
    ],
    "answerIndex": 0,
    "explanation": "正確答案是 A (4 次)。透過演算法搜尋最佳前綴反轉序列（Prefix Reversal），最少僅需 4 次翻轉即可將序列排好（題本附註比爾·蓋茲唯一發表過的學術論文正是探討煎餅排序的翻轉次數上限 (5N+5)/3）。",
    "csMeaning": "此題為「煎餅排序 (Pancake Sorting)」演算法問題，只能透過反轉前 k 個元素來排序。計算 N 塊煎餅的最少翻轉次數至今仍是計算機科學中著名的組合最佳化難題。",
    "blankKeyword": "煎餅排序",
    "keywords": [
      "排序",
      "演算法",
      "前綴反轉"
    ]
  },
  {
    "id": "2014-02",
    "year": "2014",
    "title": "2. 海狸啃樹 (CPU 排程)",
    "category": "排程與平行運算",
    "level": "中級組・易 (答對率 60.15%)",
    "story": "兩隻海狸想要啃倒三棵樹，每隻海狸啃倒一棵樹需要 10 分鐘。雖然海狸可以任意安排時間啃樹，但為了避免傷害到彼此的牙齒，兩隻海狸不能同時啃同一棵樹。",
    "diagram": "<svg width=\"380\" height=\"125\" viewBox=\"0 0 380 125\" style=\"font-family: 'Noto Sans TC', sans-serif;\"><text x=\"10\" y=\"18\" font-size=\"12\" font-weight=\"bold\" fill=\"#0369a1\">時間切割並行排程甘特圖（3 棵樹各需 10 分鐘）：</text><text x=\"10\" y=\"50\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">🦫 海狸甲</text><rect x=\"85\" y=\"34\" width=\"85\" height=\"24\" rx=\"5\" fill=\"#bae6fd\" stroke=\"#0284c7\"/><text x=\"127\" y=\"50\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">樹1 (5分)</text><rect x=\"175\" y=\"34\" width=\"170\" height=\"24\" rx=\"5\" fill=\"#fde68a\" stroke=\"#d97706\"/><text x=\"260\" y=\"50\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">樹3 (10分・完成)</text><text x=\"10\" y=\"86\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">🦫 海狸乙</text><rect x=\"85\" y=\"70\" width=\"170\" height=\"24\" rx=\"5\" fill=\"#bbf7d0\" stroke=\"#059669\"/><text x=\"170\" y=\"86\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">樹2 (10分・完成)</text><rect x=\"260\" y=\"70\" width=\"85\" height=\"24\" rx=\"5\" fill=\"#bae6fd\" stroke=\"#0284c7\"/><text x=\"302\" y=\"86\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">樹1 (5分)</text><text x=\"85\" y=\"114\" font-size=\"10\" fill=\"#475569\">0分</text><text x=\"165\" y=\"114\" font-size=\"10\" fill=\"#475569\">5分</text><text x=\"250\" y=\"114\" font-size=\"10\" fill=\"#475569\">10分</text><text x=\"332\" y=\"114\" font-size=\"10\" font-weight=\"bold\" fill=\"#dc2626\">15分</text></svg>",
    "prompt": "假設可忽略海狸交換啃不同樹的間隔時間，請問兩隻海狸想要啃倒三棵樹的最短時間為多久？",
    "options": [
      "A) 30 分鐘",
      "B) 20 分鐘",
      "C) 15 分鐘",
      "D) 10 分鐘"
    ],
    "answerIndex": 2,
    "explanation": "正確答案是 C (15 分鐘)。前 5 分鐘：海狸甲啃樹1（完成一半）、海狸乙啃樹2（完成一半）；第 6–10 分鐘：海狸甲去啃樹3（完成一半）、海狸乙繼續啃完樹2；第 11–15 分鐘：海狸甲啃完樹3、海狸乙去把樹1剩下的一半啃完。",
    "csMeaning": "這個問題相當於作業系統中的「CPU 排程問題 (Scheduling)」，透過時間切割 (Time-slicing) 讓多個處理器並行處理多項工作，使總完工時間最短。",
    "blankKeyword": "排程問題",
    "keywords": [
      "排程問題",
      "平行處理",
      "CPU排程"
    ]
  },
  {
    "id": "2014-09",
    "year": "2014",
    "title": "9. 邏輯電路 (Logic Gates)",
    "category": "二進位與邏輯運算",
    "level": "中級/高級組・易 (答對率 68.76%)",
    "story": "邏輯閘規則：\n• NOT 閘：輸入 ON 則輸出 OFF；輸入 OFF 則輸出 ON。\n• OR 閘：除非兩個輸入均為 OFF，否則輸出 ON。\n• AND 閘：只有在兩個輸入均為 ON 時，輸出才為 ON。\n\n電路連接：X = NOT( (NOT A) AND B )；Y = NOT( (B OR C) AND (NOT C) )。",
    "diagram": "<svg width=\"400\" height=\"125\" viewBox=\"0 0 400 125\" style=\"font-family: 'JetBrains Mono', sans-serif;\"><rect x=\"10\" y=\"12\" width=\"62\" height=\"22\" rx=\"4\" fill=\"#fee2e2\" stroke=\"#dc2626\"/><text x=\"41\" y=\"27\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#991b1b\">A = OFF</text><line x1=\"72\" y1=\"23\" x2=\"98\" y2=\"23\" stroke=\"#334155\" stroke-width=\"2\"/><rect x=\"98\" y=\"12\" width=\"42\" height=\"22\" rx=\"4\" fill=\"#e0f2fe\" stroke=\"#0284c7\"/><text x=\"119\" y=\"27\" font-size=\"10\" text-anchor=\"middle\" font-weight=\"bold\">NOT</text><polyline points=\"140,23 165,23 165,36 185,36\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><rect x=\"10\" y=\"48\" width=\"62\" height=\"22\" rx=\"4\" fill=\"#dcfce7\" stroke=\"#059669\"/><text x=\"41\" y=\"63\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#065f46\">B = ON</text><polyline points=\"72,59 165,59 165,48 185,48\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><rect x=\"185\" y=\"30\" width=\"46\" height=\"24\" rx=\"4\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"208\" y=\"46\" font-size=\"10\" text-anchor=\"middle\" font-weight=\"bold\">AND</text><line x1=\"231\" y1=\"42\" x2=\"252\" y2=\"42\" stroke=\"#334155\" stroke-width=\"2\"/><rect x=\"252\" y=\"30\" width=\"42\" height=\"24\" rx=\"4\" fill=\"#e0f2fe\" stroke=\"#0284c7\"/><text x=\"273\" y=\"46\" font-size=\"10\" text-anchor=\"middle\" font-weight=\"bold\">NOT</text><line x1=\"294\" y1=\"42\" x2=\"322\" y2=\"42\" stroke=\"#334155\" stroke-width=\"2\"/><circle cx=\"342\" cy=\"42\" r=\"15\" fill=\"#0f172a\"/><text x=\"342\" y=\"46\" font-size=\"12\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">X=?</text><rect x=\"10\" y=\"88\" width=\"62\" height=\"22\" rx=\"4\" fill=\"#dcfce7\" stroke=\"#059669\"/><text x=\"41\" y=\"103\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#065f46\">C = ON</text><line x1=\"72\" y1=\"99\" x2=\"98\" y2=\"99\" stroke=\"#334155\" stroke-width=\"2\"/><rect x=\"98\" y=\"88\" width=\"42\" height=\"22\" rx=\"4\" fill=\"#e0f2fe\" stroke=\"#0284c7\"/><text x=\"119\" y=\"103\" font-size=\"10\" text-anchor=\"middle\" font-weight=\"bold\">NOT</text><polyline points=\"140,99 185,99\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><polyline points=\"145,59 145,86 185,86\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/><rect x=\"185\" y=\"80\" width=\"46\" height=\"24\" rx=\"4\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"208\" y=\"96\" font-size=\"10\" text-anchor=\"middle\" font-weight=\"bold\">AND</text><line x1=\"231\" y1=\"92\" x2=\"252\" y2=\"92\" stroke=\"#334155\" stroke-width=\"2\"/><rect x=\"252\" y=\"80\" width=\"42\" height=\"24\" rx=\"4\" fill=\"#e0f2fe\" stroke=\"#0284c7\"/><text x=\"273\" y=\"96\" font-size=\"10\" text-anchor=\"middle\" font-weight=\"bold\">NOT</text><line x1=\"294\" y1=\"92\" x2=\"322\" y2=\"92\" stroke=\"#334155\" stroke-width=\"2\"/><circle cx=\"342\" cy=\"92\" r=\"15\" fill=\"#0f172a\"/><text x=\"342\" y=\"96\" font-size=\"12\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">Y=?</text></svg>",
    "prompt": "如果輸入 A 為 OFF，而輸入 B 及 C 均為 ON，請問輸出 X 及輸出 Y 各是什麼？",
    "options": [
      "A) X 為 OFF，Y 為 OFF",
      "B) X 為 OFF，Y 為 ON",
      "C) X 為 ON，Y 為 OFF",
      "D) X 為 ON，Y 為 ON"
    ],
    "answerIndex": 1,
    "explanation": "正確答案是 B (X 為 OFF，Y 為 ON)。\n1. A=OFF 經過 NOT 變成 ON，與 B=ON 進入 AND 閘輸出 ON，再經過 NOT 閘反轉，故 X = OFF。\n2. C=ON 經過 NOT 閘變成 OFF，進入下方 AND 閘輸出 OFF，再經過 NOT 閘反轉，故 Y = ON。",
    "csMeaning": "邏輯閘是數位電子產品（如 CPU）的基本組成元件。0 與 1 在電子電路中即是以關 (OFF) 或開 (ON) 來表示，布林代數則是設計數位電路的數學基礎。",
    "blankKeyword": "邏輯閘",
    "keywords": [
      "邏輯閘",
      "布林代數",
      "數位電路"
    ]
  },
  {
    "id": "2015-02",
    "year": "2015",
    "title": "2. 煙火密碼 (動態規劃與前置碼)",
    "category": "演算法與排序",
    "level": "高級組・中 (答對率 48.69%)",
    "story": "兩隻海狸用兩種煙火施放長短序列來傳遞五個詞彙：\n• 木材：**（2發）\n• 樹：*（1發）\n• 石頭：***（3發）\n• 河：****（4發）\n• 食物：*（1發，另一種煙火）\n若題目給定一串連續施放的煙火序列（無間隔標記），由於部分詞彙的編碼是另一個詞彙的開頭，導致斷句產生多種解讀。",
    "diagram": "<svg width=\"380\" height=\"115\" viewBox=\"0 0 380 115\" style=\"font-family: 'Noto Sans TC', sans-serif;\"><text x=\"10\" y=\"18\" font-size=\"12\" font-weight=\"bold\" fill=\"#0369a1\">非前置碼序列「✴✴✴✴」可能產生多種斷句歧義：</text><rect x=\"10\" y=\"30\" width=\"80\" height=\"26\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"50\" y=\"47\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">✴✴ (木材)</text><text x=\"102\" y=\"47\" font-size=\"13\" font-weight=\"bold\">+</text><rect x=\"115\" y=\"30\" width=\"80\" height=\"26\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"155\" y=\"47\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">✴✴ (木材)</text><rect x=\"10\" y=\"68\" width=\"110\" height=\"26\" rx=\"6\" fill=\"#e0f2fe\" stroke=\"#0284c7\"/><text x=\"65\" y=\"85\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">✴✴✴ (石頭)</text><text x=\"132\" y=\"85\" font-size=\"13\" font-weight=\"bold\">+</text><rect x=\"145\" y=\"68\" width=\"75\" height=\"26\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#059669\"/><text x=\"182\" y=\"85\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">✴ (食物)</text><text x=\"235\" y=\"64\" font-size=\"11\" fill=\"#dc2626\" font-weight=\"bold\">← 編碼互為前綴導致歧義！</text></svg>",
    "prompt": "在資訊科學中，為了讓不同長度的編碼在連續傳送時不會產生斷句歧義，應該採用哪一種編碼設計原則？",
    "options": [
      "A) 前置碼 (Prefix Code)",
      "B) 氣泡排序 (Bubble Sort)",
      "C) 凱撒密碼 (Caesar Cipher)",
      "D) 曼哈頓距離 (Manhattan Distance)"
    ],
    "answerIndex": 0,
    "explanation": "正確答案是 A (前置碼 Prefix Code)。前置碼規定任何一個詞彙的編碼都不能成為另一個詞彙編碼的開頭（前綴），例如霍夫曼編碼（Huffman Code）即利用此原則實現無歧義的變動長度壓縮。",
    "csMeaning": "透過分段累計前一段結果來計算總解讀數的方法稱為「動態規劃 (Dynamic Programming)」；而解決變動長度編碼斷句模糊的標準技術則稱為「前置碼 (Prefix Code)」。",
    "blankKeyword": "前置碼",
    "keywords": [
      "前置碼",
      "動態規劃",
      "資料壓縮"
    ]
  },
  {
    "id": "2015-07",
    "year": "2015",
    "title": "7. 碗工廠 (Bubble Sort)",
    "category": "演算法與排序",
    "level": "高級組・難 (答對率 19.03%)",
    "story": "工廠生產一組六種大小不同的碗（1 到 6 號），碗都放置在傳送帶上由左向右一個個傳送。工廠會將同一組的碗集合後一起放到傳送帶上，隨意擺放。而在包裝這些碗之前，須將這些碗如下圖依小到大的順序排好。\n工廠安排工人在傳輸帶旁將碗排序：每當相鄰的兩個碗經過工人面前時，若碗的順序有誤，他會將兩個碗交換位置。",
    "diagram": "<svg width=\"420\" height=\"185\" viewBox=\"0 0 420 185\" style=\"font-family: 'Noto Sans TC', sans-serif;\"><text x=\"10\" y=\"18\" font-size=\"12\" font-weight=\"bold\" fill=\"#0369a1\">① 目標包裝順序（由小到大）：</text><rect x=\"10\" y=\"52\" width=\"240\" height=\"10\" rx=\"3\" fill=\"#cbd5e1\"/><g transform=\"translate(22,0)\"><path d=\"M0,45 L26,45 L22,52 L4,52 Z\" fill=\"#b45309\"/><text x=\"13\" y=\"63\" font-size=\"10\" text-anchor=\"middle\" font-weight=\"bold\">1</text></g><g transform=\"translate(58,0)\"><path d=\"M0,42 L28,42 L23,52 L5,52 Z\" fill=\"#b45309\"/><text x=\"14\" y=\"63\" font-size=\"10\" text-anchor=\"middle\" font-weight=\"bold\">2</text></g><g transform=\"translate(95,0)\"><path d=\"M0,39 L30,39 L24,52 L6,52 Z\" fill=\"#b45309\"/><text x=\"15\" y=\"63\" font-size=\"10\" text-anchor=\"middle\" font-weight=\"bold\">3</text></g><g transform=\"translate(133,0)\"><path d=\"M0,36 L32,36 L25,52 L7,52 Z\" fill=\"#b45309\"/><text x=\"16\" y=\"63\" font-size=\"10\" text-anchor=\"middle\" font-weight=\"bold\">4</text></g><g transform=\"translate(172,0)\"><path d=\"M0,33 L34,33 L26,52 L8,52 Z\" fill=\"#b45309\"/><text x=\"17\" y=\"63\" font-size=\"10\" text-anchor=\"middle\" font-weight=\"bold\">5</text></g><g transform=\"translate(212,0)\"><path d=\"M0,30 L36,30 L27,52 L9,52 Z\" fill=\"#b45309\"/><text x=\"18\" y=\"63\" font-size=\"10\" text-anchor=\"middle\" font-weight=\"bold\">6</text></g><text x=\"10\" y=\"92\" font-size=\"12\" font-weight=\"bold\" fill=\"#dc2626\">② 題目待排序的傳送帶（由左至右：5, 6, 3, 2, 4, 1）：</text><rect x=\"10\" y=\"138\" width=\"395\" height=\"12\" rx=\"4\" fill=\"#94a3b8\"/><g transform=\"translate(25,0)\"><path d=\"M0,119 L34,119 L26,138 L8,138 Z\" fill=\"#d97706\"/><text x=\"17\" y=\"149\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">5</text></g><g transform=\"translate(75,0)\"><path d=\"M0,116 L36,116 L27,138 L9,138 Z\" fill=\"#d97706\"/><text x=\"18\" y=\"149\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">6</text></g><g transform=\"translate(128,0)\"><path d=\"M0,125 L30,125 L24,138 L6,138 Z\" fill=\"#d97706\"/><text x=\"15\" y=\"149\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">3</text></g><g transform=\"translate(176,0)\"><path d=\"M0,128 L28,128 L23,138 L5,138 Z\" fill=\"#d97706\"/><text x=\"14\" y=\"149\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">2</text></g><g transform=\"translate(222,0)\"><path d=\"M0,122 L32,122 L25,138 L7,138 Z\" fill=\"#d97706\"/><text x=\"16\" y=\"149\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">4</text></g><g transform=\"translate(272,0)\"><path d=\"M0,131 L26,131 L22,138 L4,138 Z\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"1.5\"/><text x=\"13\" y=\"149\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">1</text></g><text x=\"335\" y=\"132\" font-size=\"16\" font-weight=\"bold\" fill=\"#0f172a\">🦫 .?. 🦫</text><text x=\"315\" y=\"168\" font-size=\"11\" fill=\"#475569\">向右傳送經過工人 →</text></svg>",
    "prompt": "請問需要幾個工人才能將下圖傳送帶上的碗（5, 6, 3, 2, 4, 1）按小到大順序排好？",
    "options": [
      "A) 2 個工人",
      "B) 3 個工人",
      "C) 4 個工人",
      "D) 5 個工人"
    ],
    "answerIndex": 2,
    "explanation": "正確答案是 C (4 個工人)。由右至左掃描時：\n• 第 1 位工人把最小的 1 號一路往左交換到最前面 → 1, 5, 6, 3, 2, 4\n• 第 2 位工人把 2 號交換到位 → 1, 2, 5, 6, 3, 4\n• 第 3 位工人把 3 號交換到位 → 1, 2, 3, 5, 6, 4\n• 第 4 位工人把 4 號交換到位 → 1, 2, 3, 4, 5, 6。",
    "csMeaning": "題目中碗的排序方法就是「泡沫排序法 (Bubble Sort)」，藉由不斷比較並交換序列中相鄰的兩個物件，使較小（或較大）的元素像氣泡一樣浮到頂端。",
    "blankKeyword": "泡沫排序法",
    "keywords": [
      "泡沫排序法",
      "排序演算法",
      "相鄰交換"
    ]
  },
  {
    "id": "2015-19",
    "year": "2015",
    "title": "19. 撿石頭 (賽局理論 Nim)",
    "category": "狀態機與賽局",
    "level": "高級組・難 (答對率 27.06%)",
    "story": "你正在和一隻海狸玩撿石頭遊戲。開局時共有 15 顆石頭，兩位玩家輪流撿起 1、2 或 3 顆石頭，撿起最後一顆石頭的玩家獲勝。",
    "diagram": "<svg width=\"390\" height=\"105\" viewBox=\"0 0 390 105\" style=\"font-family: 'Noto Sans TC', sans-serif;\"><text x=\"10\" y=\"18\" font-size=\"12\" font-weight=\"bold\" fill=\"#0369a1\">開局 15 顆石頭（每次可撿 1、2 或 3 顆，撿最後一顆勝）：</text><g fill=\"#64748b\"><circle cx=\"22\" cy=\"48\" r=\"9\"/><circle cx=\"44\" cy=\"48\" r=\"9\"/><circle cx=\"66\" cy=\"48\" r=\"9\"/><circle cx=\"88\" cy=\"48\" r=\"9\"/><circle cx=\"110\" cy=\"48\" r=\"9\"/><circle cx=\"132\" cy=\"48\" r=\"9\"/><circle cx=\"154\" cy=\"48\" r=\"9\"/><circle cx=\"176\" cy=\"48\" r=\"9\"/><circle cx=\"198\" cy=\"48\" r=\"9\"/><circle cx=\"220\" cy=\"48\" r=\"9\"/><circle cx=\"242\" cy=\"48\" r=\"9\"/><circle cx=\"264\" cy=\"48\" r=\"9\"/></g><g fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"1.5\"><circle cx=\"294\" cy=\"48\" r=\"9\"/><circle cx=\"316\" cy=\"48\" r=\"9\"/><circle cx=\"338\" cy=\"48\" r=\"9\"/></g><text x=\"140\" y=\"78\" font-size=\"11\" text-anchor=\"middle\" fill=\"#475569\" font-weight=\"bold\">← 留給對手 12 顆（4 的倍數＝必勝不變式）</text><text x=\"316\" y=\"78\" font-size=\"11\" text-anchor=\"middle\" fill=\"#b45309\" font-weight=\"bold\">第一手取走？</text></svg>",
    "prompt": "若遊戲從你先開始，你在第一回合應該要撿起幾顆石頭才能保證獲勝？",
    "options": [
      "A) 1 顆",
      "B) 2 顆",
      "C) 3 顆",
      "D) 沒有任何方法能保證獲勝"
    ],
    "answerIndex": 2,
    "explanation": "正確答案是 C (3 顆)。只要每次留給對手的石頭數量都是 4 的倍數（12、8、4），不管對手下一輪拿 1、2 或 3 顆，你都能拿走「4 減對手所拿顆數」維持 4 的倍數。15 - 3 = 12（4 的倍數），因此第一手拿 3 顆必勝！",
    "csMeaning": "本題與「賽局理論 (Game Theory)」中的尼姆遊戲 (Nim) 有關，透過從終局回溯找出必勝的「不變式 (Invariant)」狀態，就能在每一步做出最佳決策。",
    "blankKeyword": "賽局理論",
    "keywords": [
      "賽局理論",
      "致勝策略",
      "不變式"
    ]
  },
  {
    "id": "2016-02",
    "year": "2016",
    "title": "2. 把小偷揪出來 (Binary Search)",
    "category": "演算法與排序",
    "level": "中級/高級組・易",
    "story": "一顆價值連城的藍鑽石被小偷調包成綠鑽石。失竊當天有 2000 人依序進入展示間，警方透過測謊機訊問每人：「你離開展示間時鑽石是藍色還是綠色？」（犯人將是離開時鑽石已變綠色的第一人）。",
    "diagram": "<svg width=\"400\" height=\"105\" viewBox=\"0 0 400 105\" style=\"font-family: 'Noto Sans TC', sans-serif;\"><text x=\"10\" y=\"18\" font-size=\"12\" font-weight=\"bold\" fill=\"#0369a1\">2000 名訪客時間軸（藍鑽 💎 → 綠鑽 💚 轉換點）：</text><rect x=\"15\" y=\"32\" width=\"180\" height=\"24\" rx=\"5\" fill=\"#bae6fd\" stroke=\"#0284c7\"/><text x=\"105\" y=\"48\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#0369a1\">1 ~ 999 號（回答：藍鑽）</text><rect x=\"195\" y=\"32\" width=\"190\" height=\"24\" rx=\"5\" fill=\"#bbf7d0\" stroke=\"#059669\"/><text x=\"290\" y=\"48\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#065f46\">1000 ~ 2000 號（回答：綠鑽）</text><line x1=\"195\" y1=\"26\" x2=\"195\" y2=\"66\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"195\" y=\"82\" font-size=\"11\" text-anchor=\"middle\" fill=\"#dc2626\" font-weight=\"bold\">▲ 每次切半訊問正中間編號（2¹¹ = 2048 &gt; 2000）</text></svg>",
    "prompt": "警方採取最聰明的策略減少訊問人數，下列哪一項敘述一定是對的？",
    "options": [
      "A) 警方一定可以在訊問 20 人之內揪出小偷",
      "B) 訊問 20 人以內不保證，但 200 人以內一定能揪出",
      "C) 警方至少要訊問 200 人",
      "D) 運氣差時需要訊問全部 2000 人"
    ],
    "answerIndex": 0,
    "explanation": "正確答案是 A。每次詢問目前嫌疑範圍正中間編號的人（第 1000 人 → 第 500 或 1500 人…），每次都能淘汰一半的嫌疑人。因為 2¹¹ = 2048 > 2000，最多只需訊問 11 個人就一定能抓到小偷！",
    "csMeaning": "在已排序資料中每次將搜尋範圍過濾一半的高效演算法稱為「二元搜尋法 (Binary Search)」，其時間複雜度僅為 O(log N)。",
    "blankKeyword": "二元搜尋法",
    "keywords": [
      "二元搜尋法",
      "演算法效率",
      "對數時間"
    ]
  },
  {
    "id": "2016-08",
    "year": "2016",
    "title": "8. 魔法藥劑 (集合交集與補集)",
    "category": "二進位與邏輯運算",
    "level": "中級/高級組・易",
    "story": "海狸魔法師有 A, B, C, D, E, F 六個燒杯，其中 5 杯是短期變身藥劑（每杯只有 1 種效果），1 杯是完全沒作用的「白開水」。\n• 實驗 1：喝下 A+B+C 混合液 → 出現 3 種變身效果。\n• 實驗 2：喝下 A+D+E 混合液 → 出現 2 種變身效果。\n• 實驗 3：喝下 C+D+F 混合液 → 出現 2 種變身效果。",
    "diagram": "<svg width=\"390\" height=\"115\" viewBox=\"0 0 390 115\" style=\"font-family: 'Noto Sans TC', sans-serif;\"><rect x=\"10\" y=\"14\" width=\"115\" height=\"84\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#94a3b8\"/><text x=\"67\" y=\"34\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">實驗1：A+B+C</text><text x=\"67\" y=\"56\" font-size=\"12\" text-anchor=\"middle\" fill=\"#059669\" font-weight=\"bold\">3 種變身效果</text><text x=\"67\" y=\"80\" font-size=\"10\" text-anchor=\"middle\" fill=\"#475569\">→ 全都是藥劑</text><rect x=\"137\" y=\"14\" width=\"115\" height=\"84\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#f59e0b\"/><text x=\"194\" y=\"34\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">實驗2：A+D+E</text><text x=\"194\" y=\"56\" font-size=\"12\" text-anchor=\"middle\" fill=\"#b45309\" font-weight=\"bold\">2 種變身效果</text><text x=\"194\" y=\"80\" font-size=\"10\" text-anchor=\"middle\" fill=\"#92400e\">→ 含 1 杯開水</text><rect x=\"264\" y=\"14\" width=\"115\" height=\"84\" rx=\"8\" fill=\"#e0f2fe\" stroke=\"#0284c7\"/><text x=\"321\" y=\"34\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">實驗3：C+D+F</text><text x=\"321\" y=\"56\" font-size=\"12\" text-anchor=\"middle\" fill=\"#0369a1\" font-weight=\"bold\">2 種變身效果</text><text x=\"321\" y=\"80\" font-size=\"10\" text-anchor=\"middle\" fill=\"#075985\">→ 含 1 杯開水</text></svg>",
    "prompt": "請問哪一個燒杯裡裝的是白開水？",
    "options": [
      "A) 燒杯 A",
      "B) 燒杯 B",
      "C) 燒杯 C",
      "D) 燒杯 D"
    ],
    "answerIndex": 3,
    "explanation": "正確答案是 D (燒杯 D)。實驗 1 出現 3 種效果，代表 A、B、C 全都是藥劑（都不是白開水）；實驗 2 只有 2 種效果，且 A 已確定是藥劑，故白開水在 {D, E} 之中；實驗 3 也只有 2 種效果且 C 是藥劑，故白開水在 {D, F} 之中。取交集即為 D。",
    "csMeaning": "本題運用「集合理論 (Set Theory)」中的補集與交集運算，結合布林邏輯推理從多組實驗事證中精準推斷出未知元素。",
    "blankKeyword": "集合理論",
    "keywords": [
      "邏輯推理",
      "集合交集",
      "補集"
    ]
  },
  {
    "id": "2016-11",
    "year": "2016",
    "title": "11. 木筏牌照 (有限自動機)",
    "category": "狀態機與賽局",
    "level": "中級/高級組・中",
    "story": "海狸國的木筏牌照必須由字母 B 開始，並以數字 0 或 1 結束，且必須沿著狀態轉換圖的有向箭頭走：\nB → 可走 R 或 E 或 S；R/E/S 之後可轉入數字狀態，進入數字狀態後只能走 0 或 1（不能再出現英文字母）。",
    "diagram": "<svg width=\"390\" height=\"110\" viewBox=\"0 0 390 110\" style=\"font-family: 'JetBrains Mono', sans-serif;\"><circle cx=\"42\" cy=\"55\" r=\"20\" fill=\"#0284c7\"/><text x=\"42\" y=\"60\" font-size=\"14\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">B</text><line x1=\"62\" y1=\"55\" x2=\"108\" y2=\"55\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"108,55 100,51 100,59\" fill=\"#334155\"/><rect x=\"112\" y=\"33\" width=\"84\" height=\"44\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"154\" y=\"60\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"bold\">R / E / S</text><line x1=\"196\" y1=\"55\" x2=\"242\" y2=\"55\" stroke=\"#334155\" stroke-width=\"2\"/><polygon points=\"242,55 234,51 234,59\" fill=\"#334155\"/><circle cx=\"272\" cy=\"55\" r=\"24\" fill=\"#dcfce7\" stroke=\"#059669\" stroke-width=\"2.5\"/><circle cx=\"272\" cy=\"55\" r=\"19\" fill=\"none\" stroke=\"#059669\" stroke-width=\"1.5\"/><text x=\"272\" y=\"60\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#065f46\">0 / 1</text><path d=\"M292,42 C325,20 325,90 292,68\" fill=\"none\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"342\" y=\"59\" font-size=\"11\" fill=\"#059669\" font-weight=\"bold\">僅限0或1</text></svg>",
    "prompt": "請問下列哪一組牌照「不符合」規定（無法註冊）？",
    "options": [
      "A) BB0001 和 BBB011",
      "B) BBB100 和 BR00A0",
      "C) BB0100 和 BSA001",
      "D) BE0S01 和 BE01"
    ],
    "answerIndex": 1,
    "explanation": "正確答案是 B。在 BR00A0 中，已經進入數字狀態（00）後又出現英文字母 A，違反狀態轉移規則（且 BBB100 第一個數字為 1 亦不符該圖路徑）。",
    "csMeaning": "「有限自動機 (Finite Automata / FSM)」是資訊科學理論的重要模型，用來判斷輸入的一連串字元序列是否符合合法語法規則（如編譯器的詞法分析）。",
    "blankKeyword": "有限自動機",
    "keywords": [
      "有限自動機",
      "狀態圖",
      "語法檢查"
    ]
  },
  {
    "id": "2017-01",
    "year": "2017",
    "title": "1. 括號手鐲 (語法匹配)",
    "category": "資料結構",
    "level": "初級組・難 / 中級組・中",
    "story": "珠寶店用成對的括號作為手鐲花紋，基本款式為 () 或 {}。新的一組括號可以不斷重複插入花紋的任何位置，但新插入的左右括號必須相鄰，不能夾著先前已插入的花紋。",
    "diagram": "<svg width=\"390\" height=\"95\" viewBox=\"0 0 390 95\" style=\"font-family: 'JetBrains Mono', sans-serif;\"><rect x=\"10\" y=\"25\" width=\"75\" height=\"36\" rx=\"8\" fill=\"#e0f2fe\" stroke=\"#0284c7\"/><text x=\"47\" y=\"48\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"bold\">{ }</text><text x=\"102\" y=\"48\" font-size=\"16\" font-weight=\"bold\">→</text><rect x=\"122\" y=\"25\" width=\"95\" height=\"36\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"169\" y=\"48\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"bold\">{ ( ) }</text><text x=\"234\" y=\"48\" font-size=\"16\" font-weight=\"bold\">→</text><rect x=\"254\" y=\"25\" width=\"125\" height=\"36\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#059669\"/><text x=\"316\" y=\"48\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"bold\">{ ( { } ) }</text><text x=\"195\" y=\"82\" font-size=\"11\" text-anchor=\"middle\" fill=\"#475569\">每次必須成對插入相鄰的左括號與右括號</text></svg>",
    "prompt": "請問下列哪一種花紋是依照上述規則合法製作而成的？",
    "options": [
      "A) {{(}}",
      "B) )({}",
      "C) {({}}}",
      "D) {({{}}})"
    ],
    "answerIndex": 3,
    "explanation": "正確答案是 D ({({{}})})。從 {} 開始，在中間插入 () 變成 {()}，再於 () 中間插入 {} 變成 {({})}，再插入一組 {} 即成 {({{}}})}。選項 A 與 C 的空心與實心括號數量不成對，選項 B 以右括號開頭皆不合法。",
    "csMeaning": "程式語言與 HTML 標籤都依賴成對符號定義區塊結構。當成對符號不匹配時，編譯器就會報出「語法錯誤 (Syntax Error)」，實務上常利用堆疊 (Stack) 檢查括號平衡。",
    "blankKeyword": "語法錯誤",
    "keywords": [
      "語法匹配",
      "堆疊",
      "HTML標籤"
    ]
  },
  {
    "id": "2017-19",
    "year": "2017",
    "title": "19. 購買專輯 (社交網絡門檻模型)",
    "category": "圖論與網路",
    "level": "初級/中級組・易",
    "story": "星期一歌星發表新專輯，班上部分同學首發當天就買了。首發日後的每一天，每位尚未購買專輯的同學，只要他的朋友中「有一半或一半以上」在前一天或之前已購買，該同學當天就會跟著買。",
    "diagram": "<svg width=\"380\" height=\"115\" viewBox=\"0 0 380 115\" style=\"font-family: 'Noto Sans TC', sans-serif;\"><circle cx=\"65\" cy=\"32\" r=\"18\" fill=\"#059669\"/><text x=\"65\" y=\"36\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">已買🎵</text><circle cx=\"65\" cy=\"88\" r=\"18\" fill=\"#059669\"/><text x=\"65\" y=\"92\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">已買🎵</text><circle cx=\"175\" cy=\"60\" r=\"22\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"175\" y=\"64\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">2/3 好友</text><line x1=\"83\" y1=\"36\" x2=\"154\" y2=\"54\" stroke=\"#059669\" stroke-width=\"2\"/><line x1=\"83\" y1=\"84\" x2=\"154\" y2=\"66\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"215\" y=\"64\" font-size=\"14\" font-weight=\"bold\" fill=\"#d97706\">≥ 50% → 跟進購買！</text></svg>",
    "prompt": "這種「當朋友達到一定比例採納某行為時，自己也會跟進」的擴散現象，在資訊科學中常用來建立什麼模型？",
    "options": [
      "A) 社交網絡傳播擴散模型",
      "B) 氣泡排序演算法",
      "C) 凱撒加密演算法",
      "D) 曼哈頓距離計算"
    ],
    "answerIndex": 0,
    "explanation": "正確答案是 A。透過無向圖節點代表人、邊代表友誼關係，並設定門檻值 (Threshold) 模擬商品購買、輿論或資訊在社交網絡中的漸進擴散。",
    "csMeaning": "這種透過節點鄰居比例觸發狀態改變的機制稱為「社交網絡傳播 (Network Diffusion)」門檻模型，廣泛應用於社群行銷、病毒傳播模擬與關鍵意見領袖分析。",
    "blankKeyword": "社交網絡",
    "keywords": [
      "圖型結構",
      "社交網絡",
      "網絡傳播"
    ]
  },
  {
    "id": "2017-44",
    "year": "2017",
    "title": "44. 安眠魔藥 (二進位編碼檢測)",
    "category": "二進位與邏輯運算",
    "level": "中級/高級組・中",
    "story": "海狸教授不小心把一瓶無色無味的安眠魔藥混進一整箱白開水中，喝下一滴就會沉睡 30 分鐘。教授找來 3 位助理（A、B、C）幫忙混合試喝，只進行「一回合」試喝（30 分鐘後觀察誰睡著）。",
    "diagram": "<svg width=\"390\" height=\"115\" viewBox=\"0 0 390 115\" style=\"font-family: 'JetBrains Mono', sans-serif;\"><text x=\"10\" y=\"18\" font-size=\"11\" font-weight=\"bold\" fill=\"#0369a1\">3 位助理（C, B, A）的睡著(1)／清醒(0) 二進位狀態組合：</text><rect x=\"12\" y=\"28\" width=\"110\" height=\"24\" rx=\"5\" fill=\"#f1f5f9\" stroke=\"#94a3b8\"/><text x=\"67\" y=\"44\" font-size=\"11\" text-anchor=\"middle\">001 → 第1瓶</text><rect x=\"135\" y=\"28\" width=\"110\" height=\"24\" rx=\"5\" fill=\"#f1f5f9\" stroke=\"#94a3b8\"/><text x=\"190\" y=\"44\" font-size=\"11\" text-anchor=\"middle\">010 → 第2瓶</text><rect x=\"258\" y=\"28\" width=\"115\" height=\"24\" rx=\"5\" fill=\"#f1f5f9\" stroke=\"#94a3b8\"/><text x=\"315\" y=\"44\" font-size=\"11\" text-anchor=\"middle\">011 → 第3瓶</text><rect x=\"12\" y=\"60\" width=\"110\" height=\"24\" rx=\"5\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"67\" y=\"76\" font-size=\"11\" text-anchor=\"middle\">100 → 第4瓶</text><rect x=\"135\" y=\"60\" width=\"110\" height=\"24\" rx=\"5\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"190\" y=\"76\" font-size=\"11\" text-anchor=\"middle\">101 → 第5瓶</text><rect x=\"258\" y=\"60\" width=\"115\" height=\"24\" rx=\"5\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"315\" y=\"76\" font-size=\"11\" text-anchor=\"middle\">110 / 111 → 6,7</text><text x=\"195\" y=\"102\" font-size=\"11\" text-anchor=\"middle\" fill=\"#059669\" font-weight=\"bold\">共 2³ - 1 = 7 種有效非零編碼！</text></svg>",
    "prompt": "請問 3 位海狸助理在一回合試喝中，最多可以精準確定幾瓶液體的成分？",
    "options": [
      "A) 3 瓶",
      "B) 6 瓶",
      "C) 7 瓶",
      "D) 8 瓶"
    ],
    "answerIndex": 2,
    "explanation": "正確答案是 C (7 瓶)。3 位助理各有「醒著(0)」與「睡著(1)」2 種狀態，共有 2³ = 8 種組合。扣除 000（全沒睡著，代表這 7 瓶都是白開水），001 到 111 共可精準定位 7 瓶中的哪一瓶是魔藥（第 k 瓶按二進位位元分配給對應助理試喝）！",
    "csMeaning": "本題巧妙運用「二進位系統 (Binary System)」的位元組合概念，用 N 個位元（助理）即可在單次平行測試中辨識 2ᴺ - 1 個樣本的異常位置。",
    "blankKeyword": "二進位系統",
    "keywords": [
      "二進位",
      "資訊編碼",
      "平行測試"
    ]
  },
  {
    "id": "2020-01",
    "year": "2020",
    "title": "1. 圓木分類器 (決策樹分類)",
    "category": "資料結構",
    "level": "全組別・易",
    "story": "海狸村的圓木儲存場依據三個屬性由上而下分類：第一層看「內部環數量（2 或 3）」、第二層看「樹皮線數量（2 或 3）」、第三層看「節點數目（1 或 2）」，最後分入 A、B、C、D 四堆。\n現有一根圓木具有：3 個內部環、3 條樹皮線、1 個節點。",
    "diagram": "<svg width=\"390\" height=\"125\" viewBox=\"0 0 390 125\" style=\"font-family: 'Noto Sans TC', sans-serif;\"><rect x=\"130\" y=\"8\" width=\"130\" height=\"24\" rx=\"6\" fill=\"#0284c7\"/><text x=\"195\" y=\"24\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">1. 內部環：2 vs 3</text><line x1=\"225\" y1=\"32\" x2=\"275\" y2=\"50\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"268\" y=\"42\" font-size=\"10\" fill=\"#dc2626\" font-weight=\"bold\">3環</text><rect x=\"210\" y=\"50\" width=\"130\" height=\"24\" rx=\"6\" fill=\"#0369a1\"/><text x=\"275\" y=\"66\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">2. 樹皮線：2 vs 3</text><line x1=\"305\" y1=\"74\" x2=\"335\" y2=\"92\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"335\" y=\"85\" font-size=\"10\" fill=\"#dc2626\" font-weight=\"bold\">3線</text><rect x=\"275\" y=\"92\" width=\"105\" height=\"24\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"327\" y=\"108\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">3. 節點1→C / 2→D</text><rect x=\"20\" y=\"52\" width=\"150\" height=\"54\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/><text x=\"95\" y=\"74\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">待分類圓木特徵：</text><text x=\"95\" y=\"93\" font-size=\"11\" text-anchor=\"middle\" fill=\"#dc2626\" font-weight=\"bold\">3環・3樹皮線・1節點</text></svg>",
    "prompt": "請問這根圓木會被分送到哪一堆？",
    "options": [
      "A) A 堆 (2環/2線/1點 或 3環/2線/1點)",
      "B) B 堆 (2環/2線/2點 或 3環/2線/2點)",
      "C) C 堆 (2環/3線/1點 或 3環/3線/1點)",
      "D) D 堆 (2環/3線/2點 或 3環/3線/2點)"
    ],
    "answerIndex": 2,
    "explanation": "正確答案是 C。第一層內部環為 3（走向右側分支）→ 第二層樹皮線為 3（走向右側分支）→ 第三層節點數為 1（走向左側出口），抵達 C 堆。",
    "csMeaning": "此結構稱為「決策樹 (Decision Tree)」，透過一連串條件評估將資料逐步分類，也是網路路由器轉發封包與機器學習分類模型的基礎。",
    "blankKeyword": "決策樹",
    "keywords": [
      "分類",
      "決策樹",
      "電腦網路"
    ]
  },
  {
    "id": "2020-03",
    "year": "2020",
    "title": "3. 圖書館的書 (堆疊 LIFO)",
    "category": "資料結構",
    "level": "Junior/Senior・易",
    "story": "圖書室只有一疊書，借書時只能拿最上面那一本，還書時也只能把書疊在最上面。\n週一初始書疊（由上到下）：《夏綠蒂的網》、《好奇的喬治》、《閣樓上的光》、《哈比人》、《襪子裡的狐狸》。\n本週紀錄：小亞借書 → 小菲借書 → 小亞還書 → 小馬借書 → 小菲還書 → 小凱借書。",
    "diagram": "<svg width=\"390\" height=\"125\" viewBox=\"0 0 390 125\" style=\"font-family: 'Noto Sans TC', sans-serif;\"><text x=\"15\" y=\"18\" font-size=\"11\" font-weight=\"bold\" fill=\"#0369a1\">堆疊 Stack（僅限頂端 Push / Pop）：</text><rect x=\"20\" y=\"26\" width=\"145\" height=\"18\" rx=\"4\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"92\" y=\"39\" font-size=\"10\" text-anchor=\"middle\" font-weight=\"bold\">1. 夏綠蒂的網 (頂端)</text><rect x=\"20\" y=\"46\" width=\"145\" height=\"18\" rx=\"4\" fill=\"#e0f2fe\" stroke=\"#0284c7\"/><text x=\"92\" y=\"59\" font-size=\"10\" text-anchor=\"middle\" font-weight=\"bold\">2. 好奇的喬治</text><rect x=\"20\" y=\"66\" width=\"145\" height=\"18\" rx=\"4\" fill=\"#f1f5f9\" stroke=\"#94a3b8\"/><text x=\"92\" y=\"79\" font-size=\"10\" text-anchor=\"middle\">3. 閣樓上的光</text><rect x=\"20\" y=\"86\" width=\"145\" height=\"18\" rx=\"4\" fill=\"#f1f5f9\" stroke=\"#94a3b8\"/><text x=\"92\" y=\"99\" font-size=\"10\" text-anchor=\"middle\">4. 哈比人 / 5. 狐狸</text><text x=\"185\" y=\"44\" font-size=\"11\" fill=\"#0f172a\">① 小亞借《夏》→ 小菲借《好》</text><text x=\"185\" y=\"68\" font-size=\"11\" fill=\"#0f172a\">② 小亞還《夏》→ 小馬借《夏》</text><text x=\"185\" y=\"92\" font-size=\"11\" fill=\"#dc2626\" font-weight=\"bold\">③ 小菲還《好》→ 小凱借 ？</text></svg>",
    "prompt": "請問最後「小凱」借到了哪一本書？",
    "options": [
      "A) 《夏綠蒂的網》",
      "B) 《好奇的喬治》",
      "C) 《閣樓上的光》",
      "D) 《哈比人》"
    ],
    "answerIndex": 1,
    "explanation": "正確答案是 B (《好奇的喬治》)。\n1. 小亞借走《夏綠蒂的網》\n2. 小菲借走《好奇的喬治》\n3. 小亞還回《夏綠蒂的網》（放最上面）\n4. 小馬借走最上面的《夏綠蒂的網》\n5. 小菲還回《好奇的喬治》（放最上面）\n6. 小凱借走最上面的《好奇的喬治》！",
    "csMeaning": "題目中的一疊書就是資訊科學中的「堆疊 (Stack)」，遵循後進先出 (LIFO, Last In First Out) 原則，支援 push（放入頂端）與 pop（取出頂端），瀏覽器的「上一頁」功能便是典型應用。",
    "blankKeyword": "後進先出",
    "keywords": [
      "堆疊",
      "後進先出",
      "LIFO"
    ]
  },
  {
    "id": "2020-10",
    "year": "2020",
    "title": "10. 疫情危機 (圖論中的橋樑 Bridge)",
    "category": "圖論與網路",
    "level": "Junior・難 / Senior・中",
    "story": "海狸國有 12 個城市相連成一個連通網路。為了控制疫情，市長們決定用路障封閉其中「兩條道路」，將海狸國分割為三個獨立的經濟共同體，且希望分割後「規模最小的共同體」包含的城市數量越多越好。",
    "diagram": "<svg width=\"390\" height=\"105\" viewBox=\"0 0 390 105\" style=\"font-family: 'Noto Sans TC', sans-serif;\"><rect x=\"12\" y=\"25\" width=\"95\" height=\"50\" rx=\"10\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"59\" y=\"54\" font-size=\"12\" text-anchor=\"middle\" font-weight=\"bold\">共同體 (4城)</text><line x1=\"107\" y1=\"50\" x2=\"147\" y2=\"50\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-dasharray=\"4 3\"/><text x=\"127\" y=\"40\" font-size=\"11\" fill=\"#dc2626\" text-anchor=\"middle\" font-weight=\"bold\">橋F ✂️</text><rect x=\"147\" y=\"25\" width=\"95\" height=\"50\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"194\" y=\"54\" font-size=\"12\" text-anchor=\"middle\" font-weight=\"bold\">共同體 (3城)</text><line x1=\"242\" y1=\"50\" x2=\"282\" y2=\"50\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-dasharray=\"4 3\"/><text x=\"262\" y=\"40\" font-size=\"11\" fill=\"#dc2626\" text-anchor=\"middle\" font-weight=\"bold\">橋I ✂️</text><rect x=\"282\" y=\"25\" width=\"95\" height=\"50\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"329\" y=\"54\" font-size=\"12\" text-anchor=\"middle\" font-weight=\"bold\">共同體 (5城)</text></svg>",
    "prompt": "在圖論中，如果某一條邊（道路）被移除後會導致原本連通的圖分裂成更多個連通塊，這條邊被稱為什麼？",
    "options": [
      "A) 橋樑 (Bridge)",
      "B) 葉節點 (Leaf)",
      "C) 雜湊碰撞 (Collision)",
      "D) 游程編碼 (RLE)"
    ],
    "answerIndex": 0,
    "explanation": "正確答案是 A (橋樑 Bridge)。本題需封閉兩條關鍵的橋樑道路 F 與 I，才能將 12 個城市分成規模為 4、3、5 的三個獨立連通塊（最小規模為 3，是所有切法中最大的）。",
    "csMeaning": "在無向圖中，移除後會使連通塊 (Connected Component) 數量增加的關鍵邊稱為「橋樑 (Bridge)」，在網路可靠性分析與交通防斷鏈設計中至關重要。",
    "blankKeyword": "橋樑",
    "keywords": [
      "連通塊",
      "圖形走訪",
      "橋樑"
    ]
  },
  {
    "id": "2021-01",
    "year": "2021",
    "title": "1. 火山爆發 (圖的連通與割點)",
    "category": "圖論與網路",
    "level": "Cadet/Senior・易",
    "story": "海狸島有 4 座火山（編號 1、2、3、4）與道路網。若某座火山爆發，與該火山相鄰的所有路段都會封閉。迪諾想從 A 點前往 B 點，經過分析發現所有從 A 到 B 的路徑都必須經過火山 2 或火山 4。",
    "diagram": "<svg width=\"340\" height=\"120\" viewBox=\"0 0 340 120\" style=\"font-family: 'Noto Sans TC', sans-serif;\"><circle cx=\"30\" cy=\"60\" r=\"15\" fill=\"#0284c7\"/><text x=\"30\" y=\"65\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">A</text><circle cx=\"135\" cy=\"30\" r=\"16\" fill=\"#dc2626\"/><text x=\"135\" y=\"35\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">🌋2</text><circle cx=\"135\" cy=\"95\" r=\"16\" fill=\"#dc2626\"/><text x=\"135\" y=\"100\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">🌋4</text><circle cx=\"230\" cy=\"30\" r=\"15\" fill=\"#64748b\"/><text x=\"230\" y=\"35\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">1</text><circle cx=\"230\" cy=\"95\" r=\"15\" fill=\"#64748b\"/><text x=\"230\" y=\"100\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">3</text><circle cx=\"305\" cy=\"60\" r=\"15\" fill=\"#059669\"/><text x=\"305\" y=\"65\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">B</text><line x1=\"45\" y1=\"55\" x2=\"119\" y2=\"33\" stroke=\"#334155\" stroke-width=\"2\"/><line x1=\"45\" y1=\"65\" x2=\"119\" y2=\"92\" stroke=\"#334155\" stroke-width=\"2\"/><line x1=\"151\" y1=\"30\" x2=\"215\" y2=\"30\" stroke=\"#334155\" stroke-width=\"2\"/><line x1=\"151\" y1=\"95\" x2=\"215\" y2=\"95\" stroke=\"#334155\" stroke-width=\"2\"/><line x1=\"148\" y1=\"40\" x2=\"218\" y2=\"85\" stroke=\"#334155\" stroke-width=\"2\"/><line x1=\"245\" y1=\"33\" x2=\"290\" y2=\"55\" stroke=\"#334155\" stroke-width=\"2\"/><line x1=\"245\" y1=\"92\" x2=\"290\" y2=\"65\" stroke=\"#334155\" stroke-width=\"2\"/></svg>",
    "prompt": "請問哪兩座火山同時爆發，會讓迪諾完全無法從 A 點到達 B 點？",
    "options": [
      "A) 火山 1 和 2",
      "B) 火山 3 和 4",
      "C) 火山 2 和 4",
      "D) 火山 1 和 4"
    ],
    "answerIndex": 2,
    "explanation": "正確答案是 C (火山 2 和 4)。火山 2 與 4 構成了 A 到 B 之間的最小點割集 (Vertex Cut)，一旦這兩座火山同時爆發封路，A 與 B 之間的所有連通路徑都會中斷。",
    "csMeaning": "在圖論中，刪除某些節點（如關節點 Articulation Point 或點割集）會使圖斷開成無法連通的子圖，此概念廣泛用於評估網路拓撲的容錯與備援能力。",
    "blankKeyword": "關節點",
    "keywords": [
      "圖論",
      "連通子圖",
      "關節點"
    ]
  },
  {
    "id": "2021-20",
    "year": "2021",
    "title": "20. 七段顯示器 (除錯 Debugging)",
    "category": "二進位與邏輯運算",
    "level": "Cadet/Senior・易",
    "story": "湯姆士發現他的七段顯示器數位時鐘故障了：\n• 設定為 3 時：右側上下兩段正常，但中間三橫線顯示時，下方卻出現左側下段亮起、右側下段熄滅。\n• 設定為 9 時：同樣發現「右下段」與「左下段」的顯示位置左右對調了！",
    "diagram": "<svg width=\"380\" height=\"115\" viewBox=\"0 0 380 115\" style=\"font-family: 'Noto Sans TC', sans-serif;\"><g transform=\"translate(30,15)\"><text x=\"20\" y=\"10\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">正常「3」</text><rect x=\"6\" y=\"16\" width=\"28\" height=\"4\" fill=\"#dc2626\"/><rect x=\"32\" y=\"20\" width=\"4\" height=\"24\" fill=\"#dc2626\"/><rect x=\"6\" y=\"44\" width=\"28\" height=\"4\" fill=\"#dc2626\"/><rect x=\"32\" y=\"48\" width=\"4\" height=\"24\" fill=\"#dc2626\"/><rect x=\"6\" y=\"72\" width=\"28\" height=\"4\" fill=\"#dc2626\"/></g><g transform=\"translate(120,15)\"><text x=\"20\" y=\"10\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#dc2626\">故障「3」</text><rect x=\"6\" y=\"16\" width=\"28\" height=\"4\" fill=\"#dc2626\"/><rect x=\"32\" y=\"20\" width=\"4\" height=\"24\" fill=\"#dc2626\"/><rect x=\"6\" y=\"44\" width=\"28\" height=\"4\" fill=\"#dc2626\"/><rect x=\"4\" y=\"48\" width=\"4\" height=\"24\" fill=\"#dc2626\"/><rect x=\"32\" y=\"48\" width=\"4\" height=\"24\" fill=\"#e2e8f0\"/><rect x=\"6\" y=\"72\" width=\"28\" height=\"4\" fill=\"#dc2626\"/></g><g transform=\"translate(230,15)\"><text x=\"55\" y=\"26\" font-size=\"11\" font-weight=\"bold\" fill=\"#0369a1\">診斷結果：</text><text x=\"55\" y=\"46\" font-size=\"11\" fill=\"#0f172a\">「左下段」與「右下段」</text><text x=\"55\" y=\"64\" font-size=\"11\" fill=\"#0f172a\">訊號線左右對調！</text></g></svg>",
    "prompt": "當湯姆士將這個故障時鐘的數字設為「1」（正常為右側上下兩段亮起）時，時鐘會顯示什麼樣子？",
    "options": [
      "A) 正常顯示右側上下兩段",
      "B) 右上段亮起 ＋ 左下段亮起",
      "C) 左上段亮起 ＋ 右下段亮起",
      "D) 全部七段皆不亮"
    ],
    "answerIndex": 1,
    "explanation": "正確答案是 B (右上段亮起 ＋ 左下段亮起)。由 3 與 9 的測試結果比對可知，該顯示器的「右下段」與「左下段」線路對調了，因此顯示數字 1 時，原本應亮的右上段正常，右下段則改亮在左下段。",
    "csMeaning": "透過設計測試案例（輸入 3 和 9）比對預期輸出與實際輸出的差異，逐步拆解問題定位故障元件的過程，就是軟體工程中的「除錯 (Debugging)」。",
    "blankKeyword": "除錯",
    "keywords": [
      "邏輯推論",
      "布林",
      "除錯"
    ]
  },
  {
    "id": "2021-21",
    "year": "2021",
    "title": "21. 杜鵑找家 (二元搜尋樹 BST)",
    "category": "資料結構",
    "level": "Junior/Senior・易",
    "story": "斑點杜鵑從樹幹底部往上找空鳥巢：\n1. 遇到空鳥巢就直接住進去。\n2. 若鳥巢已被佔用，比較巢中杜鵑頭上的斑點數：若「巢中斑點 > 自己斑點」就往左分支找；若「巢中斑點 <= 自己斑點」就往右分支找。\n五隻杜鵑依序入住，第一隻（4個斑點）住進最底層根節點。",
    "diagram": "<svg width=\"360\" height=\"130\" viewBox=\"0 0 360 130\" style=\"font-family: 'Noto Sans TC', sans-serif;\"><circle cx=\"180\" cy=\"102\" r=\"18\" fill=\"#0284c7\"/><text x=\"180\" y=\"107\" font-size=\"12\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">根:4點</text><line x1=\"165\" y1=\"88\" x2=\"115\" y2=\"62\" stroke=\"#334155\" stroke-width=\"2\"/><line x1=\"195\" y1=\"88\" x2=\"245\" y2=\"62\" stroke=\"#334155\" stroke-width=\"2\"/><circle cx=\"105\" cy=\"54\" r=\"16\" fill=\"#059669\"/><text x=\"105\" y=\"59\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">左:2點</text><circle cx=\"255\" cy=\"54\" r=\"16\" fill=\"#f1f5f9\" stroke=\"#94a3b8\" stroke-dasharray=\"3 2\"/><text x=\"255\" y=\"58\" font-size=\"10\" fill=\"#64748b\" text-anchor=\"middle\">空巢</text><line x1=\"93\" y1=\"42\" x2=\"62\" y2=\"22\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"117\" y1=\"42\" x2=\"148\" y2=\"22\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><circle cx=\"55\" cy=\"18\" r=\"13\" fill=\"#f1f5f9\" stroke=\"#94a3b8\"/><circle cx=\"155\" cy=\"18\" r=\"14\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"155\" y=\"22\" font-size=\"11\" fill=\"#b45309\" text-anchor=\"middle\" font-weight=\"bold\">3點?</text></svg>",
    "prompt": "第二隻杜鵑有 2 個斑點，第三隻杜鵑有 3 個斑點，請問第三隻杜鵑會沿著什麼路徑找到空鳥巢？",
    "options": [
      "A) 根(4) → 往右",
      "B) 根(4) → 往左(2) → 往左",
      "C) 根(4) → 往左(2) → 往右",
      "D) 直接住進根節點"
    ],
    "answerIndex": 2,
    "explanation": "正確答案是 C (根(4) → 往左(2) → 往右)。第二隻（2點）比 4 小故往左住進左子巢；第三隻（3點）比 4 小先往左遇到 2，再因 3 > 2 往右住進空巢。",
    "csMeaning": "左子樹小於根節點、右子樹大於根節點的階層結構稱為「二元搜尋樹 (Binary Search Tree, BST)」，能讓動態資料的新增與搜尋大幅加速。",
    "blankKeyword": "二元搜尋樹",
    "keywords": [
      "二元搜尋樹",
      "樹狀結構",
      "快速搜尋"
    ]
  },
  {
    "id": "2022-01",
    "year": "2022",
    "title": "1. 樹林照片 (360度環景模式辨識)",
    "category": "演算法與排序",
    "level": "全組別・易",
    "story": "樹林中有 8 棵圍成一圈、外貌各異的樹木（依順時針編號 1 到 8），小海狸站在圓心拍了一張 360 度環景照片。幾天後有 2 棵樹被砍倒了，小海狸在原地又拍了一張環景照。",
    "diagram": "<svg width=\"390\" height=\"110\" viewBox=\"0 0 390 110\" style=\"font-family: 'JetBrains Mono', sans-serif;\"><text x=\"10\" y=\"18\" font-size=\"11\" font-weight=\"bold\" fill=\"#0369a1\">原始 360° 環景樹木循環序列（1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 1）：</text><g transform=\"translate(14,30)\"><rect x=\"0\" y=\"0\" width=\"38\" height=\"32\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#059669\"/><text x=\"19\" y=\"21\" text-anchor=\"middle\" font-weight=\"bold\">🌲1</text><rect x=\"46\" y=\"0\" width=\"38\" height=\"32\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#059669\"/><text x=\"65\" y=\"21\" text-anchor=\"middle\" font-weight=\"bold\">🌳2</text><rect x=\"92\" y=\"0\" width=\"38\" height=\"32\" rx=\"6\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-dasharray=\"3 2\"/><text x=\"111\" y=\"21\" text-anchor=\"middle\" fill=\"#dc2626\" font-weight=\"bold\">✂️3</text><rect x=\"138\" y=\"0\" width=\"38\" height=\"32\" rx=\"6\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-dasharray=\"3 2\"/><text x=\"157\" y=\"21\" text-anchor=\"middle\" fill=\"#dc2626\" font-weight=\"bold\">✂️4</text><rect x=\"184\" y=\"0\" width=\"38\" height=\"32\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#059669\"/><text x=\"203\" y=\"21\" text-anchor=\"middle\" font-weight=\"bold\">🌴5</text><rect x=\"230\" y=\"0\" width=\"38\" height=\"32\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#059669\"/><text x=\"249\" y=\"21\" text-anchor=\"middle\" font-weight=\"bold\">🌵6</text><rect x=\"276\" y=\"0\" width=\"38\" height=\"32\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#059669\"/><text x=\"295\" y=\"21\" text-anchor=\"middle\" font-weight=\"bold\">🌲7</text><rect x=\"322\" y=\"0\" width=\"38\" height=\"32\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#059669\"/><text x=\"341\" y=\"21\" text-anchor=\"middle\" font-weight=\"bold\">🌳8</text></g><text x=\"195\" y=\"88\" font-size=\"11\" text-anchor=\"middle\" fill=\"#475569\">砍掉 2 棵樹後，剩餘 6 棵樹的相對循環順序必須保持不變！</text></svg>",
    "prompt": "下列哪一種樹木編號順序，可能是小海狸第二次拍到的環景照片？",
    "options": [
      "A) 3 → 5 → 6 → 7 → 8 → 2（缺4且多出新樹）",
      "B) 4 → 5 → 7 → 8 → 6 → 2（6號樹跑到8與2之間）",
      "C) 7 → 8 → 1 → 2 → 5 → 6（僅缺少相鄰的3與4號樹）",
      "D) 3 → 5 → 6 → 2 → 7 → 8（相對順序錯亂）"
    ],
    "answerIndex": 2,
    "explanation": "正確答案是 C。環景照片雖然起始角度可能不同，但樹木的相對循環順序不會改變，且只會少掉被砍倒的 2 棵樹（3 與 4 號），其餘樹木順序 7→8→1→2→5→6 完全一致。",
    "csMeaning": "從已知特徵序列中比對局部樣式、排除不符合前後約束條件的錯誤結果，正是資訊科學中的「模式辨識 (Pattern Recognition)」與邏輯推理。",
    "blankKeyword": "模式辨識",
    "keywords": [
      "模式辨識",
      "邏輯推理",
      "除錯"
    ]
  },
  {
    "id": "2022-04",
    "year": "2022",
    "title": "4. 連接海島 (最小生成樹 MST)",
    "category": "圖論與網路",
    "level": "Junior/Senior・易",
    "story": "海狸國有 A, B, C, D, E, F 六座島，島與島之間規劃了多座不同造價的橋樑：A-C(6)、B-E(7)、C-E(8)、A-E(9)、D-E(10)、A-B(11)、B-D(12)、D-F(13)、E-F(14)。海狸國想用最少總成本讓六座島全部互通。",
    "diagram": "<svg width=\"380\" height=\"125\" viewBox=\"0 0 380 125\" style=\"font-family: 'JetBrains Mono', sans-serif;\"><circle cx=\"40\" cy=\"30\" r=\"14\" fill=\"#0284c7\"/><text x=\"40\" y=\"35\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">A</text><circle cx=\"40\" cy=\"95\" r=\"14\" fill=\"#0284c7\"/><text x=\"40\" y=\"100\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">C</text><circle cx=\"165\" cy=\"30\" r=\"14\" fill=\"#0284c7\"/><text x=\"165\" y=\"35\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">B</text><circle cx=\"165\" cy=\"95\" r=\"14\" fill=\"#0284c7\"/><text x=\"165\" y=\"100\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">E</text><circle cx=\"285\" cy=\"30\" r=\"14\" fill=\"#0284c7\"/><text x=\"285\" y=\"35\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">D</text><circle cx=\"345\" cy=\"95\" r=\"14\" fill=\"#0284c7\"/><text x=\"345\" y=\"100\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">F</text><line x1=\"40\" y1=\"44\" x2=\"40\" y2=\"81\" stroke=\"#059669\" stroke-width=\"3\"/><text x=\"24\" y=\"66\" font-size=\"11\" fill=\"#059669\" font-weight=\"bold\">6</text><line x1=\"54\" y1=\"95\" x2=\"151\" y2=\"95\" stroke=\"#059669\" stroke-width=\"3\"/><text x=\"102\" y=\"110\" font-size=\"11\" fill=\"#059669\" font-weight=\"bold\">8</text><line x1=\"165\" y1=\"44\" x2=\"165\" y2=\"81\" stroke=\"#059669\" stroke-width=\"3\"/><text x=\"150\" y=\"66\" font-size=\"11\" fill=\"#059669\" font-weight=\"bold\">7</text><line x1=\"178\" y1=\"86\" x2=\"272\" y2=\"39\" stroke=\"#059669\" stroke-width=\"3\"/><text x=\"220\" y=\"56\" font-size=\"11\" fill=\"#059669\" font-weight=\"bold\">10</text><line x1=\"296\" y1=\"40\" x2=\"335\" y2=\"84\" stroke=\"#059669\" stroke-width=\"3\"/><text x=\"326\" y=\"60\" font-size=\"11\" fill=\"#059669\" font-weight=\"bold\">13</text><line x1=\"54\" y1=\"30\" x2=\"151\" y2=\"30\" stroke=\"#cbd5e1\" stroke-dasharray=\"3 2\"/><text x=\"102\" y=\"23\" font-size=\"10\" fill=\"#64748b\">11</text><line x1=\"179\" y1=\"30\" x2=\"271\" y2=\"30\" stroke=\"#cbd5e1\" stroke-dasharray=\"3 2\"/><text x=\"225\" y=\"23\" font-size=\"10\" fill=\"#64748b\">12</text><line x1=\"179\" y1=\"95\" x2=\"331\" y2=\"95\" stroke=\"#cbd5e1\" stroke-dasharray=\"3 2\"/><text x=\"255\" y=\"110\" font-size=\"10\" fill=\"#64748b\">14</text></svg>",
    "prompt": "請問建橋連接六座海島的最少總成本是多少？",
    "options": [
      "A) 42",
      "B) 44",
      "C) 46",
      "D) 50"
    ],
    "answerIndex": 1,
    "explanation": "正確答案是 B (44)。使用普林演算法 (Prim's Algorithm) 或克魯斯卡爾演算法 (Kruskal's Algorithm)，依序挑選不形成迴圈的最低成本橋樑：A-C(6) + B-E(7) + C-E(8) + D-E(10) + D-F(13) = 44。",
    "csMeaning": "在加權無向圖中用總權重最小的邊連接所有頂點（且不形成循環）的結構稱為「最小生成樹 (Minimum Spanning Tree, MST)」，常用於電信、供水與交通路網規劃。",
    "blankKeyword": "最小生成樹",
    "keywords": [
      "最小生成樹",
      "普林演算法",
      "圖論"
    ]
  },
  {
    "id": "2022-31",
    "year": "2022",
    "title": "31. 奧赫里德珍珠 (佇列 FIFO 模擬)",
    "category": "資料結構",
    "level": "Senior・易 / Junior・中",
    "story": "小莫和小維各有兩串不同顏色的珍珠項鍊，每次迭代：\n1. 兩人各從自己項鍊「右側」取出一顆珍珠。\n2. 若珍珠是黃色或紅色，就加到「對方」項鍊的「左側」；若是其他顏色，則加到「自己」項鍊的「左側」。\n3. 直到兩人都剛好給了對方 3 顆珍珠為止。",
    "diagram": "<svg width=\"390\" height=\"105\" viewBox=\"0 0 390 105\" style=\"font-family: 'Noto Sans TC', sans-serif;\"><text x=\"15\" y=\"20\" font-size=\"12\" font-weight=\"bold\" fill=\"#0369a1\">佇列 Queue 雙端進出方向示意：</text><path d=\"M55,32 Q35,55 55,78\" fill=\"none\" stroke=\"#059669\" stroke-width=\"2.5\"/><text x=\"15\" y=\"58\" font-size=\"11\" fill=\"#059669\" font-weight=\"bold\">左側加入</text><rect x=\"75\" y=\"42\" width=\"215\" height=\"26\" rx=\"13\" fill=\"#f8fafc\" stroke=\"#94a3b8\"/><circle cx=\"105\" cy=\"55\" r=\"9\" fill=\"#3b82f6\"/><circle cx=\"140\" cy=\"55\" r=\"9\" fill=\"#10b981\"/><circle cx=\"175\" cy=\"55\" r=\"9\" fill=\"#f59e0b\"/><circle cx=\"210\" cy=\"55\" r=\"9\" fill=\"#ef4444\"/><circle cx=\"245\" cy=\"55\" r=\"9\" fill=\"#f59e0b\"/><path d=\"M300,55 L335,55\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><polygon points=\"335,55 327,51 327,59\" fill=\"#dc2626\"/><text x=\"342\" y=\"58\" font-size=\"11\" fill=\"#dc2626\" font-weight=\"bold\">右側取出</text></svg>",
    "prompt": "這種「資料只能從尾端（右側）取出、並從前端（左側）加入」的單向流動操作，最符合哪一種資料結構？",
    "options": [
      "A) 佇列 (Queue)",
      "B) 堆疊 (Stack)",
      "C) 二元搜尋樹 (BST)",
      "D) 雜湊表 (Hash Table)"
    ],
    "answerIndex": 0,
    "explanation": "正確答案是 A (佇列 Queue)。珠子從右側取出（dequeue）、從左側加入（enqueue），遵循先進先出 (FIFO, First In First Out) 的有序序列特性。",
    "csMeaning": "「佇列 (Queue)」是一種先進先出 (FIFO) 的抽象資料型態，在印表機工作排程、網路封包緩衝區與排隊系統中極為常見。",
    "blankKeyword": "佇列",
    "keywords": [
      "佇列",
      "先進先出",
      "FIFO"
    ]
  },
  {
    "id": "2023-01",
    "year": "2023",
    "title": "1. 壞掉的電子鐘 (七段 LED 推論)",
    "category": "二進位與邏輯運算",
    "level": "Cadet/Junior/Senior・易",
    "story": "小狸的電子鐘在顯示分鐘的「個位數字」時有一條 LED 故障無法亮起。從 1:11 到 1:13 這三分鐘裡，個位數 1、2、3 都正常顯示（這三個數字共點亮了右上、右下、上橫、中橫、下橫、左下這 6 條 LED）。",
    "diagram": "<svg width=\"390\" height=\"115\" viewBox=\"0 0 390 115\" style=\"font-family: 'Noto Sans TC', sans-serif;\"><g transform=\"translate(20,15)\"><text x=\"20\" y=\"10\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">1:11 (亮2條)</text><rect x=\"30\" y=\"20\" width=\"4\" height=\"22\" fill=\"#059669\"/><rect x=\"30\" y=\"46\" width=\"4\" height=\"22\" fill=\"#059669\"/></g><g transform=\"translate(105,15)\"><text x=\"20\" y=\"10\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">1:12 (亮5條)</text><rect x=\"6\" y=\"16\" width=\"26\" height=\"4\" fill=\"#059669\"/><rect x=\"30\" y=\"20\" width=\"4\" height=\"22\" fill=\"#059669\"/><rect x=\"6\" y=\"42\" width=\"26\" height=\"4\" fill=\"#059669\"/><rect x=\"4\" y=\"46\" width=\"4\" height=\"22\" fill=\"#059669\"/><rect x=\"6\" y=\"68\" width=\"26\" height=\"4\" fill=\"#059669\"/></g><g transform=\"translate(190,15)\"><text x=\"20\" y=\"10\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">1:13 (亮5條)</text><rect x=\"6\" y=\"16\" width=\"26\" height=\"4\" fill=\"#059669\"/><rect x=\"30\" y=\"20\" width=\"4\" height=\"22\" fill=\"#059669\"/><rect x=\"6\" y=\"42\" width=\"26\" height=\"4\" fill=\"#059669\"/><rect x=\"30\" y=\"46\" width=\"4\" height=\"22\" fill=\"#059669\"/><rect x=\"6\" y=\"68\" width=\"26\" height=\"4\" fill=\"#059669\"/></g><g transform=\"translate(285,15)\"><text x=\"20\" y=\"10\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#dc2626\">1:14 (?)</text><rect x=\"4\" y=\"20\" width=\"4\" height=\"22\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-dasharray=\"2 2\"/><rect x=\"30\" y=\"20\" width=\"4\" height=\"22\" fill=\"#059669\"/><rect x=\"6\" y=\"42\" width=\"26\" height=\"4\" fill=\"#059669\"/><rect x=\"30\" y=\"46\" width=\"4\" height=\"22\" fill=\"#059669\"/></g></svg>",
    "prompt": "請問當時間來到「1 點 14 分」時，分鐘個位數「4」缺少哪一條 LED？",
    "options": [
      "A) 右上段熄滅",
      "B) 左上段熄滅（顯示為倒 L 與一豎）",
      "C) 中間橫槓熄滅",
      "D) 右下段熄滅"
    ],
    "answerIndex": 1,
    "explanation": "正確答案是 B (左上段熄滅)。數字 1、2、3 已經驗證其餘 6 條 LED 都能正常發光，因此唯一沒亮過且故障的必定是「左上段 LED」，顯示 4 時左上角那一豎會消失。",
    "csMeaning": "透過已知正常運作的狀態排除正常元件，進而鎖定唯一異常故障點的「邏輯推論 (Logical Inference)」與「除錯 (Debugging)」技巧。",
    "blankKeyword": "邏輯推論",
    "keywords": [
      "邏輯推論",
      "除錯",
      "七段顯示器"
    ]
  },
  {
    "id": "2023-28",
    "year": "2023",
    "title": "28. 火車卸貨 (逆序數 Inversion)",
    "category": "演算法與排序",
    "level": "Junior・易 / Cadet・中",
    "story": "卸貨區有環狀軌道和一台固定起重機，規定必須依照貨櫃編號「由小到大（1 → 2 → 3 → 4）」依序卸貨。如果較大編號的貨櫃排在較小編號前面，火車就必須跳過它並多繞一圈。\n現在火車車廂貨櫃順序（由車頭到車尾）為：4, 1, 3, 2。",
    "diagram": "<svg width=\"390\" height=\"110\" viewBox=\"0 0 390 110\" style=\"font-family: 'Noto Sans TC', sans-serif;\"><text x=\"15\" y=\"18\" font-size=\"12\" font-weight=\"bold\" fill=\"#0369a1\">環狀軌道卸貨順序（須依 1 → 2 → 3 → 4 卸下）：</text><rect x=\"20\" y=\"45\" width=\"44\" height=\"32\" rx=\"5\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"42\" y=\"66\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\">4</text><rect x=\"74\" y=\"45\" width=\"44\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"96\" y=\"66\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\">1</text><rect x=\"128\" y=\"45\" width=\"44\" height=\"32\" rx=\"5\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"150\" y=\"66\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\">3</text><rect x=\"182\" y=\"45\" width=\"44\" height=\"32\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"204\" y=\"66\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\">2</text><rect x=\"238\" y=\"42\" width=\"54\" height=\"36\" rx=\"8\" fill=\"#0284c7\"/><text x=\"265\" y=\"64\" font-size=\"12\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">🚂 車頭 →</text><text x=\"195\" y=\"98\" font-size=\"11\" text-anchor=\"middle\" fill=\"#dc2626\" font-weight=\"bold\">第1圈僅能卸下 1 與 2，跳過的 3 與 4 需多繞幾圈？</text></svg>",
    "prompt": "請問這列火車最快在行駛「第幾圈」時，起重機能卸下所有貨櫃？",
    "options": [
      "A) 第 2 圈",
      "B) 第 3 圈",
      "C) 第 4 圈",
      "D) 第 5 圈"
    ],
    "answerIndex": 1,
    "explanation": "正確答案是 B (第 3 圈)。\n• 第 1 圈：跳過 4，卸下 1，跳過 3，卸下 2。\n• 第 2 圈：跳過 4，卸下 3。\n• 第 3 圈：卸下 4。\n規律：只要數字 k+1 出現在 k 的左側（如 3 在 2 左側、4 在 3 左側），就必須多繞 1 圈（1 + 2 = 3 圈）。",
    "csMeaning": "當序列中較大的數值出現在較小數值之前，稱為「逆序 (Inversion)」。逆序數的多寡直接決定了氣泡排序與插入排序所需執行的交換次數。",
    "blankKeyword": "逆序",
    "keywords": [
      "排序",
      "逆序數",
      "氣泡排序"
    ]
  },
  {
    "id": "2023-46",
    "year": "2023",
    "title": "46. 生命遊戲 (Conway's Game of Life)",
    "category": "狀態機與賽局",
    "level": "Senior・易 / Junior・中",
    "story": "花園方格中，有花（活細胞）與白色空地（死細胞）依周圍 8 格鄰居數量演化：\n1. 有花格周圍 < 2 朵或 > 3 朵花 → 隔天變白色（孤單或擁擠死亡）。\n2. 有花格周圍有 2 或 3 朵花 → 隔天保持有花（存活）。\n3. 白色格周圍恰好有 3 朵花 → 隔天長出花（繁殖）。",
    "diagram": "<svg width=\"360\" height=\"120\" viewBox=\"0 0 360 120\" style=\"font-family: 'Noto Sans TC', sans-serif;\"><text x=\"65\" y=\"18\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">第一天（水平 3 朵）</text><g transform=\"translate(20,26)\"><rect x=\"0\" y=\"0\" width=\"28\" height=\"28\" fill=\"#fff\" stroke=\"#cbd5e1\"/><rect x=\"28\" y=\"0\" width=\"28\" height=\"28\" fill=\"#fff\" stroke=\"#cbd5e1\"/><rect x=\"56\" y=\"0\" width=\"28\" height=\"28\" fill=\"#fff\" stroke=\"#cbd5e1\"/><rect x=\"0\" y=\"28\" width=\"28\" height=\"28\" fill=\"#f59e0b\" stroke=\"#b45309\"/><text x=\"14\" y=\"47\" font-size=\"13\" text-anchor=\"middle\">🌸</text><rect x=\"28\" y=\"28\" width=\"28\" height=\"28\" fill=\"#f59e0b\" stroke=\"#b45309\"/><text x=\"42\" y=\"47\" font-size=\"13\" text-anchor=\"middle\">🌸</text><rect x=\"56\" y=\"28\" width=\"28\" height=\"28\" fill=\"#f59e0b\" stroke=\"#b45309\"/><text x=\"70\" y=\"47\" font-size=\"13\" text-anchor=\"middle\">🌸</text><rect x=\"0\" y=\"56\" width=\"28\" height=\"28\" fill=\"#fff\" stroke=\"#cbd5e1\"/><rect x=\"28\" y=\"56\" width=\"28\" height=\"28\" fill=\"#fff\" stroke=\"#cbd5e1\"/><rect x=\"56\" y=\"56\" width=\"28\" height=\"28\" fill=\"#fff\" stroke=\"#cbd5e1\"/></g><text x=\"155\" y=\"72\" font-size=\"18\" font-weight=\"bold\" fill=\"#0284c7\">→ 演化 →</text><text x=\"275\" y=\"18\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#059669\">第二天（？）</text><g transform=\"translate(230,26)\"><rect x=\"0\" y=\"0\" width=\"84\" height=\"84\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-dasharray=\"4 3\"/><text x=\"42\" y=\"47\" font-size=\"14\" text-anchor=\"middle\" fill=\"#64748b\" font-weight=\"bold\">3 × 3 網格</text></g></svg>",
    "prompt": "若第一天有一排水平連續 3 格有花（中間格有 2 個鄰居，兩端各有 1 個鄰居，上下方中間白格各有 3 個鄰居），第二天會變成什麼形狀？",
    "options": [
      "A) 全部消失變成 0 格",
      "B) 變成垂直連續 3 格有花（閃爍子）",
      "C) 擴張成 3×3 實心方塊",
      "D) 維持水平 3 格完全不變"
    ],
    "answerIndex": 1,
    "explanation": "正確答案是 B (變成垂直連續 3 格)。左右兩端花朵因只有 1 個鄰居而變白；中間花朵有 2 個鄰居而存活；正上方與正下方白格各有 3 個鄰居而長出花，形成經典的「閃爍子 (Blinker)」週期震盪。",
    "csMeaning": "英國數學家康威提出的「生命遊戲 (Conway's Game of Life)」是一種零玩家細胞自動機，展現了簡單的局部狀態轉移規則如何演化出複雜的動態系統。",
    "blankKeyword": "有限狀態機",
    "keywords": [
      "康威生命遊戲",
      "有限狀態機",
      "細胞自動機"
    ]
  },
  {
    "id": "2024-02",
    "year": "2024",
    "title": "2. 卡片數值 (二進位位元拆解)",
    "category": "二進位與邏輯運算",
    "level": "Senior・中 / Cadet・難",
    "story": "五種卡片 A, B, C, D, E 背面分別代表 1, 2, 4, 8, 16。三位同學用最少張數湊出自己的年齡：\n• 小天 17 歲，拿了 2 張卡片，其中一張是 C。\n• 哈利 15 歲，是唯一拿 A 卡片的人，且 A 是他數字最大的卡片，他也拿了 C。\n• 小雅 18 歲，拿了 B 卡片，另一張和哈利相同且不是 E。",
    "diagram": "<svg width=\"390\" height=\"110\" viewBox=\"0 0 390 110\" style=\"font-family: 'JetBrains Mono', sans-serif;\"><text x=\"15\" y=\"18\" font-size=\"11\" font-weight=\"bold\" fill=\"#0369a1\">二進位卡片權重（1, 2, 4, 8, 16）對應年齡拆解：</text><g transform=\"translate(15,28)\"><rect x=\"0\" y=\"0\" width=\"66\" height=\"44\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"33\" y=\"18\" font-size=\"12\" text-anchor=\"middle\" font-weight=\"bold\">2⁰ = 1</text><text x=\"33\" y=\"36\" font-size=\"11\" text-anchor=\"middle\" fill=\"#b45309\">卡片 ?</text><rect x=\"74\" y=\"0\" width=\"66\" height=\"44\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"107\" y=\"18\" font-size=\"12\" text-anchor=\"middle\" font-weight=\"bold\">2¹ = 2</text><text x=\"107\" y=\"36\" font-size=\"11\" text-anchor=\"middle\" fill=\"#b45309\">卡片 ?</text><rect x=\"148\" y=\"0\" width=\"66\" height=\"44\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"181\" y=\"18\" font-size=\"12\" text-anchor=\"middle\" font-weight=\"bold\">2² = 4</text><text x=\"181\" y=\"36\" font-size=\"11\" text-anchor=\"middle\" fill=\"#b45309\">卡片 ?</text><rect x=\"222\" y=\"0\" width=\"66\" height=\"44\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"255\" y=\"18\" font-size=\"12\" text-anchor=\"middle\" font-weight=\"bold\">2³ = 8</text><text x=\"255\" y=\"36\" font-size=\"11\" text-anchor=\"middle\" fill=\"#b45309\">卡片 ?</text><rect x=\"296\" y=\"0\" width=\"68\" height=\"44\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"330\" y=\"18\" font-size=\"12\" text-anchor=\"middle\" font-weight=\"bold\">2⁴ = 16</text><text x=\"330\" y=\"36\" font-size=\"11\" text-anchor=\"middle\" fill=\"#b45309\">卡片 ?</text></g><text x=\"195\" y=\"94\" font-size=\"11\" text-anchor=\"middle\" fill=\"#475569\">17 = 16+1 ｜ 15 = 8+4+2+1 ｜ 18 = 16+2</text></svg>",
    "prompt": "請問 A, B, C, D, E 五種卡片由小到大（1, 2, 4, 8, 16）的排列順序為何？",
    "options": [
      "A) CDEAB",
      "B) CEABD",
      "C) EDCBA",
      "D) CDBAE"
    ],
    "answerIndex": 0,
    "explanation": "正確答案是 A (CDEAB)。\n• 17 = 16 + 1，15 = 8 + 4 + 2 + 1，兩人交集只有 1，故 C = 1、B = 16。\n• 哈利獨有 8 和 4 且 A 最大，故 A = 8。\n• 18 = 16 + 2，小雅與哈利共有 2 且不是 E，故 D = 2、E = 4。\n由小到大為 C(1), D(2), E(4), A(8), B(16)。",
    "csMeaning": "任何正整數都能唯一拆解為 2 的次方之和（1, 2, 4, 8, 16），這正是電腦內部儲存與運算所有資料的「二進位法 (Binary System)」核心原理。",
    "blankKeyword": "二進位法",
    "keywords": [
      "二進位法",
      "位元權重",
      "邏輯推理"
    ]
  },
  {
    "id": "2024-05",
    "year": "2024",
    "title": "5. 魔術師 (函數嵌套與遞迴)",
    "category": "演算法與排序",
    "level": "Cadet/Junior・易",
    "story": "海狸魔術師每點一次魔法棒，水果就會依固定規則變身：蘋果 → 梨 → 香蕉 → 橘子 → 草莓 → 蘋果（5 種水果循環）。粉絲用嵌套括號 f(f(f(f(f(蘋果))))) 記錄連續施展 5 次魔法棒的過程。",
    "diagram": "<svg width=\"390\" height=\"95\" viewBox=\"0 0 390 95\" style=\"font-family: 'Noto Sans TC', sans-serif;\"><text x=\"15\" y=\"18\" font-size=\"11\" font-weight=\"bold\" fill=\"#0369a1\">單次魔法棒變換函數 f(x) 循環圖（週期 = 5）：</text><g transform=\"translate(15,32)\"><rect x=\"0\" y=\"0\" width=\"58\" height=\"30\" rx=\"8\" fill=\"#fee2e2\" stroke=\"#dc2626\"/><text x=\"29\" y=\"20\" font-size=\"12\" text-anchor=\"middle\" font-weight=\"bold\">🍎蘋果</text><text x=\"66\" y=\"20\" font-size=\"13\" font-weight=\"bold\">→</text><rect x=\"80\" y=\"0\" width=\"52\" height=\"30\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"106\" y=\"20\" font-size=\"12\" text-anchor=\"middle\" font-weight=\"bold\">🍐梨</text><text x=\"140\" y=\"20\" font-size=\"13\" font-weight=\"bold\">→</text><rect x=\"154\" y=\"0\" width=\"58\" height=\"30\" rx=\"8\" fill=\"#fef9c3\" stroke=\"#ca8a04\"/><text x=\"183\" y=\"20\" font-size=\"12\" text-anchor=\"middle\" font-weight=\"bold\">🍌香蕉</text><text x=\"220\" y=\"20\" font-size=\"13\" font-weight=\"bold\">→</text><rect x=\"234\" y=\"0\" width=\"58\" height=\"30\" rx=\"8\" fill=\"#ffedd5\" stroke=\"#ea580c\"/><text x=\"263\" y=\"20\" font-size=\"12\" text-anchor=\"middle\" font-weight=\"bold\">🍊橘子</text><text x=\"300\" y=\"20\" font-size=\"13\" font-weight=\"bold\">→</text><rect x=\"314\" y=\"0\" width=\"58\" height=\"30\" rx=\"8\" fill=\"#fce7f3\" stroke=\"#db2777\"/><text x=\"343\" y=\"20\" font-size=\"12\" text-anchor=\"middle\" font-weight=\"bold\">🍓草莓</text></g><path d=\"M343,62 Q195,88 44,62\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"1.8\" stroke-dasharray=\"4 2\"/><text x=\"195\" y=\"84\" font-size=\"10\" text-anchor=\"middle\" fill=\"#0284c7\" font-weight=\"bold\">第 5 次施法回到起點</text></svg>",
    "prompt": "從「蘋果」開始連續執行 5 次魔法棒變換函數後，最後會變出哪一種水果？",
    "options": [
      "A) 蘋果",
      "B) 梨",
      "C) 香蕉",
      "D) 草莓"
    ],
    "answerIndex": 0,
    "explanation": "正確答案是 A (蘋果)。第 1 次變梨、第 2 次變香蕉、第 3 次變橘子、第 4 次變草莓、第 5 次正好循環回到蘋果。",
    "csMeaning": "在程式設計中，「函數 (Function)」接收輸入並產生輸出，而將函數輸出反覆作為下一次輸入或呼叫自身的結構，正是「巢狀呼叫」與「遞迴 (Recursion)」的基礎。",
    "blankKeyword": "遞迴",
    "keywords": [
      "函數",
      "遞迴",
      "模運算循環"
    ]
  },
  {
    "id": "2024-45",
    "year": "2024",
    "title": "45. 時間會告訴你 (時間分析攻擊)",
    "category": "密碼學與資安",
    "level": "Junior/Senior・中",
    "story": "保險箱密碼鎖會逐一比對輸入的每個字母，每檢查一個字母需要 1 秒；一旦遇到錯誤字母，警報會立即響起。\n例如輸入前兩個字母正確、第三個錯誤，警報會在第 3 秒響起（表示前 2 個字母完全正確！）。海狸透過記錄不同猜測的警報秒數，逐步還原出 9 碼密碼 BEAVERDAM。",
    "diagram": "<svg width=\"390\" height=\"105\" viewBox=\"0 0 390 105\" style=\"font-family: 'JetBrains Mono', sans-serif;\"><text x=\"15\" y=\"18\" font-size=\"11\" font-weight=\"bold\" fill=\"#0369a1\">逐字比對時間差洩漏密碼資訊（每字耗時 1 秒）：</text><rect x=\"20\" y=\"30\" width=\"44\" height=\"32\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"42\" y=\"51\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#065f46\">B ✓</text><rect x=\"74\" y=\"30\" width=\"44\" height=\"32\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"96\" y=\"51\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#065f46\">E ✓</text><rect x=\"128\" y=\"30\" width=\"44\" height=\"32\" rx=\"6\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"150\" y=\"51\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#991b1b\">X ✗</text><text x=\"192\" y=\"51\" font-size=\"12\" fill=\"#dc2626\" font-weight=\"bold\">🚨 第 3 秒響起警報！</text><text x=\"195\" y=\"88\" font-size=\"11\" text-anchor=\"middle\" fill=\"#475569\">結論：前 2 碼「BE」確定正確，僅需繼續猜第 3 碼！</text></svg>",
    "prompt": "這種「不直接暴力破解，而是透過測量系統反應時間長短來反推機密密碼」的資安技術稱為什麼？",
    "options": [
      "A) 時間分析攻擊 (Timing Attack / 旁路攻擊)",
      "B) 游程編碼壓縮 (Run-Length Encoding)",
      "C) 最小生成樹 (Minimum Spanning Tree)",
      "D) 廣度優先搜尋 (BFS)"
    ],
    "answerIndex": 0,
    "explanation": "正確答案是 A (時間分析攻擊 Timing Attack)。原本 9 位英文字母有 26⁹（約 5.4 兆）種組合，但利用逐字比對的時間差異，最多只需 26 × 9 = 234 次嘗試就能破解！",
    "csMeaning": "在資訊安全領域，利用系統運作時洩漏的時間、功耗或電磁波等間接線索來竊取機密的手法稱為「旁路攻擊 (Side-Channel Attack)」，其中透過執行時間推算密碼即為「時間分析攻擊 (Timing Attack)」。",
    "blankKeyword": "旁路攻擊",
    "keywords": [
      "資訊安全",
      "旁路攻擊",
      "時間分析攻擊"
    ]
  },
  {
    "id": "2025-01",
    "year": "2025",
    "title": "1. 圓形餐桌 (條件約束邏輯推論)",
    "category": "二進位與邏輯運算",
    "level": "Junior/Senior・易",
    "story": "四隻海狸 A、B、C、D 圍坐圓桌，分別點了鬆餅、烤雞腿、煎蛋、紅蘿蔔：\n• B 坐在 D 的左邊。\n• 坐在 C 右邊的海狸點了烤雞腿。\n• 海狸 A 點的是紅蘿蔔。\n• 坐在 A 右邊的海狸點了鬆餅。",
    "diagram": "<svg width=\"360\" height=\"145\" viewBox=\"0 0 360 145\" style=\"font-family: 'Noto Sans TC', sans-serif;\"><circle cx=\"135\" cy=\"72\" r=\"36\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2.5\"/><text x=\"135\" y=\"76\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#92400e\">圓桌俯視</text><circle cx=\"135\" cy=\"124\" r=\"15\" fill=\"#0284c7\"/><text x=\"135\" y=\"129\" font-size=\"12\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">D</text><circle cx=\"78\" cy=\"72\" r=\"15\" fill=\"#059669\"/><text x=\"78\" y=\"77\" font-size=\"12\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">B</text><circle cx=\"135\" cy=\"20\" r=\"15\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-dasharray=\"3 2\"/><text x=\"135\" y=\"25\" font-size=\"12\" fill=\"#0f172a\" text-anchor=\"middle\" font-weight=\"bold\">?</text><circle cx=\"192\" cy=\"72\" r=\"15\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-dasharray=\"3 2\"/><text x=\"192\" y=\"77\" font-size=\"12\" fill=\"#0f172a\" text-anchor=\"middle\" font-weight=\"bold\">?</text><text x=\"230\" y=\"55\" font-size=\"11\" fill=\"#0f172a\" font-weight=\"bold\">• A 點紅蘿蔔🥕</text><text x=\"230\" y=\"76\" font-size=\"11\" fill=\"#0f172a\" font-weight=\"bold\">• C 右邊點烤雞腿🍗</text><text x=\"230\" y=\"97\" font-size=\"11\" fill=\"#0f172a\" font-weight=\"bold\">• A 右邊點鬆餅🥞</text></svg>",
    "prompt": "請問誰坐在 D 的對面？牠點了哪一道餐點？",
    "options": [
      "A) 海狸 A，點紅蘿蔔",
      "B) 海狸 B，點煎蛋",
      "C) 海狸 C，點鬆餅",
      "D) 海狸 C，點烤雞腿"
    ],
    "answerIndex": 2,
    "explanation": "正確答案是 C (海狸 C，點鬆餅)。固定 D 在下方，B 在左側；若 A 在對面（上方），則 C 在右側，此時 C 右邊是 A，A 必須點烤雞腿，與「A 點紅蘿蔔」矛盾！故對面必為 C，A 在右側，A 的右邊是 C，因此 C 點鬆餅。",
    "csMeaning": "在多項限制條件並存時，透過「假設 → 驗證是否矛盾 → 排除不可能分支」逐步縮小解空間，是人工智慧與邏輯程式設計中「條件約束滿足 (CSP)」的核心推理方法。",
    "blankKeyword": "邏輯推論",
    "keywords": [
      "邏輯推論",
      "條件約束",
      "反證法"
    ]
  },
  {
    "id": "2025-05",
    "year": "2025",
    "title": "5. 動態滑水道 (狀態翻轉追蹤)",
    "category": "狀態機與賽局",
    "level": "Senior・易 / Cadet・中",
    "story": "海狸遊樂園的動態滑水道有兩層共三個叉道，每當有一隻海狸經過叉道後，該叉道的開口方向就會自動翻轉（左↔右），讓下一隻海狸走不同路線。\n已知第 1 隻海狸從 B 出口滑出，第 2 隻海狸從 C 出口滑出。",
    "diagram": "<svg width=\"360\" height=\"145\" viewBox=\"0 0 360 145\" style=\"font-family: 'Noto Sans TC', sans-serif;\"><circle cx=\"180\" cy=\"22\" r=\"14\" fill=\"#0284c7\"/><text x=\"180\" y=\"26\" font-size=\"10\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">頂叉</text><line x1=\"168\" y1=\"32\" x2=\"105\" y2=\"62\" stroke=\"#334155\" stroke-width=\"2\"/><line x1=\"192\" y1=\"32\" x2=\"255\" y2=\"62\" stroke=\"#334155\" stroke-width=\"2\"/><circle cx=\"105\" cy=\"70\" r=\"14\" fill=\"#0369a1\"/><text x=\"105\" y=\"74\" font-size=\"10\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">左叉</text><circle cx=\"255\" cy=\"70\" r=\"14\" fill=\"#0369a1\"/><text x=\"255\" y=\"74\" font-size=\"10\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"bold\">右叉</text><line x1=\"95\" y1=\"81\" x2=\"60\" y2=\"112\" stroke=\"#334155\" stroke-width=\"2\"/><line x1=\"115\" y1=\"81\" x2=\"150\" y2=\"112\" stroke=\"#334155\" stroke-width=\"2\"/><line x1=\"245\" y1=\"81\" x2=\"210\" y2=\"112\" stroke=\"#334155\" stroke-width=\"2\"/><line x1=\"265\" y1=\"81\" x2=\"300\" y2=\"112\" stroke=\"#334155\" stroke-width=\"2\"/><rect x=\"44\" y=\"112\" width=\"32\" height=\"22\" rx=\"4\" fill=\"#e2e8f0\"/><text x=\"60\" y=\"127\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">A</text><rect x=\"134\" y=\"112\" width=\"32\" height=\"22\" rx=\"4\" fill=\"#dcfce7\" stroke=\"#059669\"/><text x=\"150\" y=\"127\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">B①</text><rect x=\"194\" y=\"112\" width=\"32\" height=\"22\" rx=\"4\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"210\" y=\"127\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">C②</text><rect x=\"284\" y=\"112\" width=\"32\" height=\"22\" rx=\"4\" fill=\"#e2e8f0\"/><text x=\"300\" y=\"127\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\">D</text></svg>",
    "prompt": "彎彎排在第 4 個滑下來（前面還有第 3 隻海狸），請問彎彎最終會從哪一個出口滑出來？",
    "options": [
      "A) 出口 A",
      "B) 出口 B",
      "C) 出口 C",
      "D) 出口 D"
    ],
    "answerIndex": 3,
    "explanation": "正確答案是 D (出口 D)。第 1 隻走左→右出 B（翻轉頂部與左下叉道）；第 2 隻走右→左出 C（翻轉頂部與右下叉道）；第 3 隻走左→左出 A（再次翻轉頂部與左下叉道）；輪到第 4 隻彎彎時，頂部指向右、右下指向右，故從出口 D 滑出！",
    "csMeaning": "每個叉道就像程式中的一個「布林狀態變數 (State Variable)」，每次事件觸發都會更新狀態並影響後續執行路徑，解題過程即為「程式碼追蹤 (Code Tracing)」。",
    "blankKeyword": "程式碼追蹤",
    "keywords": [
      "條件判斷",
      "變數",
      "程式碼追蹤"
    ]
  },
  {
    "id": "2025-42",
    "year": "2025",
    "title": "42. 海狸幣兌換 (動態規劃找零錢)",
    "category": "演算法與排序",
    "level": "Junior/Senior・中 / Cadet・難",
    "story": "海狸國的樹枝貨幣有 1 元、6 元、8 元、13 元四種面額。小海狸想出門買 17 元的商品，希望攜帶的樹枝「總根數越少越好」。\n注意：若只用「每次都挑最大面額」的貪心法，17 = 13 + 1 + 1 + 1 + 1 需要 5 根樹枝，並不是最佳解！",
    "diagram": "<svg width=\"390\" height=\"105\" viewBox=\"0 0 390 105\" style=\"font-family: 'Noto Sans TC', sans-serif;\"><text x=\"15\" y=\"18\" font-size=\"11\" font-weight=\"bold\" fill=\"#0369a1\">樹枝貨幣面額：1 元、6 元、8 元、13 元（目標：湊出 17 元）</text><rect x=\"15\" y=\"30\" width=\"175\" height=\"32\" rx=\"6\" fill=\"#fee2e2\" stroke=\"#dc2626\"/><text x=\"102\" y=\"50\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#991b1b\">❌ 貪心法：13+1+1+1+1 (5根)</text><rect x=\"200\" y=\"30\" width=\"175\" height=\"32\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#059669\"/><text x=\"287\" y=\"50\" font-size=\"11\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#065f46\">✅ 動態規劃：？ (最少幾根)</text><text x=\"195\" y=\"88\" font-size=\"11\" text-anchor=\"middle\" fill=\"#475569\">提示：8 + 8 + 1 = 17</text></svg>",
    "prompt": "請問小海狸買 17 元的東西，最少只要帶幾根樹枝就可以？",
    "options": [
      "A) 2 根",
      "B) 3 根",
      "C) 4 根",
      "D) 5 根"
    ],
    "answerIndex": 1,
    "explanation": "正確答案是 B (3 根)。透過動態規劃從 1 元到 17 元逐一記錄最少根數，可發現 17 = 8 + 8 + 1，使用兩根 8 元樹枝加一根 1 元樹枝，只需 3 根即可湊出 17 元！",
    "csMeaning": "當局部最佳選擇（貪心演算法）無法得到全局最佳解時，必須將問題拆解為重疊子問題並建表記憶最佳解，這就是演算法設計中最強大的「動態規劃 (Dynamic Programming)」。",
    "blankKeyword": "動態規劃",
    "keywords": [
      "動態規劃",
      "最佳化問題",
      "找零錢問題"
    ]
  }
];
