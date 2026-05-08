MESSAGES = {
    "daily_achieved": [
        "今天表现很棒！🎉",
        "达标！节奏很稳 ✨",
        "今天做得很好，继续保持！",
    ],
    "daily_slightly_over": [
        "就多了一点点，不碍事 😊",
        "微超而已，明天就追回来了",
    ],
    "daily_over": [
        "偶尔多吃很正常！预算会自动调整 🙌",
        "没关系，这都是生活的一部分",
    ],
    "streak_3": ["三连击！节奏很稳 🔥"],
    "streak_7": ["一周全勤！离目标近了一大步 ⭐"],
    "streak_30": ["一个月了。这不是坚持，是习惯 🌊"],
    "weight_milestone": [
        "恭喜！已减{kg}斤 🏆 等于一桶金龙鱼油消失了！",
        "里程碑！{kg}斤达成 💪 你的努力看得见",
    ],
    "weight_new_low": ["历史新低！从未到过这里 🎯"],
    "plateau_warning": [
        "身体在做精密重组，给它一点时间 ⛰️",
        "体重暂时停住了，突破就在不远处",
    ],
    "rebound_warning": [
        "波动而已！看7日均线，你还在下降通道 📉",
        "水分波动，不是脂肪反弹，别担心",
    ],
    "overeat_3days": [
        "最近有点难？要不要试试弹性日 🌿",
        "给自己喘口气，一切都会好的",
    ],
    "budget_floor": [
        "节奏有点紧，要不要拉长一点时间？📐",
        "现在的速度对身体不太友好，调整一下？",
    ],
    "exercise_logged": [
        "赚到{cal} kcal额度！💨",
        "跑步结束！今天可以多吃{cal} kcal 🏃",
    ],
    "cheat_day": [
        "今天享受吧 🥂",
        "这是你应得的休息日 🌟",
    ],
}

import random

def get_message(event_type: str, **kwargs) -> str:
    msgs = MESSAGES.get(event_type, ["继续加油！"])
    msg = random.choice(msgs)
    return msg.format(**kwargs)
