// =========================================================================
// PYTHON LAB TERM 2 (Elective C) — 12 LESSONS 3D ISOMETRIC STORYBOARDS
// Chapters: 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23
// 100% HKDSE Standard Non-Shorthand Python
// =========================================================================
window.ALGO_INTRO_LESSONS = {
  "12": {
    title: "L12 嵌套循環（Nested Loops）逐列生成",
    subtitle: "Ch.12 · 外層管列數 i，內層管每列星號 j",
    view: { unit: 64, ox: 390, oy: 125 },
    matrixBase: { rows: 3, cols: 3 },
    code: [
      "for i in range(1, 4):",
      "    for j in range(0, i):",
      "        print('*', end='')",
      "    print()"
    ],
    steps: [
      {
        short: "i = 1（第 1 列）",
        badge: "OUTER i=1",
        stagePill: "第 1 列：1 粒 *",
        title: "外層 i = 1：內層 j 只執行 1 次（j = 0）",
        desc: "外層進入第 1 列，內層 range(0, 1) 跑 1 次印出 1 粒 *，最後 print() 換行。",
        calloutLabel: "核心規律",
        calloutText: "外層每轉 1 圈，內層必須完整由頭跑到尾！",
        lines: [1, 2, 3, 4],
        blocks: [
          { id: "s00", val: "*", x: 0, y: 0, z: 0.18, state: "active" }
        ],
        pills: [{ x: 0.5, y: 0.5, z: 0.85, text: "i=1 → 印 1 粒 *", tone: "primary" }],
        ctx: {
          title: "嵌套循環追蹤",
          pill: "累計 1 次",
          rows: [
            { k: "外層 i", v: "1", active: true },
            { k: "內層 j 範圍", v: "0（1 次）", active: true }
          ],
          note: "print('*', end='') 讓星號留在同一行。"
        }
      },
      {
        short: "i = 2（第 2 列）",
        badge: "OUTER i=2",
        stagePill: "第 2 列：2 粒 *",
        title: "外層 i = 2：內層 j 跑 2 次（j = 0, 1）",
        desc: "換行後進入第 2 列，內層從頭由 j = 0 跑到 j = 1，連續擺出 2 粒 *。",
        calloutLabel: "內層重設",
        calloutText: "每次外層遞增，內層 j 都會重新從 0 開始數起。",
        lines: [1, 2, 3, 4],
        blocks: [
          { id: "s00", val: "*", x: 0, y: 0, z: 0, state: "done" },
          { id: "s10", val: "*", x: 0, y: 1, z: 0.16, state: "cyan" },
          { id: "s11", val: "*", x: 1, y: 1, z: 0.24, state: "active" }
        ],
        pills: [{ x: 1.5, y: 1.5, z: 0.9, text: "i=2 → 印 2 粒 *", tone: "primary" }],
        ctx: {
          title: "嵌套循環追蹤",
          pill: "累計 3 次",
          rows: [
            { k: "外層 i", v: "2", active: true },
            { k: "內層 j 範圍", v: "0, 1（2 次）", active: true }
          ],
          note: "星號階梯逐漸成形。"
        }
      },
      {
        short: "i = 3（第 3 列）",
        badge: "DONE",
        stagePill: "總次數 1+2+3 = 6",
        title: "外層 i = 3：內層跑 3 次，完成直角三角形",
        desc: "最後一列印出 3 粒 * 並換行，共印出 1 + 2 + 3 = 6 粒星號（若為 n 列則屬 O(n²)）。",
        calloutLabel: "效率概念",
        calloutText: "雙層嵌套循環的執行總次數與 n² 成正比（O(n²)）。",
        lines: [2, 3, 4],
        blocks: [
          { id: "s00", val: "*", x: 0, y: 0, z: 0, state: "done" },
          { id: "s10", val: "*", x: 0, y: 1, z: 0, state: "done" },
          { id: "s11", val: "*", x: 1, y: 1, z: 0, state: "done" },
          { id: "s20", val: "*", x: 0, y: 2, z: 0.1, state: "done" },
          { id: "s21", val: "*", x: 1, y: 2, z: 0.14, state: "done" },
          { id: "s22", val: "*", x: 2, y: 2, z: 0.24, state: "active" }
        ],
        pills: [{ x: 2.5, y: 2.5, z: 0.9, text: "完成 3 列三角形！", tone: "mint" }],
        ctx: {
          title: "嵌套循環追蹤",
          pill: "總計 6 次",
          rows: [
            { k: "外層 i", v: "3（最後一列）", active: true },
            { k: "時間複雜度", v: "O(n²)", active: true }
          ],
          note: "完成 3 列直角三角形輸出。"
        }
      }
    ]
  },

  "13": {
    title: "L13 二維陣列（2D List）行列遍歷與求和",
    subtitle: "Ch.13 · grid[r][c] 座標掃描與總和累計",
    view: { unit: 64, ox: 390, oy: 120 },
    matrixBase: { rows: 2, cols: 3 },
    code: [
      "grid = [[2, 5, 3], [4, 1, 6]]",
      "total = 0",
      "for r in range(0, 2):",
      "    for c in range(0, 3):",
      "        total = total + grid[r][c]"
    ],
    steps: [
      {
        short: "建立矩陣",
        badge: "INIT",
        stagePill: "2 列 × 3 欄矩陣",
        title: "2 列 3 欄的二維陣列排成等距格網",
        desc: "外層索引 r 代表「列（row 0..1）」，內層索引 c 代表「欄（col 0..2）」，記住永遠「先列後欄 grid[r][c]」。",
        calloutLabel: "座標口訣",
        calloutText: "grid[r][c] = 第 r 列、第 c 欄（例如 grid[1][2] = 6）。",
        lines: [1, 2],
        blocks: [
          { id: "g00", val: 2, x: 0, y: 0, z: 0, state: "idle" },
          { id: "g01", val: 5, x: 1, y: 0, z: 0, state: "idle" },
          { id: "g02", val: 3, x: 2, y: 0, z: 0, state: "idle" },
          { id: "g10", val: 4, x: 0, y: 1, z: 0, state: "idle" },
          { id: "g11", val: 1, x: 1, y: 1, z: 0, state: "idle" },
          { id: "g12", val: 6, x: 2, y: 1, z: 0, state: "idle" }
        ],
        pills: [{ x: 2.5, y: 1.5, z: 0.72, text: "grid[1][2] = 6", tone: "cyan" }],
        ctx: {
          title: "2D 矩陣掃描追蹤",
          pill: "total = 0",
          rows: [
            { k: "列數 × 欄數", v: "2 × 3 = 6 格", active: true },
            { k: "目前 total", v: "0", active: false }
          ],
          note: "準備由 r = 0（第 0 列）開始逐列掃描。"
        }
      },
      {
        short: "掃描第 0 列",
        badge: "ROW 0",
        stagePill: "r=0: 2 + 5 + 3 = 10",
        title: "固定 r = 0，內層 c 依序掃過 0、1、2",
        desc: "先走完第 0 列全部三格（2、5、3），total 由 0 累加至 10。",
        calloutLabel: "列優先掃描",
        calloutText: "Row-major 遍歷會先把同一列從左至右掃完，才換下一列。",
        lines: [3, 4, 5],
        blocks: [
          { id: "g00", val: 2, x: 0, y: 0, z: 0.14, state: "cyan" },
          { id: "g01", val: 5, x: 1, y: 0, z: 0.18, state: "cyan" },
          { id: "g02", val: 3, x: 2, y: 0, z: 0.26, state: "active" },
          { id: "g10", val: 4, x: 0, y: 1, z: 0, state: "idle" },
          { id: "g11", val: 1, x: 1, y: 1, z: 0, state: "idle" },
          { id: "g12", val: 6, x: 2, y: 1, z: 0, state: "idle" }
        ],
        pills: [{ x: 2.5, y: 0.5, z: 0.94, text: "第 0 列小計 = 10", tone: "primary" }],
        ctx: {
          title: "2D 矩陣掃描追蹤",
          pill: "total = 10",
          rows: [
            { k: "目前列 r", v: "0（已完成）", active: true },
            { k: "累計 total", v: "10", active: true }
          ],
          note: "準備切換至下一列 r = 1。"
        }
      },
      {
        short: "掃描第 1 列",
        badge: "DONE",
        stagePill: "最終 total = 21",
        title: "掃完 r = 1（4、1、6），全矩陣總和為 21",
        desc: "內層掃過 grid[1][0]=4、grid[1][1]=1、grid[1][2]=6，將 11 累加進 total，最終得到 21。",
        calloutLabel: "延伸技巧",
        calloutText: "若只想計「每一列各自的總和」，把 row_sum = 0 放在外層 r 循環內即可！",
        lines: [3, 4, 5],
        blocks: [
          { id: "g00", val: 2, x: 0, y: 0, z: 0, state: "done" },
          { id: "g01", val: 5, x: 1, y: 0, z: 0, state: "done" },
          { id: "g02", val: 3, x: 2, y: 0, z: 0, state: "done" },
          { id: "g10", val: 4, x: 0, y: 1, z: 0, state: "done" },
          { id: "g11", val: 1, x: 1, y: 1, z: 0, state: "done" },
          { id: "g12", val: 6, x: 2, y: 1, z: 0.24, state: "done" }
        ],
        pills: [{ x: 2.5, y: 1.5, z: 0.9, text: "總和 total = 21", tone: "mint" }],
        ctx: {
          title: "2D 矩陣掃描追蹤",
          pill: "完成",
          rows: [
            { k: "第 0 列小計", v: "10", active: false },
            { k: "第 1 列小計", v: "11", active: false },
            { k: "最終 total", v: "21", active: true }
          ],
          note: "6 個格子全數走訪完畢。"
        }
      }
    ]
  },

  "14": {
    title: "L14 二維陣列對稱矩陣檢查（grid[r][c] == grid[c][r]）",
    subtitle: "Ch.14 · 主對角線鏡像對比與旗標驗證",
    view: { unit: 62, ox: 390, oy: 115 },
    matrixBase: { rows: 3, cols: 3 },
    code: [
      "sym = True",
      "for r in range(0, 3):",
      "    for c in range(r + 1, 3):",
      "        if m[r][c] != m[c][r]:",
      "            sym = False"
    ],
    steps: [
      {
        short: "主對角線",
        badge: "INIT",
        stagePill: "sym = True",
        title: "先預設 sym = True，主對角線永遠自我對稱",
        desc: "主對角線 (0,0)、(1,1)、(2,2) 不需比較，只需檢查右上三角與左下三角的鏡像對！",
        calloutLabel: "減少重複",
        calloutText: "內層從 c = r + 1 開始，只檢查上三角 3 對元素即可。",
        lines: [1, 2, 3],
        blocks: [
          { id: "m00", val: 1, x: 0, y: 0, z: 0, state: "cyan" },
          { id: "m11", val: 5, x: 1, y: 1, z: 0, state: "cyan" },
          { id: "m22", val: 9, x: 2, y: 2, z: 0, state: "cyan" },
          { id: "m01", val: 2, x: 1, y: 0, z: 0, state: "idle" },
          { id: "m10", val: 2, x: 0, y: 1, z: 0, state: "idle" },
          { id: "m02", val: 3, x: 2, y: 0, z: 0, state: "idle" },
          { id: "m20", val: 3, x: 0, y: 2, z: 0, state: "idle" },
          { id: "m12", val: 7, x: 2, y: 1, z: 0, state: "idle" },
          { id: "m21", val: 7, x: 1, y: 2, z: 0, state: "idle" }
        ],
        pills: [{ x: 1.5, y: 1.5, z: 0.72, text: "主對角線（鏡軸）", tone: "cyan" }],
        ctx: {
          title: "對稱鏡像檢查",
          pill: "sym = True",
          rows: [
            { k: "(0,1) vs (1,0)", v: "待檢", active: false },
            { k: "(0,2) vs (2,0)", v: "待檢", active: false },
            { k: "(1,2) vs (2,1)", v: "待檢", active: false }
          ],
          note: "只要有一對不相等，sym 即翻成 False。"
        }
      },
      {
        short: "比較鏡像對",
        badge: "MIRROR",
        stagePill: "m[0][2] == m[2][0] (3)",
        title: "逐對比較鏡像位置 m[r][c] 與 m[c][r]",
        desc: "比較 (0,1) 與 (1,0) 均為 2；比較 (0,2) 與 (2,0) 均為 3，兩對皆完全吻合！",
        calloutLabel: "座標互換",
        calloutText: "沿主對角線翻轉的座標規律就是「把 r 和 c 對調」。",
        lines: [3, 4],
        blocks: [
          { id: "m00", val: 1, x: 0, y: 0, z: 0, state: "cyan" },
          { id: "m11", val: 5, x: 1, y: 1, z: 0, state: "cyan" },
          { id: "m22", val: 9, x: 2, y: 2, z: 0, state: "cyan" },
          { id: "m01", val: 2, x: 1, y: 0, z: 0, state: "done" },
          { id: "m10", val: 2, x: 0, y: 1, z: 0, state: "done" },
          { id: "m02", val: 3, x: 2, y: 0, z: 0.25, state: "active" },
          { id: "m20", val: 3, x: 0, y: 2, z: 0.25, state: "active" },
          { id: "m12", val: 7, x: 2, y: 1, z: 0, state: "idle" },
          { id: "m21", val: 7, x: 1, y: 2, z: 0, state: "idle" }
        ],
        links: [{ from: [2.5, 0.5, 0.78], to: [0.5, 2.5, 0.78], arc: 48, active: true }],
        pills: [{ x: 2.5, y: 0.5, z: 0.94, text: "3 == 3 吻合 ✓", tone: "primary" }],
        ctx: {
          title: "對稱鏡像檢查",
          pill: "sym = True",
          rows: [
            { k: "(0,1) vs (1,0)", v: "2 == 2 ✓", active: false },
            { k: "(0,2) vs (2,0)", v: "3 == 3 ✓", active: true },
            { k: "(1,2) vs (2,1)", v: "待檢", active: false }
          ],
          note: "前兩對鏡像元素全部相等。"
        }
      },
      {
        short: "全部對稱",
        badge: "DONE",
        stagePill: "sym 維持 True",
        title: "最後一對 (1,2) 與 (2,1) 皆為 7：確認對稱！",
        desc: "三對鏡像元素全數吻合，sym 始終維持 True，判定為對稱矩陣。",
        calloutLabel: "防錯提醒",
        calloutText: "切勿在 else 裡把 sym 改回 True，否則後面相等的格子會蓋掉前面的 False！",
        lines: [4, 5],
        blocks: [
          { id: "m00", val: 1, x: 0, y: 0, z: 0, state: "done" },
          { id: "m11", val: 5, x: 1, y: 1, z: 0, state: "done" },
          { id: "m22", val: 9, x: 2, y: 2, z: 0, state: "done" },
          { id: "m01", val: 2, x: 1, y: 0, z: 0, state: "done" },
          { id: "m10", val: 2, x: 0, y: 1, z: 0, state: "done" },
          { id: "m02", val: 3, x: 2, y: 0, z: 0, state: "done" },
          { id: "m20", val: 3, x: 0, y: 2, z: 0, state: "done" },
          { id: "m12", val: 7, x: 2, y: 1, z: 0.2, state: "done" },
          { id: "m21", val: 7, x: 1, y: 2, z: 0.2, state: "done" }
        ],
        pills: [{ x: 1.5, y: 2.5, z: 0.9, text: "確認對稱：sym = True", tone: "mint" }],
        ctx: {
          title: "對稱鏡像檢查",
          pill: "完成",
          rows: [
            { k: "檢查配對數", v: "3 / 3 吻合", active: false },
            { k: "最終 sym", v: "True", active: true }
          ],
          note: "矩陣沿主對角線完全對稱。"
        }
      }
    ]
  },

  "15": {
    title: "L15 子程式 def / return 與呼叫堆疊（Call Stack）",
    subtitle: "Ch.15 · 實參傳入、疊入框架與回傳值帶回",
    view: { unit: 68, ox: 365, oy: 280 },
    stackBase: { x: 0, label: "CALL STACK" },
    code: [
      "def calc_area(w, h):",
      "    area = w * h",
      "    return area",
      "",
      "ans = calc_area(4, 6)",
      "print(ans)"
    ],
    steps: [
      {
        short: "主程式呼叫",
        badge: "CALL",
        stagePill: "呼叫 calc_area(4, 6)",
        title: "主程式暫停，把引數 (4, 6) 傳進子程式",
        desc: "執行第 5 行時，主程式（main）先暫停等待，將實參 4 與 6 傳給形參 w 與 h。",
        calloutLabel: "模組化流程",
        calloutText: "呼叫子程式會在 Call Stack 頂端疊上一個新執行框架。",
        lines: [5],
        blocks: [
          { id: "main", val: "main()", sub: "等待 ans", x: 0, y: 0, z: 0, w: 1.3, d: 0.95, h: 0.55, state: "cyan" },
          { id: "arg", val: "(4, 6)", sub: "傳入實參", x: 2.6, y: 0, z: 0.7, w: 0.95, d: 0.8, h: 0.45, state: "active" }
        ],
        links: [{ from: [2.8, 0.5, 0.9], to: [0.6, 0.5, 0.95], arc: 28, active: true }],
        pills: [{ x: 0.5, z: 1.1, text: "傳入 w=4, h=6", tone: "primary" }],
        ctx: {
          title: "Call Stack 呼叫堆疊",
          pill: "深度：1",
          rows: [
            { k: "框架 1", v: "main()（暫停等待）", active: true },
            { k: "ans", v: "等待回傳", active: false }
          ],
          note: "即將跳轉至第 1 行 def calc_area。"
        }
      },
      {
        short: "執行子程式",
        badge: "EXEC",
        stagePill: "area = 4 * 6 = 24",
        title: "疊入 calc_area 框架並計算 area = 24",
        desc: "新框架疊在 main() 之上，在內部算出區域變量 area = 4 * 6 = 24。",
        calloutLabel: "獨立空間",
        calloutText: "子程式內的 w、h、area 只存在於這個堆疊框架之中。",
        lines: [1, 2],
        blocks: [
          { id: "main", val: "main()", sub: "暫停中", x: 0, y: 0, z: 0, w: 1.3, d: 0.95, h: 0.55, state: "dimmed" },
          { id: "fn", val: "area=24", sub: "calc_area", x: 0, y: 0, z: 0.65, w: 1.3, d: 0.95, h: 0.58, state: "active" }
        ],
        pills: [{ x: 0.5, z: 1.4, text: "計算 4 × 6 = 24", tone: "primary" }],
        ctx: {
          title: "Call Stack 呼叫堆疊",
          pill: "深度：2",
          rows: [
            { k: "頂層框架", v: "calc_area(w=4, h=6)", active: true },
            { k: "區域 area", v: "24", active: true },
            { k: "底層框架", v: "main()（暫停）", active: false }
          ],
          note: "準備執行 return area。"
        }
      },
      {
        short: "return 彈出",
        badge: "RETURN",
        stagePill: "return 24 → ans",
        title: "回傳 24 並釋放子程式框架，恢復主程式",
        desc: "return area 把 24 送回第 5 行存入 ans，calc_area 框架從堆疊彈出銷毀，接著第 6 行印出 24。",
        calloutLabel: "return vs print",
        calloutText: "return 會把數值交回給呼叫端繼續運算；只寫 print() 不會回傳值（會得 None）。",
        lines: [3, 5, 6],
        blocks: [
          { id: "main", val: "ans=24", sub: "main()", x: 0, y: 0, z: 0, w: 1.3, d: 0.95, h: 0.58, state: "done" },
          { id: "fn", val: "24", sub: "已釋放", x: 0, y: 0, z: 1.35, w: 1.1, d: 0.8, h: 0.42, state: "ghost" }
        ],
        links: [{ from: [0.5, 0.5, 1.4], to: [0.5, 0.5, 0.62], arc: 0, active: true }],
        pills: [{ x: 0.5, z: 0.72, text: "收到回傳值 24 → print(24)", tone: "mint" }],
        ctx: {
          title: "Call Stack 呼叫堆疊",
          pill: "深度：1",
          rows: [
            { k: "目前框架", v: "main()（恢復執行）", active: true },
            { k: "ans", v: "24", active: true }
          ],
          note: "子程式執行完畢並安全交回控制權。"
        }
      }
    ]
  },

  "16": {
    title: "L16 變量範圍：局部變量（Local）vs 全程變量（Global）",
    subtitle: "Ch.16 · 兩個獨立記憶體房間唔會互相覆寫",
    view: { unit: 74, ox: 265, oy: 185 },
    code: [
      "x = 10               # 全程變量",
      "def test():",
      "    x = 99           # 局部變量（獨立房間）",
      "    print(x)         # 輸出 99",
      "test()",
      "print(x)             # 仍輸出 10！"
    ],
    steps: [
      {
        short: "建立全程 x",
        badge: "GLOBAL",
        stagePill: "Global x = 10",
        title: "在全程空間建立變量 x = 10",
        desc: "第 1 行在函式外建立全程變量 x = 10，存放在左側的 Global 記憶體槽位。",
        calloutLabel: "作用域規則",
        calloutText: "在 def 外建立的是全程變量（Global），在 def 內重新賦值則預設建立新的局部變量（Local）。",
        lines: [1],
        blocks: [
          { id: "gx", val: 10, sub: "Global x", x: 0, y: 0, z: 0.16, state: "active" },
          { id: "lx", val: "未建立", sub: "Local x", x: 3, y: 0, z: 0, state: "ghost" }
        ],
        pills: [{ x: 0.5, z: 0.85, text: "全程房間：x = 10", tone: "primary" }],
        ctx: {
          title: "作用域隔離對照",
          pill: "Global 區",
          rows: [
            { k: "Global x", v: "10", active: true },
            { k: "Local x", v: "不存在", active: false }
          ],
          note: "準備呼叫 test()。"
        }
      },
      {
        short: "建立局部 x",
        badge: "LOCAL",
        stagePill: "Local x = 99（全程不變）",
        title: "進入 test()：新建局部 x = 99，全程 x 絲毫未動",
        desc: "第 3 行在 test() 內部新建了一個同名但獨立的局部方塊 x = 99，第 4 行印出的是局部值 99。",
        calloutLabel: "同名不同房",
        calloutText: "除非明確寫 global x，否則函式內的 x = 99 絕不會改動外面的全程 x！",
        lines: [2, 3, 4, 5],
        blocks: [
          { id: "gx", val: 10, sub: "Global x", x: 0, y: 0, z: 0, state: "cyan" },
          { id: "lx", val: 99, sub: "Local x", x: 3, y: 0, z: 0.25, state: "active" }
        ],
        pills: [{ x: 3.5, z: 0.92, text: "函式內 print → 99", tone: "primary" }],
        ctx: {
          title: "作用域隔離對照",
          pill: "函式執行中",
          rows: [
            { k: "Global x", v: "10（未變）", active: false },
            { k: "Local x", v: "99（優先讀取）", active: true }
          ],
          note: "函式內優先讀取自己的局部變量。"
        }
      },
      {
        short: "離開銷毀局部",
        badge: "DESTROY",
        stagePill: "外面 print(x) → 10",
        title: "離開 test() 後局部 x 消失，主程式仍印出 10",
        desc: "test() 結束，局部方塊 x = 99 隨即銷毀；第 6 行印出主程式的全程 x，結果依然是 10！",
        calloutLabel: "DSE 高頻考點",
        calloutText: "這題是 Paper 2C 最常考的「閱讀程式寫輸出」陷阱——答案是 99 然後 10。",
        lines: [6],
        blocks: [
          { id: "gx", val: 10, sub: "Global x", x: 0, y: 0, z: 0.22, state: "done" },
          { id: "lx", val: 99, sub: "已銷毀", x: 3, y: 0, z: 0.6, state: "dimmed" }
        ],
        pills: [{ x: 0.5, z: 0.9, text: "外面 print(x) → 10", tone: "mint" }],
        ctx: {
          title: "作用域隔離對照",
          pill: "完成",
          rows: [
            { k: "Global x", v: "10（完好無缺）", active: true },
            { k: "Local x", v: "已銷毀", active: false }
          ],
          note: "螢幕最終依序輸出：99、10。"
        }
      }
    ]
  },

  "17": {
    title: "L17 堆疊（Stack）：後進先出 LIFO",
    subtitle: "Ch.17 · 垂直堆疊柱與 top 頂端指標",
    view: { unit: 66, ox: 365, oy: 295 },
    stackBase: { x: 0, label: "STACK (LIFO)" },
    code: [
      "stack = [10, 20]",
      "top = 1",
      "stack.append(30)     # Push(30)",
      "top = top + 1",
      "item = stack.pop()   # Pop() → 30",
      "top = top - 1"
    ],
    steps: [
      {
        short: "初始堆疊",
        badge: "INIT",
        stagePill: "top = 1（指向 20）",
        title: "堆疊已有 10 與 20，top 指向最頂層",
        desc: "堆疊只允許在頂端（top）進出，底部 10 被 20 壓住，無法直接取出。",
        calloutLabel: "LIFO 原則",
        calloutText: "Last-In, First-Out（後進先出）：最後疊上去的方塊最先被拿走。",
        lines: [1, 2],
        blocks: [
          { id: "s0", val: 10, sub: "idx 0", x: 0, y: 0, z: 0, state: "idle" },
          { id: "s1", val: 20, sub: "idx 1", x: 0, y: 0, z: 0.62, state: "cyan" }
        ],
        pills: [{ x: 1.2, y: 0.5, z: 0.95, dx: 45, dy: 8, text: "← top = 1", tone: "cyan" }],
        ctx: {
          title: "堆疊狀態（Stack）",
          pill: "高度：2",
          rows: [
            { k: "top 指標", v: "1 (val = 20)", active: true },
            { k: "Push / Pop 複雜度", v: "O(1)", active: false }
          ],
          note: "只可在頂端進行 Push 與 Pop。"
        }
      },
      {
        short: "Push(30)",
        badge: "PUSH",
        stagePill: "Push 30 → top = 2",
        title: "壓入 Push(30)：方塊 30 飛上堆疊最頂端",
        desc: "執行 Push(30) 後，30 穩落於索引 2，top 指標同步上移指向 2。",
        calloutLabel: "滿棧檢查",
        calloutText: "在固定容量陣列實作堆疊時，Push 前必須先檢查是否滿棧（Stack Overflow）。",
        lines: [3, 4],
        blocks: [
          { id: "s0", val: 10, sub: "idx 0", x: 0, y: 0, z: 0, state: "idle" },
          { id: "s1", val: 20, sub: "idx 1", x: 0, y: 0, z: 0.62, state: "idle" },
          { id: "s2", val: 30, sub: "idx 2", x: 0, y: 0, z: 1.24, state: "active" }
        ],
        pills: [{ x: 1.2, y: 0.5, z: 1.56, dx: 48, dy: 8, text: "← top = 2 (Push 30)", tone: "primary" }],
        ctx: {
          title: "堆疊狀態（Stack）",
          pill: "高度：3",
          rows: [
            { k: "操作", v: "Push(30)", active: true },
            { k: "top 指標", v: "2 (val = 30)", active: true }
          ],
          note: "30 成為最新頂端元素。"
        }
      },
      {
        short: "Pop() → 30",
        badge: "POP",
        stagePill: "Pop 取出 30 → top = 1",
        title: "彈出 Pop()：剛剛最後入來的 30 最先離開",
        desc: "Pop 取出頂端元素 30 並將 top 減 1 回到 1，堆疊頂端再次變回 20。",
        calloutLabel: "空棧檢查",
        calloutText: "Pop 前須檢查 top == -1（空棧 / Stack Underflow）避免出錯。",
        lines: [5, 6],
        blocks: [
          { id: "s0", val: 10, sub: "idx 0", x: 0, y: 0, z: 0, state: "idle" },
          { id: "s1", val: 20, sub: "idx 1", x: 0, y: 0, z: 0.62, state: "done" },
          { id: "s2", val: 30, sub: "已彈出", x: 2.2, y: 0, z: 1.35, state: "ghost" }
        ],
        links: [{ from: [0.5, 0.5, 1.45], to: [2.5, 0.5, 1.55], arc: 24, active: true }],
        pills: [{ x: 1.2, y: 0.5, z: 0.95, dx: 45, dy: 8, text: "← top 回到 1", tone: "mint" }],
        ctx: {
          title: "堆疊狀態（Stack）",
          pill: "高度：2",
          rows: [
            { k: "彈出數值 item", v: "30", active: true },
            { k: "top 指標", v: "1 (val = 20)", active: true }
          ],
          note: "完美展示 LIFO 後進先出特性。"
        }
      }
    ]
  },

  "18": {
    title: "L18 循環隊列（Circular Queue）：FIFO 與取餘繞回",
    subtitle: "Ch.18 · front 出隊、rear 入隊與 % size 繞回索引 0",
    view: { unit: 64, ox: 225, oy: 150 },
    tray: { count: 4, startIdx: 0 },
    code: [
      "q = [None, 'B', 'C', 'D']",
      "front = 1",
      "rear = 3",
      "rear = (rear + 1) % 4  # 繞回 0！",
      "q[rear] = 'E'          # Enqueue('E')"
    ],
    steps: [
      {
        short: "假溢出困局",
        badge: "INIT",
        stagePill: "front = 1, rear = 3",
        title: "索引 3 已滿，但最左邊索引 0 其實是空的！",
        desc: "在線性隊列中，rear 到達尾端 3 就無法再入隊（假溢出）；但循環隊列可以善用索引 0 的空位。",
        calloutLabel: "為何要循環隊列？",
        calloutText: "避免「前面有空位卻入唔到隊」的空間浪費（假溢出）。",
        lines: [1, 2, 3],
        blocks: [
          { id: "q1", val: "B", x: 1, z: 0, state: "cyan" },
          { id: "q2", val: "C", x: 2, z: 0, state: "idle" },
          { id: "q3", val: "D", x: 3, z: 0, state: "idle" }
        ],
        pills: [
          { x: 1.5, z: 0.72, text: "front = 1", tone: "cyan" },
          { x: 3.5, z: 0.72, text: "rear = 3", tone: "primary" }
        ],
        ctx: {
          title: "循環隊列狀態（size = 4）",
          pill: "FIFO",
          rows: [
            { k: "front（隊頭）", v: "1 ('B')", active: false },
            { k: "rear（隊尾）", v: "3 ('D')", active: true },
            { k: "空位", v: "索引 0", active: true }
          ],
          note: "準備將新元素 'E' 入隊（Enqueue）。"
        }
      },
      {
        short: "取餘繞回 0",
        badge: "WRAP",
        stagePill: "(3 + 1) % 4 = 0",
        title: "運用取餘公式 (rear + 1) % 4，指標繞回索引 0",
        desc: "計算 (3 + 1) % 4 得到 0，rear 指標從最右邊平滑跨回最左邊的空位索引 0！",
        calloutLabel: "DSE 必背公式",
        calloutText: "循環隊列指標推進永遠是：(ptr + 1) % capacity。",
        lines: [4],
        blocks: [
          { id: "q0", val: "E", x: 0, z: 1.0, state: "active" },
          { id: "q1", val: "B", x: 1, z: 0, state: "cyan" },
          { id: "q2", val: "C", x: 2, z: 0, state: "idle" },
          { id: "q3", val: "D", x: 3, z: 0, state: "idle" }
        ],
        links: [{ from: [3.5, 0.5, 0.65], to: [0.5, 0.5, 1.1], arc: 62, active: true }],
        pills: [{ x: 0.5, z: 1.65, text: "rear 繞回 0！", tone: "primary" }],
        ctx: {
          title: "循環隊列狀態（size = 4）",
          pill: "繞回索引 0",
          rows: [
            { k: "(3 + 1) % 4", v: "0", active: true },
            { k: "新 rear 位置", v: "索引 0", active: true }
          ],
          note: "成功重用前端釋出的空間。"
        }
      },
      {
        short: "入隊完成",
        badge: "ENQUEUE",
        stagePill: "q = ['E', 'B', 'C', 'D']",
        title: "'E' 落入索引 0！出隊順序仍為 B → C → D → E",
        desc: "q[0] = 'E' 寫入完成。雖然 'E' 放在索引 0，但因為 front = 1，先進先出（FIFO）的順序依然正確無誤。",
        calloutLabel: "核心重點",
        calloutText: "front 負責出隊（Dequeue），rear 負責入隊（Enqueue），兩者皆為 O(1)。",
        lines: [5],
        blocks: [
          { id: "q0", val: "E", x: 0, z: 0, state: "done" },
          { id: "q1", val: "B", x: 1, z: 0, state: "cyan" },
          { id: "q2", val: "C", x: 2, z: 0, state: "idle" },
          { id: "q3", val: "D", x: 3, z: 0, state: "idle" }
        ],
        pills: [
          { x: 0.5, z: 0.72, text: "rear = 0 ('E')", tone: "mint" },
          { x: 1.5, z: 0.72, text: "front = 1 ('B')", tone: "cyan" }
        ],
        ctx: {
          title: "循環隊列狀態（size = 4）",
          pill: "已滿 4 / 4",
          rows: [
            { k: "出隊順序", v: "B → C → D → E", active: true },
            { k: "Enqueue 複雜度", v: "O(1)", active: false }
          ],
          note: "完全解決線性隊列的假溢出問題。"
        }
      }
    ]
  },

  "19": {
    title: "L19 鏈表（Linked List）：零搬移插入節點",
    subtitle: "Ch.19 · 雙格節點（數值＋指標）與流動連線",
    view: { unit: 64, ox: 205, oy: 170 },
    code: [
      "# 原本：12 → 27 → 45 → None",
      "new_node = Node(33)",
      "new_node.next = prev.next  # 33 → 45",
      "prev.next = new_node       # 27 → 33"
    ],
    steps: [
      {
        short: "走訪到 prev",
        badge: "TRAVERSE",
        stagePill: "head → 12 → 27(prev) → 45",
        title: "節點分散在記憶體各處，靠指標順藤摸瓜",
        desc: "每個圓角雙格節點保存「數值」與「下個位址圓點」，不需連續空間。先從 head 走訪至 27（prev）。",
        calloutLabel: "對比陣列",
        calloutText: "陣列靠索引跳躍（O(1)），鏈表靠指標逐個跳轉，但插入刪除不需搬移元素！",
        lines: [1],
        blocks: [
          { id: "n1", val: 12, sub: "0x14", x: 0, y: 0, z: 0, dualNext: true, state: "idle" },
          { id: "n2", val: 27, sub: "0x2C", x: 2, y: 0, z: 0.14, dualNext: true, state: "cyan" },
          { id: "n3", val: 45, sub: "0x58", x: 4, y: 0, z: 0, dualNext: true, state: "idle" }
        ],
        links: [
          { from: [0.85, 0.5, 0.35], to: [2.1, 0.5, 0.45], arc: 12, active: true },
          { from: [2.85, 0.5, 0.45], to: [4.1, 0.5, 0.35], arc: 12, active: true }
        ],
        pills: [
          { x: 0.5, z: 0.72, text: "head", tone: "cyan" },
          { x: 2.5, z: 0.85, text: "prev (27)", tone: "primary" }
        ],
        ctx: {
          title: "In memory（非連續記憶體位址表）",
          pill: "3 個節點",
          rows: [
            { k: "0x14 (val=12)", v: "next → 0x2C", active: false },
            { k: "0x2C (val=27)", v: "next → 0x58", active: true },
            { k: "0x58 (val=45)", v: "next → None", active: false }
          ],
          note: "三個節點存放在完全不連續的位址。"
        }
      },
      {
        short: "配置新節點",
        badge: "ALLOC",
        stagePill: "new_node(33) @ 0x70",
        title: "配置新節點 33，先把它連向後方的 45",
        desc: "在記憶體 0x70 建好新節點 33，並執行 new_node.next = prev.next，讓 33 先牽住 45（防止串列斷裂！）。",
        calloutLabel: "致命順序",
        calloutText: "一定要「先連後面（33 → 45）」，再「改前面（27 → 33）」；顛倒會令 45 永久遺失！",
        lines: [2, 3],
        blocks: [
          { id: "n1", val: 12, sub: "0x14", x: 0, y: 0, z: 0, dualNext: true, state: "idle" },
          { id: "n2", val: 27, sub: "0x2C", x: 2, y: 0, z: 0, dualNext: true, state: "cyan" },
          { id: "n3", val: 45, sub: "0x58", x: 4, y: 0, z: 0, dualNext: true, state: "idle" },
          { id: "nNew", val: 33, sub: "0x70", x: 3, y: -1.4, z: 0.25, dualNext: true, state: "active" }
        ],
        links: [
          { from: [0.85, 0.5, 0.35], to: [2.1, 0.5, 0.35], arc: 10 },
          { from: [2.85, 0.5, 0.35], to: [4.1, 0.5, 0.35], arc: 10, dashed: true },
          { from: [3.6, -0.9, 0.55], to: [4.2, 0.3, 0.4], arc: 16, active: true }
        ],
        pills: [{ x: 3.5, y: -0.9, z: 0.9, text: "先連：33 → 45", tone: "primary" }],
        ctx: {
          title: "In memory（非連續記憶體位址表）",
          pill: "配置 0x70",
          rows: [
            { k: "0x2C (val=27)", v: "next → 0x58", active: false },
            { k: "0x70 (val=33)", v: "next → 0x58", active: true },
            { k: "0x58 (val=45)", v: "next → None", active: false }
          ],
          note: "33 已安全牽住 45，不怕斷鏈。"
        }
      },
      {
        short: "改指標插入",
        badge: "LINKED",
        stagePill: "12 → 27 → 33 → 45",
        title: "改寫 prev.next 指向 33：零元素搬移完成插入！",
        desc: "執行 prev.next = new_node，27 改指 0x70（33）。整個過程只需改動 2 條指標，任何現有節點都不用搬家！",
        calloutLabel: "效率優勢",
        calloutText: "已知 prev 位置時，鏈表插入與刪除僅需 O(1) 時間。",
        lines: [4],
        blocks: [
          { id: "n1", val: 12, sub: "0x14", x: 0, y: 0, z: 0, dualNext: true, state: "done" },
          { id: "n2", val: 27, sub: "0x2C", x: 1.7, y: 0, z: 0, dualNext: true, state: "done" },
          { id: "nNew", val: 33, sub: "0x70", x: 3.4, y: 0, z: 0.18, dualNext: true, state: "active" },
          { id: "n3", val: 45, sub: "0x58", x: 5.1, y: 0, z: 0, dualNext: true, state: "done" }
        ],
        links: [
          { from: [0.85, 0.5, 0.35], to: [1.8, 0.5, 0.35], arc: 10 },
          { from: [2.55, 0.5, 0.35], to: [3.5, 0.5, 0.45], arc: 14, active: true },
          { from: [4.25, 0.5, 0.45], to: [5.2, 0.5, 0.35], arc: 14, active: true }
        ],
        pills: [{ x: 3.9, z: 0.88, text: "零搬移插入完成！", tone: "mint" }],
        ctx: {
          title: "In memory（非連續記憶體位址表）",
          pill: "完成",
          rows: [
            { k: "0x2C (val=27)", v: "next → 0x70", active: true },
            { k: "0x70 (val=33)", v: "next → 0x58", active: true },
            { k: "搬移節點數", v: "0 個 (O(1))", active: false }
          ],
          note: "串列順序現為 12 → 27 → 33 → 45 → None。"
        }
      }
    ]
  },

  "20": {
    title: "L20 對分檢索（Binary Search）：每次砍走一半",
    subtitle: "Ch.20 · low / mid / high 三指標與排除區淡出",
    view: { unit: 58, ox: 185, oy: 148 },
    tray: { count: 7, startIdx: 0 },
    code: [
      "a = [5, 12, 18, 25, 31, 44, 58]",
      "low = 0",
      "high = 6",
      "while low <= high:",
      "    mid = (low + high) // 2",
      "    if a[mid] == 44: break",
      "    elif a[mid] < 44: low = mid + 1",
      "    else: high = mid - 1"
    ],
    steps: [
      {
        short: "第 1 次切半",
        badge: "MID = 3",
        stagePill: "low=0, mid=3, high=6",
        title: "先看正中間 a[3] = 25（前提：陣列必須已排序！）",
        desc: "計算 mid = (0 + 6) // 2 = 3。因為 25 < 44，目標只可能出現在右半部，左邊 4 格一次過全部淘汰！",
        calloutLabel: "必備前提",
        calloutText: "對分檢索只能用於「已排序」的陣列；每次比較直接排除一半候選區。",
        lines: [1, 2, 3, 4, 5, 7],
        blocks: [
          { id: "b0", val: 5, x: 0, z: 0, state: "idle" },
          { id: "b1", val: 12, x: 1, z: 0, state: "idle" },
          { id: "b2", val: 18, x: 2, z: 0, state: "idle" },
          { id: "b3", val: 25, x: 3, z: 0.25, state: "active" },
          { id: "b4", val: 31, x: 4, z: 0, state: "idle" },
          { id: "b5", val: 44, x: 5, z: 0, state: "idle" },
          { id: "b6", val: 58, x: 6, z: 0, state: "idle" }
        ],
        pills: [
          { x: 0.5, z: 0.7, text: "low=0", tone: "cyan" },
          { x: 3.5, z: 0.95, text: "mid=3 (25 < 44)", tone: "primary" },
          { x: 6.5, z: 0.7, text: "high=6", tone: "cyan" }
        ],
        ctx: {
          title: "對分檢索範圍追蹤",
          pill: "比較：1 次",
          rows: [
            { k: "目前範圍 [low, high]", v: "[0, 6]", active: false },
            { k: "a[3] = 25 < 44", v: "low = 3 + 1 = 4", active: true }
          ],
          note: "左半部索引 0..3 即將全部變暗淘汰。"
        }
      },
      {
        short: "第 2 次命中",
        badge: "FOUND",
        stagePill: "low=4, mid=5, high=6 → 命中 44！",
        title: "範圍縮至 [4, 6]，mid = 5 一步命中 44！",
        desc: "左半部全數淡出，新中點 mid = (4 + 6) // 2 = 5，a[5] == 44 立即命中！只比較 2 次便在 7 個數中搵到答案。",
        calloutLabel: "速度威力",
        calloutText: "線性檢索要查 6 次，對分檢索只需 2 次（O(log n)）！",
        lines: [4, 5, 6],
        blocks: [
          { id: "b0", val: 5, x: 0, z: 0, state: "dimmed" },
          { id: "b1", val: 12, x: 1, z: 0, state: "dimmed" },
          { id: "b2", val: 18, x: 2, z: 0, state: "dimmed" },
          { id: "b3", val: 25, x: 3, z: 0, state: "dimmed" },
          { id: "b4", val: 31, x: 4, z: 0, state: "cyan" },
          { id: "b5", val: 44, x: 5, z: 0.3, state: "done" },
          { id: "b6", val: 58, x: 6, z: 0, state: "cyan" }
        ],
        pills: [{ x: 5.5, z: 0.98, text: "命中！a[5] == 44", tone: "mint" }],
        ctx: {
          title: "對分檢索範圍追蹤",
          pill: "比較：2 次",
          rows: [
            { k: "新範圍 [low, high]", v: "[4, 6]", active: false },
            { k: "mid = (4+6)//2", v: "5 → 44 命中！", active: true },
            { k: "時間複雜度", v: "O(log n)", active: false }
          ],
          note: "比線性檢索足足快了 3 倍。"
        }
      }
    ]
  },

  "21": {
    title: "L21 冒泡排序法（Bubble Sort）：相鄰兩兩互換",
    subtitle: "Ch.21 · 每輪把最大方塊推到最右端就位",
    view: { unit: 66, ox: 225, oy: 150 },
    tray: { count: 4, startIdx: 0 },
    code: [
      "a = [34, 12, 28, 9]",
      "for i in range(0, 3):",
      "    for j in range(0, 3 - i):",
      "        if a[j] > a[j + 1]:",
      "            temp = a[j]",
      "            a[j] = a[j + 1]",
      "            a[j + 1] = temp"
    ],
    steps: [
      {
        short: "比較 34, 12",
        badge: "SWAP #1",
        stagePill: "34 > 12 → 互換",
        title: "第 1 輪 j = 0：34 > 12，兩者立即交換",
        desc: "比較相鄰的 a[0]=34 與 a[1]=12，左邊較大故交換位置，較大的 34 開始向右冒泡。",
        calloutLabel: "冒泡特徵",
        calloutText: "每完成一輪外層循環，該輪最大的數字一定會「浮」到未排序區的最右端。",
        lines: [1, 2, 3, 4, 5, 6, 7],
        blocks: [
          { id: "v12", val: 12, x: 0, z: 0.16, state: "cyan" },
          { id: "v34", val: 34, x: 1, z: 0.24, state: "active" },
          { id: "v28", val: 28, x: 2, z: 0, state: "idle" },
          { id: "v9", val: 9, x: 3, z: 0, state: "idle" }
        ],
        links: [{ from: [0.5, 0.5, 0.72], to: [1.5, 0.5, 0.8], arc: 36, active: true }],
        pills: [{ x: 1.5, z: 0.92, text: "34 向右冒泡", tone: "primary" }],
        ctx: {
          title: "冒泡排序進度",
          pill: "第 1 輪",
          rows: [
            { k: "比較 a[0] 與 a[1]", v: "34 > 12（交換）", active: true },
            { k: "目前陣列", v: "[12, 34, 28, 9]", active: false }
          ],
          note: "34 繼續與下一格 28 比較。"
        }
      },
      {
        short: "推到最右端",
        badge: "PASS 1 DONE",
        stagePill: "34 鎖定於最右 a[3]",
        title: "第 1 輪結束：最大值 34 成功鎖定在索引 3！",
        desc: "34 連續擊敗 28 與 9 並互換，最終停在最右邊轉為薄荷綠；下一輪不必再理會 a[3]。",
        calloutLabel: "為何寫 3 - i？",
        calloutText: "每輪最右邊會多鎖定 1 格，內層減去 i 可避免重複比較已就位元素。",
        lines: [3, 4, 5, 6, 7],
        blocks: [
          { id: "v12", val: 12, x: 0, z: 0, state: "idle" },
          { id: "v28", val: 28, x: 1, z: 0, state: "idle" },
          { id: "v9", val: 9, x: 2, z: 0, state: "idle" },
          { id: "v34", val: 34, x: 3, z: 0.2, state: "done" }
        ],
        pills: [{ x: 3.5, z: 0.88, text: "34 已鎖定！", tone: "mint" }],
        ctx: {
          title: "冒泡排序進度",
          pill: "已就位 1 / 4",
          rows: [
            { k: "第 1 輪結果", v: "[12, 28, 9, 34]", active: true },
            { k: "已鎖定區", v: "a[3] = 34", active: true }
          ],
          note: "開始第 2–3 輪把 28 與 12 陸續推向右側。"
        }
      },
      {
        short: "全部排序完成",
        badge: "SORTED",
        stagePill: "[9, 12, 28, 34]",
        title: "餘下輪次完成：整條陣列升序排列完畢！",
        desc: "第 2 輪鎖定 28，第 3 輪把 9 換到最左邊，最終得到完全排序的 [9, 12, 28, 34]。",
        calloutLabel: "時間複雜度",
        calloutText: "冒泡排序平均與最壞時間複雜度皆為 O(n²)。",
        lines: [2, 3],
        blocks: [
          { id: "v9", val: 9, x: 0, z: 0, state: "done" },
          { id: "v12", val: 12, x: 1, z: 0, state: "done" },
          { id: "v28", val: 28, x: 2, z: 0, state: "done" },
          { id: "v34", val: 34, x: 3, z: 0, state: "done" }
        ],
        pills: [{ x: 1.5, z: 0.8, text: "升序排列完成！", tone: "mint" }],
        ctx: {
          title: "冒泡排序進度",
          pill: "完成",
          rows: [
            { k: "最終陣列", v: "[9, 12, 28, 34]", active: true },
            { k: "時間複雜度", v: "O(n²)", active: false }
          ],
          note: "所有元素已按升序就位。"
        }
      }
    ]
  },

  "22": {
    title: "L22 插入排序法（Insertion Sort）：摸牌插回已排序區",
    subtitle: "Ch.22 · 抽出 key 懸浮、較大方塊右移、插入空位",
    view: { unit: 66, ox: 225, oy: 150 },
    tray: { count: 4, startIdx: 0 },
    code: [
      "a = [15, 29, 12, 40]",
      "key = a[2]             # 抽出 12",
      "j = 1",
      "while j >= 0 and a[j] > key:",
      "    a[j + 1] = a[j]    # 右移讓位",
      "    j = j - 1",
      "a[j + 1] = key         # 插入空位"
    ],
    steps: [
      {
        short: "抽出 key=12",
        badge: "PICK KEY",
        stagePill: "已排序：[15, 29] · 抽出 12",
        title: "左邊 [15, 29] 已排好，抽出第 3 張牌 key = 12",
        desc: "將 a[2] = 12 懸浮抽起存入 key，準備向左比較並把它插回左側正確位置。",
        calloutLabel: "撲克牌比喻",
        calloutText: "插入排序就像整理手上的撲克牌：每抽一張新牌，就插回左邊已排好的手牌中。",
        lines: [1, 2, 3],
        blocks: [
          { id: "k15", val: 15, x: 0, z: 0, state: "done" },
          { id: "k29", val: 29, x: 1, z: 0, state: "done" },
          { id: "k12", val: 12, x: 2, z: 1.1, state: "active" },
          { id: "k40", val: 40, x: 3, z: 0, state: "idle" }
        ],
        pills: [{ x: 2.5, z: 1.75, text: "抽出 key = 12", tone: "primary" }],
        ctx: {
          title: "插入排序狀態",
          pill: "key = 12",
          rows: [
            { k: "左側已排序區", v: "[15, 29]", active: false },
            { k: "待插入 key", v: "12", active: true }
          ],
          note: "準備從 j = 1（29）開始向左比較。"
        }
      },
      {
        short: "29, 15 右移",
        badge: "SHIFT",
        stagePill: "29→a[2], 15→a[1]",
        title: "29 與 15 都大於 12：兩塊依序向右平移讓位",
        desc: "29 > 12 右移到索引 2；15 > 12 右移到索引 1，最後 j 變成 -1，最左邊索引 0 騰出空位！",
        calloutLabel: "非兩兩交換",
        calloutText: "插入排序用「平移覆寫」而非完整三步交換，在近乎已排序資料上表現極快（O(n)）。",
        lines: [4, 5, 6],
        blocks: [
          { id: "k15", val: 15, x: 1, z: 0.14, state: "cyan" },
          { id: "k29", val: 29, x: 2, z: 0.14, state: "cyan" },
          { id: "k12", val: 12, x: 0, z: 1.05, state: "active" },
          { id: "k40", val: 40, x: 3, z: 0, state: "idle" }
        ],
        pills: [{ x: 0.5, z: 1.7, text: "j = -1 → 落入 a[0]", tone: "primary" }],
        ctx: {
          title: "插入排序狀態",
          pill: "右移 2 次",
          rows: [
            { k: "右移元素", v: "29 → 15", active: true },
            { k: "目標落點 j + 1", v: "索引 0", active: true }
          ],
          note: "空位已清出，準備放下 12。"
        }
      },
      {
        short: "落格排序完成",
        badge: "INSERTED",
        stagePill: "[12, 15, 29, 40]",
        title: "12 落入索引 0！連同 40 整條陣列完全排好",
        desc: "執行 a[0] = 12，前 3 格變成 [12, 15, 29]，而最後的 40 本身已大於 29 無需移動，排序完成！",
        calloutLabel: "三法比較",
        calloutText: "資料本身「幾乎已排好」時，插入排序最快可達 O(n)。",
        lines: [7],
        blocks: [
          { id: "k12", val: 12, x: 0, z: 0, state: "done" },
          { id: "k15", val: 15, x: 1, z: 0, state: "done" },
          { id: "k29", val: 29, x: 2, z: 0, state: "done" },
          { id: "k40", val: 40, x: 3, z: 0, state: "done" }
        ],
        pills: [{ x: 0.5, z: 0.75, text: "a[0] = 12 完成！", tone: "mint" }],
        ctx: {
          title: "插入排序狀態",
          pill: "完成",
          rows: [
            { k: "最終陣列", v: "[12, 15, 29, 40]", active: true },
            { k: "最佳 / 最壞", v: "O(n) / O(n²)", active: false }
          ],
          note: "完整示範抽出 → 右移 → 插入三部曲。"
        }
      }
    ]
  },

  "23": {
    title: "L23 字串處理、ASCII 編碼轉換與檔案寫入",
    subtitle: "Ch.23 · ord() 轉編碼、凱撒位移 +1、chr() 還原字元",
    view: { unit: 68, ox: 235, oy: 155 },
    tray: { count: 3, startIdx: 0, labels: ["s[0]", "s[1]", "s[2]"] },
    code: [
      "s = 'CAT'",
      "out = ''",
      "for i in range(0, len(s)):",
      "    code = ord(s[i]) + 1",
      "    out = out + chr(code)",
      "# 結果 'DBU' 可寫入文字檔"
    ],
    steps: [
      {
        short: "拆解字元",
        badge: "INIT",
        stagePill: "s = 'CAT'（3 個字元格）",
        title: "字串就像只讀的字元陣列：'C'、'A'、'T'",
        desc: "字串可像列表一樣用索引 s[0]、s[1]、s[2] 逐格取出每個字元。",
        calloutLabel: "ASCII 基礎",
        calloutText: "大寫字母 'A'–'Z' 的 ASCII 編碼連續排列在 65–90（'a'–'z' 為 97–122）。",
        lines: [1, 2],
        blocks: [
          { id: "c0", val: "'C'", sub: "67", x: 0, z: 0, state: "idle" },
          { id: "c1", val: "'A'", sub: "65", x: 1, z: 0, state: "idle" },
          { id: "c2", val: "'T'", sub: "84", x: 2, z: 0, state: "idle" }
        ],
        pills: [{ x: 1.5, z: 0.72, text: "ord('A') = 65", tone: "cyan" }],
        ctx: {
          title: "ASCII 編碼轉換表",
          pill: "out = ''",
          rows: [
            { k: "ord('C')", v: "67", active: false },
            { k: "ord('A')", v: "65", active: false },
            { k: "ord('T')", v: "84", active: false }
          ],
          note: "準備逐字轉成編碼加 1 再轉回字元。"
        }
      },
      {
        short: "編碼位移 +1",
        badge: "ORD + 1",
        stagePill: "67→68, 65→66, 84→85",
        title: "ord(s[i]) + 1 把每個字元的 ASCII 碼推進 1 格",
        desc: "將字元轉成整數編碼並加 1：67 → 68、65 → 66、84 → 85。",
        calloutLabel: "互逆函數",
        calloutText: "ord(字元) → 整數編碼；chr(整數編碼) → 還原為字元。",
        lines: [3, 4],
        blocks: [
          { id: "c0", val: "68", sub: "67+1", x: 0, z: 0.22, state: "active" },
          { id: "c1", val: "66", sub: "65+1", x: 1, z: 0.22, state: "active" },
          { id: "c2", val: "85", sub: "84+1", x: 2, z: 0.22, state: "active" }
        ],
        pills: [{ x: 1.5, z: 0.92, text: "全體 ASCII + 1", tone: "primary" }],
        ctx: {
          title: "ASCII 編碼轉換表",
          pill: "位移完成",
          rows: [
            { k: "67 + 1", v: "68 ('D')", active: true },
            { k: "65 + 1", v: "66 ('B')", active: true },
            { k: "84 + 1", v: "85 ('U')", active: true }
          ],
          note: "即將用 chr() 還原並拼接成新字串。"
        }
      },
      {
        short: "chr 還原輸出",
        badge: "DONE",
        stagePill: "out = 'DBU'",
        title: "chr(code) 還原為 'D'、'B'、'U' 並拼成 'DBU'",
        desc: "逐字透過 out = out + chr(code) 串接成加密字串 'DBU'，接著即可透過 open(..., 'w') 寫入文字檔保存。",
        calloutLabel: "檔案關閉",
        calloutText: "讀寫文字檔後切記呼叫 f.close()（或使用 with open(...)），避免資料未寫入磁碟。",
        lines: [5, 6],
        blocks: [
          { id: "c0", val: "'D'", sub: "68", x: 0, z: 0, state: "done" },
          { id: "c1", val: "'B'", sub: "66", x: 1, z: 0, state: "done" },
          { id: "c2", val: "'U'", sub: "85", x: 2, z: 0, state: "done" }
        ],
        pills: [{ x: 1.5, z: 0.78, text: "最終密文：'DBU'", tone: "mint" }],
        ctx: {
          title: "ASCII 編碼轉換表",
          pill: "完成",
          rows: [
            { k: "原字串 s", v: "'CAT'", active: false },
            { k: "結果 out", v: "'DBU'", active: true }
          ],
          note: "完成字串編碼轉換與拼接。"
        }
      }
    ]
  }
};
