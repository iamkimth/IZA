/* ============================================================
   IZA TILE MATCH — GLOBAL MASCOT & MULTILINGUAL DICTIONARY
   MASCOT_NAME = "IZA" | Languages: TH (ไทย) & EN (English)
   100% Consistent Bilingual Coverage Across All 15 Screens, Popups & Toasts
   ============================================================ */
(function () {
  'use strict';

  window.MASCOT_NAME = 'IZA';

  const DICT = {
    th: {
      // Home
      mascot_badge: 'IZA • เพื่อนคู่คิด',
      welcome_msg: 'ยินดีต้อนรับกลับ! พร้อมลับสมองกันไหม?',
      play: 'เล่นเลย',
      play_short: 'เล่น',
      brain_challenge: 'ฝึกสมอง',
      daily_new: 'รายวันใหม่!',
      modes_7: '7 ระดับ',
      adventure_map: 'แผนที่<br/>ผจญภัย',
      level_race: 'แข่งขัน<br/>ผ่านด่าน',
      adventure_map_label: 'แผนที่ผจญภัย',
      level_race_label: 'แข่งขันผ่านด่าน',
      ranking: 'อันดับโลก',
      rewards: 'รางวัล',
      shop: 'ร้านค้า',
      stats: 'สถิติ',
      settings: 'ตั้งค่า',
      score: 'คะแนน',
      total_score: 'คะแนนรวม',
      clear_time: 'เวลาที่ใช้',
      created_by: 'Created with Love by KIM, Inspired by IZA',
      lv_short: 'ด่าน',
      daily_short: 'รายวัน',
      daily_brain_badge: 'ด่านรายวัน',

      // Difficulty names
      diff_easy: 'ง่าย',
      diff_normal: 'ปกติ',
      diff_hard: 'ยาก',
      diff_veryhard: 'ยากมาก',
      diff_superhard: 'สุดโหด',
      diff_expert: 'ผู้เชี่ยวชาญ',
      diff_master: 'ปรมาจารย์',
      diff_genius: 'อัจฉริยะ',
      diff_legendary: 'ตำนาน',

      // Gameplay & Boosters (Exact Phase 2.1 Thai Terms)
      undo: 'ย้อนกลับ',
      hint: 'คำใบ้',
      magic: 'เวทมนตร์',
      shuffle: 'สลับ',
      restart: 'เริ่มใหม่',
      no_booster_tag: 'ไม่ใช้ตัวช่วย',
      building_board: 'กำลังสร้างกระดานที่มีคำตอบ 100%...',
      memory_wait: 'โหมดความจำ: จดจำภาพใน {sec} วินาที',
      memory_hidden: 'โหมดความจำ: แตะจับคู่จากความจำ!',
      memory_peek: 'แอบดู (8 วิ)',
      tray_full_toast: 'ช่องพักเต็มแล้ว!',
      locked_toast: 'แผ่นนี้ล็อกอยู่! เก็บแผ่นกุญแจสีเดียวกันก่อน',
      frozen_toast: 'แผ่นน้ำแข็ง! จับคู่ชุดแผ่นที่อยู่ติดกันเพื่อละลาย',
      linked_blocked_toast: 'แผ่นคู่โซ่ต้องเปิดว่างพร้อมกันทั้ง 2 ชิ้น!',
      linked_space_toast: 'ต้องมีช่องพักว่างอย่างน้อย 2 ช่องสำหรับคู่โซ่!',
      unlocked_toast: 'ปลดล็อกแม่กุญแจแล้ว!',
      melted_toast: 'ละลายน้ำแข็งสำเร็จ!',
      melted_count_toast: 'ละลายน้ำแข็ง {n} แผ่นแล้ว!',
      find_key_say: 'เก็บแผ่นกุญแจก่อนนะ!',
      melt_ice_say: 'จับคู่ข้าง ๆ เพื่อละลายน้ำแข็ง!',
      magic_match_say: 'จับคู่เวทมนตร์!',
      no_booster_blocked: 'โหมดไม่ใช้ตัวช่วย ปิดการใช้งานปุ่มช่วย!',
      no_hint_toast: 'ไม่มีแผ่นที่เลือกได้ตอนนี้ ลองสลับแผ่นดูนะ!',
      hint_toast: 'แตะแผ่นที่เรืองแสงได้เลย!',
      shuffled_toast: 'สลับกระดานเรียบร้อย!',
      profile_saved: 'บันทึกโปรไฟล์เรียบร้อย!',
      not_enough_coins: 'เหรียญยังไม่พอ!',
      unlocked_item: 'ปลดล็อก {name} แล้ว!',
      claimed_coins: 'ได้รับ +{coins} เหรียญ!',
      export_ok: 'บันทึกไฟล์เซฟ JSON เรียบร้อย!',
      import_bad: 'ไฟล์เซฟไม่ถูกต้อง!',
      import_ok: 'กู้คืนข้อมูลสำเร็จ!',
      import_err: 'ไม่สามารถอ่านไฟล์ JSON ได้',
      daily_brain_bonus: 'ผ่านด่านรายวันครั้งแรก! +{coins} เหรียญ +{trophies} ถ้วย',

      // Competition banners
      comp_new_streak: 'สถิติใหม่! ชนะต่อเนื่อง {s} ด่าน!',
      comp_streak_coins: 'ชนะต่อเนื่อง {s} ด่าน! +{c} เหรียญ!',
      comp_leading_race: 'คุณขึ้นนำอันดับ 1 ในการแข่งขันแล้ว!',
      comp_climbed_race: 'คุณขยับขึ้นอันดับ #{r} แล้ว!',
      comp_2_left_race: 'เหลืออีกแค่ 2 ด่านจะถึงเส้นชัย!',

      // 03 Brain Challenge
      brain_title: 'โหมดฝึกสมอง',
      brain_bubble: 'เลือกระดับความยากเลย!',
      brain_subtitle: 'เลือกระดับได้ทันที ทุกด่านผ่านการตรวจว่ามีคำตอบ 100%',
      daily_challenge: 'ด่านประจำวัน',
      daily_sub_ready: 'ด่านประจำวัน • 6 ช่องพัก • รางวัลครั้งแรก +300 เหรียญ',
      daily_sub_done: 'ผ่านด่านวันนี้แล้ว! เล่นซ้ำเพื่อฝึกสมองได้ตลอด',
      play_daily: 'เล่นรายวัน',
      replay_daily: 'เล่นซ้ำ',
      memory_mode: 'ความจำ (8 วิ)',
      no_booster_mode: 'ไม่ใช้ตัวช่วย',
      on: 'เปิด',
      off: 'ปิด',
      brain_stats_btn: 'ดูสถิติฝึกสมอง',
      close: 'ปิด',
      back: 'กลับ',
      tiles_unit: 'แผ่น',
      layers_unit: 'ชั้น',
      slots_unit: 'ช่อง',
      wins_label: 'ชนะ',
      best_label: 'เร็วสุด',
      diff_easy_desc: 'ผ่อนคลาย วางแผนพื้นฐาน 30–45 แผ่น • 2–3 ชั้น • 7 ช่อง',
      diff_normal_desc: 'สมดุล ฝึกจัดลำดับการหยิบ 60–90 แผ่น • 3–5 ชั้น • 7 ช่อง',
      diff_hard_desc: 'ท้าทาย กองซ่อน 90–120 แผ่น • 5–7 ชั้น • 7 ช่อง',
      diff_expert_desc: 'แผ่นปริศนา (?) และแม่กุญแจ 120–150 แผ่น • 6–8 ชั้น • 7 ช่อง',
      diff_master_desc: 'แผ่นน้ำแข็ง & โซ่คู่ พื้นที่จำกัด 150–180 แผ่น • 7–9 ชั้น • 6 ช่อง',
      diff_genius_desc: 'ผังกลยุทธ์ซับซ้อน ช่องพักแคบ 150–210 แผ่น • 8–10 ชั้น • 5 ช่อง',
      diff_legendary_desc: 'รวมทุกกลไก ซ้อนสูง 8–12 ชั้น • 180–240 แผ่น • 5 ช่อง',

      // 04 Adventure Map
      map_title: 'แผนที่ผจญภัย',
      world_prefix: 'โลกที่',
      play_level: 'เล่นด่าน {lv}',
      world_name_0: 'หาดสวรรค์',
      world_name_1: 'สวนชบา',
      world_name_2: 'น้ำตกคริสตัล',
      world_name_3: 'ป่ามรกต',
      world_name_4: 'หุบเขาผีเสื้อ',
      world_name_5: 'ป่าเห็ดเรืองแสง',
      world_name_6: 'ถ้ำเพชรน้ำแข็ง',
      world_name_7: 'เกาะภูเขาไฟ',
      world_name_8: 'ทะเลสาบแสงจันทร์',
      world_name_9: 'อาณาจักรทองคำ',

      // 05 Level Race
      race_title: 'แข่งขันผ่านด่าน',
      race_to_10: 'แข่งผ่านด่านครบ 10 ด่าน!',
      race_sim_note: 'การแข่งขันกับคู่แข่งจำลอง',
      continue_btn: 'ไปต่อ',

      // 06 World Ranking
      ranking_title: 'อันดับโลก',
      ranking_sim_note: 'ตารางอันดับจำลอง',
      tab_world: 'ทั่วโลก',
      tab_league: 'ในลีก',
      tab_weekly: 'รายสัปดาห์',
      you_tag: '(คุณ)',
      your_rank: '(อันดับของคุณ)',

      // 07 Daily Rewards
      daily_title: 'รางวัลประจำวัน',
      daily_desc: 'เข้าเล่นทุกวันเพื่อรับเหรียญและหีบสมบัติทองคำ!',
      day_label: 'วันที่ {d}',
      claimed_tag: 'รับแล้ว',
      claim_coins_btn: 'รับ +{n} เหรียญ',
      claim_chest_btn: 'รับหีบสมบัติทอง!',
      claimed_today_btn: 'รับรางวัลวันนี้แล้ว',

      // 08 Shop
      shop_title: 'ร้านค้าริมหาด',
      shop_avatars: 'อวาตาร์',
      shop_frames: 'กรอบรูป',
      shop_tiles: 'ลายแผ่น',
      shop_fx: 'เอฟเฟกต์',
      shop_themes: 'ธีมเกาะ',
      shop_equipped: 'กำลังใช้',
      shop_equip: 'สวมใส่',
      shop_preview: 'ดูตัวอย่าง',
      shop_previewing: 'กำลังดูตัวอย่าง {name}',
      shop_free_note: 'ซื้อด้วยเหรียญจากการเล่นเท่านั้น • ไม่มีค่าใช้จ่ายจริง',

      // 09 Brain Stats
      stats_title: 'สถิติฝึกสมอง • IZA',
      stats_disclaimer: 'สถิติจากการเล่นจริงเท่านั้น • ไม่ใช่การวัดคะแนน IQ หรือการประเมินทางการแพทย์',
      days_7: '7 วัน',
      days_30: '30 วัน',
      stat_games: 'เกมที่เล่น',
      stat_wins: 'ชนะทั้งหมด',
      stat_winrate: 'อัตราชนะ',
      stat_best_time: 'เวลาดีที่สุด',
      stat_avg_time: 'เวลาเฉลี่ย',
      stat_no_booster: 'ชนะไม่ใช้ตัวช่วย',
      stat_boosters_used: 'ใช้ตัวช่วยรวม',
      stat_max_tray: 'ช่องพักสูงสุด',
      stats_by_diff: 'สถิติแยกตามระดับความยาก',
      stats_chart_title: 'จำนวนด่านที่ชนะ ({d} วันล่าสุด)',
      personal_best: 'สถิติส่วนตัว',

      // 10 Profile
      profile_title: 'โปรไฟล์ผู้เล่น',
      edit_name: 'ชื่อผู้เล่น',
      country_label: 'ประเทศ',
      choose_avatar: 'เลือกอวาตาร์',
      choose_frame: 'เลือกกรอบรูป',
      save_profile: 'บันทึกข้อมูล',
      races_won: 'ชนะแข่ง',
      best_streak: 'สตรีคสูงสุด',
      league_label: 'ลีก',
      streak_label: 'สตรีค',

      // 11 Settings
      settings_title: 'ตั้งค่า',
      set_sound: 'เสียงเอฟเฟกต์',
      set_music: 'เพลงพื้นหลัง',
      set_mascot: 'มาสคอต IZA',
      set_feedback_text: 'ข้อความเอฟเฟกต์ในเกม',
      set_iza_voice: 'เสียงพูดให้กำลังใจ',
      set_auto_finish: 'จบด่านอัตโนมัติ',
      win_gameplay_score: 'คะแนนจากการเล่น',
      win_victory_bonus: 'โบนัสชัยชนะ',
      win_final_score: 'คะแนนสุทธิ',
      tap_to_skip: 'แตะเพื่อข้าม',
      set_difficulty: 'ระดับความยาก (Brain Challenge)',
      diff_selected_tag: 'ที่เลือกไว้',
      play_selected_diff: 'เล่นระดับนี้เลย',
      diff_adventure_note: 'โหมดผจญภัยปรับความยากตามด่านอัตโนมัติ • เลือกระดับอิสระได้สำหรับ Brain Challenge',
      set_reduce_motion: 'ลดการเคลื่อนไหว',
      set_language: 'ภาษา',
      set_text_size: 'ขนาดตัวอักษร',
      size_normal: 'ปกติ',
      size_large: 'ใหญ่',
      size_xl: 'ใหญ่มาก',
      how_to_play: 'วิธีเล่น',
      manage_game: 'จัดการเกม',
      manage_game_title: 'จัดการเกม',
      export_save: 'ส่งออกข้อมูลเซฟ',
      import_save: 'นำเข้าข้อมูลเซฟ',
      new_game: 'เริ่มเกมใหม่',
      manage_export_sub: 'สำรองข้อมูลความคืบหน้าเกมเก็บไว้ในเครื่อง',
      manage_import_sub: 'นำเข้าไฟล์สำรองข้อมูลเกมที่บันทึกไว้',
      manage_new_sub: 'เริ่มการผจญภัยใหม่ตั้งแต่ด่าน 1 (มีหน้ายืนยันก่อนลบ)',
      settings_offline_note: 'เล่นฟรี 100% ออฟไลน์ ไม่มีโฆษณา บันทึกอัตโนมัติ',
      done: 'เสร็จสิ้น',

      // 12 Level Complete
      win_title: 'ผ่านด่านแล้ว!',
      level_complete_lv: 'ผ่านด่าน {lv} แล้ว!',
      brain_complete_title: 'ผ่านด่านฝึกสมองแล้ว!',
      daily_champ_title: 'แชมป์ด่านประจำวัน!',
      daily_cleared_title: 'ผ่านด่านประจำวันแล้ว!',
      diff_cleared_title: 'ผ่านระดับ {diff} แล้ว!',
      level_badge: 'ด่าน {lv}',
      time_label: 'เวลาที่ใช้',
      clear_time_boosters: 'เวลาที่ใช้ {time} • ใช้ตัวช่วย {b} ครั้ง',
      clear_time_streak: 'เวลาที่ใช้ {time} • สตรีค {s}',
      first_daily_bonus: 'รางวัลผ่านครั้งแรกของวัน!',
      no_booster_bonus: 'โบนัสไม่ใช้ตัวช่วย!',
      coins_earned: '+{n} เหรียญ',
      next_level: 'ด่านถัดไป',
      next_level_with_lv: 'ด่านถัดไป (ด่าน {lv})',
      replay: 'เล่นอีกครั้ง',
      home: 'หน้าหลัก',
      choose_brain_mode: 'เลือกระดับฝึกสมอง',
      play_new_board: 'เล่นกระดานใหม่',
      view_brain_stats: 'ดูสถิติฝึกสมอง',

      // 13 Game Over
      gameover_title: 'จบเกม',
      gameover_encourage: 'ลองใหม่อีกครั้งนะ {name}! IZA เป็นกำลังใจให้!',
      gameover_nobooster_desc: 'ช่องพักเต็ม {cap} ช่องในโหมดไม่ใช้ตัวช่วย! ลองวางแผนใหม่นะ {name}!',
      shuffle_continue: 'สลับแผ่นเล่นต่อ',
      try_again: 'ลองใหม่',

      // 14 Treasure Chest
      chest_title: 'หีบสมบัติ',
      place_rank: 'อันดับที่ {r}',
      race_finish_desc: 'จบการแข่งขันอันดับที่ #{r}!',
      race_prize_1: 'อันดับ 1! หีบสมบัติทอง',
      race_prize_2: 'อันดับ 2! หีบสมบัติเงิน',
      race_prize_3: 'อันดับ 3! หีบสมบัติทองแดง',
      race_prize_4: 'รางวัลอันดับ 4',
      race_prize_5: 'รางวัลอันดับ 5',
      day7_chest_title: 'หีบสมบัติทองวันที่ 7!',
      day7_chest_desc: 'รางวัลเข้าเล่นต่อเนื่องครบ 7 วัน!',
      claim_btn: 'รับรางวัล',
      coins_label: 'เหรียญ',
      trophies_label: 'ถ้วยรางวัล',
      tap_chest_hint: 'แตะที่หีบเพื่อเปิด หรือกดปุ่มรับรางวัล!',

      // 15 League Promotion
      league_up_title: 'เลื่อนระดับลีก!',
      league_up_desc: 'ยินดีด้วย! คุณเลื่อนระดับสู่ {league} แล้ว!',
      new_frame_unlocked: 'ปลดล็อกกรอบใหม่!',
      frame_unlocked_name: 'กรอบ {name}',
      bonus_coins: '+{n} เหรียญโบนัส',

      // Confirm modals
      restart_q: 'เริ่มด่านใหม่?',
      restart_desc: 'ต้องการรีเซ็ตกระดานด่านปัจจุบันกลับไปจุดเริ่มต้นเดิมใช่หรือไม่?',
      cancel: 'ยกเลิก',
      newgame_q: 'เริ่มการผจญภัยใหม่ตั้งแต่ด่าน 1?',
      newgame_desc: 'ความคืบหน้าแผนที่จะกลับไปด่าน 1 (สถิติฝึกสมอง เหรียญ และไอเทมที่ปลดล็อกยังอยู่ครบ)',
      start_lv1: 'เริ่มด่าน 1',

      // Tutorial (7 Steps — How to Play)
      tut_title: 'วิธีเล่นกับ IZA',
      tut_skip: 'ปิด',
      tut_prev: 'ย้อนกลับ',
      tut_next: 'ถัดไป',
      tut_finish: 'เข้าใจแล้ว กลับไปเล่น!',
      tut_step1_title: '1/7 — เลือกเฉพาะแผ่นที่เปิดอยู่',
      tut_step1_body: 'เลือกได้เฉพาะแผ่นสว่างที่ไม่มีแผ่นอื่นทับอยู่ แผ่นสีเข้มต้องเปิดด้านบนออกก่อน ลองแตะสับปะรด!',
      tut_step2_title: '2/7 — จับคู่ภาพเหมือนกัน 3 ชิ้น',
      tut_step2_body: 'เยี่ยมมาก! แตะแผ่นสับปะรดให้ครบ 3 ชิ้นเหมือนกัน เพื่อเคลียร์ออกจากถาดพัก',
      tut_step3_title: '3/7 — เคลียร์ครบ 3 ชิ้นได้คะแนน!',
      tut_step3_body: 'เมื่อครบ 3 ชิ้นเหมือนกันจะหายไปทันทีพร้อมรับคะแนนและคอมโบ ลองจับคู่มะม่วงอีกชุดดูนะ!',
      tut_step4_title: '4/7 — ถาดพักภาพและเงื่อนไขแพ้',
      tut_step4_body: 'ถาดไม้มีช่องพัก 5–7 ช่องตามระดับความยาก หากถาดเต็มโดยไม่มีชุดครบ 3 ชิ้นจะจบรอบ (Game Over)',
      tut_step5_title: '5/7 — ตัวช่วยฟรีทั้ง 5 ปุ่ม',
      tut_step5_body: 'ย้อนกลับ, คำใบ้, เวทมนตร์ (จับคู่ 3 อัตโนมัติ), สลับแผ่น และเริ่มใหม่ ใช้ได้ฟรีไม่จำกัด!',
      tut_step6_title: '6/7 — จบด่านอัตโนมัติ & โบนัสคะแนน',
      tut_step6_body: 'เมื่อเหลือไม่เกิน 6 แผ่นและชนะแน่นอน 100% ระบบจะ Auto Clear ให้อัตโนมัติ พร้อมรับ Victory Bonus +5% (สูงสุด +500 คะแนน)!',
      tut_step7_title: '7/7 — อุปสรรคพิเศษในด่านยาก',
      tut_step7_body: 'พบความท้าทายหลากหลายในด่านสูงและ Brain Challenge:',
      tut_obs_locked: 'แม่กุญแจ — เก็บแผ่นกุญแจสีเดียวกันก่อน',
      tut_obs_frozen: 'น้ำแข็ง — จับคู่แผ่นใกล้เคียงเพื่อละลาย',
      tut_obs_mystery: 'ปริศนา ? — เปิดแผ่นด้านบนออกเพื่อดูภาพ',
      tut_obs_linked: 'โซ่เชื่อม — ลงถาดพร้อมกัน 2 ชิ้น (ต้องว่าง ≥2 ช่อง)',
      tut_obs_stack: 'กองซ้อน — แสดงจำนวนแผ่นที่ซ่อนอยู่ด้านล่าง',
      tut_obs_memory: 'ความจำ — จำภาพ 8 วินาที (กดแอบดูซ้ำได้)',

      // First-encounter mechanic tips
      tip_locked: 'IZA: แผ่นที่มีแม่กุญแจต้องเก็บแผ่นที่มีไอคอนกุญแจสีเดียวกันก่อนนะ!',
      tip_frozen: 'IZA: แผ่นน้ำแข็งจะละลายเมื่อคุณจับคู่แผ่นที่อยู่ติดกับมัน!',
      tip_mystery: 'IZA: แผ่นเครื่องหมาย ? จะเปิดเผยภาพเมื่อแผ่นด้านบนถูกหยิบออก!',
      tip_linked: 'IZA: แผ่นคู่โซ่จะลงถาดพร้อมกัน 2 ชิ้น ต้องมีช่องพักว่างอย่างน้อย 2 ช่อง!',
      tip_stack: 'IZA: กองแผ่นซ้อนจะมีตัวเลขบอกจำนวนแผ่นที่ซ่อนอยู่ด้านล่าง!',

      // IZA phrases
      iza_welcome: ['ยินดีต้อนรับกลับ! พร้อมลับสมองกันไหม?', 'มาผจญภัยบนเกาะกันเถอะ!', 'แตะแผ่นภาพแล้วสนุกได้เลย!'],
      iza_happy: ['เก่งมาก!', 'ยอดเยี่ยม!', 'จับคู่สวยมาก!', 'สุดยอดเลย!'],
      iza_thinking: ['ค่อย ๆ คิดนะ!', 'ลองมองหาคู่ 3 ชิ้น!', 'วางแผนดี ๆ นะ!'],
      iza_surprised: ['ระวัง! ช่องพักใกล้เต็มแล้ว!', 'เหลืออีกแค่ 1 ช่อง!'],
      iza_encouraging: ['สู้ ๆ นะ ทำได้แน่นอน!', 'ลองอีกทางดูสิ!'],
      iza_sleeping: ['คร่อก... พร้อมเมื่อไหร่แตะได้เลย!'],
      iza_winner: ['ชนะแล้ว เยี่ยมมาก!', 'ผ่านด่านสุดยอด!'],
      iza_champion: ['แชมเปี้ยนตัวจริง!', 'สุดยอดนักวางแผน!'],
      iza_flying: ['คอมโบสุดปัง!', 'เปลี่ยนโลกใหม่แล้ว!'],
      iza_hint: ['ลองแตะแผ่นที่เรืองแสงดูสิ!']
    },

    en: {
      // Home
      mascot_badge: 'IZA • COZY BUDDY',
      welcome_msg: 'Welcome back! Ready to train your brain?',
      play: 'PLAY',
      play_short: 'PLAY',
      brain_challenge: 'Brain Challenge',
      daily_new: 'DAILY NEW!',
      modes_7: '7 MODES',
      adventure_map: 'Adventure<br/>Map',
      level_race: 'Level<br/>Race',
      adventure_map_label: 'Adventure Map',
      level_race_label: 'Level Race',
      ranking: 'Ranking',
      rewards: 'Rewards',
      shop: 'Shop',
      stats: 'Stats',
      settings: 'Settings',
      score: 'Score',
      total_score: 'Total Score',
      clear_time: 'Clear Time',
      created_by: 'Created with Love by KIM, Inspired by IZA',
      lv_short: 'Lv.',
      daily_short: 'Daily',
      daily_brain_badge: 'Daily Brain',

      // Difficulty names
      diff_easy: 'Easy',
      diff_normal: 'Normal',
      diff_hard: 'Hard',
      diff_veryhard: 'Very Hard',
      diff_superhard: 'Super Hard',
      diff_expert: 'Expert',
      diff_master: 'Master',
      diff_genius: 'Genius',
      diff_legendary: 'Legendary',

      // Gameplay & Boosters
      undo: 'Undo',
      hint: 'Hint',
      magic: 'Magic',
      shuffle: 'Shuffle',
      restart: 'Restart',
      no_booster_tag: 'NO BOOSTER',
      building_board: 'Building a 100% solvable board...',
      memory_wait: 'Memory: Memorize tiles ({sec}s)',
      memory_hidden: 'Memory: Match from memory!',
      memory_peek: 'Peek (8s)',
      tray_full_toast: 'Tray is full!',
      locked_toast: 'Locked! Collect the matching key tile first.',
      frozen_toast: 'Frozen! Match adjacent tiles to melt the ice.',
      linked_blocked_toast: 'Both linked tiles must be uncovered first!',
      linked_space_toast: 'Need at least 2 free tray slots for linked tiles!',
      unlocked_toast: 'Lock opened!',
      melted_toast: 'Ice melted!',
      melted_count_toast: 'Melted {n} frozen tiles!',
      find_key_say: 'Find the matching key!',
      melt_ice_say: 'Match nearby tiles to melt ice!',
      magic_match_say: 'Magic Match!',
      no_booster_blocked: 'Boosters are disabled in No Booster Challenge!',
      no_hint_toast: 'No selectable tiles right now. Try Shuffle!',
      hint_toast: 'Tap the glowing tile!',
      shuffled_toast: 'Board shuffled!',
      profile_saved: 'Profile saved!',
      not_enough_coins: 'Not enough coins!',
      unlocked_item: 'Unlocked {name}!',
      claimed_coins: 'Received +{coins} Coins!',
      export_ok: 'Save JSON exported!',
      import_bad: 'Invalid save file!',
      import_ok: 'Save data restored!',
      import_err: 'Could not read JSON file.',
      daily_brain_bonus: 'First Daily Clear! +{coins} Coins +{trophies} Trophies',

      // Competition banners
      comp_new_streak: 'New personal record: {s} Win Streak!',
      comp_streak_coins: '{s} Win Streak! +{c} Coins!',
      comp_leading_race: 'You are leading the Level Race!',
      comp_climbed_race: 'You climbed to #{r} place!',
      comp_2_left_race: 'Only 2 levels left in Level Race!',

      // 03 Brain Challenge
      brain_title: 'Brain Challenge',
      brain_bubble: 'Choose difficulty.',
      brain_subtitle: 'Pick any level freely — every board is 100% solvable without boosters.',
      daily_challenge: 'Daily Challenge',
      daily_sub_ready: 'Daily Seed • 6 Slots • First Clear +300 Coins',
      daily_sub_done: 'Cleared today! Replay anytime to keep sharp.',
      play_daily: 'Play Daily',
      replay_daily: 'Replay',
      memory_mode: 'Memory (8s)',
      no_booster_mode: 'No Booster',
      on: 'ON',
      off: 'OFF',
      brain_stats_btn: 'Brain Stats',
      close: 'Close',
      back: 'Back',
      tiles_unit: 'Tiles',
      layers_unit: 'Layers',
      slots_unit: 'Slots',
      wins_label: 'Wins',
      best_label: 'Best',
      diff_easy_desc: 'Relaxed warm-up • 30–45 Tiles • 2–3 Layers • 7 Slots',
      diff_normal_desc: 'Balanced planning • 60–90 Tiles • 3–5 Layers • 7 Slots',
      diff_hard_desc: 'Hidden Stacks • 90–120 Tiles • 5–7 Layers • 7 Slots',
      diff_expert_desc: 'Mystery (?) & Locked Tiles • 120–150 Tiles • 6–8 Layers • 7 Slots',
      diff_master_desc: 'Frozen & Linked Tiles • 150–180 Tiles • 7–9 Layers • 6 Slots',
      diff_genius_desc: 'Tight 5-slot strategy • 150–210 Tiles • 8–10 Layers • 5 Slots',
      diff_legendary_desc: 'All mechanics • 180–240 Tiles • 8–12 Layers • 5 Slots',

      // 04 Adventure Map
      map_title: 'Adventure Map',
      world_prefix: 'World',
      play_level: 'Play Level {lv}',
      world_name_0: 'Paradise Beach',
      world_name_1: 'Hibiscus Garden',
      world_name_2: 'Crystal Waterfall',
      world_name_3: 'Emerald Jungle',
      world_name_4: 'Butterfly Valley',
      world_name_5: 'Mushroom Forest',
      world_name_6: 'Diamond Cave',
      world_name_7: 'Volcano Island',
      world_name_8: 'Moonlight Lagoon',
      world_name_9: 'Golden Kingdom',

      // 05 Level Race
      race_title: 'Level Race',
      race_to_10: 'Race to 10.',
      race_sim_note: 'Simulated Rivals • Offline Competition',
      continue_btn: 'Continue',

      // 06 World Ranking
      ranking_title: 'World Ranking',
      ranking_sim_note: 'Simulated Rankings',
      tab_world: 'World',
      tab_league: 'League',
      tab_weekly: 'Weekly',
      you_tag: '(You)',
      your_rank: '(Your Rank)',

      // 07 Daily Rewards
      daily_title: 'Daily Rewards',
      daily_desc: 'Log in daily to earn coins and a Golden Chest!',
      day_label: 'Day {d}',
      claimed_tag: 'Claimed',
      claim_coins_btn: 'Claim +{n} Coins',
      claim_chest_btn: 'Claim Golden Chest!',
      claimed_today_btn: 'Claimed Today',

      // 08 Shop
      shop_title: 'Shop',
      shop_avatars: 'Avatars',
      shop_frames: 'Frames',
      shop_tiles: 'Tiles',
      shop_fx: 'Effects',
      shop_themes: 'Themes',
      shop_equipped: 'Equipped',
      shop_equip: 'Equip',
      shop_preview: 'Preview',
      shop_previewing: 'Previewing {name}',
      shop_free_note: 'Earned coins only • No real-money purchases',

      // 09 Brain Stats
      stats_title: 'Brain Stats • IZA',
      stats_disclaimer: 'Real play history only • Not an IQ score or medical assessment',
      days_7: '7 Days',
      days_30: '30 Days',
      stat_games: 'Games',
      stat_wins: 'Wins',
      stat_winrate: 'Win Rate',
      stat_best_time: 'Best Time',
      stat_avg_time: 'Avg Time',
      stat_no_booster: 'No Booster Wins',
      stat_boosters_used: 'Boosters Used',
      stat_max_tray: 'Max Tray Used',
      stats_by_diff: 'Stats by Difficulty',
      stats_chart_title: 'Daily Wins ({d} Days)',
      personal_best: 'Personal Best',

      // 10 Profile
      profile_title: 'Profile',
      edit_name: 'Edit Name',
      country_label: 'Country',
      choose_avatar: 'Choose Avatar',
      choose_frame: 'Choose Frame',
      save_profile: 'Save',
      races_won: 'Races Won',
      best_streak: 'Best Streak',
      league_label: 'League',
      streak_label: 'Streak',

      // 11 Settings
      settings_title: 'Settings',
      set_sound: 'Sound Effects',
      set_music: 'Background Music',
      set_mascot: 'Mascot IZA',
      set_feedback_text: 'Game Feedback Text',
      set_iza_voice: 'Voice Feedback',
      set_auto_finish: 'Auto Finish',
      win_gameplay_score: 'Gameplay Score',
      win_victory_bonus: 'Victory Bonus',
      win_final_score: 'Final Score',
      tap_to_skip: 'Tap to Skip',
      set_difficulty: 'Difficulty (Brain Challenge)',
      diff_selected_tag: 'Selected',
      play_selected_diff: 'Play Selected Level',
      diff_adventure_note: 'Adventure scales automatically by level • Choose any level freely for Brain Challenge',
      set_reduce_motion: 'Reduce Motion',
      set_language: 'Language',
      set_text_size: 'Text Size',
      size_normal: 'Normal',
      size_large: 'Large',
      size_xl: 'Extra Large',
      how_to_play: 'How to Play',
      manage_game: 'Manage Game',
      manage_game_title: 'Manage Game',
      export_save: 'Export Save',
      import_save: 'Import Save',
      new_game: 'New Game',
      manage_export_sub: 'Backup your game progress to a file',
      manage_import_sub: 'Restore progress from a saved backup file',
      manage_new_sub: 'Start fresh from Level 1 (asks confirmation first)',
      settings_offline_note: '100% Free Offline • No Ads • Auto-Saved',
      done: 'Done',

      // 12 Level Complete
      win_title: 'Level Complete!',
      level_complete_lv: 'Level {lv} Complete!',
      brain_complete_title: 'Brain Challenge Complete!',
      daily_champ_title: 'Daily Brain Champion!',
      daily_cleared_title: 'Daily Brain Cleared!',
      diff_cleared_title: '{diff} Cleared!',
      level_badge: 'Level {lv}',
      time_label: 'Clear Time',
      clear_time_boosters: 'Clear Time {time} • Boosters {b}',
      clear_time_streak: 'Clear Time {time} • Streak {s}',
      first_daily_bonus: 'First Clear Bonus!',
      no_booster_bonus: 'No-Booster Bonus!',
      coins_earned: '+{n} Coins',
      next_level: 'Next Level',
      next_level_with_lv: 'Next Level (Lv.{lv})',
      replay: 'Replay',
      home: 'Home',
      choose_brain_mode: 'Choose Brain Mode',
      play_new_board: 'Play New Board',
      view_brain_stats: 'View Brain Stats',

      // 13 Game Over
      gameover_title: 'Game Over',
      gameover_encourage: 'Try again, {name}! IZA believes in you!',
      gameover_nobooster_desc: 'All {cap} slots filled in No Booster mode! Plan a fresh path, {name}!',
      shuffle_continue: 'Shuffle & Continue',
      try_again: 'Try Again',

      // 14 Treasure Chest
      chest_title: 'Treasure Chest',
      place_rank: 'Rank #{r}',
      race_finish_desc: 'Finished Level Race in #{r} place!',
      race_prize_1: '1st Place! Golden Chest',
      race_prize_2: '2nd Place! Silver Chest',
      race_prize_3: '3rd Place! Bronze Chest',
      race_prize_4: '4th Place Reward',
      race_prize_5: '5th Place Reward',
      day7_chest_title: 'Day 7 Golden Chest!',
      day7_chest_desc: '7-Day Login Streak Reward!',
      claim_btn: 'Claim',
      coins_label: 'Coins',
      trophies_label: 'Trophies',
      tap_chest_hint: 'Tap the chest to open or press Claim!',

      // 15 League Promotion
      league_up_title: 'League Promotion',
      league_up_desc: 'Congratulations! Promoted to {league}!',
      new_frame_unlocked: 'New Frame Unlocked',
      frame_unlocked_name: '{name} Frame',
      bonus_coins: '+{n} Bonus Coins',

      // Confirm modals
      restart_q: 'Restart Level?',
      restart_desc: 'Reset the current board back to its starting layout?',
      cancel: 'Cancel',
      newgame_q: 'Start New Adventure from Level 1?',
      newgame_desc: 'Adventure progress returns to Level 1. Brain stats, coins & unlocked items stay safe.',
      start_lv1: 'Start Level 1',

      // Tutorial (7 Steps — How to Play)
      tut_title: 'How to Play with IZA',
      tut_skip: 'Close',
      tut_prev: 'Back',
      tut_next: 'Next',
      tut_finish: 'Got It, Let’s Play!',
      tut_step1_title: '1/7 — Tap Only Open Tiles',
      tut_step1_body: 'You can pick bright uncovered tiles. Darker tiles underneath unlock once tiles on top are cleared. Tap a Pineapple!',
      tut_step2_title: '2/7 — Match 3 Identical Tiles',
      tut_step2_body: 'Great! Tap 2 more matching Pineapple tiles to form a triple in the tray.',
      tut_step3_title: '3/7 — Triple Matches Clear & Score!',
      tut_step3_body: 'Three identical tiles clear automatically with combo points. Now match the 3 Mangoes!',
      tut_step4_title: '4/7 — Holding Tray & Game Over',
      tut_step4_body: 'The tray holds 5–7 tiles depending on difficulty. If it fills completely without a match, the round ends (Game Over).',
      tut_step5_title: '5/7 — Meet Your 5 Free Boosters',
      tut_step5_body: 'Undo, Hint, Magic (auto-matches 3), Shuffle, and Restart — always free and unlimited!',
      tut_step6_title: '6/7 — Auto Finish & Victory Bonus',
      tut_step6_body: 'With ≤ 6 tiles left and a 100% guaranteed win, Smart Auto Clear finishes automatically plus +5% Victory Bonus (up to +500 pts)!',
      tut_step7_title: '7/7 — Special Puzzle Obstacles',
      tut_step7_body: 'Master these special mechanics in higher levels & Brain Challenge:',
      tut_obs_locked: 'Locked — Collect the matching color Key tile first',
      tut_obs_frozen: 'Frozen — Match nearby tiles to melt the ice',
      tut_obs_mystery: 'Mystery ? — Clear tiles on top to reveal the picture',
      tut_obs_linked: 'Linked — Both chained tiles move together (needs ≥2 slots)',
      tut_obs_stack: 'Hidden Stack — Shows how many tiles hide underneath',
      tut_obs_memory: 'Memory — Memorize tiles for 8s (Peek anytime)',

      // First-encounter mechanic tips
      tip_locked: 'IZA: Locked tiles need their matching color Key tile collected first!',
      tip_frozen: 'IZA: Frozen tiles melt when you clear a match next to them!',
      tip_mystery: 'IZA: Mystery (?) tiles reveal themselves once tiles on top are removed!',
      tip_linked: 'IZA: Linked tiles move together — keep at least 2 free tray slots!',
      tip_stack: 'IZA: Hidden Stacks show how many tiles remain stacked underneath!',

      // IZA phrases
      iza_welcome: ['Welcome back! Ready to train your brain?', 'Let’s explore Tropical Paradise!', 'Pick a tile and have fun!'],
      iza_happy: ['Great Job!', 'Amazing!', 'Perfect Match!', 'Brilliant!'],
      iza_thinking: ['Think Carefully!', 'Take your time!', 'Spot the triple!'],
      iza_surprised: ['Careful! 1 slot left!', 'Watch the tray!'],
      iza_encouraging: ['You Can Do It!', 'Try another way!'],
      iza_sleeping: ['Zzz... Ready when you are!'],
      iza_winner: ['Amazing Victory!', 'Brilliant Clear!'],
      iza_champion: ['Champion!', 'Master Strategist!'],
      iza_flying: ['Super Combo!', 'New World Awaits!'],
      iza_hint: ['Look at the glowing tile!']
    }
  };

  function detectDefaultLang() {
    try {
      const nav = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
      return nav.startsWith('th') ? 'th' : 'en';
    } catch (e) {
      return 'en';
    }
  }

  window.I18N = {
    lang: detectDefaultLang(),
    dict: DICT,
    detectDefaultLang,
    setLang(code) {
      this.lang = (code === 'th' || code === 'en') ? code : detectDefaultLang();
      document.documentElement.lang = this.lang;
      this.applyDom();
    },
    t(key, vars) {
      const table = DICT[this.lang] || DICT.en;
      let val = table[key] !== undefined ? table[key] : (DICT.en[key] !== undefined ? DICT.en[key] : key);
      if (typeof val === 'string' && vars) {
        Object.keys(vars).forEach(k => {
          val = val.replace(new RegExp('\\{' + k + '\\}', 'g'), String(vars[k]));
        });
      }
      return val;
    },
    applyDom() {
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const k = el.getAttribute('data-i18n');
        const txt = this.t(k);
        if (typeof txt === 'string') el.textContent = txt;
      });
      document.querySelectorAll('[data-i18n-html]').forEach(el => {
        const k = el.getAttribute('data-i18n-html');
        const txt = this.t(k);
        if (typeof txt === 'string') el.innerHTML = txt;
      });
      document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        const k = el.getAttribute('data-i18n-aria');
        const txt = this.t(k);
        if (typeof txt === 'string') {
          el.setAttribute('aria-label', txt);
          el.setAttribute('title', txt);
        }
      });
    }
  };
})();
