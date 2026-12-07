/* 影片設定（可不填）：
   1) 最簡單：把 MP4 照檔名放進這個 videos 資料夾（例如 ph-a.mp4），App 會自動找到。
   2) 影片放在網站上：在 VIDLIST 寫「檔名代號: 網址」，例如
        'ph-a':'https://你的網域/videos/ph-a.mp4',
   3) 某一次課要多加影片：在 VIDEXTRA 寫「第幾次課: [ {id:'代號', t:'標題'} ]」，
      放 videos/代號.mp4；加 seg:'warm'（或 rd、ca、eec、rf）會出現在那一段，不寫就出現在本課影片裡。
*/
window.VIDLIST={
};
window.VIDEXTRA={
  /* ABC Song 字母歌的伴奏版（沒有人聲，給全班跟著唱）：和有人聲的 song-abc 出現在同一段（第 1–9 次課） */
  1:[{id:'song-abc-kara',t:'ABC Song 字母歌（伴奏版）',seg:'warm'}],
  2:[{id:'song-abc-kara',t:'ABC Song 字母歌（伴奏版）',seg:'warm'}],
  3:[{id:'song-abc-kara',t:'ABC Song 字母歌（伴奏版）',seg:'warm'}],
  4:[{id:'song-abc-kara',t:'ABC Song 字母歌（伴奏版）',seg:'warm'}],
  5:[{id:'song-abc-kara',t:'ABC Song 字母歌（伴奏版）',seg:'warm'}],
  6:[{id:'song-abc-kara',t:'ABC Song 字母歌（伴奏版）',seg:'warm'}],
  7:[{id:'song-abc-kara',t:'ABC Song 字母歌（伴奏版）',seg:'rev'}],
  8:[{id:'song-abc-kara',t:'ABC Song 字母歌（伴奏版）',seg:'rev'}],
  9:[{id:'song-abc-kara',t:'ABC Song 字母歌（伴奏版）',seg:'alpha'}],
  // 1:[{id:'c01-extra1',t:'第 1 次課 加映：打招呼歌',seg:'warm'}],
};
