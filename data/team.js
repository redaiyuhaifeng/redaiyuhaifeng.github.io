const TEAM_SEED = {
  "projectName": "攒攒元气",
  "tagline": "把大目标拆成小事件，完成轻事件攒元气、完成重事件立即开盲盒",
  "version": "测试版本V1.1",
  "audience": "面向大学生的个人目标激励 Web 应用",
  "summary": "面向大学生的个人目标激励 Web 应用：把大目标拆成小事件，完成轻事件攒元气、完成重事件立即开盲盒，把抽到的东西收进自己的「收藏」展室。课程期末考核作品，预算 0 元。",
  "mainline": [
    "注册登录，数据按账号隔离",
    "在待办里安排日常与项目，用「小元帮我拆」做 WBS 拆解",
    "完成轻 / 中事件攒元气，重项目提交成果后开盒",
    "抽到的卡牌 / 徽章 / 手办收进收藏展室",
    "在「我的」查看统计与个人状态"
  ],
  "features": [
    "今日（封面）｜纯封面页：背景图 + 放大招呼语（匀速打字机，130ms/字）+ 实时时钟；背景图预加载失败自动重试 3 轮，渐变作为常驻底图避免白闪。",
    "打卡｜手账日历 + 当天面板（桌面端左右分栏，移动端日历在前）；顶部为「累计获得 + 月度打卡进度」（日签 +1 元气，7 / 14 / 21 / 28 天与满勤为奖励节点）；类型为学习 / 放松 / 锻炼 / 购物 / 自定义；只有当天可打卡、不可补签，连续打卡从今天往前逐日计算。",
    "待办（日常 + 项目）｜日常最多同时养 10 个，每天前 5 个完成各 +1 元气，习惯日常靠当天有没有 routine_logs 记录自动复位；项目最多同时进行 5 个（周 / 月 / 长期，默认截止 +7 / +30 / +90 天），按「阶段 → 任务 → 子任务」三层 WBS 推进，只有子任务可勾选、每勾一个 +1 元气；全部子任务勾完后弹出「结算手账」（成果说明必填、成果图可选），提交后项目才完成并按掉落档位开盒。",
    "小元帮我拆（AI WBS）｜新建项目时把项目名 + 描述发给 Supabase Edge Function wbs-suggest，返回 JSON 后先在前端预览，点「一键同步」写入（不再请求 AI）；模型首选 deepseek-flash，失败时按上游状态自动换 deepseek-v4-pro 重试一次，需关闭思考模式；网络 / 超时 / 格式错误回退本地拆解引擎 src/lib/wbs.js（关键词模板，不联网）。",
    "收藏（卡牌 / 徽章 / 手办三展室）｜卡牌三系列共 22 张（好运占卜 5、小元新世纪 5、星座指南 12）；徽章「学习进行中」5 枚（刷题达人、早八挣扎、期末必胜、考神附体、阅读时光）；手办「元气假日系列」4 款（夏日海滩、森林野营、元气音乐节、周末影院）；已获得展品可点开放大查看，手办支持拖动 360° 旋转。",
    "收藏积分与店铺｜首次获得按品质给积分、重复获得减半，每满 100 积分升一级（Lv.1 起步，等级名「元气收藏家」），每升一级奖励 66 元气；店铺可用元气购买盲卡 18 / 盲袋 58 / 盲盒 98，购入后放入「我的 · 待拆」。",
    "探索｜每日可生成 2 张九宫格（9 格任务，可升级为「刮刮乐」并限制同时最多刮开两格，全部完成得元气），每日 1 张「元气彩票」（5 个领域各抽 1 个当天可完成的小任务，完成后刮开奖励区；从 1~20 抽 10 个数字，每出现一个 7 或 17 奖励翻一倍）；前一天的九宫格 / 彩票零点后自动作废。",
    "画布｜自由生活画布作为独立模块接入主站（受保护路由 /canvas，导航「画布」）：节点 / 连线 / 自定义类型，数据存 Supabase 的 canvas_nodes / canvas_edges / canvas_custom_types / user_canvas_view 四张表，RLS 按 auth.uid() = user_id；支持新建 / 连线 / 编辑 / 框选 / 删除撤销 / 整理，400ms 防抖自动保存；进入 /canvas 不触发主站数据预热。",
    "我的（统计）｜本周完成、累计元气、连续打卡、已收集 + 柱状图；支持编辑用户名（默认取登录邮箱 @ 前那段，保存后全站称呼同步）；包含「待拆」面板。",
    "登录｜Supabase Auth 注册 / 登录 / 登出 / 会话恢复 / 受保护路由；注册即登录（mailer_autoconfirm = true，邮箱免确认）；账号 A 创建的数据账号 B 登录后绝对看不到。"
  ],
  "customer": "项目性质：课程期末考核作品，预算 0 元；线上地址：https://redaiyuhaifeng.github.io/zanzanyuanqi/（GitHub Pages，gh-pages 分支）；代码仓库：https://github.com/redaiyuhaifeng/zanzanyuanqi（Public）。",
  "members": [
    "黄赛",
    "熊旭"
  ],
  "progress": [
    "2026-12-12 · 首批功能与上线验收｜工程骨架、Tailwind 主题与 7 页路由；数据库 6 表 + RLS + 触发器 + 表权限；注册 / 登录 / 登出 / 会话恢复 / 受保护路由；跨账号隔离实测通过；GitHub Pages 上线并完成整体验收（线上 200、深链接回退、anon 无表权限）。",
    "2026-12-12 ~ 12-13 · 打卡、封面与视觉迭代｜打卡页改为手账日历并接真实后端（day_checkins，每日 +1 元气）；封面图压缩上线、背景预加载优化、导航栏滚动淡入、打字机招呼语、用户名编辑、待办接库与图标透明抠图等。",
    "2026-12-13 · 待办双体系与 AI 拆 WBS｜待办页重构为「日常 + 项目」两套体系，新增 routines / routine_logs / projects / project_steps 四张表；WBS 重定义为「阶段 → 任务 → 子任务」三层；新增 Supabase Edge Function wbs-suggest（deepseek-flash，去模板化提示词），前端支持超时与本地引擎兜底。",
    "2026-12-14 · 收藏展室与画布接入｜收藏页重做为卡牌 / 徽章 / 手办三展室，22 张卡面与 5 枚徽章美术落地，手办支持伪 3D 旋转；删除盲盒、图鉴、小屋三页及 /gacha /hut 路由；自由生活画布作为独立模块接入 /canvas（代码完成、npm run build 通过，待执行 supabase/canvas.sql 后页面验收）。",
    "2026-12-17 · 当前阶段｜PROJECT_STATE.md 最后更新：功能与部署全部完成，进入「界面视觉打磨」阶段；代码仓库已 Public，线上地址可用，发布方式 npm run deploy:pages。"
  ],
  "progressNote": "项目文件记载：当前处于「界面视觉打磨」阶段。待完成项包括：画布四张表待所有者执行 supabase/canvas.sql 后做页面验收；AI 云函数 wbs-suggest 需重新部署去模板化版；收藏的里程碑宝箱、徽章与手办真实获得数据、展品手账浮层、新展品入场动画、卡牌稀有度分档等仍在待办。",
  "notes": [
    "技术栈｜前端 React 19 + Vite 8 + Tailwind CSS 4（@tailwindcss/vite，无额外配置文件），路由 react-router-dom 7；后端 Supabase 免费版（Auth + Postgres + RLS）；部署 GitHub Pages（gh-pages 分支）；依赖仅 @supabase/supabase-js 与 react-router-dom 等，无动画库 / UI 库 / ORM。",
    "本地运行与发布｜npm install → npm run dev（http://localhost:5173）；npm run build 产物在 dist/；npm run preview 打开 http://localhost:4173；npm run build:pages 自动把 base 切到 /zanzanyuanqi/ 并生成 404.html 兜底深链接；npm run deploy:pages 一键打包推送到 gh-pages，约 1 分钟生效。",
    "环境变量与密钥｜复制 .env.example 为 .env.local，填入 VITE_SUPABASE_URL 与 VITE_SUPABASE_ANON_KEY；service_role key 绝不能出现在前端代码、仓库或聊天记录中，前端只用 anon public key；AI 密钥 DEEPSEEK_API_KEY 只存 Supabase Secrets。",
    "数据与权限｜所有业务表都有 user_id 字段并开启 Supabase Row Level Security（用户只能读写自己的行）；只给 authenticated 表权限，anon 无表权限；不得关闭 RLS 图方便；账号 A 创建的数据，账号 B 登录后看不到、改不动。",
    "双轨制激励｜轻事件（1~3 点元气，当前常量 2）、中事件（3~5 点元气，当前常量 4）走元气轨；重事件 0 元气、完成立即开盒；元气攒满 10 点兑换一次普通开盒；每 10 次开盒至少 1 个稀有；重复卡优先未获得；稀有券连续 7 天或本周 5 件，每周最多 1 张。",
    "项目掉落与结算｜创建项目时按「截止日期 − 当天」天数定档：≤7 天盲卡、≤60 天盲袋（必出稀有及以上）、>60 天盲盒（必出稀有及以上）；时长分类只做标签与默认截止日期；项目必须勾完全部子任务并提交成果说明后才转 done 并开盒。",
    "美术资源｜图片放在 public/美术/ 下，中文文件名放进去自动生效：卡面/<系列>/<卡名>.webp（统一压到 900×1200 画布）、徽章/<系列>/<徽章名>.webp（720×720）、手办、背景、图标；文件名需与配置一字不差、扩展名小写；原图备份在 .tmp/源图/（不入库）。",
    "项目边界｜课程期末考核作品，预算 0 元；第一版不做社交、排行榜、聊天、多人协作、付费抽盒、原生 App、微信小程序、复杂长期规划、复杂装扮系统；不追求商业盈利；盲盒是情绪反馈和庆祝仪式，不是赌博机制。",
    "已知风险｜Cloudflare Pages 跨境上传不可用、EdgeOne Pages 默认域名实测 401，两条路线均已废弃不再尝试；GitHub Pages 免费版必须公开仓库，源码在 main、构建产物在 gh-pages；客户端多表写入非原子，靠集中式 api.js 顺序写入与失败提示兜底；无自动化 UI 测试，页面验证依赖手动清单。",
    "项目数据库｜Supabase 项目 ugqnsealesntpdlxbpts；建表与 RLS 脚本在 supabase/schema.sql（可重复执行），画布四张表在 supabase/canvas.sql（独立执行），AI 拆 WBS 云函数在 supabase/functions/wbs-suggest/index.ts。"
  ],
  "takeaways": [],
  "source": "以上内容摘自项目文件夹「元气」中的 README.md、CONSTITUTION.md、PROJECT_STATE.md、package.json、src 代码、supabase 脚本与 public/美术 资源目录。团队介绍与心得体会在元气文件夹中没有对应记录，两栏留空待补充。"
};
