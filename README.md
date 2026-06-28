# 坦克大战 (Tank Battle)

一个使用原生 HTML5 Canvas、CSS 和 JavaScript 制作的坦克大战网页小游戏。

## 在线试玩

直接在浏览器中打开 `index.html` 即可开始游戏。

## 操作说明

| 按键 | 功能 |
|------|------|
| `W` / `↑` | 前进 |
| `S` / `↓` | 后退 |
| `A` / `←` | 左转 |
| `D` / `→` | 右转 |
| `空格` | 射击 |
| `P` | 暂停 / 继续 |
| `R` | 游戏结束后重新开始 |

## 游戏特色

- 玩家坦克对战不断刷新的敌方坦克
- 三种敌人：普通、快速、重型
- 随机生成的地图障碍
- 生命值、得分、波次系统
- 爆炸粒子特效
- 中文界面

## 文件结构

```
tank-battle/
├── index.html      # 游戏入口
├── css/
│   └── style.css   # 页面样式
├── js/
│   ├── game.js     # 游戏主循环与状态管理
│   ├── player.js   # 玩家坦克
│   ├── enemy.js    # 敌方坦克与 AI
│   ├── bullet.js   # 子弹逻辑
│   ├── map.js      # 地图与碰撞检测
│   ├── particle.js # 爆炸粒子
│   ├── input.js    # 键盘输入
│   └── ui.js       # HUD 与界面
└── README.md       # 项目说明
```

## 技术栈

- HTML5 Canvas
- CSS3
- 原生 JavaScript（ES6+）

## 许可证

MIT License
