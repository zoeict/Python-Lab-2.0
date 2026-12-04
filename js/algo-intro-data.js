/* ============================================================
   PYTHON LAB TERM 2 — TOPIC_ANIMATIONS (All 12 Lessons: ch 12..23)
   100% HKDSE Standard Python (No shorthand +=) & Hong Kong ICT Terms
   ============================================================ */
(function (global) {
  'use strict';

  global.TOPIC_ANIMATIONS = {
    // =================================================================
    // ch 12 (L36): 嵌套循環（Nested Loops）與算法效率比較
    // =================================================================
    12: {
      ch: 12,
      lcode: 'L36',
      title: '嵌套循環（Nested Loops）與執行次數',
      metaphorLabel: '雙層圓角循環跑道 × 3×2 產出矩陣',
      sceneType: 'nested_loop',
      codeFile: 'nested_loop.py',
      code: [
        'runs = 0',
        'for i in range(1, 4):',
        '    for j in range(1, 3):',
        '        runs = runs + 1',
        '        print(i, j)',
        'print("總次數:", runs)'
      ],
      steps: [
        {
          op: 'INIT', opTone: 'tertiary', shortLabel: '初始化計數',
          title: '建立計數變量 runs',
          desc: '進入嵌套循環前，先將累計執行次數 runs 設為 0，準備記錄內循環體總共執行多少次。',
          tip: '總執行次數公式 = 外循環次數 × 內循環次數（本例為 3 × 2 = 6 次）。',
          lines: [1],
          scene: { phase: 'init', iVal: null, jVal: null, runs: 0, filled: [], dotPos: { x: 46, y: 120 } },
          stateCard: {
            title: '每輪追蹤表（Iteration Trace）', badge: 'O(N × M)',
            metrics: [{ label: '外循環 i', value: '—' }, { label: '內循環 j', value: '—' }, { label: 'runs', value: '0', changed: true }],
            note: '外循環尚未啟動，所有產出方塊處於待命狀態。'
          }
        },
        {
          op: 'LOOP', opTone: 'primary', shortLabel: '外循環 i=1',
          title: '外循環第 1 輪啟動（i = 1）',
          desc: '外循環取得第一個值 i = 1，隨即進入內層跑道；必須等內循環完整跑完所有 j，外循環才會進入 i = 2。',
          tip: '外循環每走 1 步，內循環就要完整跑完一整個週期。',
          lines: [2],
          scene: { phase: 'outer', iVal: 1, jVal: null, runs: 0, filled: [], dotPos: { x: 149, y: 76 } },
          stateCard: {
            title: '每輪追蹤表（Iteration Trace）', badge: '第 1 輪外循環',
            headers: ['i', 'j', 'runs', '輸出'],
            rows: [{ cells: ['1', '準備中', '0', '—'], changed: true }]
          }
        },
        {
          op: 'BODY', opTone: 'primary', shortLabel: '內循環 (1,1)',
          title: '內循環第 1 步：i = 1, j = 1',
          desc: '內循環取 j = 1，執行 runs = runs + 1 變成 1，並輸出 (1, 1)，右側矩陣第 1 格亮起主色。',
          tip: 'HKDSE 標準 Python 一律寫作 runs = runs + 1。',
          lines: [3, 4, 5],
          scene: { phase: 'body', iVal: 1, jVal: 1, runs: 1, filled: ['1,1'], current: '1,1', dotPos: { x: 149, y: 128 } },
          stateCard: {
            title: '每輪追蹤表（Iteration Trace）', badge: '1 / 6 次',
            headers: ['i', 'j', 'runs', '輸出'],
            rows: [{ cells: ['1', '1', '1', '1 1'], changed: true }]
          }
        },
        {
          op: 'BODY', opTone: 'primary', shortLabel: '內循環 (1,2)',
          title: '內循環第 2 步：i = 1, j = 2',
          desc: 'i 維持為 1，內循環推進至 j = 2，runs 增至 2 並輸出 (1, 2)。內循環完成本輪！',
          tip: '內循環的 range(1, 3) 只包含 1 與 2，不包括終止值 3。',
          lines: [3, 4, 5],
          scene: { phase: 'body', iVal: 1, jVal: 2, runs: 2, filled: ['1,1', '1,2'], current: '1,2', dotPos: { x: 234, y: 200 } },
          stateCard: {
            title: '每輪追蹤表（Iteration Trace）', badge: '2 / 6 次',
            headers: ['i', 'j', 'runs', '輸出'],
            rows: [
              { cells: ['1', '1', '1', '1 1'], done: true },
              { cells: ['1', '2', '2', '1 2'], changed: true }
            ]
          }
        },
        {
          op: 'LOOP', opTone: 'primary', shortLabel: '外循環 i=2',
          title: '外循環推進至 i = 2，內循環重新歸零',
          desc: '回到外跑道，i 更新為 2；內循環重新由 j = 1 開始執行至 j = 2，累計執行 4 次。',
          tip: '每當外循環進入下一輪，內循環的計數器 j 都會重新由起點開始。',
          lines: [2, 3, 4, 5],
          scene: { phase: 'body', iVal: 2, jVal: 2, runs: 4, filled: ['1,1', '1,2', '2,1', '2,2'], current: '2,2', dotPos: { x: 149, y: 276 } },
          stateCard: {
            title: '每輪追蹤表（Iteration Trace）', badge: '4 / 6 次',
            headers: ['i', 'j', 'runs', '輸出'],
            rows: [
              { cells: ['1', '1..2', '2', '(1,1) (1,2)'], done: true },
              { cells: ['2', '1..2', '4', '(2,1) (2,2)'], changed: true }
            ]
          }
        },
        {
          op: 'DONE', opTone: 'secondary', shortLabel: '全部完成 6 次',
          title: '外循環完成 i = 3，印出總次數 6',
          desc: '第 3 輪完成 (3, 1) 與 (3, 2) 後結束嵌套循環，輸出總次數 6。若內外均跑 N 次，總步數為 N²。',
          tip: '演算法比較：當 N 很大時，單循環 O(N) 比雙層嵌套循環 O(N²) 快得多。',
          lines: [6],
          scene: { phase: 'done', iVal: 3, jVal: 2, runs: 6, filled: ['1,1', '1,2', '2,1', '2,2', '3,1', '3,2'], current: '3,2', dotPos: { x: 149, y: 312 } },
          stateCard: {
            title: '執行效率總結', badge: '總次數 = 6',
            metrics: [{ label: '外循環', value: '3 次' }, { label: '內循環', value: '2 次' }, { label: '總執行', value: '6 次', changed: true }],
            note: '若改為 N × N 嵌套循環，時間複雜度為 O(N²)。'
          }
        }
      ]
    },

    // =================================================================
    // ch 13 (L39): 二維陣列（2D List）建立與行列遍歷
    // =================================================================
    13: {
      ch: 13,
      lcode: 'L39',
      title: '二維陣列（2D List）行優先遍歷與每列求和',
      metaphorLabel: '圓角等距 3×3 矩陣格 × 累加槽',
      sceneType: 'matrix_2d',
      codeFile: 'matrix_row_sum.py',
      code: [
        'A = [[70, 80, 90], [60, 85, 75], [95, 88, 92]]',
        'for r in range(0, 3):',
        '    row_sum = 0',
        '    for c in range(0, 3):',
        '        row_sum = row_sum + A[r][c]',
        '    print("列", r, "總分:", row_sum)'
      ],
      steps: [
        {
          op: 'INIT', opTone: 'tertiary', shortLabel: '建立 2D 陣列',
          title: '載入 3 列 × 3 欄二維列表 A',
          desc: 'A[r][c] 的第一個索引 r 代表列（Row），第二個索引 c 代表欄（Column），索引均由 0 開始。',
          tip: '記憶口訣：先列後欄（Row first, Column second）。',
          lines: [1],
          scene: { activeRow: null, activeCell: null, visited: [], rowSum: 0, sumChanged: false },
          stateCard: {
            title: '目前座標與累加結果', badge: '3 × 3 矩陣',
            metrics: [{ label: 'r (列)', value: '—' }, { label: 'c (欄)', value: '—' }, { label: 'row_sum', value: '—' }],
            note: '每個等距方塊標示其分數與座標 [r][c]。'
          }
        },
        {
          op: 'INIT', opTone: 'primary', shortLabel: '重設 row_sum',
          title: '進入第 0 列並將 row_sum 重設為 0',
          desc: '外循環選定 r = 0，緊接著把 row_sum 設為 0。注意 row_sum = 0 必須放在外循環內、內循環前！',
          tip: '若錯放在外循環外，第 1 列就會錯誤累加到第 0 列的分數。',
          lines: [2, 3],
          scene: { activeRow: 0, activeCell: null, visited: [], rowSum: 0, sumChanged: true },
          stateCard: {
            title: '目前座標與累加結果', badge: 'row 0 就緒',
            metrics: [{ label: 'r (列)', value: '0', changed: true }, { label: 'c (欄)', value: '待命' }, { label: 'row_sum', value: '0', changed: true }]
          }
        },
        {
          op: 'READ', opTone: 'primary', shortLabel: '讀取 A[0][0]',
          title: '掃描 A[0][0] = 70 並累加至 row_sum',
          desc: '內循環從 c = 0 開始，讀取 A[0][0]（70）沿圓弧加入右側累加槽，row_sum 由 0 變為 70。',
          tip: '行優先遍歷（Row-major）會先沿同一列由左至右掃完所有欄。',
          lines: [4, 5],
          scene: { activeRow: 0, activeCell: [0, 0], visited: ['0,0'], rowSum: 70, sumChanged: true },
          stateCard: {
            title: '目前座標與累加結果', badge: 'A[0][0] → 70',
            metrics: [{ label: '座標', value: '[0][0]', changed: true }, { label: '數值', value: '70' }, { label: 'row_sum', value: '70', changed: true }]
          }
        },
        {
          op: 'READ', opTone: 'primary', shortLabel: '讀取 A[0][1]',
          title: '掃描 A[0][1] = 80，row_sum 更新為 150',
          desc: 'c 推進至 1，讀取 A[0][1]（80），row_sum = 70 + 80 = 150。',
          tip: '已走訪的格子自動染上柔和次要色，方便追蹤進度。',
          lines: [4, 5],
          scene: { activeRow: 0, activeCell: [0, 1], visited: ['0,0', '0,1'], rowSum: 150, sumChanged: true },
          stateCard: {
            title: '目前座標與累加結果', badge: 'A[0][1] → 80',
            metrics: [{ label: '座標', value: '[0][1]', changed: true }, { label: '數值', value: '80' }, { label: 'row_sum', value: '150', changed: true }]
          }
        },
        {
          op: 'READ', opTone: 'primary', shortLabel: '讀取 A[0][2]',
          title: '掃描 A[0][2] = 90，印出列 0 總分 240',
          desc: '內循環讀取最後一欄 c = 2，row_sum 變成 240；離開內循環後即輸出「列 0 總分: 240」。',
          tip: '輸出每列總分必須放在內循環結束後、外循環體之內。',
          lines: [4, 5, 6],
          scene: { activeRow: 0, activeCell: [0, 2], visited: ['0,0', '0,1', '0,2'], rowSum: 240, sumChanged: true },
          stateCard: {
            title: '目前座標與累加結果', badge: '列 0 完成',
            headers: ['列 r', '元素', 'row_sum'],
            rows: [{ cells: ['0', '70 + 80 + 90', '240'], changed: true }]
          }
        },
        {
          op: 'DONE', opTone: 'secondary', shortLabel: '轉至列 1 重設',
          title: '外循環進入 r = 1，row_sum 歸零再累加',
          desc: '進入第 1 列時 row_sum 重新歸零，再依序加上 60、85、75 得出 220，不與第 0 列混淆。',
          tip: '若要計算整張表的總分，才需在外循環前另外建立一個 total = 0。',
          lines: [2, 3, 4, 5, 6],
          scene: { activeRow: 1, activeCell: [1, 2], visited: ['0,0', '0,1', '0,2', '1,0', '1,1', '1,2'], rowSum: 220, sumChanged: true },
          stateCard: {
            title: '各列總分紀錄', badge: '獨立歸零',
            headers: ['列 r', '元素', 'row_sum'],
            rows: [
              { cells: ['0', '70, 80, 90', '240'], done: true },
              { cells: ['1', '60, 85, 75', '220'], changed: true }
            ]
          }
        }
      ]
    },

    // =================================================================
    // ch 14 (L43): 二維陣列綜合實戰（2D→1D 壓平）
    // =================================================================
    14: {
      ch: 14,
      lcode: 'L43',
      title: '二維陣列壓平為一維（2D → 1D 索引映射）',
      metaphorLabel: '2×3 圓角矩陣 × 1D 連續基座弧線映射',
      sceneType: 'matrix_to_1d',
      codeFile: 'flatten_2d.py',
      code: [
        'grid = [["X", "O", "X"], ["O", "X", "O"]]',
        'cols = 3',
        'flat = ["", "", "", "", "", ""]',
        'for i in range(0, 2):',
        '    for j in range(0, cols):',
        '        idx = i * cols + j',
        '        flat[idx] = grid[i][j]'
      ],
      steps: [
        {
          op: 'INIT', opTone: 'tertiary', shortLabel: '準備 2D 與 1D',
          title: '建立 2×3 棋盤 grid 與 6 格空陣列 flat',
          desc: '電腦記憶體本質上是一維連續空間，透過公式 idx = i * cols + j 可把二維座標精準對應到一維索引。',
          tip: '0-based 公式：i * cols + j；若 DSE 題目用 1-based，則為 (i - 1) * cols + j。',
          lines: [1, 2, 3],
          scene: { flat: ['', '', '', '', '', ''], activeRC: null, targetIdx: null },
          stateCard: {
            title: '2D → 1D 索引對照表', badge: 'cols = 3',
            metrics: [{ label: '列數 rows', value: '2' }, { label: '欄數 cols', value: '3' }, { label: '總格數', value: '6', changed: true }]
          }
        },
        {
          op: 'MAP', opTone: 'primary', shortLabel: '[0][0] → flat[0]',
          title: '映射第一格：i = 0, j = 0 → idx = 0',
          desc: '計算 idx = 0 * 3 + 0 = 0，將 grid[0][0] 的 "X" 放入 flat[0]。',
          tip: '第 0 列的每格索引剛好等於欄號 j。',
          lines: [4, 5, 6, 7],
          scene: { flat: ['X', '', '', '', '', ''], activeRC: [0, 0], targetIdx: 0, formulaLabel: '0×3+0 = 0' },
          stateCard: {
            title: '2D → 1D 索引對照表', badge: 'idx = 0',
            headers: ['2D 座標', '計算公式', '1D 索引', '值'],
            rows: [{ cells: ['[0][0]', '0 * 3 + 0', 'flat[0]', '"X"'], changed: true }]
          }
        },
        {
          op: 'MAP', opTone: 'primary', shortLabel: '[0][1] → flat[1]',
          title: '映射第二格：i = 0, j = 1 → idx = 1',
          desc: '計算 idx = 0 * 3 + 1 = 1，將 grid[0][1] 的 "O" 寫入 flat[1]。',
          tip: '同一列內每向右移 1 欄，一維索引就加 1。',
          lines: [5, 6, 7],
          scene: { flat: ['X', 'O', '', '', '', ''], activeRC: [0, 1], targetIdx: 1, formulaLabel: '0×3+1 = 1' },
          stateCard: {
            title: '2D → 1D 索引對照表', badge: 'idx = 1',
            headers: ['2D 座標', '計算公式', '1D 索引', '值'],
            rows: [
              { cells: ['[0][0]', '0 * 3 + 0', 'flat[0]', '"X"'], done: true },
              { cells: ['[0][1]', '0 * 3 + 1', 'flat[1]', '"O"'], changed: true }
            ]
          }
        },
        {
          op: 'MAP', opTone: 'primary', shortLabel: '[0][2] → flat[2]',
          title: '完成第 0 列：i = 0, j = 2 → idx = 2',
          desc: '計算 idx = 0 * 3 + 2 = 2，第 0 列的三個元素已連續填滿 flat[0..2]。',
          tip: '完成整列後，下一列會跳過 cols（3）格。',
          lines: [5, 6, 7],
          scene: { flat: ['X', 'O', 'X', '', '', ''], activeRC: [0, 2], targetIdx: 2, formulaLabel: '0×3+2 = 2' },
          stateCard: {
            title: '2D → 1D 索引對照表', badge: '第 0 列完成',
            headers: ['2D 座標', '計算公式', '1D 索引', '值'],
            rows: [
              { cells: ['[0][0..1]', '0 * 3 + j', 'flat[0..1]', 'X, O'], done: true },
              { cells: ['[0][2]', '0 * 3 + 2', 'flat[2]', '"X"'], changed: true }
            ]
          }
        },
        {
          op: 'MAP', opTone: 'primary', shortLabel: '[1][0] → flat[3]',
          title: '換列關鍵步：i = 1, j = 0 → idx = 3',
          desc: '進入第 1 列！i * cols = 1 * 3 = 3，剛好跳過前 3 格，將 grid[1][0] 放入 flat[3]。',
          tip: '乘以 cols（每列欄數）而非 rows，是考試最常考的細節！',
          lines: [4, 5, 6, 7],
          scene: { flat: ['X', 'O', 'X', 'O', '', ''], activeRC: [1, 0], targetIdx: 3, formulaLabel: '1×3+0 = 3' },
          stateCard: {
            title: '2D → 1D 索引對照表', badge: '換列偏移 +3',
            headers: ['2D 座標', '計算公式', '1D 索引', '值'],
            rows: [
              { cells: ['[0][0..2]', '0 * 3 + j', 'flat[0..2]', 'X, O, X'], done: true },
              { cells: ['[1][0]', '1 * 3 + 0', 'flat[3]', '"O"'], changed: true }
            ]
          }
        },
        {
          op: 'DONE', opTone: 'secondary', shortLabel: '全表壓平完成',
          title: '完成所有映射：[1][2] → flat[5]',
          desc: '全部 6 個元素已按行優先次序完整壓平至 flat = ["X","O","X","O","X","O"]。反向還原只需 i = idx // cols、j = idx % cols。',
          tip: '1D 轉回 2D 公式：row = idx // cols，col = idx % cols。',
          lines: [6, 7],
          scene: { flat: ['X', 'O', 'X', 'O', 'X', 'O'], activeRC: [1, 2], targetIdx: 5, formulaLabel: '1×3+2 = 5' },
          stateCard: {
            title: '壓平結果與反向公式', badge: '6 / 6 完成',
            metrics: [{ label: '1D 結果', value: 'X O X O X O', changed: true }, { label: '反推列', value: 'idx // 3' }, { label: '反推欄', value: 'idx % 3' }]
          }
        }
      ]
    },

    // =================================================================
    // ch 15 (L46): 子程式基礎、def / return 與模組化設計
    // =================================================================
    15: {
      ch: 15,
      lcode: 'L46',
      title: '子程式調用、參數傳入與 return 回傳（Call Stack）',
      metaphorLabel: '圓角立體層疊呼叫堆疊（Call Stack）',
      sceneType: 'call_stack',
      codeFile: 'subprogram_return.py',
      code: [
        'def calc_area(w, h):',
        '    area = w * h',
        '    return area',
        '',
        'a = calc_area(5, 8)',
        'print(a)'
      ],
      steps: [
        {
          op: 'INIT', opTone: 'tertiary', shortLabel: '定義子程式',
          title: 'Python 登記子程式 calc_area(w, h)',
          desc: '執行到 def 時只會把子程式結構記下，並不會立刻執行裡面的程式碼，程式會繼續往下走到主程式。',
          tip: 'w 與 h 是形式參數（Formal Parameters），目前尚未獲得實際數值。',
          lines: [1],
          scene: {
            frames: [{ id: 'main', name: 'main() 主程式', vars: 'calc_area 已定義', state: 'idle' }],
            statusPill: '等待調用 calc_area'
          },
          stateCard: {
            title: 'Call Stack 呼叫堆疊狀態', badge: '1 層框架',
            headers: ['層級', '框架', '變量狀態'],
            rows: [{ cells: ['1', 'main()', 'a 尚未建立'], changed: true }]
          }
        },
        {
          op: 'CALL', opTone: 'primary', shortLabel: '傳入實參 5, 8',
          title: '主程式調用 calc_area(5, 8) 並壓入新框架',
          desc: '實際參數 5 與 8 沿圓弧傳入新建立的 calc_area 框架，對應綁定到形式參數 w = 5、h = 8。',
          tip: '主程式會暫停在第 5 行，等待子程式完成運算並回傳結果。',
          lines: [5, 1],
          scene: {
            frames: [
              { id: 'main', name: 'main() 主程式', vars: '等待回傳值 → a', state: 'shifted' },
              { id: 'fn', name: 'calc_area(w, h)', vars: 'w = 5, h = 8', state: 'active', pop: true }
            ],
            callArrow: '傳入 (5, 8)',
            statusPill: 'PUSH 框架至 Call Stack'
          },
          stateCard: {
            title: 'Call Stack 呼叫堆疊狀態', badge: '2 層框架',
            headers: ['層級', '框架', '參數／局部變量'],
            rows: [
              { cells: ['2 (頂)', 'calc_area', 'w=5, h=8'], changed: true },
              { cells: ['1 (底)', 'main()', '暫停於第 5 行'] }
            ]
          }
        },
        {
          op: 'CALC', opTone: 'primary', shortLabel: '計算 area=40',
          title: '在局部框架內計算 area = 5 * 8 = 40',
          desc: '子程式利用局部參數計算出 area = 40，此局部變量只存在於 calc_area 框架之中。',
          tip: '模組化好處：主程式無需理會計算細節，只需傳入長闊即可。',
          lines: [2],
          scene: {
            frames: [
              { id: 'main', name: 'main() 主程式', vars: '等待回傳值 → a', state: 'idle' },
              { id: 'fn', name: 'calc_area(w, h)', vars: 'w=5, h=8, area=40', state: 'active' }
            ],
            statusPill: 'area = 40'
          },
          stateCard: {
            title: 'Call Stack 呼叫堆疊狀態', badge: '局部運算',
            headers: ['層級', '框架', '參數／局部變量'],
            rows: [
              { cells: ['2 (頂)', 'calc_area', 'w=5, h=8, area=40'], changed: true },
              { cells: ['1 (底)', 'main()', '暫停於第 5 行'] }
            ]
          }
        },
        {
          op: 'RETURN', opTone: 'secondary', shortLabel: '回傳 40 給 a',
          title: '執行 return area，將 40 沿弧線帶回主程式',
          desc: 'return 把結果 40 交回第 5 行的調用位置並存入變量 a，同時準備銷毀 calc_area 局部框架。',
          tip: '如果忘記寫 return，子程式會預設回傳 None。',
          lines: [3, 5],
          scene: {
            frames: [
              { id: 'main', name: 'main() 主程式', vars: 'a = 40', state: 'done', pop: true },
              { id: 'fn', name: 'calc_area(w, h)', vars: '回傳 40 並釋放', state: 'ghost' }
            ],
            returnArrow: 'return 40',
            statusPill: 'POP 框架並回傳 40',
            statusTone: 'secondary'
          },
          stateCard: {
            title: 'Call Stack 呼叫堆疊狀態', badge: '回傳 40',
            headers: ['層級', '框架', '變量狀態'],
            rows: [{ cells: ['1', 'main()', 'a = 40（calc_area 已釋放）'], changed: true }]
          }
        },
        {
          op: 'DONE', opTone: 'secondary', shortLabel: '輸出結果 40',
          title: '主程式恢復執行：print(a) 輸出 40',
          desc: '子程式框架已完全回收，主程式順利印出 40。同一函數之後可隨時重複調用計算其他長方形面積。',
          tip: '重複使用子程式可減少冗餘代碼並方便獨立除錯。',
          lines: [6],
          scene: {
            frames: [{ id: 'main', name: 'main() 主程式', vars: 'a = 40 → 輸出 40', state: 'done' }],
            statusPill: '輸出：40',
            statusTone: 'secondary'
          },
          stateCard: {
            title: '執行結果總結', badge: '完成',
            metrics: [{ label: '實參', value: '5, 8' }, { label: '回傳值', value: '40', changed: true }, { label: '螢幕輸出', value: '40', changed: true }]
          }
        }
      ]
    },

    // =================================================================
    // ch 16 (L49): 變量範圍（局部 vs 全程）與參數傳遞
    // =================================================================
    16: {
      ch: 16,
      lcode: 'L49',
      title: '變量範圍（Global vs Local）與可變列表傳遞',
      metaphorLabel: '左右分區記憶體平台（Global × Local）',
      sceneType: 'scope_memory',
      codeFile: 'scope_demo.py',
      code: [
        'total = 10',
        'scores = [60, 70]',
        'def add_bonus(arr):',
        '    global total',
        '    total = total + 5',
        '    arr[0] = arr[0] + 5',
        'add_bonus(scores)'
      ],
      steps: [
        {
          op: 'INIT', opTone: 'tertiary', shortLabel: '建立全程變量',
          title: '主程式在 Global 空間建立 total 與 scores',
          desc: '在子程式外定義的 total = 10 與列表 scores = [60, 70] 屬於全程變量（Global Variables）。',
          tip: '主程式與所有子程式都可讀取全程變量，但修改前需留意規則。',
          lines: [1, 2],
          scene: {
            localActive: false, localReleased: false,
            globals: [
              { name: 'total', val: '10', state: 'active', pop: true },
              { name: 'scores', val: '[60, 70]', state: 'aux', pop: true }
            ],
            locals: []
          },
          stateCard: {
            title: '記憶體作用域追蹤表', badge: 'Global 就緒',
            headers: ['作用域', '變量', '數值'],
            rows: [
              { cells: ['Global', 'total', '10'], changed: true },
              { cells: ['Global', 'scores', '[60, 70]'], changed: true }
            ]
          }
        },
        {
          op: 'CALL', opTone: 'primary', shortLabel: '傳入可變列表',
          title: '調用 add_bonus(scores)：arr 指向同一列表',
          desc: '把可變物件（list）傳給形式參數 arr 時，arr 直接參照 Global 的同一個列表物件，而非複製副本。',
          tip: '若是傳入整數或字串（不可變物件），在函數內修改參數不會影響外部變量。',
          lines: [7, 3],
          scene: {
            localActive: true, localReleased: false,
            globals: [
              { name: 'total', val: '10', state: 'idle' },
              { name: 'scores', val: '[60, 70]', state: 'aux' }
            ],
            locals: [
              { name: 'arr', val: '參照 scores', state: 'active', pop: true }
            ],
            link: { from: 'l_arr', to: 'g_scores', label: '指向同一列表' }
          },
          stateCard: {
            title: '記憶體作用域追蹤表', badge: '參照傳遞',
            headers: ['作用域', '變量', '數值／指向'],
            rows: [
              { cells: ['Global', 'total', '10'] },
              { cells: ['Global', 'scores', '[60, 70]'] },
              { cells: ['Local', 'arr', '→ Global scores'], changed: true }
            ]
          }
        },
        {
          op: 'GLOBAL', opTone: 'primary', shortLabel: '宣告 global',
          title: '宣告 global total 並修改為 15',
          desc: '因為先寫了 global total，子程式獲得權限直接修改左側 Global 區的 total，由 10 變成 15。',
          tip: '若沒有寫 global total 就直接寫 total = total + 5，Python 會報 UnboundLocalError！',
          lines: [4, 5],
          scene: {
            localActive: true, localReleased: false,
            globals: [
              { name: 'total', val: '15', state: 'active', pop: true },
              { name: 'scores', val: '[60, 70]', state: 'aux' }
            ],
            locals: [
              { name: 'global', val: '授權 total', state: 'shifted' },
              { name: 'arr', val: '參照 scores', state: 'idle' }
            ],
            link: { from: 'l_global', to: 'g_total', label: 'total = 10 + 5' }
          },
          stateCard: {
            title: '記憶體作用域追蹤表', badge: 'Global 已修改',
            headers: ['作用域', '變量', '數值'],
            rows: [
              { cells: ['Global', 'total', '15（已改）'], changed: true },
              { cells: ['Global', 'scores', '[60, 70]'] }
            ]
          }
        },
        {
          op: 'MUTATE', opTone: 'primary', shortLabel: '改動 arr[0]',
          title: '修改 arr[0] 直接改寫外部 scores[0]',
          desc: '執行 arr[0] = arr[0] + 5 後，由於 arr 與 scores 指向同一列表，外部 scores 立刻變成 [65, 70]。',
          tip: '修改列表元素不需要 global 宣告，因為沒有重新綁定變量名稱。',
          lines: [6],
          scene: {
            localActive: true, localReleased: false,
            globals: [
              { name: 'total', val: '15', state: 'done' },
              { name: 'scores', val: '[65, 70]', state: 'active', pop: true }
            ],
            locals: [
              { name: 'arr', val: 'arr[0] = 65', state: 'shifted' }
            ],
            link: { from: 'l_arr', to: 'g_scores', label: '直接修改原列表' }
          },
          stateCard: {
            title: '記憶體作用域追蹤表', badge: '列表連動更新',
            headers: ['作用域', '變量', '數值'],
            rows: [
              { cells: ['Global', 'total', '15'], done: true },
              { cells: ['Global', 'scores', '[65, 70]（已改）'], changed: true }
            ]
          }
        },
        {
          op: 'DONE', opTone: 'secondary', shortLabel: '局部空間釋放',
          title: '子程式結束：局部變量回收，Global 變更保留',
          desc: '右側 Local 框架隨子程式結束而釋放，但左側 Global 區的 total = 15 與 scores = [65, 70] 永久生效。',
          tip: '應減少濫用 global 變量，改用參數與 return 可令程式更易除錯。',
          lines: [7],
          scene: {
            localActive: false, localReleased: true,
            globals: [
              { name: 'total', val: '15', state: 'done' },
              { name: 'scores', val: '[65, 70]', state: 'done' }
            ],
            locals: []
          },
          stateCard: {
            title: '最終記憶體狀態', badge: 'Local 已釋放',
            metrics: [{ label: 'total', value: '15', changed: true }, { label: 'scores', value: '[65, 70]', changed: true }, { label: 'arr', value: '已釋放' }]
          }
        }
      ]
    },

    // =================================================================
    // ch 17 (L52): 抽象數據結構（一）堆疊（Stack：LIFO）
    // =================================================================
    17: {
      ch: 17,
      lcode: 'L52',
      title: '堆疊（Stack）推入、彈出與上溢邊界（LIFO）',
      metaphorLabel: '圓角立體 STACK 垂直柱 × top 滑動指標',
      sceneType: 'stack_pillar',
      codeFile: 'stack_lifo.py',
      code: [
        'S = ["", "", "", ""]   # MAX = 4',
        'top = -1',
        'top = top + 1; S[top] = "A"   # Push A',
        'top = top + 1; S[top] = "B"   # Push B',
        'item = S[top]; top = top - 1  # Pop -> B',
        '# 若 top == 3 時再 Push -> 上溢 (Overflow)'
      ],
      steps: [
        {
          op: 'INIT', opTone: 'tertiary', shortLabel: '空堆疊 top=-1',
          title: '建立固定容量 4 的空堆疊（top = -1）',
          desc: '以固定陣列模擬堆疊時，空堆疊的頂端指示標 top 設為 -1（0-based）。此時若 Pop 會觸發下溢錯誤（Underflow）。',
          tip: '記住判斷條件：空堆疊 top == -1；滿堆疊 top == MAX - 1。',
          lines: [1, 2],
          scene: { items: [], top: -1, maxCap: 4, activeOp: null },
          stateCard: {
            title: '堆疊狀態與操作紀錄', badge: 'EMPTY',
            metrics: [{ label: 'top 指標', value: '-1', changed: true }, { label: '元素數', value: '0 / 4' }, { label: '原則', value: 'LIFO' }]
          }
        },
        {
          op: 'PUSH', opTone: 'primary', shortLabel: 'Push "A"',
          title: '推入 "A"：先 top = top + 1，再寫入 S[0]',
          desc: 'top 由 -1 升至 0，方塊 "A" 沿圓弧落入堆疊最底層 S[0]。',
          tip: 'Push 次序口訣：先升指標，再放資料！',
          lines: [3],
          scene: {
            items: [{ val: 'A', state: 'active', pop: true }],
            top: 0, maxCap: 4, activeOp: 'PUSH',
            flying: { dir: 'in', val: 'A', state: 'active' }
          },
          stateCard: {
            title: '堆疊狀態與操作紀錄', badge: 'PUSH "A"',
            headers: ['操作', 'top', '堆疊內容（底→頂）'],
            rows: [{ cells: ['Push("A")', '0', '["A"]'], changed: true }]
          }
        },
        {
          op: 'PUSH', opTone: 'primary', shortLabel: 'Push "B"',
          title: '推入 "B"：top 升至 1，疊在 "A" 上方',
          desc: '新項目永遠只由頂端進入，top 滑動指向索引 1 的 "B"。',
          tip: '堆疊只允許在頂端（top）存取，不能直接從底部抽出 "A"。',
          lines: [4],
          scene: {
            items: [{ val: 'A', state: 'done' }, { val: 'B', state: 'active', pop: true }],
            top: 1, maxCap: 4, activeOp: 'PUSH',
            flying: { dir: 'in', val: 'B', state: 'active' }
          },
          stateCard: {
            title: '堆疊狀態與操作紀錄', badge: 'PUSH "B"',
            headers: ['操作', 'top', '堆疊內容（底→頂）'],
            rows: [
              { cells: ['Push("A")', '0', '["A"]'], done: true },
              { cells: ['Push("B")', '1', '["A", "B"]'], changed: true }
            ]
          }
        },
        {
          op: 'POP', opTone: 'secondary', shortLabel: 'Pop 彈出 "B"',
          title: '彈出頂端：先讀取 S[1] ("B")，再 top = top - 1',
          desc: '最後放入的 "B" 最先被取出（LIFO 後進先出），top 隨即降回 0 指回 "A"。',
          tip: 'Pop 次序口訣：先取資料，再降指標！',
          lines: [5],
          scene: {
            items: [{ val: 'A', state: 'done' }],
            top: 0, maxCap: 4, activeOp: 'POP',
            flying: { dir: 'out', val: 'B', state: 'aux' }
          },
          stateCard: {
            title: '堆疊狀態與操作紀錄', badge: 'POP → "B"',
            headers: ['操作', '回傳值', '新 top'],
            rows: [
              { cells: ['Push("B")', '—', '1'], done: true },
              { cells: ['Pop()', '"B"', '0'], changed: true }
            ]
          }
        },
        {
          op: 'LIMIT', opTone: 'warn', shortLabel: '上溢 Overflow',
          title: '容量上限測試：top == 3 時再 Push 觸發上溢',
          desc: '當 4 格全部填滿（top == MAX - 1 = 3），圓角斜紋上限蓋阻擋再推入，否則會引發上溢錯誤（Overflow）。',
          tip: 'DSE 必考：推入前必須先檢查 if top == MAX - 1: 報告上溢！',
          lines: [6],
          scene: {
            items: [
              { val: 'A', state: 'done' },
              { val: 'C', state: 'done' },
              { val: 'D', state: 'done' },
              { val: 'E', state: 'active' }
            ],
            top: 3, maxCap: 4, activeOp: 'OVERFLOW', showLimit: true
          },
          stateCard: {
            title: '邊界檢查總結', badge: 'OVERFLOW',
            metrics: [{ label: 'top', value: '3 (滿)', changed: true }, { label: '上溢條件', value: 'top==3' }, { label: '下溢條件', value: 'top==-1' }]
          }
        }
      ]
    },

    // =================================================================
    // ch 18 (L55): 抽象數據結構（二）循環隊列（Circular Queue）
    // =================================================================
    18: {
      ch: 18,
      lcode: 'L55',
      title: '循環隊列（Circular Queue）先進先出與模數繞回',
      metaphorLabel: '圓角 4 格環形軌道 × front / rear 雙指標',
      sceneType: 'circular_queue',
      codeFile: 'circular_queue.py',
      code: [
        'Q = ["", "", "", ""]   # size = 4',
        'front = 0; rear = -1; count = 0',
        'rear = (rear + 1) % 4; Q[rear] = "P1"  # Enqueue',
        'rear = (rear + 1) % 4; Q[rear] = "P2"  # Enqueue',
        'front = (front + 1) % 4                # Dequeue P1',
        'rear = (rear + 1) % 4; Q[rear] = "P5"  # 繞回索引 0'
      ],
      steps: [
        {
          op: 'INIT', opTone: 'tertiary', shortLabel: '空循環隊列',
          title: '建立 4 格循環隊列（size = 4）',
          desc: '隊列採用先進先出（FIFO）。循環隊列把頭尾相連，配合餘數運算符 % 重用前端空位，解決線性隊列「假性上溢」問題。',
          tip: '關鍵公式：rear = (rear + 1) % size；front = (front + 1) % size。',
          lines: [1, 2],
          scene: { slots: ['', '', '', ''], front: 0, rear: null, activeSlot: null },
          stateCard: {
            title: '循環隊列指標狀態', badge: 'count = 0',
            metrics: [{ label: 'front', value: '0' }, { label: 'rear', value: '-1' }, { label: 'count', value: '0 / 4', changed: true }]
          }
        },
        {
          op: 'ENQUEUE', opTone: 'primary', shortLabel: '排隊 P1 → [0]',
          title: 'P1 入隊：rear = (-1 + 1) % 4 = 0',
          desc: 'P1 放入隊尾索引 0，count 由 0 增至 1。front 與 rear 目前同指索引 0。',
          tip: '入隊（Enqueue）只移動隊尾指標 rear。',
          lines: [3],
          scene: { slots: ['P1', '', '', ''], front: 0, rear: 0, activeSlot: 0 },
          stateCard: {
            title: '循環隊列指標狀態', badge: 'ENQUEUE P1',
            metrics: [{ label: 'front', value: '0' }, { label: 'rear', value: '0', changed: true }, { label: 'count', value: '1 / 4', changed: true }]
          }
        },
        {
          op: 'ENQUEUE', opTone: 'primary', shortLabel: '排隊 P2..P4',
          title: '連續入隊 P2、P3、P4 填滿 [1..3]',
          desc: 'rear 依序推進至 1、2、3，隊列現有 4 個項目，達到滿隊狀態（count == 4）。',
          tip: '隊尾由 0 → 1 → 2 → 3 順時針前進。',
          lines: [4],
          scene: { slots: ['P1', 'P2', 'P3', 'P4'], front: 0, rear: 3, activeSlot: 3 },
          stateCard: {
            title: '循環隊列指標狀態', badge: 'FULL (4/4)',
            metrics: [{ label: 'front', value: '0' }, { label: 'rear', value: '3', changed: true }, { label: 'count', value: '4 / 4', changed: true }]
          }
        },
        {
          op: 'DEQUEUE', opTone: 'secondary', shortLabel: '離隊 P1',
          title: 'P1 離隊：front = (0 + 1) % 4 = 1',
          desc: '最先入隊的 P1 從隊頭離開（FIFO），front 前進到 1 指向 P2，索引 0 騰出空位！',
          tip: '離隊（Dequeue）只需移動 front，不必把後面元素全部前移，效率為 O(1)。',
          lines: [5],
          scene: { slots: ['', 'P2', 'P3', 'P4'], front: 1, rear: 3, activeSlot: 1 },
          stateCard: {
            title: '循環隊列指標狀態', badge: 'DEQUEUE P1',
            metrics: [{ label: 'front', value: '1', changed: true }, { label: 'rear', value: '3' }, { label: 'count', value: '3 / 4', changed: true }],
            note: '索引 [0] 現已空出，但線性隊列會因為 rear==3 而誤判已滿！'
          }
        },
        {
          op: 'WRAP', opTone: 'primary', shortLabel: '模數繞回 [0]',
          title: 'P5 入隊繞回：rear = (3 + 1) % 4 = 0',
          desc: '關鍵一步！利用 (3 + 1) % 4 = 0，rear 沿圓弧繞回前端空位 [0] 放入 P5，徹底消除假性上溢！',
          tip: 'DSE 必背：用 count 記錄項目數可輕鬆區分「隊空 (count==0)」與「隊滿 (count==size)」。',
          lines: [6],
          scene: {
            slots: ['P5', 'P2', 'P3', 'P4'],
            front: 1, rear: 0, activeSlot: 0,
            wrapArrow: { from: 3, to: 0, label: '(3+1) % 4 = 0' }
          },
          stateCard: {
            title: '循環繞回計算驗證', badge: 'WRAP-AROUND',
            metrics: [{ label: 'front', value: '1' }, { label: 'rear', value: '0', changed: true }, { label: 'count', value: '4 / 4', changed: true }],
            note: '出隊次序將是 P2 → P3 → P4 → P5，嚴格符合 FIFO。'
          }
        }
      ]
    },

    // =================================================================
    // ch 19 (L58): 抽象數據結構（三）鏈表（Linked List）
    // =================================================================
    19: {
      ch: 19,
      lcode: 'L58',
      title: '鏈表（Linked List）節點結構與安全插入鐵則',
      metaphorLabel: '圓角雙格 3D 節點 [data | ptr] × 圓弧指標',
      sceneType: 'linked_list',
      codeFile: 'linked_list_insert.py',
      code: [
        '# 雙陣列模擬：data[i] 存值，ptr[i] 存下一格索引',
        'head = 0',
        'prev = head               # 停在 "10" (0x14)',
        'new_node = 3              # 新節點 "20" (0x08)',
        'ptr[new_node] = ptr[prev] # 步驟 1：先連後面',
        'ptr[prev] = new_node      # 步驟 2：再接前面'
      ],
      steps: [
        {
          op: 'INIT', opTone: 'tertiary', shortLabel: '初始鏈表',
          title: '非連續記憶體中的鏈表：10 → 30 → null',
          desc: '鏈表每個節點包含左格「數據 data」與右格「指標 ptr」。節點散落在不同記憶體位址，全靠指標串連，尾節點指向 null (-1)。',
          tip: '鏈表不支援直接存取 A[i]，必須由 head 順著指標逐格走訪。',
          lines: [1, 2],
          scene: {
            nodes: [
              { id: 'n1', posX: 0.4, data: '10', addr: '0x14', ptrLabel: '→', state: 'idle' },
              { id: 'n2', posX: 4.8, data: '30', addr: '0x2C', ptrLabel: '-1', state: 'idle' }
            ],
            edges: [
              { from: 'n1', to: 'n2', active: false },
              { from: 'n2', to: 'null', active: false }
            ],
            pills: [{ target: 'n1', text: 'head', tone: 'tertiary', pos: 'top' }]
          },
          stateCard: {
            title: '記憶體位址對照表（In Memory）', badge: '非連續儲存',
            headers: ['索引', '位址', 'data', 'ptr'],
            rows: [
              { cells: ['0', '0x14', '10', '1 (→0x2C)'] },
              { cells: ['1', '0x2C', '30', '-1 (null)'] }
            ]
          }
        },
        {
          op: 'LOCATE', opTone: 'primary', shortLabel: '定位 prev',
          title: '把 prev 指標停在插入點前一個節點（10）',
          desc: '要在 10 與 30 之間插入 20，先令 prev 指向 10（0x14），同時準備新節點 20（暫在平台外以虛影顯示）。',
          tip: '雙陣列法中，data[3] = 20 佔用空閒槽位 0x08，無需搬移任何現有節點。',
          lines: [3, 4],
          scene: {
            nodes: [
              { id: 'n1', posX: 0.4, data: '10', addr: '0x14', ptrLabel: '→', state: 'shifted' },
              { id: 'n2', posX: 4.8, data: '30', addr: '0x2C', ptrLabel: '-1', state: 'idle' },
              { id: 'nNew', posX: 2.6, posY: -2.0, lift: 0.3, data: '20', addr: '0x08', ptrLabel: '?', state: 'ghost', pop: true }
            ],
            edges: [
              { from: 'n1', to: 'n2', active: false },
              { from: 'n2', to: 'null', active: false }
            ],
            pills: [
              { target: 'n1', text: 'prev', tone: 'primary', pos: 'bottom' },
              { target: 'nNew', text: 'new_node', tone: 'tertiary', pos: 'top' }
            ]
          },
          stateCard: {
            title: '記憶體位址對照表（In Memory）', badge: 'O(1) 改指標',
            headers: ['索引', '位址', 'data', 'ptr'],
            rows: [
              { cells: ['0 (prev)', '0x14', '10', '1'] },
              { cells: ['1', '0x2C', '30', '-1'] },
              { cells: ['3 (new)', '0x08', '20', '?'], changed: true }
            ]
          }
        },
        {
          op: 'LINK 1', opTone: 'primary', shortLabel: '步驟1：連後面',
          title: '插入鐵則第 1 步：ptr[new_node] = ptr[prev]',
          desc: '必須先把新節點 20 的指標指向原本的下一節點 30（0x2C），確保後段鏈表不會斷線遺失！',
          tip: '切記不可顛倒！若先改 ptr[prev]，就會永久失去 30 的位址（斷鏈）。',
          lines: [5],
          scene: {
            nodes: [
              { id: 'n1', posX: 0.4, data: '10', addr: '0x14', ptrLabel: '→', state: 'idle' },
              { id: 'n2', posX: 4.8, data: '30', addr: '0x2C', ptrLabel: '-1', state: 'done' },
              { id: 'nNew', posX: 2.6, posY: -1.4, lift: 0.2, data: '20', addr: '0x08', ptrLabel: '1', state: 'active', pop: true }
            ],
            edges: [
              { from: 'n1', to: 'n2', active: false, dashed: true },
              { from: 'nNew', to: 'n2', active: true, label: '① 先連 30' },
              { from: 'n2', to: 'null', active: false }
            ],
            pills: [{ target: 'n1', text: 'prev', tone: 'default', pos: 'bottom' }]
          },
          stateCard: {
            title: '記憶體位址對照表（In Memory）', badge: '步驟 1 完成',
            headers: ['索引', '位址', 'data', 'ptr'],
            rows: [
              { cells: ['0 (prev)', '0x14', '10', '1'] },
              { cells: ['3 (new)', '0x08', '20', '1 (→0x2C)'], changed: true },
              { cells: ['1', '0x2C', '30', '-1'] }
            ]
          }
        },
        {
          op: 'LINK 2', opTone: 'secondary', shortLabel: '步驟2：接前面',
          title: '插入鐵則第 2 步：ptr[prev] = new_node',
          desc: '確認後方已接穩後，把 10 的指標改指新節點 20（索引 3）。整個插入只改動 2 個指標，完全不必搬移其他元素！',
          tip: '陣列中間插入需搬移 O(N) 元素；鏈表定位後插入只需 O(1)。',
          lines: [6],
          scene: {
            nodes: [
              { id: 'n1', posX: 0.4, data: '10', addr: '0x14', ptrLabel: '3', state: 'done' },
              { id: 'nNew', posX: 2.6, posY: 0, lift: 0, data: '20', addr: '0x08', ptrLabel: '1', state: 'active', pop: true },
              { id: 'n2', posX: 4.8, data: '30', addr: '0x2C', ptrLabel: '-1', state: 'done' }
            ],
            edges: [
              { from: 'n1', to: 'nNew', active: true, label: '② 改指 20' },
              { from: 'nNew', to: 'n2', active: true },
              { from: 'n2', to: 'null', active: false }
            ],
            pills: [{ target: 'n1', text: 'head', tone: 'tertiary', pos: 'top' }]
          },
          stateCard: {
            title: '記憶體位址對照表（In Memory）', badge: '10 → 20 → 30',
            headers: ['索引', '位址', 'data', 'ptr'],
            rows: [
              { cells: ['0 (head)', '0x14', '10', '3 (→0x08)'], changed: true },
              { cells: ['3 (new)', '0x08', '20', '1 (→0x2C)'], done: true },
              { cells: ['1', '0x2C', '30', '-1 (null)'], done: true }
            ]
          }
        }
      ]
    },

    // =================================================================
    // ch 20 (L62): 對分檢索（Binary Search）
    // =================================================================
    20: {
      ch: 20,
      lcode: 'L62',
      title: '對分檢索（Binary Search）三指標折半收窄',
      metaphorLabel: '圓角 3D 已排序陣列 × 排除半區淡出',
      sceneType: 'binary_search',
      codeFile: 'binary_search.py',
      code: [
        'A = [12, 25, 38, 44, 59, 71, 86]',
        'target = 71; start = 0; end = 6; found = False',
        'while start <= end and not found:',
        '    mid = (start + end) // 2',
        '    if A[mid] == target: found = True',
        '    elif target > A[mid]: start = mid + 1',
        '    else: end = mid - 1'
      ],
      steps: [
        {
          op: 'INIT', opTone: 'tertiary', shortLabel: '初始化範圍',
          title: '確認陣列已遞升排序，設定 start = 0, end = 6',
          desc: '對分檢索的嚴格前提是「陣列必須已排序」。我們要在 7 個數字中尋找 target = 71。',
          tip: '未排序陣列不能用對分檢索，必須先排序或改用線性檢索。',
          lines: [1, 2],
          scene: { arr: [12, 25, 38, 44, 59, 71, 86], target: 71, start: 0, end: 6, mid: null, found: false },
          stateCard: {
            title: '檢索範圍與比較次數', badge: 'O(log₂ N)',
            metrics: [{ label: 'start', value: '0' }, { label: 'end', value: '6' }, { label: '比較次數', value: '0', changed: true }]
          }
        },
        {
          op: 'COMPARE', opTone: 'primary', shortLabel: '第1次 mid=3',
          title: '計算 mid = (0 + 6) // 2 = 3，比較 A[3] = 44',
          desc: '檢查正中央方塊 A[3] = 44。由於目標 71 > 44，目標必定在右半邊，左半邊 [0..3] 全部不可能！',
          tip: '每次比較只需檢查中間一格，即可一次淘汰一半元素。',
          lines: [3, 4, 6],
          scene: { arr: [12, 25, 38, 44, 59, 71, 86], target: 71, start: 0, end: 6, mid: 3, midLabel: '44 < 71 → 往右找', found: false },
          stateCard: {
            title: '檢索範圍與比較次數', badge: '第 1 次比較',
            headers: ['輪數', 'start', 'end', 'mid', 'A[mid]'],
            rows: [{ cells: ['1', '0', '6', '3', '44 (< 71)'], changed: true }]
          }
        },
        {
          op: 'NARROW', opTone: 'primary', shortLabel: '收窄 start=4',
          title: '執行 start = mid + 1 = 4，左半區柔和淡出',
          desc: '索引 0 至 3 已被徹底排除！檢索區間瞬間由 7 格縮減至只剩 3 格 [4..6]。',
          tip: '注意是 start = mid + 1（而非 mid），避免陷入死循環。',
          lines: [6],
          scene: { arr: [12, 25, 38, 44, 59, 71, 86], target: 71, start: 4, end: 6, mid: null, found: false },
          stateCard: {
            title: '檢索範圍與比較次數', badge: '剩餘 3 格',
            metrics: [{ label: '新 start', value: '4', changed: true }, { label: 'end', value: '6' }, { label: '已淘汰', value: '4 格' }]
          }
        },
        {
          op: 'FOUND', opTone: 'secondary', shortLabel: '第2次命中 71',
          title: '計算 mid = (4 + 6) // 2 = 5，命中 A[5] == 71！',
          desc: '只需第 2 次比較即精準找到目標 71，設 found = True 結束循環！相比線性檢索需比較 6 次快得多。',
          tip: '對 N = 1000 個項目，對分檢索最壞情況只需 10 次比較（⌈log₂ 1001⌉）。',
          lines: [4, 5],
          scene: { arr: [12, 25, 38, 44, 59, 71, 86], target: 71, start: 4, end: 6, mid: 5, midLabel: '命中 A[5] == 71!', found: true },
          stateCard: {
            title: '檢索效率對比', badge: '僅 2 次比較',
            headers: ['方法', '找到 71 所需比較'],
            rows: [
              { cells: ['對分檢索 (Binary)', '2 次'], changed: true },
              { cells: ['線性檢索 (Linear)', '6 次'] }
            ]
          }
        }
      ]
    },

    // =================================================================
    // ch 21 (L65): 冒泡排序法（Bubble Sort）
    // =================================================================
    21: {
      ch: 21,
      lcode: 'L65',
      title: '冒泡排序法（Bubble Sort）相鄰比較與交換',
      metaphorLabel: '圓角 3D 柱狀陣列 × 交叉弧線交換',
      sceneType: 'sort_array',
      codeFile: 'bubble_sort.py',
      code: [
        'A = [42, 18, 35, 10]',
        'n = len(A)',
        'for i in range(0, n - 1):',
        '    for j in range(0, n - 1 - i):',
        '        if A[j] > A[j + 1]:',
        '            temp = A[j]; A[j] = A[j + 1]; A[j + 1] = temp'
      ],
      steps: [
        {
          op: 'INIT', opTone: 'tertiary', shortLabel: '未排序陣列',
          title: '載入未排序陣列 [42, 18, 35, 10]',
          desc: '冒泡排序法透過不斷比較「相鄰兩項」A[j] 與 A[j+1]，將較大的數值像氣泡般一路推到最右端。',
          tip: '外循環執行 n - 1 遍；內循環上限為 n - 1 - i，避免重複檢查右端已排好的數字。',
          lines: [1, 2],
          scene: { arr: [42, 18, 35, 10], sorted: [], compare: [], banner: '目標：由小至大遞升排序' },
          stateCard: {
            title: '比較與交換計數卡', badge: 'Pass 0',
            metrics: [{ label: '比較次數', value: '0' }, { label: '交換次數', value: '0' }, { label: '已排序區', value: '0 格' }]
          }
        },
        {
          op: 'SWAP', opTone: 'primary', shortLabel: '比較 42 > 18',
          title: '第 1 遍 j = 0：42 > 18，沿弧線交換',
          desc: 'A[0]=42 大於 A[1]=18，次序顛倒！透過暫存變量 temp 交換兩方塊位置。',
          tip: 'HKDSE 評分常考使用 temp 交換三步曲，切勿直接覆寫遺失原值。',
          lines: [3, 4, 5, 6],
          scene: {
            arr: [42, 18, 35, 10], sorted: [], compare: [0, 1], swapPair: [0, 1],
            pointers: [{ idx: 0, text: 'j=0', tone: 'primary' }, { idx: 1, text: 'j+1=1', tone: 'tertiary' }]
          },
          stateCard: {
            title: '比較與交換計數卡', badge: 'i = 0, j = 0',
            metrics: [{ label: '比較次數', value: '1', changed: true }, { label: '交換次數', value: '1', changed: true }, { label: '動作', value: '42 ↔ 18', changed: true }]
          }
        },
        {
          op: 'SWAP', opTone: 'primary', shortLabel: '比較 42 > 35',
          title: '第 1 遍 j = 1：42 > 35，繼續向右冒泡',
          desc: '陣列現為 [18, 42, 35, 10]。比較 A[1]=42 與 A[2]=35，42 仍較大，再次交換！',
          tip: '最大值 42 就像氣泡一樣不斷向右浮上頂端。',
          lines: [4, 5, 6],
          scene: {
            arr: [18, 42, 35, 10], sorted: [], compare: [1, 2], swapPair: [1, 2],
            pointers: [{ idx: 1, text: 'j=1', tone: 'primary' }, { idx: 2, text: 'j+1=2', tone: 'tertiary' }]
          },
          stateCard: {
            title: '比較與交換計數卡', badge: 'i = 0, j = 1',
            metrics: [{ label: '比較次數', value: '2', changed: true }, { label: '交換次數', value: '2', changed: true }, { label: '動作', value: '42 ↔ 35', changed: true }]
          }
        },
        {
          op: 'SWAP', opTone: 'primary', shortLabel: '比較 42 > 10',
          title: '第 1 遍 j = 2：42 > 10，42 抵達最右端！',
          desc: '比較 A[2]=42 與 A[3]=10 並交換，第 1 遍結束！最大值 42 永久鎖定在最右格（次要成功色）。',
          tip: '第 1 遍後最右 1 格必為最大值；第 k 遍後最右 k 格皆已就位。',
          lines: [4, 5, 6],
          scene: {
            arr: [18, 35, 10, 42], sorted: [3], compare: [2],
            pointers: [{ idx: 3, text: '已就位', tone: 'secondary' }],
            banner: '第 1 遍完成：最大值 42 已歸位', bannerTone: 'secondary'
          },
          stateCard: {
            title: '比較與交換計數卡', badge: '第 1 遍完成',
            metrics: [{ label: '比較次數', value: '3', changed: true }, { label: '交換次數', value: '3', changed: true }, { label: '已排序區', value: '[42]', changed: true }]
          }
        },
        {
          op: 'DONE', opTone: 'secondary', shortLabel: '全部排序完成',
          title: '完成後續遍數，得出最終遞升陣列 [10, 18, 35, 42]',
          desc: '第 2 遍將 35 浮至索引 2，第 3 遍把 10 與 18 交換歸位，所有方塊轉為完成色！',
          tip: '優化技巧：加入 swapped = False 旗標，若一整遍沒發生交換即可提早停止。',
          lines: [3],
          scene: {
            arr: [10, 18, 35, 42], sorted: [0, 1, 2, 3], compare: [],
            banner: '排序完成：[10, 18, 35, 42]', bannerTone: 'secondary'
          },
          stateCard: {
            title: '排序效率總結', badge: 'O(N²)',
            metrics: [{ label: '總遍數', value: '3 遍' }, { label: '最壞比較', value: 'N(N-1)/2' }, { label: '穩定性', value: '穩定排序', changed: true }]
          }
        }
      ]
    },

    // =================================================================
    // ch 22 (L68): 插入排序法（Insertion Sort）
    // =================================================================
    22: {
      ch: 22,
      lcode: 'L68',
      title: '插入排序法（Insertion Sort）抽取 key 與連鎖右移',
      metaphorLabel: '圓角 3D 陣列 × 懸浮 key 連鎖右移',
      sceneType: 'sort_array',
      codeFile: 'insertion_sort.py',
      code: [
        'A = [24, 38, 15, 30]',
        'for i in range(1, len(A)):',
        '    key = A[i]',
        '    j = i - 1',
        '    while j >= 0 and A[j] > key:',
        '        A[j + 1] = A[j]',
        '        j = j - 1',
        '    A[j + 1] = key'
      ],
      steps: [
        {
          op: 'INIT', opTone: 'tertiary', shortLabel: '已排序區 [24,38]',
          title: '左側 [24, 38] 已有序，準備處理 i = 2（15）',
          desc: '插入排序法猶如整理啤牌：把左側視為已排好的手牌，逐一抽起右邊未排好的新牌插入適當空位。',
          tip: '外循環由 i = 1 開始，因為單一元素 A[0] 天生已排好序。',
          lines: [1, 2],
          scene: {
            arr: [24, 38, 15, 30], sorted: [0, 1], compare: [2],
            pointers: [{ idx: 2, text: 'i=2', tone: 'primary' }],
            banner: '左側 [24, 38] 已有序，準備插入 15'
          },
          stateCard: {
            title: '插入排序操作成本卡', badge: 'i = 2',
            metrics: [{ label: 'key', value: '待抽取' }, { label: 'j', value: '—' }, { label: '今步搬移', value: '0 次' }]
          }
        },
        {
          op: 'PICK', opTone: 'primary', shortLabel: '抽取 key=15',
          title: '把 A[2] = 15 存為 key 懸浮上方，設 j = 1',
          desc: '把 15 暫存於 key，原位置 [2] 變成空位等待騰挪，指標 j 指向前一個元素 A[1] = 38。',
          tip: '必須先存起 key，否則右移元素時會覆蓋掉 A[i]！',
          lines: [3, 4],
          scene: {
            arr: [24, 38, 15, 30], sorted: [0, 1], hole: 2,
            hoverKey: { idx: 2, val: 15 },
            pointers: [{ idx: 1, text: 'j=1 (38)', tone: 'primary' }]
          },
          stateCard: {
            title: '插入排序操作成本卡', badge: 'key = 15',
            metrics: [{ label: 'key', value: '15', changed: true }, { label: 'j', value: '1', changed: true }, { label: '今步搬移', value: '0 次' }]
          }
        },
        {
          op: 'SHIFT', opTone: 'primary', shortLabel: '38 右移至 [2]',
          title: '比較 38 > 15：把 38 右移 1 格，j 減至 0',
          desc: '因為 A[1] = 38 大於 key (15)，把 38 向右搬到 A[2]，空位移至索引 1，j 退回 0 繼續向左檢查。',
          tip: '插入排序不是逐次交換，而是整塊「右移覆寫」，寫入次數比冒泡少。',
          lines: [5, 6, 7],
          scene: {
            arr: [24, 38, 38, 30], sorted: [0], shifted: [2], hole: 1,
            hoverKey: { idx: 1, val: 15 },
            shiftArrow: [1, 2],
            pointers: [{ idx: 0, text: 'j=0 (24)', tone: 'primary' }]
          },
          stateCard: {
            title: '插入排序操作成本卡', badge: '右移 1 次',
            metrics: [{ label: 'key', value: '15' }, { label: '新 j', value: '0', changed: true }, { label: '今步搬移', value: '1 次', changed: true }]
          }
        },
        {
          op: 'SHIFT', opTone: 'primary', shortLabel: '24 右移至 [1]',
          title: '比較 24 > 15：把 24 右移 1 格，j 減至 -1',
          desc: 'A[0] = 24 同樣大於 15，繼續向右搬到 A[1]，空位來到最前端 [0]，j 變成 -1 結束 while 循環。',
          tip: '條件 j >= 0 必須寫在 A[j] > key 之前，利用短路求值避免負索引錯誤！',
          lines: [5, 6, 7],
          scene: {
            arr: [24, 24, 38, 30], sorted: [], shifted: [1, 2], hole: 0,
            hoverKey: { idx: 0, val: 15 },
            shiftArrow: [0, 1],
            banner: 'j = -1 → 離開 while 循環'
          },
          stateCard: {
            title: '插入排序操作成本卡', badge: '右移 2 次',
            metrics: [{ label: 'key', value: '15' }, { label: '新 j', value: '-1', changed: true }, { label: '今步搬移', value: '2 次', changed: true }]
          }
        },
        {
          op: 'INSERT', opTone: 'secondary', shortLabel: '落入 A[0]',
          title: '執行 A[j + 1] = key：15 柔和落入 A[0]！',
          desc: '由於 j = -1，j + 1 = 0，key = 15 精準落入 A[0]！左側已排序區擴展為 [15, 24, 38]。',
          tip: '當陣列「近乎排好序」時，插入排序法只需約 N-1 次比較，是三大基礎排序中最快的！',
          lines: [8],
          scene: {
            arr: [15, 24, 38, 30], sorted: [0, 1, 2], compare: [0],
            banner: '完成 i=2 插入：[15, 24, 38] 已有序', bannerTone: 'secondary'
          },
          stateCard: {
            title: '插入排序操作成本卡', badge: '插入完成',
            metrics: [{ label: '插入位置', value: 'A[0]', changed: true }, { label: '本輪搬移', value: '2 次' }, { label: '近有序效率', value: 'O(N)', changed: true }]
          }
        }
      ]
    },

    // =================================================================
    // ch 23 (L71): 字串進階函數、ASCII 編碼與文字檔案讀寫
    // =================================================================
    23: {
      ch: 23,
      lcode: 'L71',
      title: '文字檔案讀取、strip / split 分拆與 ASCII 編碼',
      metaphorLabel: '圓角等距字元條帶 × 過濾分拆閘門',
      sceneType: 'string_file',
      codeFile: 'file_string_ascii.py',
      code: [
        'f = open("scores.txt", "r")',
        'raw = f.readline()          # "A,95\\n"',
        'clean = raw.strip()         # 去除尾端換行符',
        'parts = clean.split(",")    # 分拆為列表',
        'code = ord(parts[0])        # "A" -> 65',
        'f.close()'
      ],
      steps: [
        {
          op: 'OPEN', opTone: 'tertiary', shortLabel: '讀取一行 raw',
          title: '以唯讀模式 "r" 開檔並讀取一行 raw',
          desc: 'f.readline() 每次從文字檔讀取一行，留意字串尾端會保留換行字元 "\\n"！',
          tip: '檔案模式："r" 唯讀、"w" 覆寫新建、"a" 尾端追加。',
          lines: [1, 2],
          scene: {
            chars: [
              { text: 'A', state: 'idle' },
              { text: ',', state: 'idle' },
              { text: '9', state: 'idle' },
              { text: '5', state: 'idle' },
              { text: '\\n', state: 'active' }
            ],
            gateActive: false,
            gateText: 'raw = "A,95\\n"',
            outputs: []
          },
          stateCard: {
            title: '字串與檔案處理預覽表', badge: 'readline()',
            headers: ['變量', '目前內容', '型態'],
            rows: [{ cells: ['raw', '"A,95\\n"', 'str (長度 5)'], changed: true }]
          }
        },
        {
          op: 'STRIP', opTone: 'primary', shortLabel: 'strip() 去換行',
          title: '執行 raw.strip() 濾除尾端 "\\n"',
          desc: 'strip() 把頭尾空白與換行符 "\\n" 柔和移除（右側方塊淡出），避免之後轉成整數或比較字串時出錯。',
          tip: '讀檔後養成習慣先做 line.strip()，是 HKDSE 檔案題防扣分關鍵。',
          lines: [3],
          scene: {
            chars: [
              { text: 'A', state: 'done' },
              { text: ',', state: 'done' },
              { text: '9', state: 'done' },
              { text: '5', state: 'done' },
              { text: '\\n', state: 'dimmed' }
            ],
            gateActive: true,
            gateText: 'raw.strip() → 移除 \\n',
            outputs: [{ label: 'clean', val: '"A,95"', state: 'active', pop: true }]
          },
          stateCard: {
            title: '字串與檔案處理預覽表', badge: 'strip()',
            headers: ['變量', '目前內容', '說明'],
            rows: [
              { cells: ['raw', '"A,95\\n"', '含換行符'] },
              { cells: ['clean', '"A,95"', '已清走 \\n'], changed: true }
            ]
          }
        },
        {
          op: 'SPLIT', opTone: 'primary', shortLabel: 'split(",") 切分',
          title: '以逗號分拆：clean.split(",") → ["A", "95"]',
          desc: '以逗號 "," 作為分隔符，把單一字串切分成兩格列表 parts[0] = "A" 與 parts[1] = "95"（注意仍是字串）。',
          tip: '若要對分數 95 做數學運算，必須再用 int(parts[1]) 轉換型態！',
          lines: [4],
          scene: {
            chars: [
              { text: 'A', state: 'done' },
              { text: ',', state: 'active' },
              { text: '9', state: 'done' },
              { text: '5', state: 'done' },
              { text: '\\n', state: 'dimmed' }
            ],
            gateActive: true,
            gateText: 'clean.split(",")',
            outputs: [
              { label: 'parts[0]', val: '"A"', state: 'done', pop: true },
              { label: 'parts[1]', val: '"95"', state: 'aux', pop: true }
            ]
          },
          stateCard: {
            title: '字串與檔案處理預覽表', badge: 'split(",")',
            headers: ['欄位', '數值', '型態'],
            rows: [
              { cells: ['parts[0]', '"A"', 'str'], changed: true },
              { cells: ['parts[1]', '"95"', 'str（需 int() 轉數）'], changed: true }
            ]
          }
        },
        {
          op: 'ASCII', opTone: 'secondary', shortLabel: 'ord("A") → 65',
          title: '轉換 ASCII 編碼並關閉檔案 f.close()',
          desc: 'ord("A") 傳回大寫字母 A 的 ASCII 十進制編碼 65（而 chr(65) 則可還原為 "A"）；最後記得 f.close() 釋放檔案資源。',
          tip: '常考 ASCII 基準："A"=65、"Z"=90、"a"=97、"0"=48。',
          lines: [5, 6],
          scene: {
            chars: [
              { text: 'A', state: 'active' },
              { text: ',', state: 'dimmed' },
              { text: '9', state: 'dimmed' },
              { text: '5', state: 'dimmed' },
              { text: '\\n', state: 'dimmed' }
            ],
            gateActive: true,
            gateText: 'ord("A") → 65  |  f.close()',
            outputs: [
              { label: 'code', val: '65', state: 'done', pop: true },
              { label: 'chr(65)', val: '"A"', state: 'aux', pop: true }
            ]
          },
          stateCard: {
            title: 'ASCII 編碼與關檔確認', badge: '完成',
            metrics: [{ label: 'ord("A")', value: '65', changed: true }, { label: 'chr(65)', value: '"A"' }, { label: '檔案狀態', value: '已關閉', changed: true }]
          }
        }
      ]
    }
  };
})(window);
