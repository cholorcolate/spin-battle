import {
  worldRecords,
  latestRecords,
  teamRecords,
  expansionRecords,
} from "./world.js";
// Columns: names, title, two or three effects, cooldown (seconds).
const records =
  `
#数码与办公
鼠标|鼠标器|滑鼠|mouse|无线鼠标|有线鼠标|蓝牙鼠标 双击集火 lock double focus 12
鼠标垫 滑面漂移 slide guard cushion 10
键盘|keyboard 连键风暴 rapid crescendo stunHit 13
键帽|键盘帽 弹键突袭 leap strike bounce 9
手机|智能手机|手机机身|移动电话|iphone|smartphone|手机正面|手机背面|phone 来电震屏 shock jam 10
手机壳|手机套|手机保护套|手机保护壳 防摔气囊 guard rebound cushion 10
手机支架|手机架|桌面手机支架 角度锁定 anchor lock focus 10
手机膜|钢化膜|手机贴膜|钢化玻璃膜|手机钢化膜|手机保护膜 碎屏反刺 guard thorn 11
平板电脑|平板|ipad 多点触控 double chain 11
笔记本电脑|手提电脑|laptop 散热超频 rapid boost teamHaste 11
显示器|电脑屏幕 蓝屏警告 jam brake frost 11
充电宝|移动电源|powerbank|便携充电宝|移动充电宝 快充过载 charge rapid refresh 11
充电头|充电器|手机充电器|快充头 高压快充 charge strike feed 12
充电线|手机充电线|usb线|连接线|手机充电器线 反向供电 pull drain pass 12
耳机|耳麦|headphones|一副耳机 立体声场 echo reverse 10
入耳式耳机|蓝牙耳机|无线耳机|airpods 降噪模式 cleanse jam silenceHit 11
耳机盒|耳机充电仓|耳机充电盒|充电仓|耳机仓 合盖回血 charge guard escort 13
音箱|喇叭|音响|扬声器 重低音炮 push shock echo 12
麦克风|话筒 扩音啸叫 push jam echo 12
相机|照相机|数码相机 快门定格 brake lock focus 11
镜头|相机镜头 长焦追击 lock strike focus 11
遥控器|电视遥控器 一键静音 jam slow 9
电池|干电池|锂电池 正负极接力 charge reverse pass 12
纽扣电池 微型电击 charge chain 11
U盘|优盘|usb闪存盘|闪存盘 即插即拔 recall leap purge 10
移动硬盘|硬盘 数据回滚 rewind cleanse 11
内存卡|存储卡|sd卡 断点重载 rewind boost 10
读卡器 解码窃取 purge drain spinDrain 12
转换头|转接头|转接器 极性切换 reverse boost swap 10
插线板|插排|排插 多路放电 shock rapid pass 12
路由器|无线路由器 信号屏蔽 jam purge chain 13
手柄|游戏手柄|游戏控制器|游戏机手柄|gamepad 摇杆漂移 slide boost escape 9
掌机|游戏机 续关挑战 rewind double rescue 13
智能手表 心率监控 regen rapid feed 13
电子表|手表|腕表 指针倒转 reverse rewind recall 11
闹钟|时钟|钟表 贪睡铃声 slow regen echo 12
计算器|计算机计算器 乘方打击 double strike 10
手电筒|手电 强光追踪 lock jam focus 11
小风扇|电风扇|风扇|手持风扇|便携风扇|便携式风扇 涡轮送风 push rapid teamHaste 10
电动剃须刀 旋刃修整 rapid purge cut 11
#文具与书桌
剪刀|剪子 十字绞切 double dash cut 12
美工刀|裁纸刀 伸缩刀锋 strike dash cut 11
铅笔|木铅笔 石墨划痕 strike slow trail 11
自动铅笔 按芯穿刺 leap double sting 11
圆珠笔|黑色笔 墨线追踪 dash lock trail 10
钢笔|墨水笔 墨池虹吸 drain slow trail 11
毛笔 挥毫泼墨 slide slow trail 10
马克笔 油墨封印 jam strike focus 12
荧光笔 高亮标记 lock drain focus 12
彩色铅笔|彩铅 彩虹擦痕 slide double trail 11
橡皮擦|橡皮|板擦 一笔擦除 purge teamCleanse sap 10
尺子|塑料尺 长边横扫 strike rebound pulse 12
卷尺 回卷拉扯 pull leap leash 10
圆规 定心画圆 anchor rapid orbit 11
量角器 折角反击 rebound reverse mirror 11
削笔刀|卷笔刀|转笔刀 削尖加速 rapid strike 9
笔帽|笔盖 合盖封口 jam anchor 8
笔袋|文具袋|铅笔袋 拉链封锁 pull jam leash 10
铅笔盒|文具盒|笔盒 铁盒弹盖 guard push shell 11
笔筒 集笔成阵 anchor thorn rally 11
书本|书籍|课本|教科书|图书|小说|书|一本书|书册|book 翻页重来 rewind purge 10
笔记本|记事本 存档读档 rewind guard mend 12
便利贴|便签纸|便签 黏附追踪 slow lock focus 10
纸张|白纸|A4纸|打印纸|纸片 纸翼滑翔 slide leap tailwind 9
纸团|废纸团 弹团乱飞 rebound slide bounce 10
书签 页间穿梭 recall leap trail 11
文件夹|文件袋 分类封存 anchor purge silenceHit 10
回形针|曲别针 回环牵引 pull orbit leash 10
长尾夹|燕尾夹|票夹|夹子 双翼钳制 pull leash stunHit 11
订书机|钉书机 钉牢重击 brake strike stunHit 11
订书钉|订书针 钉刺连发 thorn double 10
打孔器 双孔贯穿 double purge sting 12
胶带|胶布|胶纸 缠绕制动 brake slow trail 11
双面胶 双面黏合 pull anchor vine 10
胶水 凝固屏障 slow guard vine 11
修正带|涂改带 覆写轨迹 teamCleanse slide trail 10
修正液|涂改液 遮盖失效 purge slow sap 10
印章|图章 盖印禁用 jam dash focus 11
名片|卡片 飞牌切线 slide strike 8
日历|台历 昨日重现 rewind regen refresh 13
#日用与个护
纸巾包|纸巾袋|一包纸巾|纸巾|餐巾纸包 层层吸收 absorb regen fortify 13
湿巾|湿纸巾 清洁湿敷 cleanse regen teamCleanse 12
纸巾盒|抽纸盒|纸抽盒|抽纸盒子 连抽护层 absorb shell escort 13
清凉粉罐|爽身粉罐|痱子粉罐|爽身粉|痱子粉|清凉粉 清凉粉雾 slow cleanse teamCleanse 11
钥匙|key 开锁破防 purge strike 9
钥匙扣 链环回勾 pull rebound leash 10
门禁卡 刷卡通行 dash cleanse teamHaste 10
钱包 零钱回收 drain guard feed 12
硬币|钱币|coin 硬币翻面 reverse double mirror 11
纸币|钞票 钞纸飘移 slide drain feed 11
眼镜|近视镜|眼镜框 双镜聚焦 lock boost focus 10
墨镜|太阳镜|太阳眼镜 反光遮蔽 rebound jam mirror 11
眼镜盒 镜匣合拢 guard brake 10
口罩|医用口罩 过滤屏障 cleanse guard escort 12
毛巾|手帕 拧干回收 absorb drain 12
海绵|洗碗海绵|百洁布 蓄水回弹 absorb rebound cushion 11
牙刷 刷头连扫 rapid cleanse 8
电动牙刷 高频制动 rapid brake stunHit 10
牙膏 冰爽挤压 push cleanse frost 10
肥皂|香皂 泡沫滑行 slide absorb trail 10
洗发水|洗发露|洗发液 去屑旋流 purge slide 8
洗手液|免洗洗手液 泡泡净化 teamCleanse shock 10
梳子|发梳 梳齿反刺 thorn rapid teamThorns 11
镜子|化妆镜|小镜子 镜面反射 mirror purge rebound 11
指甲剪|指甲钳|指甲刀 咬合断击 strike drain cut 12
剃须刀|刮胡刀 贴面割裂 dash thorn cut 11
棉签|棉棒 双头修复 double regen feed 13
牙线棒|牙线 丝线牵制 pull slow leash 10
牙签 细针穿心 leap thorn sting 10
口红|唇膏|唇釉 红印追猎 lock thorn focus 10
香水|香水瓶 迷香场域 jam slide sap 11
护手霜|面霜|润肤露 柔润护层 regen guard feed 13
防晒霜|防晒喷雾 隔离反射 guard purge mirror 11
粉饼|气垫粉底|粉盒 补妆焕新 charge cleanse mend 12
眼药水|滴眼液 清晰视野 lock cleanse focus 10
发夹|头夹 瞬间夹击 brake double 10
发圈 弹力回拉 pull boost rebound 10
雨伞 瞬开伞面 push rebound fortify 11
打火机|点火器 火石爆燃 boost shock burn 11
蜡烛|香薰蜡烛 烛火续燃 regen thorn burn 12
电灯泡|灯泡 白炽过载 boost jam flare 12
` +
  `
#餐具与饮料
水瓶|瓶子|瓶装水|矿泉水瓶|waterbottle|空矿泉水瓶|塑料矿泉水瓶 水压爆破 push slow tide 11
保温杯 真空隔热 guard jam barrier 12
水杯|杯子|水杯子|喝水杯 液面震颤 shock brake tide 11
马克杯|瓷杯 杯耳回钩 pull guard leash 10
纸杯|一次性杯子 轻杯弹射 leap bounce tailwind 10
茶杯|茶盏 静心回气 anchor regen feed 12
杯盖 旋盖弹出 leap push 8
杯垫 隔热缓冲 anchor absorb escort 12
易拉罐 开罐喷射 dash push trail 10
可乐|可口可乐|百事可乐 气泡连爆 echo leap pulse 14
雪碧 柠檬气旋 rapid slow gust 10
咖啡|速溶咖啡 咖啡因冲刺 dash rapid teamHaste 11
奶茶 珍珠弹幕 double slow orbit 12
牛奶|纯牛奶 钙质护甲 armor boost fortify 13
酸奶|酸乳 乳酸黏液 slow charge feed 11
果汁 鲜榨回能 charge boost feed 12
茶包|茶叶包|茶叶 浸泡汲取 regen pull drain 12
吸管|饮料吸管 虹吸管道 drain anchor feed 12
筷子 双筷夹击 pull double stunHit 11
叉子|餐叉|钢叉 三叉突刺 thorn strike sting 12
勺子|汤匙|调羹 舀取能量 drain leap feed 11
碗 扣碗护体 guard anchor 10
盘子|餐盘 飞碟回旋 rapid rebound orbit 11
饭盒|便当盒 便当补给 supply anchor cushion 12
锅盖 震锅反弹 shock rebound pulse 14
水壶 蒸汽喷涌 push regen feed 12
开瓶器|起瓶器 撬盖破盾 purge push 8
保鲜膜 密封吸附 absorb jam 11
#水果与零食
苹果|苹果水果|apple 果核重生 rewind charge rescue 14
香蕉|香蕉皮 果皮打滑 slide reverse vine 11
橙子 果瓣分击 double charge feed 13
柠檬 酸蚀破盾 purge shock 10
梨 润喉回甘 regen charge 11
桃子 桃核护心 absorb charge 12
葡萄 串珠碰撞 double rebound crescendo 12
草莓 莓籽溅射 thorn pulse slow 11
西瓜 瓜皮反冲 rebound dash pass 11
猕猴桃|奇异果 绒刺汲取 thorn drain 11
火龙果 龙鳞护身 guard rapid armor 11
菠萝|凤梨 凤梨尖甲 thorn absorb 11
番茄|西红柿 茄汁飞溅 pulse slow 11
土豆|马铃薯 大地翻滚 anchor boost gear 10
黄瓜 青脆横击 strike cleanse 9
胡萝卜|红萝卜 锥头钻进 dash brake sting 11
鸡蛋 破壳反击 absorb strike 11
面包 松软发酵 regen boost supply 14
饼干 碎屑干扰 jam double 10
巧克力 可可充能 charge dash 10
糖果|糖块 糖分加速 boost cleanse teamHaste 11
棒棒糖 糖衣黏锁 slow anchor leash 10
口香糖|泡泡糖 泡泡吸弹 absorb leash vine 12
薯片 脆片风暴 rapid reverse echo 11
方便面|泡面|杯面 卷面缠绕 slow reverse leash 10
冰淇淋 冰封一刻 frost rebound slow 12
坚果 硬壳储能 absorb rapid shell 12
#玩具与工具
魔方|三阶魔方|rubikscube 方块复位 swap rapid recall 11
积木|积木块 拼接壁垒 guard lock fortify 12
玩具车|小汽车模型|玩具汽车|玩具小汽车|玩具小车 氮气直冲 dash boost gear 10
玩偶|毛绒玩具|公仔|布偶 绒毛抱摔 pull absorb leash 11
手办|人偶|模型人偶 定格登场 anchor shock stunHit 11
骰子|色子 六面翻滚 reverse leap bounce 10
乒乓球|桌球 快攻对拉 rebound boost pass 10
羽毛球 羽翼急停 brake leap pass 10
网球 上旋发球 rapid leap pass 10
篮球 篮板强弹 rebound strike relay 12
足球 二过一突击 slide dash pass 10
弹力球|弹跳球|橡胶球 弹性蓄力 rebound charge pass 12
弹珠|玻璃珠|玻璃球 折射弹道 rebound double pass 12
溜溜球|悠悠球 回线突击 recall dash pull 10
指尖陀螺|指间陀螺|fidgetspinner 轴承超旋 rapid lock crescendo 10
拼图|拼图片 缺口嵌合 lock pull relay 11
磁铁|吸铁石|磁石 磁极牵引 pull shock gravity 11
螺丝刀|起子|改锥|螺丝批 螺旋钻击 strike boost cut 11
螺丝|螺钉 螺纹咬合 anchor strike 9
螺母|螺帽 六角锁紧 anchor brake leash 10
扳手|扳子 扭矩反转 reverse strike 9
锤子|铁锤|榔头 落锤震荡 pulse strike stunHit 13
钳子 紧钳抽取 brake drain leash 11
弹簧 压缩弹射 leap boost rebound 10
刷子|毛刷 刷落增益 purge thorn 9
石头|石块 沉岩镇场 anchor rebound stunHit 11
贝壳 潮汐回音 echo regen tide 12
树叶|叶子|落叶 风卷落叶 slide rapid gust 10
花朵|鲜花|花 花刺绽放 thorn charge supply 14
松果 鳞片散射 thorn push 9
#随身用品与杂物
背包|双肩包|书包 背甲冲锋 guard dash escort 11
手提包|挎包|斜挎包 兜底回弹 absorb leap 10
购物袋 兜风乱流 push slide gust 10
帆布袋|布袋 布面缓冲 absorb push 10
鞋子|运动鞋|球鞋|跑鞋 轻步疾跑 dash regen tailwind 11
拖鞋|凉拖鞋 飞拖震击 dash shock 9
袜子|短袜|长袜 柔步潜行 dash absorb tailwind 11
帽子|鸭舌帽 帽檐格挡 leap guard 9
手套|棉手套 握力反制 absorb reverse 9
围巾|丝巾 缠身封步 jam reverse leash 11
腰带|皮带 束紧回收 pull strike leash 10
纽扣|扣子 扣合复原 anchor cleanse mend 10
拉链|拉锁 啮合突进 dash slow 9
戒指|指环 环形誓约 regen lock feed 12
项链 坠链牵引 pull thorn leash 11
手链 串珠守护 double guard fortify 13
耳环 双环净化 double teamCleanse 11
胸针 徽记反刺 thorn cleanse teamThorns 12
挂绳|挂带|绳子|绳索 绳索捕捉 pull slide leash 11
卡套|证件套 夹层保护 absorb cleanse escort 12
工牌 通行授权 lock purge rally 11
快递盒 封箱固守 anchor double shell 12
罐头|罐头盒|铁罐|金属罐 罐体共振 guard shock echo 12
塑料盒|收纳盒|小盒子|盒子 收纳反击 absorb double 11
药瓶|药盒|药罐 应急补给 regen purge aid 13
创可贴|创口贴 伤口封合 absorb lock aid 12
体温计|温度计|电子体温计|额温枪 温差逆转 reverse regen 10
酒精喷雾|消毒喷雾 喷雾驱散 purge brake teamCleanse 12
洗衣液|洗衣粉 洗涤回流 purge pull tide 10
沐浴露 清爽回弹 cleanse rebound 9
牙刷杯|漱口杯 漱口涡流 pull cleanse tide 10
麻将|麻将牌 杠上开花 double boost crescendo 12
象棋|棋子 落子定局 leap anchor swap 10
拼装模型|模型飞机 俯冲折返 recall dash reverse 10
玩具枪 泵压发射 push boost focus 10
气球 充气弹开 push charge flare 12
小刀|折叠刀|折叠小刀 锋刃掠夺 dash drain 10
剪线钳|斜口钳 破线反制 purge reverse cut 10
砂纸|磨砂纸 摩擦制动 brake thorn spinDrain 10
电烙铁|烙铁 焊点聚能 charge lock burn 11
锁头|挂锁|门锁 锁芯回位 anchor rewind 10
胶带座|胶带切割器 切带减速 thorn slow trail 10
电池盒|电池仓 放电回收 chain drain 12
笔|书写笔|书写工具 起笔加速 strike regen trail 12
`;

// Skills are data only. These are the only operations the game can execute.
const teamEffects = {
  feed: "为半径 175 内的其他存活队友各补充 4 点能量",
  aid: "为能量最低的队友恢复 9 点",
  fortify: "全队 4 秒内各抵挡 4 点碰撞伤害",
  refresh: "其他存活队友技能冷却各缩短 2.5 秒",
  focus: "标记目标 4 秒，其他队友优先追击，首次撞到标记目标各追加 3 点伤害",
  pass: "5 秒内首次与队友有效相撞后，双方 4 秒内下一次对敌撞击各追加 3 点伤害",
  rally: "4 秒内全队下一次对敌撞击各追加 3 点伤害",
  relay: "5 秒内全队友撞回血从 4 点提高到 7 点",
  teamCleanse: "全队清除负面状态，免疫 2 秒",
  escort: "为能量最低的队友抵消 4 秒内下一次普通碰撞损耗",
  teamThorns: "4 秒内全队首次受敌撞击各反伤 2 点",
  supply: "全队持续恢复 3 秒，每秒 1.5 点",
  teamHaste: "全队 3 秒内追击与限速提高 35%",
};
export const effects = {
  ...teamEffects,
  chain:
    "电击目标 5 点，再向距离上一目标 160 以内的最近敌人依次传导 3、2 点，同一敌人只命中一次，防御可减伤",
  echo: "每秒发出一道音波，共两道，每道对半径 175 内的对手造成 3 点伤害",
  mend: "2 秒后恢复 4 点能量，届时能量低于 50 再补 2 点",
  cushion: "4 秒内首次受到普通碰撞伤害时最多损失 2 点",
  leash: "牵住施放时的目标 3 秒，间距超过 145 时把目标拉回",
  recall: "2 秒后回到施放时的位置与移动速度",
  mirror: "4 秒内第一撞将一半普通损耗转给对手",
  cut: "4 秒内下一撞先破除护盾与装甲，再追加 2 点伤害",
  trail: "沿路留痕 3 秒，对手经过每次损失 2 点能量，最多三次",
  spinDrain: "3 秒内抽取对手转速，自转加快 30%，对手减慢 30%",
  center: "3 秒内向场心靠拢，在场心半径 125 内每秒恢复 2 点",
  mine: "在对手脚下埋雷，1 秒后启动，随后 3 秒内踏入半径 75 损失 6 点能量",
  crescendo: "4 秒内前三次碰撞依次追加 1、2、4 点伤害",
  flare: "蓄力 1.2 秒后，半径 185 内爆发 7 点伤害",
  burn: "灼烧对手 3 秒，每秒损失 1.6 点",
  frost: "对手自转减慢 55%，持续 3 秒",
  gear: "4 秒内每撞一次提一档，追击与限速每档提高 25%，最多三档",
  gravity: "3 秒内持续吸引对手",
  tide: "3 秒内交替产生吸力和斥力",
  orbit: "召唤环绕卫星 4 秒，触碰造成 3 点伤害，最多两次",
  gust: "侧风吹偏对手 2 秒",
  vine: "在对手脚下布置半径 92 的陷阱，区内限速 3 秒",
  pulse: "半径 190 内立即震掉 6 点能量",
  sting: "3 秒内下一撞追加 4 点穿刺伤害",
  lifesteal: "4 秒内下一撞吸取 3 点能量",
  blink: "向对手方向瞬移最多 105 格",
  escape: "侧向闪避 78 格",
  armor: "4 秒内每次碰撞少损失 2 点",
  bounce: "4 秒内首次碰壁免损并向场心弹射",
  sap: "3 秒内对手碰撞输出降低 35%",
  shell: "4 秒内前两次碰撞各减伤 3 点",
  silenceHit: "4 秒内下一撞封锁对手技能 3 秒",
  stunHit: "4 秒内下一撞让对手停住 0.65 秒",
  sprint: "1.5 秒内追踪加速度提升到 3 倍，限速翻倍",
  tailwind: "4 秒内自然消耗减半，限速提高 25%",
  healHit: "4 秒内前两撞各恢复 3 点能量",
  swap: "与对手交换位置",
  barrier: "4 秒内抵挡总计 5 点碰撞损耗",
  rescue: "4 秒内遭致命伤时保留 5 点能量，每局一次",
  dash: "向对手冲刺",
  leap: "斜向突进",
  boost: "加速追击 2.4 秒",
  rapid: "自转加快 45% 持续 3 秒",
  strike: "3 秒内下一撞伤害提高 65%",
  double: "4 秒内前两撞各追加 3 点伤害",
  guard: "3 秒内碰撞减伤 45%",
  anchor: "3 秒内所受击退减半",
  thorn: "4 秒内前两次受撞各反伤 3 点",
  absorb: "4 秒内抵消下一次碰撞损耗",
  rebound: "4 秒内下一次撞击额外弹开对手",
  shock: "震掉对手 5 点能量，防御状态可减免 45%",
  push: "推开对手",
  pull: "把对手拉向自己",
  slow: "对手机动减半 2.5 秒",
  brake: "让对手急停",
  reverse: "反转对手移动方向",
  slide: "使对手失去追踪 3 秒",
  jam: "封锁对手技能 2.5 秒",
  purge: "清除对手的持续增益",
  cleanse: "清除负面状态并免疫 3 秒",
  charge: "恢复 6 点能量",
  regen: "4 秒内每秒恢复 2 点",
  drain: "抽取对手至多 4 点能量",
  lock: "追踪加速度翻倍 3 秒",
  rewind: "回到 2 秒前的位置和移动速度",
};
const styles = {
  aid: "heal",
  supply: "heal",
  relay: "heal",
  refresh: "heal",
  escort: "shield",
  fortify: "shield",
  teamThorns: "shield",
  teamHaste: "dash",
  rally: "dash",
  cut: "dash",
  crescendo: "dash",
  cushion: "shield",
  mirror: "shield",
  mend: "heal",
  center: "heal",
  recall: "heal",
  gear: "dash",
  sprint: "dash",
  sting: "dash",
  blink: "dash",
  tailwind: "dash",
  lifesteal: "heal",
  rescue: "heal",
  healHit: "heal",
  armor: "shield",
  shell: "shield",
  barrier: "shield",
  bounce: "shield",
  dash: "dash",
  strike: "dash",
  double: "dash",
  leap: "dash",
  boost: "dash",
  rapid: "dash",
  guard: "shield",
  anchor: "shield",
  thorn: "shield",
  absorb: "shield",
  rebound: "shield",
  charge: "heal",
  regen: "heal",
  drain: "heal",
  cleanse: "heal",
  rewind: "heal",
};
export const skills = Object.create(null);
const normalize = (s) =>
  String(s || "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s·_—-]/g, "");
const aliases = new Map();
let category = "";
export const latestItems = new Set();
function register(data, latest = false) {
  for (const line of data.trim().split(/\n+/)) {
    if (line.startsWith("#")) {
      category = line.slice(1);
      continue;
    }
    const [names, name, ...recipe] = line.trim().split(/\s+/);
    const cd = recipe.pop();
    const terms = names.split("|"),
      id = terms[0];
    if (
      recipe.length < 2 ||
      recipe.length > 3 ||
      new Set(recipe).size !== recipe.length ||
      recipe.some((e) => !effects[e]) ||
      !Number(cd) ||
      skills[id]
    )
      throw Error("技能配置错误 " + id);

    if (latest) latestItems.add(id);
    skills[id] = {
      id,
      category,
      terms,
      name,
      recipe,
      teamSkill: recipe.some((op) => Object.hasOwn(teamEffects, op)),
      cooldown: Number(cd),
      style: styles[recipe[0]] || "pulse",
      description: recipe.map((e) => effects[e]).join("，") + "。",
    };
    for (const term of terms) {
      const key = normalize(term);
      if (aliases.has(key)) throw Error("重复别名 " + term);
      aliases.set(key, id);
    }
  }
}
register(records);
register(worldRecords);
register(latestRecords);
register(teamRecords);
register(expansionRecords, true);
export const catalog = Object.values(skills);
const sorted = [...aliases.keys()]
  .filter((k) => k.length > 1)
  .sort((a, b) => b.length - a.length);
export function matchItem(name) {
  const key = normalize(name);
  if (aliases.has(key)) return aliases.get(key);
  // Prefer the most specific object. Avoid turning e.g. 手机架 into 手机.
  const cleaned = key.replace(/[（(].*?[）)]/g, "");
  if (aliases.has(cleaned)) return aliases.get(cleaned);
  const simple = cleaned.replace(
    /^(?:(?:一|两|[0-9]+)[辆只朵棵台座个张条颗片匹架艘束枚把支头瓶杯块件双顶套根本盏副袋对盆盒幅]|(?:红|橙|黄|绿|蓝|白|黑|灰|粉|紫|棕|银|金)色的?)+/,
    "",
  );
  if (aliases.has(simple)) return aliases.get(simple);
  const term = sorted.find(
    (t) =>
      cleaned.endsWith(t) &&
      !(/^[a-z]/.test(t) && /[a-z]/.test(cleaned.at(-t.length - 1) || "")),
  );
  return term ? aliases.get(term) : null;
}
// Effect tags are for browsing only. They never determine the camera match.
const tags = {
  回血: "aid supply relay feed charge regen mend healHit lifesteal drain center",
  集火: "focus",
  传球: "pass",
  队友回血: "aid supply relay feed",
  邻近补给: "feed",
  连锁电击: "chain",
  护盾: "barrier fortify escort absorb",
  减伤: "cushion armor guard shell sap",
  减速: "slow frost vine spinDrain",
  加速: "rapid gear boost sprint tailwind teamHaste lock spinDrain",
  净化: "cleanse teamCleanse",
  破甲: "cut",
  反伤: "mirror thorn teamThorns",
  封锁: "jam silenceHit",
  控制: "brake stunHit vine leash jam silenceHit slow frost reverse",
  突进: "dash leap blink sprint",
  击退: "push rebound",
  范围: "flare echo pulse trail chain",
  灼烧: "burn",
  保命: "rescue",
  冷却: "refresh",
};
export const effectTags = Object.keys(tags);
const keywords = Object.entries(tags).map(([tag, ops]) => [
  tag,
  ops.split(" "),
]);
const searchIndex = catalog.map((s) => ({
  names: [s.name, s.category, ...s.terms].map(normalize),
  tags: keywords
    .filter(([, ops]) => s.recipe.some((op) => ops.includes(op)))
    .map(([tag]) => tag),
}));
const titles = new Map(catalog.map((s) => [normalize(s.name), s]));
export function searchItems(query, effect = "") {
  const key = normalize(query);
  if (!key && !effect) return catalog;
  const tag = Object.hasOwn(tags, key);
  const best =
    key &&
    (skills[aliases.get(key)] ||
      titles.get(key) ||
      (!tag && skills[matchItem(query)]));
  const results = catalog.filter((s, i) => {
    const entry = searchIndex[i];
    if (effect && !entry.tags.includes(effect)) return false;
    if (!key || s === best) return true;
    return tag
      ? entry.tags.includes(key)
      : entry.names.some((t) => t.includes(key));
  });
  if (best) {
    const i = results.indexOf(best);
    if (i > 0) results.unshift(...results.splice(i, 1));
  }
  return results;
}
skills.unknown = {
  id: "unknown",
  name: "自由旋转",
  style: "pulse",
  cooldown: 9,
  recipe: ["rapid", "jam"],
  description:
    "未收录物品可暂用。自转加快 45% 持续 3 秒，封锁对手技能 2.5 秒。",
};

const buffs = [
  "pass",
  "received",
  "fortify",
  "rally",
  "teamThorns",
  "teamHaste",
  "supply",
  "relay",
  "echo",
  "mend",
  "leash",
  "recall",
  "cushion",
  "mirror",
  "cut",
  "trail",
  "spinDrain",
  "center",
  "mine",
  "crescendo",
  "gear",
  "sprint",
  "tailwind",
  "sting",
  "armor",
  "shell",
  "barrier",
  "bounce",
  "lifesteal",
  "rescue",
  "healHit",
  "silenceHit",
  "stunHit",
  "gravity",
  "orbit",
  "gust",
  "tide",
  "vine",
  "flare",
  "boost",
  "rapid",
  "strike",
  "double",
  "guard",
  "anchor",
  "thorn",
  "absorb",
  "rebound",
  "regen",
  "lock",
  "cleanse",
  "dash",
];
const debuffs = [
  "focus",
  "siphoned",
  "slow",
  "jam",
  "slide",
  "burn",
  "frost",
  "sap",
  "stun",
];
export function resetCombat(p) {
  p.timers = {};
  p.leashTarget = null;
  p.arcs = [];
  p.feedWave = 0;
  p.markedBy = null;
  p.followUps = null;
  p.healFlash = 0;
  p.supportFlash = 0;
  p.history = [];
  p.rescued = false;
  p.soundWave = 0;
  p.mineFlash = 0;
  p.marks = [];
  p.gear = 0;
  p.blast = 0;
  p.wave = 0;
  p.orbitDelay = 0;
  p.nextRecord = 0;
  p.doubleHits = 0;
  p.thornHits = 0;
  p.flash = 0;
}
export function tickCombat(p, dt, time) {
  p.feedWave = Math.max(0, p.feedWave - dt);
  if (p.arcs.length) {
    p.arcTime -= dt;
    if (p.arcTime <= 0) p.arcs = [];
  }
  p.healFlash = Math.max(0, p.healFlash - dt);
  p.supportFlash = Math.max(0, p.supportFlash - dt);
  if (p.timers.supply)
    p.energy = Math.min(100, p.energy + 1.5 * Math.min(dt, p.timers.supply));
  p.soundWave = Math.max(0, p.soundWave - dt);
  p.mineFlash = Math.max(0, p.mineFlash - dt);
  if (p.timers.recall > 0 && p.timers.recall <= dt + 1e-9)
    Object.assign(p, p.origin);
  if (p.timers.mend > 0 && p.timers.mend <= dt + 1e-9)
    p.energy = Math.min(100, p.energy + (p.energy < 50 ? 6 : 4));
  if (p.timers.regen)
    p.energy = Math.min(100, p.energy + 2 * Math.min(dt, p.timers.regen));
  if (p.timers.burn) p.energy -= 1.6 * Math.min(dt, p.timers.burn);
  p.blast = Math.max(0, p.blast - dt);
  p.wave = Math.max(0, p.wave - dt);
  p.orbitDelay = Math.max(0, p.orbitDelay - dt);
  for (const key of Object.keys(p.timers))
    p.timers[key] = p.timers[key] <= dt + 1e-9 ? 0 : p.timers[key] - dt;

  if (time >= p.nextRecord) {
    p.history.push({ x: p.x, y: p.y, vx: p.vx, vy: p.vy });
    if (p.history.length > 21) p.history.shift();
    p.nextRecord = time + 0.099;
  }
  p.flash = Math.max(0, p.flash - dt);
}
const FEED_RADIUS = 175;
function needsFeed(p, q) {
  return q.energy <= 96 && Math.hypot(q.x - p.x, q.y - p.y) <= FEED_RADIUS;
}
export function shouldCast(p, b, range, time, players) {
  if (p.cd > 0 || p.timers.jam || time < 1.4) return false;
  const spec = skills[p.skill],
    recipe = spec.recipe;
  if (recipe.includes("rewind") && p.history.length < 21) return false;
  if (recipe.includes("rescue") && !p.rescued && p.energy <= 16) return true;
  if (spec.teamSkill) {
    const allies = players.filter(
      (q) => q !== p && q.team === p.team && q.energy > 0,
    );
    const squad = [p, ...allies];
    // Prefer a useful team window, but keep the offensive part available late in a round.
    if (time < 41) {
      if (recipe.includes("feed") && allies.length) {
        if (allies.some((q) => needsFeed(p, q))) return true;
        if (p.energy > 70) return false;
      }
      if (recipe.includes("aid") && allies.length)
        return allies.some((q) => q.energy <= 91);
      if (recipe.includes("refresh") && allies.length) {
        if (allies.some((q) => q.cd >= 2.5)) return true;
        // If everyone is waiting, the first ready charger starts the chain.
        const lead = players.find(
          (q) =>
            q.team === p.team &&
            q.energy > 0 &&
            !q.timers.jam &&
            q.cd <= 0 &&
            skills[q.skill].recipe.includes("refresh") &&
            (!skills[q.skill].recipe.includes("rewind") ||
              q.history.length >= 21),
        );
        return (
          p === lead &&
          time >= 2.5 &&
          allies.every((q) => q.cd <= 0 || q.timers.jam)
        );
      }
      if (recipe.includes("escort") && allies.length)
        return allies.some((q) => q.energy < 85 && !q.timers.absorb);
      if (recipe.includes("supply"))
        return squad.some((q) => q.energy <= 95 && !q.timers.supply);
      if (
        recipe.includes("teamCleanse") &&
        squad.some((q) => debuffs.some((key) => q.timers[key]))
      )
        return true;
      if (recipe.includes("focus") && allies.length) {
        if (b.timers.focus || b.timers.cleanse) return false;
        return allies.some((q) => Math.hypot(q.x - b.x, q.y - b.y) < 300);
      }
      if (recipe.includes("pass") && allies.length)
        return allies.some((q) => Math.hypot(q.x - p.x, q.y - p.y) < 200);
      if (recipe.includes("relay") && allies.length)
        return squad.some((q) => q.energy < 95 && !q.timers.relay);
    }
  }
  if (recipe.includes("rescue") && !p.rescued) return false;
  if (recipe.includes("pulse") && range > 190) return false;
  if ((recipe.includes("charge") || recipe.includes("regen")) && p.energy > 92)
    return false;
  if (recipe.some((e) => ["dash", "leap", "lock", "boost"].includes(e)))
    return range > 110 || time > 37;
  if (
    recipe.some((e) =>
      ["push", "pull", "shock", "reverse", "brake"].includes(e),
    )
  )
    return range < 250;
  return range < 190 || p.energy < 35;
}
function pushFrom(p, b, force) {
  const dx = b.x - p.x,
    dy = b.y - p.y,
    d = Math.hypot(dx, dy) || 1;
  const f = force * (b.timers.anchor ? 0.5 : 1);
  b.vx += (dx / d) * f;
  b.vy += (dy / d) * f;
}
// Zone coordinates stay in arena space. All fighters are simulated at 120 Hz.
export function satellite(p) {
  const angle = (4 - p.timers.orbit) * 5;
  return { x: p.x + 101 * Math.cos(angle), y: p.y + 101 * Math.sin(angle) };
}
export function fieldEffects(p, b, dt, enemies = [b]) {
  const t = p.timers;
  if (t.echo) {
    const count = t.echo <= dt + 1e-8 ? 2 : t.echo <= 1 + dt + 1e-8 ? 1 : 0;
    if (count > p.echoes) {
      for (const q of enemies)
        if (Math.hypot(p.x - q.x, p.y - q.y) <= 175)
          q.energy -= 3 * (count - p.echoes);
      p.echoes = count;
      p.soundWave = 0.32;
    }
  }
  if (t.center) {
    const dx = 450 - p.x,
      dy = 325 - p.y,
      d = Math.hypot(dx, dy);
    if (d <= 125)
      p.energy = Math.min(100, p.energy + 2 * Math.min(dt, t.center));
    if (d > 10) {
      p.vx += (dx / d) * dt * 190;
      p.vy += (dy / d) * dt * 190;
    }
  }
  if (t.leash) {
    const target = p.leashTarget;
    if (!target || target.energy <= 0) t.leash = 0;
    else {
      const distance = Math.hypot(p.x - target.x, p.y - target.y);
      if (distance > 145)
        pushFrom(p, target, -dt * Math.min(450, 4 * (distance - 145)));
    }
  }
  for (const b of enemies)
    if (
      b.energy > 0 &&
      t.mine &&
      t.mine <= 3 + 1e-9 &&
      Math.hypot(b.x - p.mine.x, b.y - p.mine.y) <= 75
    ) {
      b.energy -= 6;
      t.mine = 0;
      p.mineFlash = 0.24;
    }
  if (t.trail) {
    p.nextMark -= dt;
    p.trailDelay -= dt;
    if (p.nextMark <= 0) {
      p.marks.push({ x: p.x, y: p.y });
      p.nextMark = 0.09;
      if (p.marks.length > 12) p.marks.shift();
    }
    for (const b of enemies)
      if (
        b.energy > 0 &&
        p.trailDelay <= 0 &&
        p.marks.some((m) => Math.hypot(m.x - b.x, m.y - b.y) <= 42)
      ) {
        b.energy -= 2;
        p.trailDelay = 0.46;
        if (++p.trailHits >= 3) t.trail = 0;
      }
  }
  if (t.flare > 0 && t.flare <= dt + 1e-9) {
    for (const q of enemies)
      if (Math.hypot(p.x - q.x, p.y - q.y) <= 185) q.energy -= 7;
    p.blast = 0.26;
  }
  for (const b of enemies) {
    if (b.energy <= 0) continue;
    const range = Math.hypot(p.x - b.x, p.y - b.y);
    if (t.tide) pushFrom(p, b, dt * (t.tide % 1.5 > 0.75 ? -285 : 285));
    if (t.gravity) pushFrom(p, b, -dt * 215);
    if (t.gust) {
      const speed = (dt * 245) / Math.max(1, range);
      b.vx -= (b.y - p.y) * speed;
      b.vy += (b.x - p.x) * speed;
    }
    if (t.orbit && p.orbitDelay <= 0) {
      const point = satellite(p);
      if (Math.hypot(point.x - b.x, point.y - b.y) <= 41) {
        b.energy -= 3;
        p.orbitDelay = 0.55;
        if (--p.orbitHits === 0) t.orbit = 0;
      }
    }
  }
}
export function inTrap(p, op) {
  return (
    op.timers.vine > 0 && Math.hypot(p.x - op.trap.x, p.y - op.trap.y) <= 92
  );
}
export function saveIfLethal(p) {
  if (p.energy <= 0 && p.timers.rescue && !p.rescued) {
    p.energy = 5;
    p.rescued = true;
    p.timers.rescue = 0;
    p.flash = 0.85;
  }
}
export function bounceFromWall(p) {
  if (!p.timers.bounce) return false;
  const angle = Math.atan2(325 - p.y, 450 - p.x);
  p.vx = Math.cos(angle) * 335;
  p.vy = Math.sin(angle) * 335;
  p.timers.dash = 0.6;
  p.timers.bounce = 0;
  return true;
}

export function grantEnergy(p, n) {
  if (p.energy <= 0) return 0;
  const amount = Math.min(n, Math.max(0, 100 - p.energy));
  if (amount > 0) {
    p.energy += amount;
    p.healFlash = 0.65;
    p.healAmount = amount;
  }
  return amount;
}
// A pass is consumed only on a valid friendly impact, even at full energy.
export function passOnContact(a, b) {
  if (!a.timers.pass && !b.timers.pass) return false;
  for (const q of [a, b]) {
    q.timers.pass = 0;
    q.timers.received = 4;
    q.supportFlash = 0.7;
  }
  return true;
}

export function canFollowUp(attacker, target) {
  return (
    !!target.timers?.focus &&
    attacker.team === target.markedBy.team &&
    attacker !== target.markedBy &&
    !target.followUps.has(attacker)
  );
}

function support(op, p, b, players) {
  if (op === "focus") {
    if (!b.timers.cleanse) {
      b.timers.focus = 4;
      b.markedBy = p;
      b.followUps = new Set();
    }
    return;
  }
  if (op === "pass") {
    p.timers.pass = 5;
    return;
  }
  const squad = players.filter(
    (q) => q.energy > 0 && (q === p || (p.team != null && q.team === p.team)),
  );
  let targets = squad;
  if (op === "feed") {
    targets = squad.filter(
      (q) => q !== p && Math.hypot(q.x - p.x, q.y - p.y) <= FEED_RADIUS,
    );
    p.feedWave = 0.45;
  }
  if (op === "aid" || op === "escort" || op === "refresh") {
    targets = squad.filter((q) => q !== p);
    if (op !== "refresh")
      targets = targets.sort((a, b) => a.energy - b.energy).slice(0, 1);
  }
  for (const q of targets) {
    const t = q.timers;
    q.supportFlash = 0.7;
    const buff = (key, duration) => (t[key] = Math.max(t[key] || 0, duration));
    switch (op) {
      case "feed":
        grantEnergy(q, 4);
        break;
      case "aid":
        grantEnergy(q, 9);
        break;
      case "escort":
        buff("absorb", 4);
        break;
      case "refresh":
        q.cd = Math.max(0, q.cd - 2.5);
        break;
      case "fortify":
        buff("fortify", 4);
        q.teamShield = 4;
        break;
      case "teamCleanse":
        for (const k of debuffs) t[k] = 0;
        buff("cleanse", 2);
        break;
      case "relay":
        buff(op, 5);
        break;
      case "supply":
      case "teamHaste":
        buff(op, 3);
        break;
      case "rally":
      case "teamThorns":
        buff(op, 4);
        break;
    }
  }
}

function chainShock(p, first, players) {
  const remaining = new Set(
    players.filter(
      (q) => q !== first && q !== p && q.team !== p.team && q.energy > 0,
    ),
  );
  let target = first;
  p.arcTime = 0.35;
  p.arcs = [{ x: p.x, y: p.y }];
  for (const damage of [5, 3, 2]) {
    if (!target) break;
    p.arcs.push({ x: target.x, y: target.y });
    target.energy -= target.timers.guard ? damage * 0.55 : damage;
    remaining.delete(target);
    let next = null,
      nearest = 160;
    for (const q of remaining) {
      const distance = Math.hypot(target.x - q.x, target.y - q.y);
      if (distance <= nearest) {
        next = q;
        nearest = distance;
      }
    }
    target = next;
  }
}

export function cast(p, b, players = [p, b]) {
  const spec = skills[p.skill];
  if (
    !spec ||
    !b ||
    p === b ||
    (p.team != null && p.team === b.team) ||
    p.cd > 0 ||
    p.timers.jam ||
    p.energy <= 0 ||
    b.energy <= 0
  )
    return false;
  if (spec.recipe.includes("rewind") && p.history.length < 21) return false;
  p.cd = spec.cooldown;
  p.flash = 0.85;
  // Record the cast point before any swap, dash or rewind in the same skill.
  if (spec.recipe.includes("recall"))
    p.origin = { x: p.x, y: p.y, vx: p.vx, vy: p.vy };
  for (const op of spec.recipe) {
    const t = p.timers;
    if (Object.hasOwn(teamEffects, op)) {
      support(op, p, b, players);
      continue;
    }
    switch (op) {
      case "echo":
        t.echo = 2;
        p.echoes = 0;
        break;
      case "mend":
        t.mend = 2;
        break;
      case "recall":
        t.recall = 2;
        break;
      case "mine":
        p.mine = { x: b.x, y: b.y };
        t.mine = 4;
        break;
      case "trail":
        t.trail = 3;
        p.marks = [];
        p.trailHits = 0;
        p.nextMark = 0;
        p.trailDelay = 0;
        break;
      case "spinDrain":
        t.spinDrain = 3;
        if (!b.timers.cleanse) b.timers.siphoned = 3;
        break;
      case "leash":
        p.leashTarget = b;
        t.leash = 3;
        break;
      case "center":
        t[op] = 3;
        break;
      case "crescendo":
        p.combo = 0;
        t.crescendo = 4;
        break;
      case "cushion":
      case "mirror":
      case "cut":
        t[op] = 4;
        break;
      case "pulse":
        for (const q of players)
          if (
            (q === b || q.team !== p.team) &&
            q.energy > 0 &&
            Math.hypot(q.x - p.x, q.y - p.y) <= 190
          )
            q.energy -= 6;
        p.wave = 0.28;
        break;
      case "swap":
        [p.x, b.x] = [b.x, p.x];
        [p.y, b.y] = [b.y, p.y];
        break;
      case "blink":
      case "escape": {
        const dx = b.x - p.x,
          dy = b.y - p.y;
        const angle = Math.atan2(dy, dx) + (op === "escape" ? Math.PI / 2 : 0);
        const distance =
          op === "escape"
            ? 78
            : Math.min(105, Math.max(0, Math.hypot(dx, dy) - 85));
        p.x += distance * Math.cos(angle);
        p.y += distance * Math.sin(angle);
        break;
      }
      case "rescue":
        if (!p.rescued) t.rescue = 4;
        break;
      case "vine":
        p.trap = { x: b.x, y: b.y };
        t.vine = 3;
        break;
      case "gear":
        p.gear = 0;
        t.gear = 4;
        break;
      case "orbit":
        p.orbitHits = 2;
        p.orbitDelay = 0;
        t.orbit = 4;
        break;
      case "barrier":
        p.shield = 5;
        t.barrier = 4;
        break;
      case "shell":
        p.shellHits = 2;
        t.shell = 4;
        break;
      case "healHit":
        p.healHits = 2;
        t.healHit = 4;
        break;
      case "burn":
      case "frost":
      case "sap":
        if (!b.timers.cleanse) b.timers[op] = 3;
        break;
      case "gravity":
      case "tide":
      case "sting":
        t[op] = 3;
        break;
      case "flare":
        t.flare = 1.2;
        break;
      case "gust":
        t.gust = 2;
        break;
      case "sprint":
        t.sprint = 1.5;
        break;
      case "lifesteal":
      case "armor":
      case "bounce":
      case "silenceHit":
      case "stunHit":
      case "tailwind":
        t[op] = 4;
        break;
      case "dash":
      case "leap": {
        const dir =
          Math.atan2(b.y - p.y, b.x - p.x) + (op === "leap" ? 0.28 : 0);
        p.vx = Math.cos(dir) * 340;
        p.vy = Math.sin(dir) * 340;
        t.dash = 0.65;
        break;
      }
      case "reverse":
        b.vx *= -1;
        b.vy *= -1;
        break;
      case "brake":
        b.vx = 0;
        b.vy = 0;
        break;
      case "push":
        pushFrom(p, b, 220);
        break;
      case "pull":
        pushFrom(p, b, -245);
        break;
      case "chain":
        chainShock(p, b, players);
        break;
      case "shock":
        b.energy -= b.timers.guard ? 2.75 : 5;
        break;
      case "drain": {
        const take = Math.min(4, Math.max(0, b.energy));
        b.energy -= take;
        p.energy = Math.min(100, p.energy + take);
        break;
      }
      case "charge":
        p.energy = Math.min(100, p.energy + 6);
        break;
      case "cleanse":
        for (const k of debuffs) t[k] = 0;
        t.cleanse = 3;
        break;
      case "purge":
        for (const k of buffs) b.timers[k] = 0;
        break;
      case "rewind":
        Object.assign(p, p.history[0]);
        break;
      case "boost":
        t.boost = 2.4;
        break;
      case "jam":
      case "slow":
      case "slide":
        if (!b.timers.cleanse) b.timers[op] = op === "slide" ? 3 : 2.5;
        break;
      case "thorn":
        p.thornHits = 2;
        t.thorn = 4;
        break;
      case "double":
        p.doubleHits = 2;
        t.double = 4;
        break;
      case "rebound":
      case "absorb":
      case "regen":
        t[op] = 4;
        break;
      case "strike":
      case "guard":
      case "anchor":
      case "lock":
      case "rapid":
        t[op] = 3;
        break;
      default:
        throw Error("未实现的技能效果 " + op);
    }
  }
  return true;
}

export function collisionDamage(a, b, closing) {
  if (a.team != null && a.team === b.team) return;
  const losses = [0, 0],
    heals = [0, 0];
  for (const [i, p, op] of [
    [0, a, b],
    [1, b, a],
  ]) {
    const t = p.timers,
      attack = op.timers;
    let damage =
      (2 + Math.min(closing, 500) * 0.018) *
      (1 + (op.stats[0] - p.stats[1]) * 0.012);
    if (canFollowUp(op, p)) {
      losses[i] += 3;
      p.followUps.add(op);
      op.supportFlash = 0.55;
    }
    if (attack.received) {
      losses[i] += 3;
      attack.received = 0;
    }
    if (attack.rally) {
      losses[i] += 3;
      attack.rally = 0;
    }
    if (t.teamThorns) {
      losses[1 - i] += 2;
      t.teamThorns = 0;
    }
    if (attack.strike) {
      damage *= 1.65;
      attack.strike = 0;
    }
    if (attack.double && op.doubleHits > 0) {
      damage += 3;
      if (--op.doubleHits === 0) attack.double = 0;
    }
    if (attack.cut) {
      for (const key of [
        "fortify",
        "guard",
        "armor",
        "shell",
        "barrier",
        "absorb",
        "cushion",
        "mirror",
      ])
        t[key] = 0;
      attack.cut = 0;
      losses[i] += 2;
    }
    if (attack.crescendo) {
      damage += 2 ** op.combo;
      if (++op.combo === 3) attack.crescendo = 0;
    }
    if (attack.sap) damage *= 0.65;
    if (t.guard) damage *= 0.55;
    if (t.armor) damage = Math.max(0, damage - 2);
    if (t.absorb) {
      damage = 0;
      t.absorb = 0;
    } else if (t.shell && damage > 0) {
      damage = Math.max(0, damage - 3);
      if (--p.shellHits === 0) t.shell = 0;
    }
    if (t.fortify) {
      const block = Math.min(damage, p.teamShield);
      damage -= block;
      p.teamShield -= block;
      if (!p.teamShield) t.fortify = 0;
    }
    if (t.barrier) {
      const blocked = Math.min(damage, p.shield);
      p.shield -= blocked;
      damage -= blocked;
      if (p.shield <= 0) t.barrier = 0;
    }
    if (attack.gear) op.gear = Math.min(3, op.gear + 1);
    if (attack.sting) {
      losses[i] += 4;
      attack.sting = 0;
    }
    if (attack.lifesteal) {
      const taken = Math.min(3, Math.max(0, p.energy));
      losses[i] += taken;
      heals[1 - i] += taken;
      attack.lifesteal = 0;
    }
    if (attack.healHit) {
      heals[1 - i] += 3;
      if (--op.healHits === 0) attack.healHit = 0;
    }
    if (attack.stunHit) {
      if (!t.cleanse) t.stun = 0.65;
      attack.stunHit = 0;
    }
    if (attack.silenceHit) {
      if (!t.cleanse) t.jam = 3;
      attack.silenceHit = 0;
    }
    if (t.cushion && damage > 0) {
      damage = Math.min(2, damage);
      t.cushion = 0;
    }
    if (t.mirror && damage > 0) {
      damage *= 0.5;
      losses[1 - i] += damage;
      t.mirror = 0;
    }
    if (t.thorn && p.thornHits > 0) {
      losses[1 - i] += 3;
      if (--p.thornHits === 0) t.thorn = 0;
    }
    if (t.rebound) {
      pushFrom(p, op, 210);
      t.rebound = 0;
    }
    losses[i] += damage;
  }
  a.energy = Math.min(100, a.energy - losses[0] + heals[0]);
  b.energy = Math.min(100, b.energy - losses[1] + heals[1]);
}
