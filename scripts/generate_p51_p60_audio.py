#!/usr/bin/env python3
# scripts/generate_p51_p60_audio.py - 为第51~60关控盘大局专题、局势裁判与庄园法宝生成 Edge Neural 语音包

import os
import re
import json
import asyncio
import subprocess
import edge_tts

PROJECT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO_DIR = os.path.join(PROJECT_DIR, 'assets', 'audio')

VOICE_CONFIGS = {
    'xiaoxiao': {'voice': 'zh-CN-XiaoxiaoNeural', 'rate': '-5%', 'pitch': '+2Hz'},
    'xiaoyi':   {'voice': 'zh-CN-XiaoyiNeural',   'rate': '-5%', 'pitch': '+2Hz'},
    'yunxia':   {'voice': 'zh-CN-YunxiaNeural',   'rate': '-3%', 'pitch': '+0Hz'},
    'yunxi':    {'voice': 'zh-CN-YunxiNeural',    'rate': '-3%', 'pitch': '+0Hz'}
}

EXTRA_CLIPS = {
    'judge_wrong': "再仔细对比一下全盘两家的大块领地哦，看看哪边的庄园更宽阔！",
    'telescope_use': "大场望远镜已为你锁定全盘最值钱的三大战略热区，快比较一下下哪里最赚吧！",
    'review_turning': "这一手是整盘棋的局势转折点，看看双方庄园大小是怎么在这里发生变化的吧！"
}

WRONG_TEXTS_51_60 = {
    51: "再仔细对比一下左右两边的领地哦，看看哪边的庄园更大更宽阔！",
    52: "右下角的小白子已经没用啦，千万不能因小失大，一定要先守住左边的大门！",
    53: "贴着自己左边的墙走太保守啦！要勇敢打入右半边白棋大空的中心破坏它！",
    54: "只贴着走一格太窄啦！要大步拆到右上星位，再往中腹立体跳起围大空！",
    55: "从左边进攻会把白棋赶进你右边的空地里哦！要反过来从右边拦住攻防一体！",
    56: "左边黑棋的城墙已经非常坚固啦，不要在家里走重复棋，快去抢占右下角大场！",
    57: "退回自家门口太保守啦！要勇敢占领双方交界正中央的天王山要点！",
    58: "自己守在左下角会被白棋围出超级大空哦！要勇敢往右上角轻灵浅消！",
    59: "退回去救边上两颗小子太小气啦！要敢于在外面筑起黄金外势！",
    60: "缩在自家后院太小啦！要敢于抢占九路棋盘正中央天元控制全局走向！"
}

def clean_text(raw_text):
    if not raw_text:
        return ""
    t = re.sub(r'<[^>]+>', '', raw_text)
    t = re.sub(r'[★*#_`~💡🎉🏆🌿📖🎯✓✗👑🗡️🌸🐢👁️‍🗨️⚡🌊🌀🦅🌾🧘🛡️⚔️🕊️⚖️🎁🔥🌪️🪃✂️🧱🐓🕸️💥🗺️🔭🏰⛰️【】]', '', t)
    t = re.sub(r'\s+', ' ', t).strip()
    return t

def extract_puzzles():
    node_code = """
    const { PUZZLE_LEVELS } = require('./js/puzzles.js');
    const p51_60 = PUZZLE_LEVELS.filter(p => p.id >= 51 && p.id <= 60);
    console.log(JSON.stringify(p51_60));
    """
    out = subprocess.check_output(['node', '-e', node_code], cwd=PROJECT_DIR).decode('utf-8')
    return json.loads(out)

async def generate_clip(sem, text, voice_name, rate, pitch, out_path, label):
    async with sem:
        if os.path.exists(out_path) and os.path.getsize(out_path) > 500:
            print(f"⏩ [已存在] {label}")
            return
        os.makedirs(os.path.dirname(out_path), exist_ok=True)
        try:
            communicate = edge_tts.Communicate(text, voice_name, rate=rate, pitch=pitch)
            await communicate.save(out_path)
            size_kb = os.path.getsize(out_path) / 1024
            print(f"✅ [生成成功] {label} ({size_kb:.1f} KB)")
        except Exception as e:
            print(f"❌ [合成失败] {label}: {e}")

async def main():
    puzzles = extract_puzzles()
    print(f"提取到 {len(puzzles)} 个控盘大局关卡 (51~60 关)")

    sem = asyncio.Semaphore(5)
    tasks = []

    clips = []
    for k, v in EXTRA_CLIPS.items():
        clips.append((k, clean_text(v)))

    for p in puzzles:
        pid = p['id']
        intro_text = clean_text(p.get('voiceTip') or p.get('tip'))
        t1_text = clean_text(p['teachingSteps'][0].get('voice') or p['teachingSteps'][0].get('text'))
        t2_text = clean_text(p['teachingSteps'][1].get('voice') or p['teachingSteps'][1].get('text'))
        ans_text = clean_text(p.get('answerSpeech') or p.get('explain') or p.get('successMsg'))
        win_text = clean_text(p.get('voiceSuccess') or p.get('successMsg'))
        wrong_text = clean_text(WRONG_TEXTS_51_60.get(pid, ''))

        clips.extend([
            (f"p{pid}_intro", intro_text),
            (f"p{pid}_t1", t1_text),
            (f"p{pid}_t2", t2_text),
            (f"p{pid}_ans", ans_text),
            (f"p{pid}_win", win_text),
            (f"p{pid}_wrong", wrong_text),
        ])

    for pack_key, cfg in VOICE_CONFIGS.items():
        for clip_key, text in clips:
            if not text:
                continue
            out_path = os.path.join(AUDIO_DIR, pack_key, f"{clip_key}.mp3")
            label = f"{pack_key}/{clip_key}.mp3"
            tasks.append(generate_clip(sem, text, cfg['voice'], cfg['rate'], cfg['pitch'], out_path, label))

    print(f"总计规划生成 {len(tasks)} 条 Edge Neural 神经网络语音片段...")
    await asyncio.gather(*tasks)
    print("\n🎉 全部 51~60 关及庄园法宝语音片段生成完毕！")

if __name__ == '__main__':
    asyncio.run(main())
