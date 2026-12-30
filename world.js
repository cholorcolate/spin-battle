// 标准名|别名 技能名 两到三个效果 冷却秒数。每个条目固定，不在运行时生成。
export const worldRecords = `
#天体与天气
太阳|日头|烈日|夕阳|落日|朝阳|sun|太阳圆盘|夕阳余晖|日落|旭日|阳光|太阳图案 日冕爆发 burn flare 12
月亮|月球|月牙|明月|满月|弯月|moon 潮汐牵引 tide pull 8
地球|蓝星|earth 环地卫星 orbit gravity 11
火星|火星表面 赤土风暴 burn gust 10
水星 近日疾驰 sprint orbit 10
金星 酸雨笼罩 burn sap 11
木星 大红斑 gravity gust 9
土星 光环护体 orbit barrier 11
天王星 侧轴翻转 orbit reverse 10
海王星 极寒风眼 frost gust 8
冥王星 远日孤行 frost escape 8
星星|恒星|星辰|星空|星星点点 群星闪耀 flare pulse 12
北极星 极点导航 lock barrier focus 11
银河|银河系|星河 星河流转 orbit tide 10
星云 尘埃遮蔽 slide gravity 9
黑洞|blackhole 事件视界 gravity drain 11
彗星|扫帚星 彗尾突袭 dash tailwind 8
流星|流星雨 星坠一击 leap flare 10
陨石|陨星 陨落冲击 strike pulse 11
小行星 偏轨撞击 orbit strike 11
日食|日全食 白昼熄灭 jam sap 9
月食|月全食 血月汲取 tide lifesteal 10
极光|北极光 极地光幕 frost barrier 9
彩虹|虹 七色净化 cleanse orbit 10
天空|蓝天 天际漫游 tailwind escape 8
云朵|云|白云|云彩|积云|云层 云层掩护 barrier slide 9
乌云|雷云 雷云压境 flare slow 10
雾|雾气|浓雾|大雾 迷雾失向 slide blink 8
雾霾|霾 灰幕侵蚀 slide sap 9
风|大风|微风 顺风滑翔 tailwind gust 8
雨|雨滴|雨水|下雨|小雨 细雨回春 regen tide 10
暴雨|大雨 骤雨连击 double gust 10
雪|积雪|下雪 飞雪凝霜 frost slow 8
冰雹|冰粒 冰雹重击 frost stunHit 9
闪电|雷电|雷 雷霆万钧 blink shock 10
龙卷风|旋风 卷入风眼 gravity pull 9
台风|飓风 台风过境 gust charge 10
沙尘暴|沙暴 飞沙走石 gust sting 9
霜|白霜 霜痕封印 frost jam 8
露珠|露水 晨露凝珠 healHit cleanse 10
冰柱|冰锥 寒锋穿刺 frost sting 9
冰块|冰 冰封屏障 frost shell 9
火焰|火|火苗|火焰团 烈焰缠身 burn rapid 10
火花|火星子 火星溅射 burn double 12
烟雾|烟|浓烟 烟幕撤离 escape slide 8
烟花|焰火|烟火 空中开花 flare gust 10
泡泡|气泡|肥皂泡 泡影破裂 pulse absorb 12
水滴|水珠|水 滴水穿石 tide sting 9
光束|阳光束|光线 光速穿梭 blink sprint 8
影子|阴影 移形换影 swap slide 8
#山川与地貌
山|山峰|山脉|高山|大山|山体 不动如山 armor anchor 9
雪山|雪峰 雪线壁垒 frost armor 9
火山|火山口 岩浆喷涌 burn pulse 12
山丘|丘陵 坡顶加速 gear leap 9
峡谷|山谷 峡谷回声 pulse reverse 10
悬崖|峭壁|崖壁 绝壁反击 anchor sting 9
岩石 岩层护甲 armor guard 10
矿石|矿物 矿脉蓄能 healHit anchor 10
水晶|晶体|水晶石 晶棱折射 barrier reverse 9
钻石|钻石原石 金刚切面 armor thorn 10
沙漠|荒漠 流沙陷阱 vine sap 9
沙丘 沙脊漂移 leap gust 8
沙子|沙粒|细沙 扬沙掩目 gust slide 8
泥土|土壤|泥巴 泥泞拖拽 vine slow 8
草原|草地 草浪奔腾 tailwind regen 10
森林|树林|丛林 林间伏击 vine blink 8
沼泽|湿地 泥沼汲取 vine drain 10
田野|农田|稻田 丰收脉动 healHit regen 12
梯田 层层蓄势 gear healHit 11
绿洲 沙海甘泉 rescue regen 12
海洋|大海|海面|海|海景 深海压强 tide sap 9
海浪|浪花|波浪|浪潮 破浪冲击 tide push 8
海啸 巨浪掀翻 tide gust 8
沙滩|海滩|海岸 退潮缓冲 tide guard 9
岛屿|海岛|小岛 孤岛屏障 tide barrier 9
礁石|暗礁 触礁停航 tide stunHit 9
珊瑚|珊瑚礁 珊瑚荆棘 tide thorn 9
河流|河|小河|江河|江水 奔流不息 tide tailwind 8
溪流|小溪|溪水 溪涧穿行 tide leap 8
湖泊|湖|湖水 静湖倒影 tide reverse 8
池塘|水塘|鱼塘 涟漪扩散 tide pulse 10
瀑布|飞瀑 飞流直下 tide strike 9
泉水|泉眼|山泉 泉眼回补 tide healHit 10
温泉 地热疗愈 burn regen 12
漩涡|水涡|旋涡 深渊涡流 gravity tide 9
冰川 冰川推进 frost gear 9
冰山 水下冰锋 frost strike 9
雪崩 白浪崩塌 frost push 8
岩浆|熔岩 熔流灼痕 burn slow 10
洞穴|山洞|溶洞 暗穴潜行 escape barrier 9
钟乳石|石笋 石笋突刺 sting stunHit 10
盆地 盆地引流 gravity anchor 9
平原 平野冲锋 tailwind dash anchor 10
荒地|荒野 荒野求生 rescue tailwind 10
竹林 竹阵围困 vine sting 9
泥潭|泥坑 陷足泥潭 vine brake 8
水坑|积水|水洼 水花打滑 tide slide 8
盐湖 盐晶结壳 tide shell 9
断层|地裂 地壳错位 swap pulse 10
化石|恐龙化石 远古复苏 rescue rewind 10
#道路车辆
汽车|车|小汽车|轿车|小轿车|私家车|轿跑车|机动车|car|小车|汽车车身|小型汽车 极速换挡 gear dash 9
跑车|超级跑车|超跑|敞篷车 氮气喷射 gear sprint 9
赛车|方程式赛车|F1赛车 弯道超车 gear bounce 10
越野车|SUV|越野汽车 全地形突进 gear armor 10
新能源车|电动汽车 电能回收 gear healHit double 15
出租车|出租汽车|的士|网约车 招手即停 gear brake 9
公交车|公共汽车|公交汽车|巴士|公交巴士 进站缓冲 gear shell 10
大巴车|大巴|客车|长途客车 长途巡航 gear tailwind 9
校车 护送抵达 gear barrier 10
面包车|商务车 满载冲锋 gear strike 10
货车|卡车|大货车|货运汽车 重载碾压 gear anchor 9
皮卡车|皮卡 尾斗横扫 gear rebound 9
厢式货车|厢货 货箱防护 gear guard 10
油罐车|罐车 燃油爆燃 gear burn 11
消防车|消防汽车 高压水炮 gear push 9
救护车|救护汽车|急救车 紧急救援 gear rescue aid 12
警车|警用汽车 警笛封路 gear jam focus 12
垃圾车|环卫车|垃圾清运车 压缩清运 gear purge 9
洒水车 喷淋净路 gear cleanse 9
清扫车|扫地车 清道疾风 gear gust 9
拖车|清障车 挂钩牵引 gear pull 9
房车|露营车 移动营地 gear regen 11
冷藏车|冷链车 低温运输 gear frost guard 12
搅拌车|混凝土搅拌车 滚筒增压 gear rapid 9
自卸车|翻斗车|渣土车 倾斗翻转 gear reverse 9
集装箱车|半挂车|挂车 集装撞锤 gear stunHit 10
装甲车|装甲汽车 装甲反冲 armor shell 10
坦克|坦克车 履带轰击 armor flare 11
拖拉机|农用拖拉机 牵犁深耕 gear slow 9
收割机|联合收割机 刀盘收割 gear lifesteal 11
摩托车|摩托|机车|摩托机车 压弯疾驰 sprint leap 8
电动车|电瓶车|电动自行车|电动摩托车 电门全开 sprint charge 10
自行车|单车|脚踏车|自行车辆|bike 踏频冲刺 sprint rapid 8
山地车|山地自行车 越障腾跃 sprint bounce 9
公路车|公路自行车 破风领骑 sprint tailwind 8
共享单车|共享自行车 扫码解锁 sprint cleanse 8
三轮车 三点支撑 sprint anchor 8
滑板车 滑行变线 sprint slide 8
平衡车|独轮车 平衡校正 sprint reverse 8
轮椅|电动轮椅 轮圈防护 sprint shell 9
婴儿车|童车|婴儿推车 摇篮守护 barrier guard 10
购物车|超市推车 满车暴走 sprint double 10
手推车|板车|小推车 借势推送 sprint push 8
马车|马拉车 套索驰骋 sprint pull 8
卡丁车|碰碰车 碰撞连档 gear rebound rapid 11
轮胎|车轮|汽车轮胎|车胎|轮子 滚动回弹 bounce rapid 9
方向盘|汽车方向盘 紧急转向 swap reverse 8
安全带|汽车安全带 碰撞保护 barrier anchor 9
车牌|车牌号|车牌号码 号牌封锁 silenceHit sap 9
后视镜|倒车镜 盲区反转 swap lock 8
#轨道与海空
火车|列车|铁路列车 汽笛冲锋 dash pulse 10
高铁|高速列车|动车|高速动车组 极速贯穿 sprint strike 9
地铁|地铁列车 地下穿梭 blink dash 8
轻轨|单轨列车 高架滑行 tailwind leap 8
有轨电车|电车 轨道锁定 gear lock 9
蒸汽机车|蒸汽火车 蒸汽爆发 gear flare 11
磁悬浮列车|磁悬浮 磁场推进 gear gravity 10
缆车|索道缆车 吊索回拉 vine pull 8
过山车|云霄飞车 翻环俯冲 gear orbit 11
铁轨|轨道|铁路 双轨制导 vine lock 8
飞机|客机|民航客机|民航飞机|航空客机|airplane|大型客机|飞机机身 引擎升空 sprint gust 8
直升机|直升飞机 旋翼下洗 gust rapid 8
无人机|航拍无人机|四轴飞行器 空中标定 orbit lock focus 12
战斗机|战机|喷气式战斗机 音障突袭 sprint pulse 10
运输机|货机 空投补给 tailwind healHit 10
滑翔机|滑翔翼 乘风滑行 gust leap barrier 11
热气球|热汽球 热流升空 burn tailwind 10
飞艇|飞船气球 浮空掩护 gust barrier 9
降落伞|伞降装备 强制减速 gust slow 8
纸飞机 轻翼回旋 gust rewind 8
火箭|运载火箭 点火升空 burn sprint 10
航天飞机 再入大气 burn dash 10
宇宙飞船|太空飞船|飞船|载人飞船 空间跃迁 blink orbit 10
空间站|太空站 在轨补给 orbit regen 12
人造卫星|卫星 同步定位 orbit lock cleanse 12
船|轮船|船只|船舶|大船 船首破浪 tide dash 8
快艇|摩托艇|汽艇 水面突袭 tide sprint 8
游艇|游船 浪尖漂移 tide bounce 9
帆船|帆板 扬帆远航 gust boost 8
渔船|渔舟 撒网围捕 vine tide 8
小船|木船|独木舟 摇桨闪避 tide escape 8
皮划艇|皮艇|划艇 双桨齐击 tide double 10
龙舟|龙船 擂鼓竞渡 tide gear 9
渡轮|渡船|轮渡 摆渡换位 tide swap 8
货船|集装箱船|货轮 重舱压浪 tide armor 9
邮轮|游轮|客轮 豪华护航 tide rescue 10
油轮|油船 海上燃流 tide burn 10
破冰船 碎冰前行 frost dash 8
潜水艇|潜艇 深潜伏击 tide blink 8
军舰|战舰|军船 舰炮齐射 tide flare 10
航空母舰|航母 舰载机群 tide orbit pulse 14
救生艇|救生船 海难救援 rescue healHit 12
船锚|铁锚|锚 沉锚定身 vine anchor 8
救生圈|游泳圈|泳圈 浮力救援 rescue bounce escort 12
船桨|划桨 拨浪逆推 bounce push 9
风帆|船帆 鼓帆逆风 gust reverse 8
螺旋桨|推进器 螺旋推进 gust dash 8
舵轮|船舵 转舵避险 escape reverse 8
登机牌|机票 优先登机 blink tailwind 8
车票 返程通票 rewind tailwind 8
#城市与建筑
楼房|建筑|建筑物|大楼|高楼|楼宇|楼|高层建筑 钢筋铁骨 armor anchor jam 11
摩天大楼|摩天楼|超高层建筑 云端壁垒 armor barrier 10
房子|房屋|住宅|民居|房屋建筑 屋檐庇护 shell regen 11
别墅|洋房 庭院休养 barrier regen 11
公寓|居民楼|住宅楼 层叠防线 shell armor rewind 12
写字楼|办公楼 加班续航 rescue charge 12
商场|购物中心|商场大楼 人流汇聚 gravity charge 11
超市 限时抢购 sprint lifesteal 10
餐厅|餐馆|饭店 热餐回血 burn healHit 12
酒店|宾馆 整夜休整 rescue cleanse 10
医院|医院大楼 急救复苏 rescue cleanse absorb 14
学校|校园|教学楼 下课铃响 pulse cleanse 10
图书馆 全场肃静 silenceHit brake 8
博物馆 时光陈列 shell rewind 9
电影院|影院 倒带重播 pulse rewind 10
体育馆|体育场|运动场 主场优势 sprint anchor rapid 10
工厂|厂房 流水线增压 gear double 11
仓库|库房 库存调用 shell charge 11
车站|公交站|公交车站|站台|公交站台 到站停靠 stunHit anchor 9
火车站 进站换乘 swap brake 8
机场|飞机场 起飞许可 tailwind cleanse 8
港口|码头|港湾 港湾避风 tide anchor 8
加油站 满格出发 sprint charge jam 12
停车场|停车库 泊车锁止 vine brake guard 11
车库|车棚 入库检修 armor regen 11
塔|高塔|铁塔 塔尖引雷 flare lock 10
电视塔|广播塔|信号塔 电波干扰 pulse jam 10
灯塔|航标灯塔 灯光指引 tide lock focus 11
钟楼|钟塔 整点回响 pulse rewind lock 12
水塔 高位水压 tide shock 10
城堡|堡垒 坚城反守 armor thorn stunHit 13
城墙 铜墙铁壁 armor shell thorn 13
寺庙|庙宇|寺院 梵钟净心 pulse cleanse regen 14
教堂|教会建筑 圣光庇佑 rescue barrier 11
宝塔|佛塔 镇塔封印 silenceHit anchor 8
亭子|凉亭 亭下纳凉 frost regen 10
牌坊|牌楼 门庭威压 sap anchor 9
金字塔 沙海镇守 gust anchor 8
风车|风力发电机|风力涡轮机 风能回收 gust healHit 10
烟囱 黑烟遮蔽 burn slide 10
桥|桥梁|大桥|桥面 桥墩支撑 armor anchor healHit 13
吊桥|悬索桥 悬索反拽 vine rebound 8
天桥|人行天桥 跨越车流 blink bounce 9
隧道|地下通道 隧道穿行 blink boost 8
大坝|水坝|堤坝 开闸泄洪 tide push flare 12
摩天轮 轮回升降 orbit rapid 10
雕像|雕塑|塑像 石像凝视 armor stunHit 10
纪念碑|石碑 铭刻不灭 rescue armor 11
温室|大棚|玻璃温室 温床生长 barrier burn 11
喷泉|喷水池 喷涌回弹 tide rebound 8
#街道与设施
红绿灯|交通灯|信号灯|交通信号灯 红停绿行 brake sprint 8
路灯|街灯|灯杆 夜路追踪 lock pulse focus 12
交通标志|路牌|指示牌|交通标志牌 指路变向 reverse lock 8
限速牌|限速标志 限速警告 slow stunHit 9
停车标志|禁止停车标志 刹停封路 brake silenceHit sap 11
斑马线|人行横道 行人优先 escape brake 8
马路|公路|道路|街道|街道地面 直道飞驰 sprint lock 8
高速公路|高速路 高速巡航 sprint tailwind lock 10
人行道|步道 缓步卸力 escape slow 8
路口|十字路口 交叉换道 swap leap 8
护栏|栏杆|防护栏 护栏缓冲 bounce guard 10
栅栏|篱笆|围栏 围挡封锁 vine thorn 9
路障|隔离墩 拦截阻挡 armor brake 9
交通锥|雪糕筒|路锥|锥桶 锥尖警示 sting stunHit anchor 12
减速带|减速坡 颠簸制动 slow bounce 9
井盖|窨井盖|下水道井盖 落井陷阱 vine stunHit 9
消防栓|消火栓 消防冲刷 tide cleanse 8
灭火器|干粉灭火器 干粉压制 purge gust 8
垃圾桶|垃圾箱|废纸篓 分类回收 purge healHit 10
邮筒|邮箱|信箱 投递封条 silenceHit dash 8
电话亭 断线转接 swap jam 8
自动售货机|售货机|贩卖机 投币补给 healHit shock 12
自动取款机|取款机|ATM机|ATM 余额转移 swap drain 10
快递柜|智能快递柜 取件解锁 shell cleanse 9
广告牌|招牌|灯箱 强光夺目 flare slide 10
公交站亭|候车亭 临时避雨 barrier tide regen 13
长椅|公园长椅|长凳 短暂小憩 shell regen cleanse 13
花坛|花圃 花阵回春 vine regen 10
水池|蓄水池 蓄水反弹 tide shell anchor 11
游泳池|泳池 深水慢行 tide slow 8
滑梯|滑滑梯 顺坡加速 leap sprint rapid 10
秋千 荡起回击 bounce rewind 9
跷跷板 上下反转 swap rebound 8
旋转木马 环绕驰骋 orbit boost 10
健身器材|健身器械 强身反击 armor double 11
监控摄像头|摄像头|监控探头|监控器 全景追踪 lock silenceHit focus 11
电线杆|电杆|电线柱 电弧束缚 vine pulse 10
电线|线缆|电缆 电流传导 pulse pull pass 12
变压器 电压逆转 reverse sap 9
太阳能板|光伏板|太阳能电池板 光能充盈 flare charge 12
水管|管道|排水管 管涌回流 tide pull rebound 10
水龙头|龙头 截流急停 tide brake 8
沙井|下水道|排水口 暗流吸附 tide gravity slow 11
楼梯|台阶|阶梯 步步高升 gear leap tailwind 11
电梯|升降梯 楼层跳转 blink brake 8
自动扶梯|扶梯|滚梯 逆向输送 tailwind reverse 8
闸机|门禁闸机 刷卡放行 silenceHit cleanse 8
道闸|栏杆机 抬杆反弹 stunHit rebound 9
共享充电宝柜|充电桩 快充脉冲 charge pulse 12
风向标|风向袋 风向突变 gust swap 8
#陆地动物
猫|猫咪|小猫|家猫|宠物猫|猫猫|猫头|cat|小猫咪|家养猫|宠物猫咪|猫脸|猫爪|长毛猫|白猫|中华田园猫 九命脱身 rescue escape 10
狗|狗狗|小狗|犬|宠物狗|家犬|dog|小狗狗|家狗|宠物犬|小型犬|中华田园犬|狗头|狗脸 嗅迹追咬 lock lifesteal focus 12
兔子|兔|白兔|小兔子|小白兔 狡兔三窟 escape blink 8
仓鼠|金丝熊 跑轮发电 rapid healHit 10
老鼠|鼠|小老鼠 钻洞偷取 blink drain 10
松鼠 松果储备 healHit leap 10
刺猬 蜷身针阵 sting thorn 10
龙猫|毛丝鼠 绒毛减震 shell guard 10
豚鼠|荷兰猪 抱团取暖 barrier healHit 11
雪貂|貂 白影突袭 blink frost 8
马|马匹|骏马|马儿 万马奔腾 sprint gear strike 12
斑马 条纹迷踪 sprint slide double 12
驴|毛驴 倔强后踢 bounce rebound 9
牛|黄牛|公牛 牛角冲顶 armor strike 10
奶牛 鲜奶补给 healHit charge 12
羊 羊毛卸力 shell rebound 9
山羊 峭壁顶撞 leap armor 9
猪|小猪|家猪 厚脂缓冲 shell barrier 10
野猪 獠牙冲锋 sting dash 9
骆驼 驼峰储水 shell healHit 11
狮子|狮|雄狮 狮吼震慑 pulse silenceHit 10
老虎|虎|猛虎|东北虎 猛虎下山 leap lifesteal 10
豹子|豹|花豹 斑影猎杀 blink strike 9
猎豹 百米爆发 sprint dash 8
狼|灰狼 狼群围猎 lifesteal vine focus 12
狐狸|狐|白狐 狐影迷踪 swap escape 8
熊|棕熊|黑熊 熊掌重拍 stunHit strike 10
北极熊|白熊 极地霸体 armor frost rebound 11
熊猫|大熊猫|熊猫宝宝 竹林抱摔 vine stunHit thorn 12
小熊猫|红熊猫 赤尾虚晃 escape gust 8
大象|象|非洲象 象鼻卷击 armor pull 9
长颈鹿 长颈瞭望 tailwind lock focus 11
河马 巨口吞噬 armor lifesteal 11
犀牛 犀角破甲 armor sap 10
鹿|梅花鹿|小鹿 鹿角架开 sting rebound 9
羚羊 草甸飞跃 escape sprint 8
袋鼠 蓄力弹拳 bounce strike 10
考拉|树袋熊 树梢酣睡 rescue shell 11
猴子|猴|猕猴 灵猴换位 swap boost 8
大猩猩|猩猩 捶胸怒震 armor pulse 11
树懒 慢动作领域 sap slow 9
狐獴|猫鼬 警戒跳脱 escape lock 8
浣熊 浣洗妙手 lifesteal cleanse 10
水豚|卡皮巴拉 情绪稳定 rescue guard 11
水獭 仰泳漂流 escape tide charge 12
蝙蝠 声呐吸血 pulse lifesteal 12
穿山甲 甲片翻滚 armor rapid 9
食蚁兽 长舌虹吸 lifesteal pull 10
袋熊 掘穴筑墙 armor blink 9
鬣狗 嘲笑追猎 lifesteal silenceHit 10
#飞鸟与昆虫
鸟|小鸟|鸟类|飞鸟 振翅高飞 gust sprint rebound 10
麻雀 雀跃连击 tailwind double 10
鸽子|鸽|白鸽 和平信使 tailwind cleanse guard 11
乌鸦 黑羽诅咒 tailwind sap 9
喜鹊 报喜迎春 tailwind charge 10
燕子 燕尾回闪 tailwind rewind lock 10
老鹰|鹰|雄鹰 俯冲擒拿 tailwind pull 8
隼|猎隼 破空一击 tailwind strike 9
猫头鹰|鸮 夜幕锁定 escape jam focus 12
鹦鹉 学舌回声 pulse swap slide 12
孔雀 开屏炫目 orbit slide 10
天鹅 白羽护航 tailwind barrier 9
鸭子|鸭|小鸭子 蹼足划浪 tide boost 8
鹅|大鹅|白鹅 伸颈连啄 sting double 11
鸡|公鸡|小鸡|母鸡 破晓啼鸣 pulse boost 10
火鸡 怒羽膨胀 burn rebound 10
鸵鸟 沙地狂奔 sprint boost 8
企鹅 冰面滑行 frost slide 8
海鸥 掠浪夺食 tailwind lifesteal 10
火烈鸟 单足平衡 tailwind anchor 8
仙鹤|丹顶鹤|白鹤 鹤立云端 tailwind sting 9
啄木鸟 穿木连凿 sting sap 10
蜂鸟 悬停闪击 blink double 10
翠鸟 入水追鱼 tailwind tide boost 10
白鹭 浅滩轻踏 escape leap 8
蝴蝶 蝶翼幻步 gust rewind escape 10
蜜蜂|小蜜蜂 蜂针突刺 sting boost 9
马蜂|黄蜂 毒刺追踪 sting lock 9
蚂蚁|小蚂蚁 搬运合击 armor dash pass 11
蚊子|蚊 嗡鸣吸取 lifesteal slide 10
苍蝇 神经反射 escape rapid 8
蜻蜓 点水急转 reverse escape rapid 10
螳螂 双镰斩击 sting strike 10
蟋蟀|蛐蛐 虫鸣共振 pulse rapid 10
蝗虫|蚱蜢|蚂蚱 弹腿飞扑 bounce leap 9
甲虫|金龟子 甲壳冲撞 shell dash 9
瓢虫|七星瓢虫 七星护盾 orbit shell 11
萤火虫 萤光指引 flare lock regen 14
蝉|知了 蝉鸣干扰 pulse slide 10
蛾子|飞蛾 扑火强袭 burn leap 10
毛毛虫|毛虫 绒刺缠绕 sting vine thorn 12
蚕|蚕宝宝 吐丝结茧 vine shell 9
蜘蛛 天罗地网 vine silenceHit 8
蝎子 尾钩封喉 sting silenceHit 9
蜈蚣 百足急行 sting sprint 9
蟑螂|小强 顽强生存 rescue boost 10
蜗牛 蜗壳黏液 shell slow 9
蛞蝓|鼻涕虫 黏液打滑 vine slide 8
蚯蚓 断尾再生 rescue blink 10
白蚁 蛀空防线 sap drain 11
#水生与爬行动物
鱼|小鱼|鱼类|鱼儿 摆尾游弋 tide reverse regen 12
金鱼 金鳞闪光 tide pulse charge 14
锦鲤|鲤鱼 跃过龙门 rescue leap 10
鲫鱼 潜底回气 tide charge 10
草鱼 水草掩护 tide vine absorb 12
鲨鱼|大白鲨 嗜血追击 lifesteal boost 10
鲸鱼|鲸 鲸落潮生 tide rescue rewind 12
海豚 跃浪传声 pulse leap pass 12
虎鲸 浪涌围猎 tide lifesteal lock 12
海豹 脂层御寒 frost shell regen 13
海狮 顶球反弹 bounce absorb 11
海象 长牙破冰 sting frost armor 12
河豚 鼓气针球 sting thorn rebound 12
飞鱼 飞越浪尖 tide leap rapid 10
旗鱼|剑鱼 剑吻突刺 sting sprint double 13
小丑鱼 海葵藏身 vine escape 8
热带鱼 彩鳞折光 barrier slide lock 11
鳗鱼|电鳗 水下电击 tide jam 8
鳐鱼|魔鬼鱼 翼鳍遮蔽 gust guard 9
海马 卷尾定点 vine anchor cleanse 10
水母 触须麻痹 vine stunHit drain 13
海星 断臂再长 rescue healHit rebound 14
海胆 棘刺反伤 sting shell 10
海参 柔体化劲 shell anchor 9
章鱼|八爪鱼 八腕绞杀 vine lifesteal double 14
鱿鱼 喷墨推进 sprint slide dash 10
乌贼|墨鱼 墨幕失明 slide sap brake 11
螃蟹|蟹 横行霸道 armor leap thorn 12
龙虾 巨钳锁紧 vine armor 9
虾|大虾|河虾 弓背弹跳 bounce escape 9
扇贝 合壳震荡 shell pulse 11
牡蛎|生蚝 珠光护甲 shell barrier cleanse 12
海葵 刺丝捕获 sting pull 9
珍珠 珠圆玉润 barrier rapid 9
海龟 背甲巡航 shell tailwind 9
乌龟|龟 缩壳防御 shell anchor regen 13
甲鱼|鳖 潜沙反咬 shell lifesteal 11
鳄鱼|鳄 死亡翻滚 lifesteal rapid 10
蜥蜴 断尾求生 escape rescue cleanse 12
壁虎 贴壁借力 bounce lock 9
变色龙 拟态换位 swap absorb 10
蛇|蛇类 蛇身绞缠 vine drain rapid 12
眼镜蛇 毒牙喷射 sting shock 11
青蛙|蛙 蛙舌弹射 leap pull lock 10
蟾蜍|癞蛤蟆 毒腺反击 sting thorn slow 12
蝌蚪 甩尾蜕变 tide cleanse charge 12
娃娃鱼|大鲵 深水回春 tide regen guard 13
恐龙 远古咆哮 armor pulse push 13
霸王龙 暴君撕咬 lifesteal strike 11
三角龙 三角冲阵 sting armor 10
#花草与树木
树|树木|大树|绿树|树冠 根深蒂固 vine anchor regen 12
松树|松柏 松针飞旋 sting rapid 9
柳树|垂柳 柳条牵绊 vine pull slide 10
杨树|白杨树 挺立抗风 gust anchor guard 11
枫树|红枫 红叶飘旋 gust rapid rewind 10
银杏树|银杏 金扇风幕 gust barrier lock 11
梧桐树|梧桐 叶落回响 gust pulse 10
榕树 气根罗网 vine gravity 9
橡树 橡木重甲 armor guard regen 14
椰子树|椰树 椰果坠击 stunHit leap 9
棕榈树|棕榈 掌叶横扫 gust push 8
柏树 常青不倒 rescue anchor 10
桃树|桃花 桃花迷阵 vine slide guard 11
樱花|樱花树 落樱飞舞 tailwind orbit 10
梅花|梅树 傲雪回春 frost rescue 10
竹子|竹竿|竹 破竹直击 sting dash strike 12
竹笋|笋 破土而出 blink rebound 8
仙人掌|仙人球 生人勿近 thorn anchor teamThorns 12
多肉植物|多肉 叶肉储水 shell charge cleanse 13
芦荟 凝胶修复 healHit cleanse absorb 14
盆栽|盆景|绿植|盆栽植物|植物 生根回春 vine regen guard 13
绿萝 藤蔓锁链 vine slow rewind 10
吊兰 垂叶牵引 vine tailwind 8
龟背竹 裂叶屏障 vine barrier 9
常春藤|爬山虎|藤蔓 攀附汲取 vine lifesteal rapid 12
玫瑰|玫瑰花 带刺芳香 sting slide 9
月季|月季花 花期轮转 orbit healHit 12
向日葵|太阳花 逐日充能 flare charge lock 14
菊花 重瓣护心 barrier guard regen 14
荷花|莲花 出水净莲 tide cleanse healHit 12
睡莲 水面安眠 tide brake guard 11
百合|百合花 洁白绽放 barrier cleanse 9
郁金香 花盏蓄光 flare absorb 12
兰花|兰草 幽兰静域 silenceHit regen 10
牡丹|牡丹花 盛放华冠 flare barrier 11
薰衣草 安眠香气 silenceHit slide 8
蒲公英 随风散播 gust sting boost 11
牵牛花|喇叭花 花筒扩音 pulse vine push 12
康乃馨 温柔守护 rescue barrier cleanse 13
茉莉花|茉莉 清香净化 tailwind cleanse charge 12
桂花|桂花树 金桂飘香 tailwind healHit cleanse 12
油菜花 金色花海 flare gust regen 14
芦苇 苇丛卸力 vine rebound guard 11
小草|草|青草 野火再生 rescue burn 12
苔藓|青苔 湿滑附着 vine slow absorb 12
蘑菇|菌菇 孢子扩散 sap gust 9
灵芝 灵芝续命 rescue charge cleanse 14
海带|海草 海带缠足 vine tide drain 12
棉花|棉花团 棉团消震 shell guard regen 14
小麦|麦穗|麦子 麦浪回旋 tide healHit tailwind 12
#果蔬与食材
芒果 芒香爆汁 flare healHit 12
榴莲 尖壳重压 sting armor rebound 12
荔枝 剥壳回甘 shell healHit cleanse 13
龙眼|桂圆 龙目锁定 lock healHit 10
樱桃|车厘子 双生连爆 double flare 12
蓝莓 蓝浆冰雾 frost gust slide 10
桑葚 紫汁渗透 lifesteal sap 11
石榴 千籽迸射 flare sting 11
柚子|蜜柚 厚皮缓冲 shell guard rebound 12
椰子|椰青 硬壳回甘 armor healHit 11
哈密瓜 蜜网缠绕 vine healHit 10
木瓜 熟果软化 sap regen 11
牛油果|鳄梨 油脂滑步 shell slide 9
杨梅 酸刺反噬 sting thorn drain 14
李子 青酸涩滞 sap slow thorn 12
杏子|杏 杏核弹射 bounce healHit 11
山竹 紫壳守心 shell rescue regen 15
百香果 酸浪激荡 tide sap push 11
无花果 隐花复苏 rescue rewind escape 12
红枣|枣子|枣 枣力回升 healHit boost 10
玉米|玉米棒|玉米粒 爆粒齐发 flare double push 14
茄子 紫影回避 rewind slide escape 10
辣椒 辣焰灼心 burn jam 10
洋葱 辛辣泪幕 slide silenceHit slow 10
大蒜|蒜 蒜气驱散 gust purge cleanse 10
生姜|姜 暖胃散寒 burn cleanse 10
葱 葱节连刺 sting double lock 13
白菜|大白菜 菜叶叠甲 shell armor sting 13
生菜 脆叶回生 healHit escape 10
菠菜 力量爆发 armor strike charge 14
西兰花 花冠格挡 barrier guard rebound 12
芹菜 纤维束缚 vine strike 9
韭菜 割后重生 rescue strike 11
南瓜 南瓜滚压 armor rapid rebound 11
冬瓜 清凉消暑 frost cleanse 8
苦瓜 苦味虚弱 sap jam drain 13
丝瓜 瓜络牵绊 vine slow regen 12
莲藕|藕 藕断丝连 vine rewind 8
红薯|地瓜|番薯 炭火蓄热 burn charge 12
山药 黏液护层 vine shell guard 12
花生|花生米 双仁护盾 barrier double 11
瓜子|葵花籽 嗑壳飞弹 shell sting thorn 13
豌豆|青豆 豆荚连射 sting bounce 10
黄豆|大豆 豆力充能 healHit rapid regen 14
大米|米粒|生米 谷仓积蓄 gear charge 11
面粉 粉尘迷雾 gust slide purge 10
蜂蜜|蜂蜜罐 甜蜜黏网 vine regen tailwind 12
盐|食盐|盐罐 盐蚀破防 sap strike 10
白糖|砂糖|方糖 糖分快充 healHit sprint 10
黄油|奶油 润滑脱身 escape tailwind guard 11
#美食与饮品
汉堡|汉堡包 叠层肉盾 shell armor stunHit 13
薯条 金脆连刺 sting double boost 13
披萨|比萨|披萨饼 芝心飞盘 orbit rapid healHit 14
热狗 热辣突进 burn dash rapid 12
三明治|三文治 夹层缓冲 shell barrier regen 14
炸鸡 脆皮爆裂 shell flare 11
牛排 铁板炙烤 burn armor 11
烤肉|烤串|羊肉串 烈焰穿串 burn sting 11
香肠|火腿肠 热肠冲击 burn strike 11
寿司|寿司卷 海苔卷缚 vine rapid 8
米饭|白米饭|饭 饱腹恢复 healHit charge guard 15
炒饭|蛋炒饭 翻锅腾跃 burn leap double 14
粥|米粥|白粥 慢火温养 burn regen anchor 14
面条|面|汤面 长面牵制 vine pull guard 11
方便面调料包|调料包 调味增幅 gear shock 11
饺子|水饺|煎饺 包裹反弹 shell rebound leap 11
包子 蒸汽膨胀 burn rebound rapid 12
馒头 发面蓄力 gear guard anchor 12
油条 双棍连打 double bounce 11
煎饼 翻面反击 burn reverse 10
粽子 粽叶封印 vine silenceHit brake 10
汤圆|元宵 糯心黏附 vine healHit regen 14
月饼 团圆护环 orbit barrier thorn 14
火锅|火锅锅底 沸腾漩涡 burn gravity 11
麻辣烫 麻辣封喉 burn silenceHit 10
豆腐 柔软卸力 shell anchor cleanse 11
豆浆 晨间唤醒 healHit cleanse rapid 12
牛肉 蛮力筋骨 armor strike double 14
鱼肉|生鱼片 薄切快刀 sting sprint cleanse 11
沙拉|蔬菜沙拉 清爽轻身 tailwind cleanse regen 12
蛋糕|生日蛋糕|奶油蛋糕 烛光许愿 rescue flare 12
甜甜圈 糖霜光环 orbit frost 10
布丁 软弹震颤 bounce pulse 11
果冻 果胶弹射 bounce leap rebound 11
爆米花 爆米冲天 flare bounce 11
棉花糖 糖云缓降 escape gust guard 11
蛋挞 金黄酥壳 shell flare strike 14
马卡龙 缤纷夹心 barrier healHit charge 15
芝士|奶酪 拉丝吸附 vine gravity regen 13
甜筒|冰激凌筒 冰锥突袭 frost leap 8
茶|茶水 茶香醒神 cleanse healHit orbit 14
气泡水 气泡反冲 bounce rebound shock 13
柠檬水 清酸退火 frost purge 8
椰子水 海岛回补 tide healHit barrier 13
运动饮料 耐力激增 sprint regen 10
啤酒 泡沫喷射 gust pulse rapid 12
红酒|葡萄酒 醉步摇摆 swap slide jam 10
白酒 烈酒灼烧 burn slide shock 14
冰沙|刨冰 碎冰风暴 frost gust push 10
奶昔 绵密冷凝 frost shell healHit 13
#家具与家电
桌子|桌|桌面 四角稳固 armor anchor rebound 11
椅子|椅|靠背椅|座椅 靠背格挡 shell guard anchor 12
办公椅|转椅|电脑椅|电竞椅 滑轮旋转 bounce rapid boost 11
凳子|板凳|小凳子 低位反顶 stunHit rebound strike 12
沙发 软垫吸收 shell absorb reverse 13
床|床铺|双人床|单人床 深度睡眠 rescue regen cleanse 14
床垫 弹簧回弹 bounce rebound guard 12
枕头|枕芯|抱枕 枕上好梦 rescue barrier rewind 13
被子|棉被|毛毯|被褥 保温护层 barrier burn regen 15
床单|床罩 卷铺脱身 escape vine rebound 10
衣柜|衣橱|柜子 柜门重击 armor stunHit purge 12
书柜|书架 知识壁垒 armor jam 9
抽屉|抽屉柜 抽拉回击 bounce rebound rapid 11
鞋柜 落脚停步 stunHit slow anchor 11
茶几|小茶几 茶歇回能 barrier regen rewind 13
门|房门|木门|大门|门板 关门截击 silenceHit stunHit 9
窗户|窗|玻璃窗 开窗通风 gust cleanse 8
窗帘 垂帘遮蔽 vine slide slow 10
地毯|地垫 摩擦减速 slow shell anchor 11
靠垫|坐垫 柔性反弹 bounce absorb cleanse 13
电视机|电视|液晶电视|电视屏幕 频道切换 swap pulse purge 12
冰箱|电冰箱|冰柜 急冻保鲜 frost stunHit guard 12
洗衣机|滚筒洗衣机 滚筒净化 orbit cleanse rapid 12
空调|空调机 冷风直吹 frost gust escape 10
暖气片|取暖器|暖气 热浪环绕 burn orbit 12
吸尘器|吸尘机 强力吸附 gravity purge 9
扫地机器人|扫地机 清扫巡航 orbit purge 10
加湿器 水雾弥漫 tide gust slide 10
空气净化器|净化器 净风驱散 gust cleanse regen 12
吹风机|电吹风 热风击退 burn push 10
台灯|桌灯|阅读灯 聚光追踪 flare lock boost 12
吊灯|吸顶灯|灯具|灯 满室辉光 flare charge cleanse 14
洗碗机 水流净化 tide cleanse absorb 12
热水器 热水冲刷 burn tide rebound 12
饮水机 冷热切换 swap frost 8
微波炉 微波加热 burn pulse push 14
烤箱|电烤箱 恒温烘烤 burn anchor 10
空气炸锅 热风爆脆 burn flare boost 14
电饭煲|电饭锅 保温焖煮 burn regen cleanse 14
电磁炉 电磁加热 burn gravity purge 13
燃气灶|煤气灶|灶台 猛火点燃 burn strike rapid 13
抽油烟机|油烟机 烟气抽离 gravity cleanse 9
马桶|坐便器|抽水马桶 漩涡冲刷 gravity push 9
洗手池|洗脸盆|水槽 冲洗还原 tide rewind 8
浴缸 泡浴休整 tide regen rewind 12
淋浴头|花洒|喷头 喷流散射 tide sting push 11
拖把|墩布 湿地滑行 tide slide guard 11
扫帚|扫把 横扫落叶 gust purge barrier 11
衣架|晾衣架 挂钩牵制 vine pull silenceHit 10
熨斗|电熨斗 高温压平 burn brake 10
#机械与设备
挖掘机|挖土机|挖机 铲斗回勾 armor pull anchor 11
推土机|推铲车 平推碾压 armor push 9
压路机 路面压平 armor brake strike 12
起重机|吊车|塔吊 重钩悬吊 gravity guard 10
叉车 叉臂挑飞 armor rebound 9
装载机|铲车 砂石重击 armor strike thorn 13
水泥搅拌机|搅拌机 混合旋涡 gravity rapid 9
风扇叶片|扇叶 风刃连斩 gust double push 12
齿轮 逐齿加速 gear rapid healHit 13
链条 链环束缚 vine guard 9
发动机|引擎 引擎轰鸣 gear pulse 11
电动机|马达|电机 转子超频 gear rapid lock 11
发电机 动力回流 gear charge rapid 13
水泵|抽水泵 水压牵引 tide pull boost 10
机器人|机械人 机械锁敌 armor lock 9
机械臂|机器手臂 抓取换位 swap pull 8
机床 精密切削 sting sap rapid 12
电钻|手电钻|钻头 钻头贯穿 sting rapid strike 12
电锯|链锯 链齿撕裂 sting lifesteal 11
锯子|手锯 往复切割 sting reverse 9
斧头|斧子|消防斧 开山重劈 sting armor dash 12
铁锹|铲子|铁铲 破土反铲 bounce rebound dash 11
镐头|镐子 凿石破甲 sap strike double 14
锄头|锄 深耕扎根 vine anchor healHit 12
梯子|人字梯 逐级跃升 gear leap strike 12
水桶|桶|塑料桶 倾桶泼洒 tide reverse slide 10
绳梯 攀援脱身 vine escape lock 10
蓄电池|汽车电瓶|电瓶 蓄电释放 charge flare guard 15
电表|电能表 电量倒转 swap charge 10
沙漏 流沙回溯 vine rewind anchor 10
电脑|计算机|台式电脑|台式机|台式计算机 重启还原 rewind cleanse charge 12
电脑主机|主机|机箱|电脑机箱 机箱防护 armor barrier cleanse 12
显卡|独立显卡|GPU 渲染超频 gear sprint lock 11
处理器|CPU|中央处理器 并行运算 gear double strike 14
主板|电脑主板 总线干扰 jam pulse purge 12
内存条|内存 缓存回滚 rewind healHit 10
散热器|散热风扇 风冷降频 frost gust guard 11
打印机|打印设备 双面复印 double swap 10
扫描仪|扫描器 弱点扫描 lock sap focus 11
投影仪|投影机 幻影映射 swap blink slide 10
收音机|半导体收音机 调频干扰 pulse slide rewind 12
对讲机 频道静默 pulse silenceHit rally 13
光盘|CD|DVD 光轨回旋 orbit flare 12
网线|以太网线 断网缠绕 vine jam 8
服务器|服务器机柜 负载均衡 swap armor 9
显微镜 弱点放大 sap strike focus 12
望远镜|双筒望远镜 远距追焦 lock focus 10
天文望远镜 星轨观测 orbit lock rewind 12
指南针|罗盘 北向牵引 gravity lock focus 11
放大镜 聚光灼烧 flare lock focus 13
#运动与休闲
排球 网前扣杀 bounce leap pass 11
橄榄球|美式足球 持球突围 sprint armor pass 11
棒球 本垒重击 bounce strike pass 12
高尔夫球 一杆入洞 bounce lock cleanse 11
台球|斯诺克球|撞球 库边反弹 bounce rebound pass 11
保龄球 全中冲击 armor pulse anchor 13
沙滩球 轻盈弹飞 bounce gust 9
飞盘 回旋折返 orbit rewind pass 12
羽毛球拍|羽拍 网前挑球 gust leap pass 11
乒乓球拍|乒乓拍 弧圈反拉 bounce pull pass 11
网球拍 强旋发球 bounce rapid pass 11
棒球棒|球棒|棒球棍 挥棒击退 bounce push pass 11
高尔夫球杆 长杆挥击 bounce dash 9
篮球架|篮筐 篮下封盖 barrier stunHit 10
球门|足球门 门线救险 rescue absorb 12
滑板|长板 腾空滑行 leap tailwind boost 10
滑雪板|雪板 雪道滑翔 frost sprint 8
溜冰鞋|轮滑鞋|旱冰鞋 滑步变向 sprint escape rapid 10
冰鞋|冰刀鞋 冰刀割裂 frost sting double 13
冲浪板 踏浪追击 tide lock leap 10
跳绳 绳圈连跳 orbit leap 10
呼啦圈 腰环加速 orbit rapid lock 12
哑铃 负重强化 armor strike rapid 12
杠铃 举重若轻 armor boost 9
跑步机 耐力长跑 sprint regen healHit 14
瑜伽垫 呼吸调息 barrier cleanse rewind 11
拳击手套|拳套 组合重拳 double stunHit 11
护膝|护肘 关节保护 barrier guard cleanse 12
头盔|安全帽 防撞护壳 shell armor rebound 12
球拍|拍子 截击反弹 bounce sting pass 12
风筝|纸鸢 牵线乘风 vine gust 8
钓鱼竿|鱼竿 抛钩回收 vine pull lock 10
帐篷|露营帐篷 野营恢复 barrier regen supply 14
睡袋 包裹休眠 rescue shell guard 14
登山杖 撑杆跃进 bounce leap boost 11
吉他|电吉他 扫弦音浪 pulse gust orbit 14
钢琴|电子琴|电钢琴 黑白协奏 pulse swap boost 12
小提琴|提琴 弓弦回响 pulse vine rewind 12
萨克斯|萨克斯管 金属颤音 pulse armor shock 15
笛子|长笛|竹笛 穿风长鸣 pulse tailwind 10
鼓|架子鼓|小鼓|大鼓 鼓点连震 pulse double 12
口琴 气流和音 pulse regen 12
二胡 双弦牵引 pulse pull lock 12
古筝 拨弦飞刃 pulse sting 11
音叉 同频共振 pulse rapid rewind 12
扑克牌|纸牌|扑克 洗牌换位 swap purge 8
围棋|围棋子 围空封锁 gravity jam 9
棋盘|象棋棋盘 棋局逆转 swap reverse anchor 10
奖杯|冠军杯 胜利荣光 flare rescue charge 16
奖牌|金牌|银牌|铜牌 荣耀护心 flare barrier cleanse 13
`;

export const latestRecords = `
#衣服与穿搭
衣服|上衣|衣物|服装 衣摆卸力 cushion guard 10
短袖|短袖衫|体恤衫|T恤|T恤衫|短袖T恤 短袖轻旋 tailwind rapid 8
长袖|长袖衫|长袖T恤 长袖牵引 leash pull 9
衬衫|衬衣 扣紧领口 silenceHit cleanse barrier 10
卫衣|连帽衫|连帽卫衣 兜帽挡风 cushion gust 9
毛衣|针织衫 针织回暖 mend shell 10
外套|夹克|夹克衫 翻领格挡 barrier strike 10
风衣 迎风疾行 gust tailwind barrier 10
大衣|呢子大衣 厚呢外壳 armor shell tailwind 11
羽绒服|羽绒衣 羽绒气垫 cushion absorb 11
棉衣|棉袄 棉层保温 cushion regen 11
西装|西服|西装外套 正装镇场 center guard 10
马甲|背心|坎肩 轻装闪身 escape leap cushion 10
雨衣|雨披 雨水滑落 recall tide cleanse 9
斗篷|披风 披风遁影 recall slide 8
连衣裙|裙子 裙摆圆舞 orbit rapid tailwind 11
半身裙|短裙 裙裾留痕 trail rapid 9
百褶裙 百褶折返 mirror gust 10
婚纱 白纱祝福 barrier mend 10
旗袍 盘扣锁身 recall anchor lock 9
汉服|古装 广袖流风 leash gust 9
和服 腰封归位 recall anchor 8
睡衣|睡袍 安睡恢复 mend regen 11
浴袍 浴后清新 cushion cleanse 9
围裙|厨房围裙 隔油反溅 mirror guard 11
校服 整队集合 center cleanse 9
制服|工作服 列队推进 armor lock cushion 11
运动服|运动套装 热身连跑 crescendo boost 10
球衣 主力连攻 crescendo double 12
泳衣|泳装 泳道闪行 recall tailwind escape 9
裤子|长裤 裤脚绊冲 leash dash 9
牛仔裤|牛仔衣 丹宁加固 recall armor guard 11
短裤 轻步扬尘 sprint trail 9
运动裤 越跑越快 crescendo tailwind 10
工装裤 多袋负重 shell anchor barrier 11
皮衣|皮夹克 皮面反击 mirror armor 11
毛皮大衣|皮草 绒层护身 cushion barrier 10
防晒衣|防晒衫 日照折返 mirror cleanse 10
冲锋衣 迎风登顶 dash gust guard 10
保暖内衣 暖流循环 mend burn 11
领带 束领缄默 leash jam 9
领结 双翼交结 swap slow 8
领带夹 银夹禁声 silenceHit anchor guard 10
袖扣|袖口扣 袖口还手 sting rebound guard 11
袖套|护袖 护臂滑步 guard tailwind 9
披肩 披肩拂风 gust cushion tailwind 10
围兜|口水巾 吸收再用 healHit absorb 12
围脖|脖套 暖颈止旋 leash frost 9
方巾|口袋巾 拂尘归位 recall cleanse 8
胸牌|姓名牌 名牌标记 lock silenceHit guard 10
#鞋帽与箱包
皮鞋|男士皮鞋|黑皮鞋 踏地回音 echo strike 11
高跟鞋 尖跟双击 sting double crescendo 14
靴子|长靴|短靴 重靴突进 armor dash trail 11
雨靴|胶鞋 踏水成路 trail tide 9
凉鞋 透风凉步 tailwind gust bounce 10
帆布鞋 踏布留痕 leap trail 9
篮球鞋 起跳猛扣 bounce strike crescendo 13
足球鞋 鞋钉抓地 sting lock pass 11
登山鞋 山巅立足 center anchor 9
高帮鞋 护踝起跳 cushion leap 9
板鞋 横板滑步 slide escape trail 10
布鞋 无声漫步 tailwind mend 9
童鞋 小步弹跳 cushion bounce 10
木屐 木屐响板 echo pulse 12
鞋垫 足底释压 cushion healHit 11
鞋带|鞋绳 双结绊脚 leash vine 9
鞋拔|鞋拔子 后跟撬击 bounce rebound tailwind 10
鞋刷 刷去尘土 purge cleanse tailwind 9
鞋油 亮面打滑 slide mirror 10
鞋盒 装盒回收 recall shell 9
礼帽|高礼帽 礼帽戏法 recall blink 8
草帽|草编帽 草檐遮风 barrier gust bounce 11
渔夫帽 垂钓收线 tide pull leap 9
毛线帽|针织帽 绒帽锁温 mend frost 9
贝雷帽 侧帽偏转 swap leap tailwind 9
遮阳帽|太阳帽 反光帽檐 mirror barrier 11
泳帽 分水疾行 cleanse tailwind bounce 10
皇冠|王冠 王座光耀 center flare 11
发箍|头箍 束发光圈 leash orbit 11
头巾|头带 逆风锁定 gust lock 8
耳罩|保暖耳罩 静音绒罩 absorb silenceHit 10
耳塞|隔音耳塞 隔绝杂音 cleanse jam crescendo 11
眼罩|睡眠眼罩 闭目养神 slide mend 9
护目镜|防护眼镜 镜面净场 mirror purge 10
潜水镜|泳镜|游泳眼镜 水下瞄准 tide lock boost 9
行李箱|拉杆箱|旅行箱 滚轮冲刺 gear boost 9
登山包|旅行背包 负重补给 mend anchor 9
腰包 腰间储备 recall charge 10
公文包 文件保密 shell jam 9
电脑包|笔记本电脑包 设备缓冲 cushion cleanse trail 11
相机包 镜头护送 cushion lock 9
化妆包 快速换妆 swap cleanse 8
旅行袋|行李袋 远行折返 recall tailwind 8
手拿包|手包 顺手取能 escape drain 10
编织袋 网眼拦截 vine guard trail 11
麻袋 麻缠束力 leash sap 10
纸袋 纸袋鼓风 leap gust tailwind 9
保温袋|保冷袋 恒温补给 mend barrier leap 11
防水袋|密封袋 水密气囊 tide cushion 9
登山扣|快挂 岩壁锚扣 leash anchor 9
#锅具与餐厨
锅|炒锅|铁锅 翻锅回震 echo rebound 10
平底锅|煎锅 平底拍击 mirror strike 11
汤锅|炖锅 慢炖回温 burn mend crescendo 14
高压锅|压力锅 泄压爆破 flare center leash 13
蒸锅 蒸汽驱散 burn gust crescendo 13
砂锅 砂壁蓄热 shell anchor cut 12
奶锅 沸奶缓冲 cushion burn 11
铜锅 铜壁导热 mirror burn 12
鸳鸯锅 冷热对流 swap frost echo 11
烤盘|烤架 焦痕烘烤 trail burn 11
锅铲|炒勺 翻铲回推 push rebound leash 10
漏勺|漏网 滤水抽旋 spinDrain tide 9
长柄勺|汤瓢 舀水回拉 leash tide 9
饭勺|饭铲 盛饭蓄力 healHit charge burn 15
木铲 柔木翻面 cushion rebound 9
菜刀|厨刀 切菜破盾 cut strike 11
砍骨刀 断骨重劈 cut armor 11
面包刀 锯齿连切 cut double 12
刀架 刀阵封锁 sting silenceHit leash 11
磨刀石 磨砺刃口 cut rapid 10
砧板|菜板|切菜板 砧板承压 cushion anchor 9
刨丝器|擦丝器 细丝乱舞 cut slide 10
削皮器|削皮刀 削甲剥离 cut purge 10
捣蒜器|压蒜器 蒜泥重压 stunHit sap 10
绞肉机 绞盘抽转 spinDrain rapid 9
擀面杖 碾面回卷 bounce leash 10
打蛋器|搅蛋器 蛋液旋流 crescendo rapid 10
量杯 满杯刻度 center tide 9
漏斗 漏斗吸旋 gravity spinDrain 10
滤网|筛子|面粉筛 细筛除杂 sap purge 9
食品夹|烤肉夹 钳口锁止 leash brake 9
开罐器|罐头刀 旋盖破口 cut reverse 10
葡萄酒开瓶器|红酒开瓶器 螺旋拔塞 cut pull 10
厨房秤|电子秤|体重秤|台秤|秤 称盘压阵 center armor 10
计时器|厨房定时器 倒计引爆 mine echo 12
烤面包机|多士炉 烤片弹出 burn bounce 11
咖啡机 萃取增压 crescendo burn 12
榨汁机|原汁机 压榨吸能 spinDrain drain 11
破壁机 破壁震击 cut pulse 12
豆浆机 热磨旋涡 burn rapid cut 13
料理机|食物处理器 刀组连转 crescendo sting 11
燃气罐|煤气罐 罐体爆燃 mine burn 12
保鲜盒|密封盒 密封保鲜 mend shell burn 13
调味瓶|调料罐 调味干扰 purge jam cut 11
餐垫|隔热垫 餐盘缓震 cushion armor 10
酒杯|高脚杯 碰杯余韵 echo tide 10
茶盘 茶台镇守 center guard cut 13
茶筅|茶刷 点茶旋沫 rapid healHit cut 13
咖啡滤纸 过滤提纯 spinDrain cleanse 9
研磨器|磨粉机 细磨卸甲 cut sap 11
#烘焙与调味
蛋糕模具|烘焙模具 定型围壁 shell center 10
裱花袋 奶油花径 trail orbit 11
硅胶刮刀 柔刮净场 cushion purge 9
烤纸|油纸 防粘滑道 slide trail 9
锡纸|铝箔纸 反热锡衣 mirror burn tide 13
吸油纸 油脂吸净 spinDrain cleanse trail 11
保鲜袋夹|封口夹 袋口封禁 leash silenceHit 9
冰格|制冰盒 冻格陷阱 mine frost 10
冰桶 寒桶防守 frost guard 9
冰夹 冰钳停转 frost stunHit trail 11
糖罐 砂糖补给 charge regen burn 15
胡椒研磨器|胡椒瓶 胡椒飞雾 spinDrain slide 9
酱油|酱油瓶 酱色渗透 trail sap 10
醋|食醋|醋瓶 酸蚀夺能 purge lifesteal 10
食用油|植物油|油瓶 油面滑翔 slide tailwind 8
橄榄油 橄榄润泽 trail regen 11
芝麻油|香油 香油转弯 reverse trail 9
芝麻|黑芝麻 芝粒散射 mine sting 11
孜然 香气扰动 gust jam 8
胡椒|黑胡椒 辛风削力 sap gust tide 10
番茄酱 番茄黏道 vine trail 9
沙拉酱 滑酱护层 cushion slide 9
辣椒酱|辣酱 灼辣封口 burn jam mend 12
芥末|芥末酱 冲鼻震波 pulse sap 11
花生酱 浓酱缠护 leash guard 10
果酱|草莓酱 甜果慢愈 vine mend 9
炼乳 浓缩甜能 spinDrain charge 11
可可粉|可可豆 热可可雾 slide burn trail 12
咖啡豆 烘豆提速 crescendo sprint 10
茶叶罐|茶罐 醒茶藏香 mend cleanse 9
八角|大料 八角星阵 orbit sting 11
桂皮|肉桂 暖香回气 burn regen tide 13
香叶 暗香迷途 tailwind jam 8
花椒|花椒粒 麻痹舌尖 silenceHit stunHit trail 11
咖喱|咖喱粉 辛香炸开 flare gust mend 12
薄荷|薄荷叶 薄荷清神 frost cleanse mend 10
香菜|芫荽 异香驱散 slide purge mend 10
香草|香草荚 香草微风 mend gust 9
迷迭香 迷香返程 recall slide tide 9
罗勒|罗勒叶 绿叶疗伤 vine healHit mine 13
酵母|酵母粉 膨胀反弹 crescendo rebound 10
泡打粉 发泡弹射 flare bounce mine 14
淀粉|生粉 糊化拖慢 vine slow mine 11
糯米 糯粒聚合 leash regen 11
燕麦|麦片 谷物慢释 mend tailwind burn 12
面团|面坯 揉面回弹 cushion bounce tide 11
面皮|饺子皮 包卷封边 shell leash 10
蛋黄|鸡蛋黄 金心爆发 flare charge trail 14
蛋白|蛋清 泡沫旋甲 cushion rapid 9
奶粉|奶粉罐 营养储备 healHit mend 11
#中式小吃
馄饨|云吞|抄手 云吞包围 tide leash burn 12
烧麦 褶口收束 vine barrier crescendo 12
春卷|炸春卷 脆卷翻飞 burn rapid crescendo 13
生煎包|生煎 爆汁灼击 mine burn trail 14
锅贴 脆底黏地 trail anchor 9
锅盔|烤饼 炙面反折 mirror rebound 10
葱油饼 葱香层旋 orbit rapid mend 12
肉夹馍 肉馅重拳 cushion strike 10
凉皮 凉皮滑步 frost slide trail 10
凉粉|冰粉 凉意缠足 frost slow mend 10
米线|过桥米线 热汤牵丝 leash burn 11
河粉 翻粉变向 leap reverse crescendo 11
螺蛳粉 酸笋封声 slide silenceHit trail 10
酸辣粉 酸辣蚀能 sap drain crescendo 14
热干面 芝麻拌旋 spinDrain lock 9
刀削面 飞刀削面 cut leap 10
牛肉面|牛肉拉面 劲道提力 armor strike trail 12
炸酱面 酱香黏带 trail vine healHit 12
拌面|干拌面 翻拌换位 swap rapid 8
乌冬面 粗面缓冲 shell cushion 10
糯米鸡 荷叶反包 shell thorn 10
荷包蛋|煎蛋 翻蛋弹跳 mirror bounce 11
茶叶蛋 茶纹硬壳 armor jam burn 12
皮蛋|松花蛋 松花暗劲 mine sap 11
咸鸭蛋 流沙蛋黄 shell charge trail 13
麻花|炸麻花 双股扭击 leash double 11
油饼 油香迂回 leap trail crescendo 12
烧饼 炉火反扑 rebound burn trail 12
豆沙包 红豆藏心 mend absorb 11
蛋黄酥 酥壳碎刺 shell sting crescendo 13
红薯干|地瓜干 薯力绵长 crescendo healHit 12
山楂|山楂片 酸果迟滞 sap slow healHit 12
冰糖葫芦|糖葫芦 糖衣串击 frost double 10
糖炒栗子|栗子|板栗 裂壳迸香 mine shell 11
青团 艾草回春 vine regen crescendo 13
糍粑 黏糍拉扯 leash slow 9
年糕 年年高升 crescendo vine 10
萝卜糕 糕层回能 center charge 11
绿豆糕 清凉糕点 mend frost trail 11
桂花糕 桂香拂尘 cleanse gust crescendo 11
豆腐脑|豆花 水嫩化劲 cushion tide mend 11
臭豆腐 浓味逼退 push sap 9
关东煮|串串香 汤串补益 leash healHit 11
烤鸭|北京烤鸭 脆皮焰刃 burn sting mend 13
烧鹅|烧鸡 展翅热浪 gust tailwind burn 11
烤红薯|烤地瓜 薯心发热 mend burn cushion 13
烤玉米 爆粒连射 crescendo sting trail 13
煎堆|麻球|麻团 芝麻弹球 bounce orbit 11
粽叶 青叶捆束 leash cleanse 9
辣条|辣片 火辣轨迹 trail burn crescendo 14
#蔬果与生鲜
柿子|甜柿 软柿回甜 cushion charge 11
枇杷 润喉清音 healHit cleanse trail 12
杨桃 星棱反光 orbit mirror 12
番石榴|芭乐 青皮韧甲 shell armor spinDrain 12
莲雾 清露轻盈 tailwind mend healHit 12
榴莲肉 浓香突围 slide silenceHit spinDrain 10
橄榄|青橄榄 回甘复元 recall regen 10
黑莓 暗果吸附 lifesteal vine mend 12
树莓|覆盆子 莓刺还击 sting thorn mend 12
蔓越莓 酸莓冲击 sap pulse spinDrain 13
葡萄干 凝糖取能 spinDrain healHit 11
青梅 青涩驱力 purge slow mend 10
金桔|金橘 金桔迸汁 flare mend 11
青柠|青柠檬 青柠去热 frost purge spinDrain 10
果核|牛油果核|桃核 硬核反弹 armor bounce 10
西葫芦 瓜藤减压 slow guard trail 11
莴笋|莴苣 青茎连击 tailwind double mend 12
紫甘蓝|紫包菜 紫叶回折 shell mirror 11
卷心菜|包菜|圆白菜 层层卷心 shell rapid 9
小白菜|上海青 青菜回气 mend tailwind trail 11
油麦菜|油菜 油绿清风 gust cleanse trail 10
茼蒿|蓬蒿菜 蒿香遮蔽 gust slide trail 10
苦菜|苦菊 苦味封技 sap jam mine 12
豆角|四季豆|豇豆 豆荚缠打 leash double healHit 14
荷兰豆 扁荚飞刺 leap sting 9
毛豆|青毛豆 豆粒喷出 mine push 10
豆芽|绿豆芽 破芽提速 sprint mend 9
竹荪 竹网围护 barrier vine healHit 12
金针菇 金针成束 sting vine mend 11
平菇|秀珍菇 扇盖减震 cushion guard trail 12
杏鲍菇 菌柄猛击 armor strike mine 13
木耳|黑木耳 木耳消音 echo guard 11
银耳|白木耳 银胶覆盾 mend barrier healHit 13
紫菜 海苔遁形 tide escape trail 10
豆皮|腐竹 豆皮长卷 leash regen trail 13
芋头|芋艿 泥芋陷足 vine slow mend 10
魔芋 弹性汲取 cushion lifesteal 11
荸荠|马蹄果 清脆破甲 frost cut 10
萝卜干 脱水削弱 spinDrain sap 10
蒜苗|青蒜 蒜风净化 purge gust spinDrain 10
猪肉|五花肉 五花缓震 cushion armor trail 12
羊肉 炭香重袭 burn strike mend 13
鸡肉|鸡胸肉 鸡胸冲锋 crescendo dash 10
排骨|肋排 骨排反震 armor thorn mine 13
腊肠|腊肉 腊香风干 trail drain 11
猪蹄 蹄踏镇守 stunHit guard 10
鱼丸|肉丸 丸子回声 bounce echo 11
火腿|火腿片 薄切猛击 cut strike mine 14
虾仁|虾肉 虾弓闪跳 leap escape healHit 11
鸡爪|凤爪 凤爪擒拿 leash sting 10
#乐器与舞台
乐器|演奏乐器 旋律回旋 echo rapid 10
木吉他|民谣吉他 木弦回风 echo gust 10
贝斯|电贝司|电贝斯 低频回击 echo shock 12
尤克里里|乌克丽丽 海岛和弦 tailwind echo 10
曼陀林 轮指加速 crescendo rapid leash 12
竖琴 天籁环音 orbit cleanse gust 11
大提琴|低音提琴 沉弦定音 echo anchor 10
中提琴 弓弦牵震 leash pulse 11
琵琶 轮指连弹 crescendo double leash 14
古琴 空山静音 center regen 11
扬琴 竹槌双奏 echo double 12
三弦 三弦绕轴 leash rapid 9
阮|中阮 圆腹共鸣 orbit charge 12
班卓琴 弹拨追奏 bounce lock crescendo 12
马头琴 草原长调 dash echo 10
手风琴 风箱伸缩 tide pull crescendo 11
管风琴 管群轰鸣 gravity pulse 11
口风琴 吹奏疾行 gust boost echo 11
木琴 木条跳音 echo bounce crescendo 14
钢片琴 银片回震 mirror pulse 12
短笛 高音截断 gust silenceHit 8
竖笛 竖管导风 gust lock crescendo 11
葫芦丝 葫芦迷音 leash slide 9
唢呐 穿云一响 pulse push 10
笙 簧片气墙 gust barrier leash 11
双簧管 双簧齐奏 gust double leash 12
单簧管|黑管 黑管止声 gust jam pulse 11
小号|铜号 冲锋号角 sprint pulse crescendo 13
长号 滑管击退 leash push 9
圆号|法国号 绕管回声 gust orbit 10
大号|低音号 低音聚场 gravity anchor pulse 12
陶笛|埙 陶音回气 gust regen 10
竹箫|箫 清箫绝响 tailwind jam echo 11
排箫 排管风刃 gust sting leash 11
巴松管|大管 低鸣削力 echo sap 11
手鼓|非洲鼓 踏鼓冲阵 echo dash leash 12
军鼓|小军鼓 行军鼓点 crescendo pulse 12
腰鼓 腰间震荡 rapid pulse echo 13
铃鼓|手摇铃鼓 铃环回声 orbit echo 12
沙锤|沙槌 流沙节拍 slide gust pulse 11
锣|铜锣 鸣锣震退 mirror push 10
钹|镲|铜钹 合镲断音 shock silenceHit 10
三角铁 三角余响 echo sting 11
响板 双板截拍 double stunHit echo 14
节拍器|机械节拍器 节律追击 crescendo lock 10
鼓槌|鼓棒 交替重敲 double strike pulse 14
拨片|吉他拨片 拨弦余震 sting echo pulse 14
琴弓 引弓延音 leash tailwind 9
乐谱|谱子|五线谱 反复记号 recall cleanse echo 11
谱架|乐谱架 谱台定拍 center anchor echo 12
#绘画与手作
画笔|水彩笔|油画笔 挥毫旋彩 trail rapid slide 10
调色板 混色换位 swap cleanse cut 11
调色刀 刮色反转 recall cut reverse 11
颜料|颜料罐 泼彩迷踪 trail slide mirror 12
水彩颜料|水彩 水色晕染 recall tide trail 10
油画|油画布 厚涂色带 shell trail 10
画布|画板 画面缓冲 recall cushion guard 11
画框|相框 框中守护 center barrier 10
画架 支架反刺 recall anchor sting 10
素描本 速写残像 recall escape 8
炭笔|碳笔 炭痕侵蚀 trail sap slide 11
粉笔 粉尘飘散 recall slide gust 9
粉彩棒|油画棒 撞色反弹 trail bounce 10
蘸水笔 墨线破浪 cut tide 10
墨汁|墨水|墨水瓶 墨池留影 slide trail cleanse 10
砚台|端砚 压砚镇纸 armor center cut 13
宣纸 洇墨吸流 absorb tide 10
字帖|书法作品 运笔回锋 recall rapid 8
镇纸|压纸石 镇纸稳轴 anchor guard slide 10
印泥 朱印禁令 mine silenceHit 10
刻刀|雕刻刀 刻痕穿刺 cut sting 11
刻章|印章石 印石重压 armor stunHit mirror 13
美术橡皮|可塑橡皮 揉擦归净 cleanse purge trail 10
版画 拓印震波 recall mirror pulse 13
喷漆罐|喷漆 雾色隐身 gust slide cut 11
喷笔|喷枪 喷笔风迹 trail gust 9
胶枪|热熔胶枪 热胶缚足 burn vine 10
胶条|热熔胶棒 熔丝黏连 leash burn cut 14
黏土|陶土|粘土 软泥卸劲 cushion vine 9
橡皮泥|彩泥 捏形换身 swap cushion 9
陶罐|陶瓷罐 陶腔共振 echo shell 11
花瓶|玻璃花瓶 碎光反刺 mirror sting 11
瓷器|瓷瓶 釉面回响 barrier echo 11
木雕 木纹反击 armor thorn mirror 13
石雕 石像反照 anchor mirror 10
折纸|纸鹤|千纸鹤 折翼轻翔 leap tailwind mirror 11
纸扇|折扇|扇子 展扇推风 recall gust push 9
剪纸|窗花 镂花环刃 cut orbit 12
中国结|绳结 盘结守阵 recall leash guard 11
灯笼|花灯|红灯笼 花灯暖照 flare mend cut 14
毛线|毛线球 缠球旋绕 recall leash rapid 10
针线|针线包 缝补针锋 mend sting 10
缝衣针|绣花针 穿针缝合 cut healHit 12
钩针 钩线回扯 recall sting pull 10
缝纫机 机针连缀 crescendo sting slide 12
布料|布匹|织物 柔布抚平 cushion cleanse cut 12
花边|蕾丝 花边结网 barrier leash 10
丝带|缎带 丝路飘带 trail tailwind 9
珠子|串珠 串珠弹环 orbit bounce mirror 14
绣绷|绣花绷 绣环定心 center orbit 11
#书房与纸品
杂志|期刊 翻页回风 recall gust 8
报纸|报刊 快讯遮影 slide tailwind center 10
漫画书|漫画 分镜跳接 blink echo 10
字典|词典|辞典 释义破障 armor purge 9
百科全书 知识储备 shell mend cleanse 11
地图|世界地图|地图册 坐标锁定 center lock 9
海报|宣传画 招贴震场 pulse barrier 11
照片|相片 瞬间留影 recall brake 8
明信片 远方回信 recall tailwind center 10
信封|信件 封口禁言 silenceHit jam 8
邮票 邮路瞬达 blink lock 8
贺卡|生日卡 祝福送达 mend cleanse center 11
邀请函|请柬 盛邀聚会 pull pulse silenceHit 11
证书|奖状 荣誉加持 center charge silenceHit 12
试卷|卷子|考试卷 限时答题 mine jam 10
作业本|练习本 练习积累 crescendo healHit silenceHit 13
草稿纸 草稿重来 recall purge 8
卡纸|硬纸板|纸板 硬板格挡 shell guard purge 11
瓦楞纸|瓦楞纸板 波纹缓冲 recall cushion bounce 11
复写纸 复写双击 mirror double 12
收据|小票|购物小票 结账返还 recall drain 10
发票 开票转账 recall swap drain 11
账本|账簿 收支平衡 recall spinDrain charge 12
存折 储蓄回流 mend drain 11
支票|支票本 延时兑现 mine charge 12
护照|护照本 通关闪越 blink cleanse 8
身份证|居民身份证 身份核验 center silenceHit 9
驾驶证|驾照 持证追击 recall gear lock 10
信用卡|银行信用卡 信用透支 drain sprint 10
会员卡 积分兑换 healHit mend silenceHit 12
名片夹|名片盒 名片追索 shell lock 9
文件柜|档案柜 归档封存 armor silenceHit 9
档案袋|牛皮纸文件袋 密件入袋 recall shell jam 10
活页夹|活页本 活页换轨 swap rapid center 10
书立|书挡 夹书支撑 anchor guard purge 10
书套|书皮 包书防污 absorb barrier 11
笔芯|替芯|中性笔芯 芯尖旋切 cut rapid silenceHit 11
铅芯|自动铅笔芯 断芯飞刺 mine sting mirror 14
铅笔套|握笔器 握笔稳向 cushion lock center 11
墨囊|墨胆 墨胆爆开 mine slide 10
图钉|按钉 图钉陷足 mine stunHit 11
磁吸扣|磁扣 磁吸合拢 gravity pull cleanse 10
橡皮章 拓印清除 mirror purge cleanse 11
标签|标签纸 贴标追踪 trail lock focus 11
价签|价格牌 标价扣能 spinDrain silenceHit 9
白板|写字板 白板清空 cleanse purge silenceHit 9
黑板|小黑板 黑板遮蔽 recall slide sap 10
黑板擦|板刷 板面扫净 purge cleanse lock 9
激光笔|翻页笔 光点引爆 flare silenceHit focus 13
放大尺|比例尺 精准切线 cut lock 10
#摄影与数码配件
单反相机|单反|数码单反相机 快门速击 brake sting 9
微单相机|微单|无反相机 无反快闪 blink brake lock 9
胶片相机|胶卷相机 底片回放 recall slide trail 10
拍立得|即时成像相机 瞬影复刻 blink mirror 10
运动相机 运动跟拍 recall crescendo tailwind 11
摄像机|录像机 回放追踪 recall lock focus 11
行车记录仪 倒放换挡 rewind gear 9
监视器|监控屏幕 盯防中心 center lock mirror 12
望远镜头|长焦镜头 远焦穿透 lock cut echo 13
广角镜头 广域扫除 gust purge lock 9
滤镜|镜头滤镜 滤色反光 mirror cleanse slide 11
镜头盖 遮光封镜 absorb silenceHit echo 13
遮光罩 逆光削弱 barrier sap 10
闪光灯|补光灯 闪光致盲 flare slide mirror 13
环形灯|环形补光灯 环形闪爆 orbit flare lock 13
三脚架|三角架 三点定焦 center anchor mirror 12
自拍杆|自拍棒 延伸取景 leash lock 9
云台|稳定器 防抖缓冲 recall anchor cushion 10
背景布|幕布 幕布隐形 recall slide barrier 10
反光板|反光镜 反射聚光 mirror flare 12
胶卷|胶片 胶片倒带 trail rewind 9
相册|相簿 记忆回温 recall regen echo 13
相纸|照片纸 定影反照 mirror brake 10
相机包带|相机背带 挂带闪身 leash escape 9
快门线 远程定格 leash brake mirror 12
电子书|电子阅读器|阅读器 翻篇净化 recall cleanse mend 10
手写笔|触控笔 触笔瞬移 trail blink 9
数位板|绘图板 画布换位 trail swap 9
电子词典 词条封存 silenceHit purge 8
录音笔 录音回溯 echo rewind 10
蓝牙音箱|便携音箱|蓝牙音响 声浪反推 echo push 10
低音炮 低频震地 center pulse 11
黑胶唱片|唱片 唱片回响 rapid echo lock 11
唱片机|留声机 复古转盘 orbit rewind slide 11
随身听|音乐播放器 随身节奏 echo tailwind slide 11
磁带|录音带 磁带倒转 recall reverse 8
卡带机|录音机 换轨重播 echo swap 10
光驱|光盘驱动器 光头刻录 rapid cut lock 11
刻录机 灼录光痕 burn trail mirror 14
投影幕|投影幕布 光幕迷像 mirror slide lock 11
手机挂绳|手机绳 防坠拉回 leash pull mirror 12
指环支架|手机指环扣 指环固守 anchor orbit 10
无线充电器|无线充电板 感应供能 center charge mirror 14
充电座|充电底座 底座蓄力 mend anchor slide 10
充电插头|电源插头 通电震荡 charge shock lock 13
电源线 电热传输 leash burn mirror 14
耳机线 绕线静音 leash jam mirror 12
音频线 音轨牵引 echo pull 10
视频线|显示器连接线 画面跳转 mirror blink lock 11
扩展坞|拓展坞|集线器 多口汇聚 gravity double 11
#维修与工地
工具箱|工具盒 维修补给 armor mend 10
警示架|警示三脚架|三角警示牌 警戒驻防 mine anchor 10
安全绳|保险绳 防坠救援 leash rescue 11
反光背心|反光衣 夜行返光 mirror tailwind 10
防护服 全身隔护 barrier cleanse leash 11
防毒面具|防尘面罩 过滤护面 absorb sap 11
焊接面罩|电焊面罩 焊光反弹 mirror burn mine 15
护耳罩 降噪抗震 echo guard armor 13
劳保手套|工作手套 防刺抓握 cushion sting 10
防砸鞋|劳保鞋 钢头稳步 armor anchor mine 12
钢筋|钢筋条 钢筋贯地 cut anchor 10
钢管 钢管震鸣 echo armor 11
木板|木材 木板反刺 cushion thorn 10
砖头|砖块|红砖|砖 红砖拍停 strike stunHit cut 13
水泥|水泥袋 凝固圈地 vine center 9
混凝土|水泥块 浇筑重镇 armor center strike 12
瓷砖|地砖 光面滑行 mirror slide strike 12
石板|石材 石板镇压 shell center strike 12
玻璃|玻璃板 玻璃裂片 mirror sting strike 13
玻璃砖 透亮砖墙 mirror shell strike 13
钢板 钢板反震 armor mirror mine 14
铁丝|铁丝网 铁丝倒刺 leash thorn 10
钉子|铁钉 钉阵封道 mine sting leash 13
铆钉 铆合定身 stunHit anchor armor 11
垫圈|垫片|密封圈 环垫减震 cushion orbit 11
轴承|滚珠轴承 滚轴升速 crescendo rapid armor 12
滑轮|滑轮组 滑轮牵速 leash boost 9
铰链|合页 门轴翻转 swap reverse strike 10
管钳|水管钳 管口咬合 leash stunHit 10
活动扳手|活扳手 调口格挡 swap guard 9
内六角扳手|六角扳手 六角旋拧 cut orbit armor 14
套筒扳手|棘轮扳手 棘轮连扣 crescendo double cut 15
十字螺丝刀 十字破拆 cut double strike 14
一字螺丝刀 平口撬击 cut strike leash 13
剥线钳 剥线卸防 cut purge leash 12
老虎钳|钢丝钳 钳口重压 leash strike 10
镊子|镊子夹 精密夹取 sting pull armor 11
电笔|测电笔 验电封锁 shock jam mine 13
万用表|万用电表 多档校验 center purge 9
水平仪|水平尺 找平稳轴 center anchor cut 12
卡尺|游标卡尺 量爪锁定 leash lock strike 11
千分尺|螺旋测微器 微旋制动 spinDrain brake 9
线轴|绕线盘 绕轴回缠 leash rapid cut 12
扎带|尼龙扎带 束线封印 leash silenceHit stunHit 11
绝缘胶带|电工胶布 绝缘隔断 cleanse jam cut 11
焊锡丝|焊丝 锡线融痕 trail burn cut 14
焊机|电焊机 焊弧爆闪 burn flare cut 15
角磨机 砂轮破甲 cut rapid strike 12
砂轮|磨盘 磨盘削旋 spinDrain sting 10
水平泡|气泡水平仪 气泡归中 center absorb 11
#医疗与护理
听诊器 听诊定位 echo lock 10
血压计|电子血压计 压力调节 center sap 10
血糖仪 糖量回补 mend charge 11
血氧仪|指夹式血氧仪 供氧提速 tailwind mend mirror 12
心电图机|心电监护仪 心跳复苏 echo rescue 12
医药箱|急救箱|急救包|医疗箱 战地急救 rescue cleanse cushion 12
担架 快速转运 rescue tailwind cushion 12
拐杖|手杖|拐棍 支点反弹 anchor bounce 9
助行器 稳步前行 cushion tailwind 9
石膏|石膏绷带 硬化护架 armor stunHit mend 12
绷带|弹性绷带 缠绕止损 leash regen cushion 13
纱布|医用纱布 纱层修补 cushion healHit mend 13
医用胶带 黏合愈伤 mend vine cushion 11
止血带 压迫止损 leash sap mirror 13
棉球|棉花球 棉团净场 cushion cleanse mend 11
酒精棉片|消毒湿巾 消毒擦除 cleanse purge cushion 10
碘伏|碘酒 碘色净迹 trail cleanse 9
酒精|酒精瓶|医用酒精 挥发退热 burn cleanse cushion 12
消毒液|消毒水 净化喷雾 cleanse gust mend 10
冰袋|冰敷袋 冷敷缓震 frost cushion 9
热水袋|暖水袋 热敷回温 mend burn healHit 14
暖宝宝|暖贴 暖贴续航 burn regen cushion 14
退热贴|退烧贴 降温净场 frost purge cleanse 9
眼罩贴|蒸汽眼罩 蒸汽休眠 mend slide cleanse 10
护腕 护腕蓄力 cushion strike cleanse 11
护腰|腰托 护腰定轴 anchor guard cushion 11
护颈|颈托 颈托限位 armor leash 10
牙套|矫正器 齿列反护 shell mirror cleanse 12
假牙|义齿 咬合反击 lifesteal thorn 11
助听器 回声降噪 echo silenceHit 10
注射器|针筒 针刺回能 cut healHit mirror 15
输液袋|输液瓶|吊瓶 滴注回流 mend tide 9
输液管|输液器 导管回补 leash healHit cushion 13
雾化器|医用雾化器 雾化掩护 gust slide mirror 11
氧气瓶 供氧救援 tailwind rescue cleanse 11
药片|药丸|药板 药力缓释 mend charge cushion 13
胶囊 胶囊护膜 mend shell mirror 13
药膏|软膏 软膏留痕 trail regen cushion 13
眼镜布 擦镜反照 cleanse mirror mend 12
隐形眼镜 隐形跳步 blink slide mirror 11
隐形眼镜盒 双仓守护 cushion barrier mend 12
护理液 清润复元 cleanse mend healHit 12
洗眼杯 清水净目 tide cleanse mirror 11
牙线盒|牙签盒 抽线穿刺 leash sting healHit 13
冲牙器 高压清缝 tide push healHit 11
洗漱包|洗漱袋 清洁补给 shell mend cushion 12
浴球|沐浴球 泡沫包裹 orbit cushion mend 13
搓澡巾|搓背巾 强力去层 purge cut healHit 13
浴帽 防水罩顶 barrier tide cushion 11
浴刷 水雾刷净 gust cleanse mirror 11
#清洁与收纳
簸箕 收尘削力 pull sap 9
鸡毛掸子|掸子 轻扫驱散 gust purge trail 10
抹布|擦桌布 拭净足迹 cleanse trail tide 10
清洁球|钢丝球 钢丝磨削 cut rapid cleanse 11
洗碗布|洗碗巾 柔洗净场 cushion cleanse spinDrain 11
洗洁精|洗碗液 去油滑面 purge slide spinDrain 10
洗衣皂|肥皂块 皂液净场 tide purge 8
柔顺剂 柔顺卸力 slide cushion trail 11
漂白剂|漂白水 褪色封声 cleanse jam trail 10
洗衣凝珠 水泡爆开 mine tide 10
洗衣篮|脏衣篮 收衣归拢 gravity leash 10
搓衣板 波纹摩擦 crescendo sap 11
晾衣杆|撑衣杆 撑杆提拉 leap leash 9
晾衣夹|衣夹 夹紧禁声 stunHit silenceHit purge 10
熨衣板 压平布面 center guard tide 11
吸盘|真空吸盘 真空吸附 gravity anchor tide 10
马桶刷 清洁漩涡 gravity rapid tide 10
皮搋子|马桶吸|疏通器 负压反冲 pull bounce spinDrain 11
水盆|脸盆|塑料盆 盆水回弹 tide rebound spinDrain 10
水槽塞|水塞|洗手盆塞 断流停转 brake tide spinDrain 10
刮水器|玻璃刮 刮水净道 trail purge 9
滚筒刷 滚涂转印 trail rapid purge 10
粘毛器|粘毛滚筒 除毛降旋 vine spinDrain 9
除尘纸|静电除尘纸 静电吸尘 gravity absorb 11
拖布头|拖把头 甩水绊脚 leash tide spinDrain 11
垃圾袋|黑色垃圾袋 收袋遮影 shell slide tide 10
垃圾夹 夹取驱散 leash purge 9
分类箱|回收箱 分类回补 swap healHit 10
纸篓|废纸篮 纸屑卷风 gravity gust purge 10
车载吸尘器 疾驰吸尘 gravity dash 9
储物柜|收纳柜 储物壁垒 armor center spinDrain 12
置物架|收纳架 支架防线 anchor barrier cleanse 10
置物篮|收纳篮 篮网护体 leash shell purge 11
收纳袋|束口袋 束口急停 leash brake purge 10
真空袋|抽气袋 真空抽离 spinDrain gravity trail 12
塑料筐|周转筐 周转格挡 guard swap spinDrain 11
竹篮|篮子 竹编护网 barrier vine cleanse 10
藤筐|藤篮 藤刺拦截 leash thorn trail 12
工具袋|腰挂工具包 随身抢修 mend sting purge 11
首饰盒|珠宝盒 宝光折盾 mirror barrier trail 13
药品收纳盒|分药盒 分格回能 mend healHit spinDrain 13
瓶塞|软木塞 弹塞制动 bounce brake 9
挂钩|粘钩 钩住支点 leash anchor cleanse 10
夹链袋|自封袋 拉封护层 silenceHit guard 9
托盘|餐托盘 托盘反弹 center bounce 10
垃圾铲|铁簸箕 铲走障碍 cut push 10
水瓢 舀水牵回 pull tide trail 10
胶皮手套|橡胶手套 橡胶回翻 cushion reverse 9
清洁喷壶|喷雾瓶 雾化减速 gust slow tide 9
鸟笼|笼子 笼门禁闭 leash jam cleanse 10
#露营与户外
睡垫|防潮垫 隔潮休息 cushion regen center 13
野餐垫|野餐布 野餐补给 center healHit 11
露营灯|营地灯 营地照明 center flare mend 13
头灯|头戴灯 照路乘风 lock gust trail 10
荧光棒|夜光棒 夜光路径 trail flare 11
背包罩|防雨罩 雨幕护包 barrier tide tailwind 10
露营椅|折叠椅 折叠回防 recall guard 9
折叠桌 展开营台 recall center shell 11
天幕|遮阳篷 遮风天幕 barrier gust center 11
吊床 摇摆休整 tide regen gust 11
地钉|帐篷钉 地钉设防 mine anchor gust 11
防风绳 绷绳挡风 leash gust center 11
登山绳|攀岩绳 绝壁救援 leash rescue gust 12
冰镐|登山镐 冰面破甲 cut frost trail 12
雪杖 雪杖撑跳 frost bounce 9
滑雪镜|雪镜 雪光反照 frost mirror 10
护腿|护胫 护胫稳步 anchor armor tailwind 10
水袋|饮水袋 行走补水 mend tailwind center 11
军用水壶|行军水壶 稳步饮水 healHit anchor gust 11
折叠水桶 水桶回折 recall tide 8
便携炉|卡式炉|露营炉 营火暖圈 burn center 11
木炭|炭块 余炭陷阱 mine burn tailwind 13
柴火|木柴 柴火添势 recall burn crescendo 13
篝火|营火 篝火迸发 burn flare tailwind 13
火柴|火柴盒 擦燃跃击 burn leap tailwind 11
防风打火机|点火枪 焰枪前冲 burn dash center 12
烧烤炉|烧烤架 炭网热带 trail burn gust 12
烤签 串签穿甲 cut sting mend 13
烤肉夹子|烧烤夹 炙热钳夹 leash burn center 13
便携餐具|户外餐具 行囊备餐 mend shell trail 12
保温箱|冷藏箱 冷藏装甲 frost shell gust 10
冰包|冰袋包 冰凉缓释 frost mend center 11
折叠刀具|瑞士军刀 多刃切换 cut swap 10
求生哨|哨子|口哨 哨响救援 echo rescue trail 14
望远镜支架|观测架 定点瞭望 center lock gust 10
对讲机天线|天线 信号寻迹 echo lock mend 12
防水相机 潜水快闪 tide blink tailwind 9
救生衣|救生背心 浮力续命 tide rescue gust 11
脚蹼|蛙鞋 蹼足推进 tide sprint trail 10
呼吸管 水面换气 tailwind regen gust 11
潜水服 深水降压 cushion tide gust 10
浮漂|鱼漂 浮标反弹 tide bounce trail 11
鱼钩|钓钩 倒刺回钩 leash sting mend 12
鱼线|钓鱼线 丝线追踪 leash lock gust 10
鱼饵|钓饵 诱饵引流 mine pull 10
渔网|鱼网|抄网 收网捕捉 vine leash gust 10
鱼篓|鱼护 鱼篓困阵 vine shell mend 11
皮筏|充气艇 气筏渡浪 recall tide cushion 10
冲浪服 浪里加速 tide tailwind center 10
沙滩伞 沙岸避风 gust barrier mend 11
#街区与公共场所
公园|城市公园 草坪疗养 center regen mine 14
游乐园|游乐场|主题乐园 旋转乐园 recall orbit bounce 12
动物园 兽群围追 vine lock mend 10
植物园 温室滋养 vine mend mine 12
水族馆|海洋馆 水幕环游 tide orbit center 12
电影院银幕|大屏幕 银幕反光 mirror flare center 14
剧院|剧场 舞台回声 echo slide 10
音乐厅 环厅和鸣 echo orbit mend 14
美术馆 画廊净影 mirror cleanse mine 13
展览馆|会展中心 展馆穹顶 center barrier tailwind 11
邮局 邮路折返 recall tailwind mend 10
银行|银行大楼 金库扣能 armor drain 11
警察局|派出所 巡警追缉 recall lock silenceHit 9
消防站|消防局 紧急水压 tide push mine 11
药店|药房 药房净愈 mend cleanse tailwind 10
书店|书局 翻书静养 recall regen tailwind 11
咖啡店|咖啡馆 醒神疾行 crescendo sprint center 12
奶茶店 珍珠补给 healHit mend mine 14
面包店|烘焙店 面包保温 burn cushion mine 14
水果店 果篮补能 mine healHit 12
理发店|美发店 剪发轻行 cut tailwind 10
花店|鲜花店 花香牵绊 gust vine tailwind 9
菜市场|集市|市场 赶集换能 swap drain center 12
商店|小卖部 零钱补给 recall swap charge 11
夜市 灯火长街 recall flare trail 12
公厕|公共厕所 流水净场 tide cleanse tailwind 9
地铁站|地铁入口 地下换线 blink gravity 9
收费站 停车缴费 brake drain mine 13
服务区|高速服务区 路途补能 center charge tailwind 12
充电站|电动汽车充电站 驻车充能 mend gear 10
加气站|燃气站 压气喷发 mine gust 10
公交总站|汽车站 总站折返 recall dash 8
修车店|汽车维修店 换挡维修 recall mend gear 11
洗车店|洗车房 水幕除尘 tide purge center 10
仓储中心|物流中心 分拣换位 leash swap 9
操场|运动场地 绕圈提速 crescendo tailwind mend 12
篮球场 主场篮板 center bounce mend 12
足球场 球场压迫 center lock mine 12
网球场 底线截击 bounce mirror tailwind 12
溜冰场|滑冰场 冰面滑移 frost slide tailwind 9
健身房|健身中心 循环增力 crescendo strike 11
教室|课堂 课堂禁声 recall center silenceHit 10
实验室|实验室设备 试剂置换 mine swap 10
宿舍|宿舍楼 安稳休眠 mend anchor mine 12
食堂|餐厅食堂 排队加餐 center healHit tailwind 12
幼儿园 童心庇护 cushion barrier tailwind 11
办公室 专注加班 crescendo anchor 10
会议室 静音会议 echo jam 10
客厅 客厅防线 recall center guard 11
阳台|露台 高台来风 tailwind gust center 10
#建筑细节与交通设施
屋顶|房顶|屋面 屋檐避风 barrier gust mirror 12
屋瓦|瓦片|瓦 瓦面反光 shell mirror cushion 13
烟囱帽|通风帽 排风除障 gust purge leash 10
天花板|吊顶 顶棚弹开 armor rebound leash 11
墙壁|墙面|墙 坚壁不移 armor anchor mirror 12
地板|木地板 地面偏移 center slide 9
墙角|墙角落 角落拦截 anchor stunHit leash 11
柱子|立柱|石柱 中柱稳固 center armor mirror 13
横梁|房梁 梁柱牵制 leash guard rebound 11
拱门|门洞 拱门穿梭 orbit dash 10
门把手|门柄 反手关门 leash reverse 9
门铃 门铃打断 echo jam leash 12
门牌|门牌号 门牌定位 lock center anchor 10
门垫|脚垫 门口卸速 cushion slow 9
门帘|珠帘 垂帘迷影 leash slide anchor 10
纱窗|纱门 纱网防风 gust barrier rebound 10
百叶窗|百叶窗帘 叶片折风 mirror gust cushion 12
窗台 窗边借风 anchor tailwind center 10
窗框|窗棂 框架固定 center shell mirror 13
玻璃门 镜门截停 mirror brake rebound 11
镜面墙|玻璃幕墙 幕墙反震 mirror armor cushion 13
栏杆扶手|楼梯扶手 扶手滑行 leash tailwind center 11
楼道|走廊 廊道回冲 echo dash center 12
楼梯间 阶梯跃返 recall leap 8
地下室|地下车库 地下隐遁 blink slide cushion 10
立交桥|高架桥|高架路 立交换挡 swap gear 9
盘山公路|山路 盘山提速 orbit gear mirror 14
环岛|环形交叉路口 环岛绕行 center orbit anchor 12
交通岛|安全岛 岛心自救 center rescue 11
公路护栏|防撞栏 护栏回弹 cushion bounce mirror 13
水马|隔离水马 水障缓冲 cushion tide mirror 12
路桩|防撞柱|石墩 路桩反击 anchor bounce leash 11
隔离带|警戒线 警戒地带 trail vine leash 11
反光锥|警示锥 反光截停 mirror stunHit 11
停车位|车位 定点泊车 center brake 9
停车计时器|咪表 超时扣费 mine drain 12
停车牌|停车场标志 临停禁行 brake jam leash 10
凸面镜|道路反光镜 盲区捕捉 mirror lock 10
路面标线|车道线 沿线追击 trail lock leash 11
隔音墙|声屏障 隔障回声 echo guard center 13
火车车厢|车厢 车厢连挂 leash gear 10
站台门|屏蔽门 合门封停 silenceHit brake anchor 9
轨枕|铁轨枕木 轨下缓震 cushion anchor center 11
道岔|铁路道岔 岔道折返 swap reverse cushion 10
车轮毂|轮毂 轮毂旋转 orbit rapid leash 12
机翼|飞机机翼 机翼滑翔 tailwind leap anchor 9
飞机跑道|跑道 跑道疾冲 trail sprint anchor 10
航标|浮标 航道引导 tide lock anchor 9
防波堤|海堤 迎潮挡浪 tide guard cushion 11
栈桥|栈道 临水回廊 recall tide leash 10
#田园与园艺
花盆|盆栽盆 盆壁挡击 shell absorb 11
花架 花架缠枝 center vine trail 11
花洒壶|浇花壶|洒水壶 浇水生长 tide mend thorn 11
喷壶|喷水壶|园艺喷壶 喷雾拂风 tide gust trail 10
园艺剪|修枝剪 修枝连剪 cut double mend 14
铲土器|园艺铲 松土破根 cut vine 10
耙子|钉耙 齿耙回拉 sting pull vine 10
镰刀 月镰回割 cut orbit vine 13
割草机 割草清道 trail purge leash 11
绿篱机|修剪机 丛刃连动 crescendo sting mend 13
水车 水轮连转 tide rapid 8
稻草人 田心迷阵 slide center gust 10
稻草|干草|草垛 干草避风 cushion gust vine 10
水井|井|古井 井底回涌 gravity mend 10
水渠|灌溉渠 引水成渠 trail tide thorn 11
水稻|稻穗|稻谷 稻穗归仓 healHit mend vine 12
大麦|麦秆 麦芒随风 tailwind gust trail 10
高粱 高穗挺刺 sting anchor vine 10
谷子|小米粒|粟 谷粒迸发 mine healHit gust 13
玉米秆|玉米植株 玉秆束缚 leash anchor trail 11
棉花植株|棉花树 棉铃滋养 cushion regen vine 12
茶树|茶园 嫩叶净化 mend cleanse vine 10
咖啡树|咖啡果 咖果增能 crescendo healHit mend 14
葡萄藤|葡萄架 葡藤汲取 leash lifesteal 11
香蕉树|芭蕉树 芭蕉扇风 gust cushion trail 11
苹果树 落果定身 mine stunHit mend 13
橘子树|橙子树 橙果炸开 mine flare 12
柿子树 软柿坠落 mine regen 12
梨树|梨花 梨花洁风 gust cleanse thorn 10
荷塘|莲池 莲叶遮护 vine barrier thorn 11
仙人掌花|昙花 昙花一闪 flare blink 10
山茶花|茶花 茶花庇佑 mend barrier vine 11
风信子 风信回响 echo gust thorn 12
栀子花 栀香净风 cleanse gust vine 9
杜鹃花|映山红 山花喷薄 flare gust vine 11
水仙花 临水照影 tide swap thorn 10
雏菊|小雏菊 雏菊花环 orbit healHit trail 14
海棠花|海棠 海棠春归 recall regen trail 12
丁香花|丁香 丁香心结 silenceHit leash trail 11
金银花 双花清凉 frost mend vine 10
绣球花|绣球 花球护环 orbit shell gust 12
花束|鲜花束 花束祝愿 barrier mend thorn 12
百日草|百日菊 百日长青 rescue tailwind gust 11
四叶草|三叶草|幸运草 幸运复原 rescue cleanse thorn 12
蕨类植物|蕨菜|蕨类 蕨芽卷曲 leash rapid trail 11
银杉|冷杉 雪岭直立 frost anchor 8
红杉|水杉 红杉成阵 center armor vine 11
仙人指|蟹爪兰 蟹爪勾连 leash sting vine 11
苜蓿 牧草绵长 mend tailwind gust 10
橡果|橡子 果帽弹开 shell bounce 10
#鸟兽鱼虫
哈士奇|二哈 雪原暴走 slide sprint trail 10
柴犬|柴犬幼犬 柴尾回闪 mirror escape 10
金毛犬|金毛寻回犬|金毛 叼球回能 recall healHit 10
边境牧羊犬|边牧 牧群驱赶 recall lock leash 10
拉布拉多|拉布拉多犬 寻回突进 recall dash boost 9
柯基|柯基犬 短腿弹跃 leap bounce crescendo 12
贵宾犬|泰迪犬 卷毛旋舞 orbit rapid trail 12
萨摩耶|萨摩耶犬 雪白绒盾 frost barrier cushion 11
德国牧羊犬|德牧|牧羊犬 巡逻守卫 armor lock boost 10
斗牛犬|法斗|法国斗牛犬 低头猛撞 armor strike boost 11
布偶猫 软爪护命 cushion rescue 11
橘猫 饱腹懒眠 recall mend anchor 10
狸花猫 斑影疾走 trail escape 9
英国短毛猫|英短 圆脸护甲 shell armor trail 12
暹罗猫 双色变位 swap lock escape 9
奶牛猫 黑白急转 recall reverse sprint 9
波斯猫 绒尾庇护 barrier mend escape 11
无毛猫|斯芬克斯猫 光滑脱身 cut escape 10
缅因猫 长尾风缠 gust leash trail 11
黑猫 夜影消失 blink slide boost 9
驯鹿 雪地拉橇 frost dash crescendo 11
麋鹿 交角钩刺 leash thorn escape 11
驼鹿 巨角反顶 armor rebound crescendo 12
牦牛 高原御寒 recall frost armor 10
野牛 荒原冲撞 gear anchor trail 11
袋鼠幼崽|小袋鼠 育袋跳脱 cushion leap boost 10
羊驼|草泥马 吐沫击退 push sap crescendo 12
考拉玩偶|树熊玩偶 抱树不动 cushion anchor trail 11
熊猫玩偶|熊猫公仔 滚滚绒球 cushion rapid escape 10
狐狸玩偶|狐狸公仔 狐尾藏形 recall slide leap 9
海狸|河狸 筑坝截流 tide anchor boost 9
负鼠 装死脱险 brake rescue 10
狐猴|环尾狐猴 环尾飞跃 recall orbit leap 11
犰狳 卷甲滚动 shell rapid trail 11
迅猛龙|伶盗龙 疾爪锁猎 sprint lock trail 10
犀鸟|巨嘴鸟 巨喙推击 sting push 9
白头鹰|白头海雕 长空猎踪 tailwind lock boost 9
乌鸡|黑鸡 夜羽扰声 gust jam escape 9
孔雀鱼 彩尾迷游 tide slide crescendo 11
鲟鱼 骨鳞激浪 tide sting boost 10
带鱼 银带割浪 tide cut trail 12
比目鱼 贴底游离 escape tide crescendo 11
金枪鱼 蓝海直冲 sprint dash trail 10
三文鱼|鲑鱼 逆流归途 recall tide crescendo 11
鲈鱼 跃水捕食 tide leap crescendo 11
鲍鱼 吸岩固守 recall gravity anchor 10
蛤蜊|花甲|蛤蜊壳 闭壳化击 recall shell absorb 12
寄居蟹 换壳搬家 swap shell 9
招潮蟹 巨钳拍浪 tide push crescendo 11
海蛇 海浪蛇缠 leash tide crescendo 12
#玩具与游戏
玩具|玩具模型 玩趣折返 recall bounce 9
毛绒熊|泰迪熊|玩具熊 熊抱回能 recall cushion healHit 12
毛绒兔|兔子玩偶 绒耳轻跃 cushion leap mine 12
洋娃娃|娃娃|布娃娃 娃娃幻影 mirror slide crescendo 13
不倒翁 摇摆不倒 rescue bounce cushion 13
发条玩具|发条 上弦提速 crescendo rapid bounce 12
变形玩具|变形机器人 变形装甲 swap armor mine 12
遥控车|遥控汽车 遥控追击 gear lock mirror 12
火车模型|玩具火车 车钩提速 leash gear mirror 13
玩具飞机|飞机玩具 玩具滑翔 gust leap mine 11
玩具船|模型船 小船返航 recall tide mine 11
机器人玩具|玩具机器人 机械指令 echo lock bounce 12
恐龙玩具|恐龙模型 恐龙震吼 pulse push echo 13
橡皮鸭|小黄鸭|玩具鸭 鸭蹼弹波 recall tide bounce 10
泡泡枪|吹泡泡机 泡泡雷区 mine tide mirror 13
水枪|玩具水枪 水柱冲锋 tide push trail 10
飞镖|飞镖箭 破风锁镖 recall cut lock 11
飞镖盘|靶子|箭靶 靶心反射 center mirror 11
沙包|丢沙包 沙袋重拍 cushion strike mirror 13
踢毽子|毽子 彩羽连跳 crescendo leap 10
跳跳球|羊角球 弹跳飞跃 bounce leap mine 12
摇摇马|木马 摇摆木马 reverse bounce 9
竹蜻蜓 竹翼升空 rapid gust bounce 10
弹弓 拉弦飞石 pull sting bounce 11
弹簧玩具|彩虹圈 彩环蹦跳 orbit bounce reverse 12
气垫|充气垫 气垫腾跃 cushion bounce mine 13
泡沫板|泡沫块 轻泡漫游 cushion tailwind mirror 12
肥皂泡棒|泡泡棒 泡影伏击 gust mine bounce 12
指偶|手偶 牵偶换位 swap leash mine 12
提线木偶|木偶 反向操线 leash reverse crescendo 12
多米诺骨牌|骨牌 连锁倒塌 crescendo stunHit 11
跳棋 跳子换位 leap swap bounce 10
飞行棋 起飞返航 recall leap crescendo 11
军棋 军令封阵 center silenceHit bounce 11
五子棋 五连设伏 mine center 11
国际象棋|西洋棋 王车易位 swap blink 8
棋钟|对弈钟 读秒急停 echo brake 10
围棋盘 围地布网 recall center vine 10
骰盅|色盅 摇盅迷阵 echo slide mirror 13
筹码 筹码交换 drain swap mirror 13
卡牌|游戏卡牌 切牌换位 cut swap mine 13
桌游|桌游盒 开盒伏击 shell mine mirror 14
游戏卡带|游戏卡 存档续能 recall charge crescendo 13
游戏光盘 光盘疾转 orbit rapid crescendo 13
街机|街机游戏机 连招加分 crescendo double mine 15
扭蛋|扭蛋机 开壳换轨 recall mine swap 11
抓娃娃机|夹娃娃机 机械抓取 leash pull bounce 11
弹珠机 弹珠连弹 bounce crescendo 11
积木城堡|积木屋 拼块壁垒 armor shell bounce 12
拼图板|拼板 拼片重组 cleanse swap mine 11
#行星之外与奇观
星系|星团 群星汇聚 orbit gravity mine 14
星座|星座图 星图定位 orbit lock trail 12
太阳系 行星公转 orbit center mine 14
双星|双星系统 双星连击 orbit double 12
红巨星 赤星膨胀 flare burn mine 15
白矮星 致密冷核 armor frost mine 12
中子星 重力夺旋 gravity spinDrain flare 13
脉冲星 脉冲回响 echo pulse trail 14
超新星|超新星爆发 超新震爆 flare pulse trail 14
太空|宇宙|外太空 虚空跃迁 blink gravity center 11
新月|残月 弧月归环 recall orbit 10
月光 银光月幕 frost barrier flare 12
日晕|光晕 日晕爆闪 orbit flare center 14
晚霞|朝霞|彩霞 霞光织路 trail gust center 11
黎明|日出 破晓回春 flare mend trail 13
曙光|晨光 晨光净风 tailwind cleanse mine 11
暮色|黄昏 暮色渐弱 slide sap center 11
夜空|星夜 暗夜星轨 slide orbit center 12
彩云|火烧云 烧云热风 burn gust orbit 13
积雨云|雷暴云 雷雨伏击 mine pulse 12
雾凇|树挂 冰花反刺 frost thorn 9
雪堆|积雪堆 积雪缓冲 cushion frost trail 11
雪球|小雪球 冰球回弹 frost bounce mine 12
雪人|雪雕 冰雪守卫 frost armor flare 12
雪地|冰面 冰原滑痕 trail frost 9
冰洞|冰窟 寒窟瞬移 frost blink center 10
冰湖|冰封湖面 湖底寒潮 frost tide 8
冰晶|冰花 冰棱折光 frost mirror mine 13
雨幕 风雨交织 tide gust mirror 11
水花|浪沫 飞溅弹开 tide bounce gust 10
喷泉水柱|水柱 水柱震荡 tide pulse center 12
蒸汽|水蒸气 蒸雾升腾 burn gust gravity 12
水汽|薄雾 薄雾掠行 slide tailwind mine 11
瀑布水潭|深潭 幽潭汲取 gravity drain flare 14
河滩|浅滩 浅水迟滞 slow tide mine 11
河谷|河道 曲流寻踪 tide lock trail 10
三角洲 河口淤积 tide center trail 11
潮汐|潮水 涨落回流 recall tide mirror 11
海湾 湾流庇护 tide barrier mine 12
海沟|深渊 深沟拖拽 gravity leash center 12
火山岩|玄武岩 熔岩覆甲 burn armor center 13
火山灰|灰烬 余烬漫天 burn slide center 12
沙尘|尘土 尘土飞扬 gust purge orbit 11
漏斗云|风暴眼 气旋汇流 gravity gust center 11
闪电球|球状闪电 球雷炸响 mine shock 12
棱镜|三棱镜 棱光环射 mirror orbit center 14
激光|激光束 脉冲切线 cut flare 12
霓虹灯|霓虹灯牌 霓虹尾迹 trail flare mine 14
信号弹|照明弹 标记引爆 mine lock focus 12
篝火余烬|余烬 残火延烧 trail burn orbit 14
`;
export const teamRecords = `
#应急与救援
救援直升机|救援飞机 空降驰援 aid gust 11
消防栓箱|消火栓箱 消防水墙 fortify tide 10
消防水带|消防水管 水带冲洗 teamCleanse leash 10
消防斧头|破拆斧 破障前锋 rally cut 11
防火毯 隔焰屏障 fortify burn 12
灭火弹 熄火净域 teamCleanse mine 12
灭火器箱 安全封箱 teamCleanse shell 10
应急灯|应急照明灯 应急复明 refresh flare 12
安全出口标志|疏散标志 紧急疏散 teamHaste escape 10
防火门 隔火钢门 fortify armor 10
救生筏|充气救生筏 同舟共济 aid tide 11
救生索|救生绳 绳索接力 relay leash 10
救生浮板|浮板 浮板接应 aid bounce 11
救生舱|逃生舱 脱险跳舱 escort blink 11
救援车|抢险车 畅通救援 teamHaste gear 10
消防云梯车|云梯车 云梯护送 escort tailwind 11
急救毯|保温毯 紧急保温 supply mend 13
救护担架床|急救推床 争分夺秒 aid sprint 11
氧气面罩 换气净化 teamCleanse tailwind 10
呼吸机 循环供氧 supply gust 11
除颤器|自动体外除颤器 电脉急救 aid pulse 11
医疗推车|护理车 跟队护理 supply bounce 11
医疗帐篷|救护站 临时救护站 supply center 11
安全气囊 膨胀护垫 fortify cushion 10
避雷针 引雷反击 teamThorns sting 10
#赛场与助威
啦啦球|助威花球 花球队列 rally orbit 11
队旗|战旗|旗帜 迎旗冲阵 rally sprint 11
彩旗|三角旗 顺风扬旗 teamHaste gust 10
接力棒 交棒冲刺 relay sprint pass 12
起跑器 起跑信号 teamHaste brake 10
起跑线 白线领跑 teamHaste trail 10
终点线|终点带 冲线再启 refresh trail 10
秒表|计秒器 秒针回拨 refresh rewind 10
计分板|记分牌 记分追击 refresh lock 10
裁判服|裁判衣 吹停整顿 teamCleanse brake 10
黄牌 黄牌警告 teamCleanse silenceHit 10
红牌 禁赛还击 teamThorns jam 10
队长袖标|队长臂章 队长掩护 escort guard 11
运动水壶|运动水瓶 水站加餐 supply charge 11
能量棒|蛋白棒 蛋白补给 supply healHit 13
运动毛巾|吸汗巾 汗水清零 teamCleanse cleanse 10
护胸|护胸甲 胸前双盾 fortify shell 10
护齿|牙托 咬紧反打 teamThorns cushion 10
拳击沙袋|拳靶 反震拳靶 teamThorns stunHit 10
拳击台|擂台 擂台号令 rally center 11
单杠|引体向上杆 吊杠连携 relay double 10
双杠 双杠弹跳 relay bounce 10
鞍马 鞍马回旋 relay orbit 10
跳箱 撑箱腾跃 teamHaste leap 10
蹦床 弹床共振 relay echo 10
#球场与冰雪
手球 掌心推射 rally push pass 13
水球 水上接应 relay tide pass 12
曲棍球|曲棍球球杆 横杆击球 rally bounce 11
冰球|冰球饼 冰上合击 rally frost pass 13
冰球杆 冰面传球 relay frost pass 12
冰壶 冰道护送 escort frost 11
冰壶刷 清冰开道 teamCleanse frost 10
冰球头盔 冰场钢盔 fortify frost 10
冰球护具 寒甲反震 teamThorns frost 10
滑雪服 并肩滑雪 teamHaste frost 10
雪橇|雪橇车 雪橇接送 relay tailwind 10
缆索|滑索 滑索疾行 teamHaste leash 10
雪地摩托 雪道换挡 teamHaste gear boost 12
登山头盔 落石遮护 fortify sting 10
攀岩墙|岩壁攀爬板 攀岩借力 teamThorns anchor 10
攀岩鞋 踩点提速 teamHaste tailwind 10
安全吊带|登山安全带 高空搭救 escort leash 11
滑翔伞 高空伴飞 escort gust 11
救生浮球 浮球缓冲 aid cushion 11
橡皮艇|充气船 气舱防撞 fortify bounce 10
船舷|船舶护舷 舷边护航 escort tide 11
潜水气瓶 深潜换气 supply tailwind 11
浮力背心|浮力衣 浮力补给 supply tide 11
沙滩排球 托球借风 relay gust 10
沙滩椅|躺椅 沙岸休息 aid mend 13
#音乐会与庆典
指挥棒|乐队指挥棒 齐奏指令 rally echo 11
指挥台|指挥席 指挥回拍 refresh center 10
节拍灯 同步律动 refresh pulse 10
调音台|混音台 换轨合声 refresh swap 10
扩音器|手持喇叭|大喇叭 全队扩音 rally pulse 11
耳返|监听耳机 耳返校准 refresh silenceHit 10
话筒架|麦克风支架 定麦守场 escort echo 11
麦克风防喷罩|防喷罩 气流防罩 fortify gust 10
音箱支架 低音返震 teamThorns echo 10
功放|功率放大器 功率全开 rally flare 13
舞台灯|聚光灯 聚光集火 rally lock 11
激光灯|镭射灯 光束领航 teamHaste flare 12
旋转灯球|迪斯科球 舞池旋步 teamHaste orbit 10
烟雾机 烟幕脱困 teamCleanse slide 10
泡泡机 泡影光环 fortify orbit 10
礼花筒|彩带炮 礼花齐射 rally mine 13
气球拱门|气球门 庆典拱盾 fortify barrier 12
彩带|拉花 彩带接力 relay trail 10
花环|头戴花环 花冠回春 aid orbit 11
花篮 花篮馈赠 supply vine 11
生日蜡烛 烛光许诺 aid burn 13
派对帽|生日帽 派对升温 refresh orbit 10
红包|压岁钱红包 红包分润 supply drain 11
礼物盒|礼品盒 拆箱补给 supply mine 13
彩灯串|灯串 串灯联动 relay flare 12
#出行与物流
邮车|邮政车 邮路补给 supply gear 11
快递车|快递三轮车 同城接力 relay gear 10
运钞车 金库车阵 fortify gear 10
押运车 押运铁卫 escort armor 11
集装箱 装箱固守 fortify center 10
货架|仓储货架 分层供货 supply shell 11
托盘车|液压叉车 货盘托举 escort bounce 11
传送带|输送带 流水接驳 relay boost pass 12
物流箱|周转箱 库箱调拨 supply armor 11
打包带|捆扎带 捆包连线 relay vine 10
快递单|运单 订单追踪 refresh lock rapid 12
邮包|包裹 包裹投送 supply recall 11
气泡膜|泡沫包装膜 泡膜吸震 fortify cushion anchor 12
封箱机 封箱防线 fortify silenceHit 10
封箱器|胶带切割机 防拆反刃 teamThorns cut 10
物流无人机|配送无人机 空投到家 supply leap 11
运输直升机 直升补给 supply gust cleanse 13
消防船|消防艇 消防船队 teamCleanse tide 10
拖船|拖轮 拖轮接驳 relay gravity 10
护卫舰 舰队护航 escort orbit 11
驱逐舰 舰炮反击 teamThorns pulse 10
补给舰|补给船 海上输送 supply tide cleanse 13
破冰锥|冰锥工具 除冰开路 teamCleanse cut 10
铁路信号灯 信号放行 refresh gear 10
道口栏杆|拦车杆 道口拦截 fortify brake 10
#通信与能源
通信卫星|通讯卫星 通联星轨 refresh orbit lock 12
卫星天线|卫星锅 远距接收 refresh gravity 10
收发器|无线电台 跨区电讯 refresh echo 10
信号放大器|信号增强器 增幅同步 refresh boost 10
交换机|网络交换机 数据交换 refresh swap lock 12
光纤|光纤线 光速链路 teamHaste trail boost 12
网卡|无线网卡 无线漫游 teamHaste blink 10
调制解调器|光猫 重拨连接 refresh recall 10
对讲耳机 抗扰声道 teamCleanse echo 10
无线充电宝 无线供电 supply flare 13
充电柜|电池充电柜 电柜分流 supply charge cleanse 13
充电枪|汽车充电枪 插枪接力 relay healHit 12
蓄电站|储能电站 储能阵地 supply center cleanse 13
太阳能路灯 日能回馈 aid flare 13
太阳能热水器 暖阳循环 aid burn cleanse 15
风力发电场|风电场 风场再启 refresh gust 10
水力发电站|水电站 水轮并网 refresh tide 10
核电站|核电厂 聚能供火 rally burn 13
高压电塔|输电塔 高压反制 teamThorns shock 10
绝缘子 隔电净盾 fortify purge 10
电闸|断路器 拉闸复位 teamCleanse brake cleanse 12
保险丝|熔断器 熔丝代偿 escort burn 13
电容|电容器 充放节拍 refresh charge 10
继电器 继电共振 relay pulse 10
变电站 电网回击 teamThorns flare 12
#庭院与邻里
蜂巢|蜂窝 蜂群反刺 teamThorns sting thorn 12
蜂箱|养蜂箱 蜜仓共享 supply sting 11
鸟巢|鸟窝 巢中休养 aid shell 11
鸟屋|鸟舍 归巢掩护 escort barrier 13
鸟食器|喂鸟器 环形投喂 supply orbit 11
猫窝|宠物窝 窝里充能 aid cushion cleanse 13
猫爬架 攀架跳跃 teamHaste leap boost 12
猫抓板 抓痕还击 teamThorns sap 10
逗猫棒 猫步接棒 relay lock 10
猫粮|猫食 喵粮分享 supply regen 11
狗粮|犬粮 追逐加餐 supply sprint 11
狗窝|犬舍 犬舍守卫 escort shell 11
狗绳|牵引绳|遛狗绳 随行牵护 escort leash anchor 13
宠物项圈 项圈结界 fortify leash 10
宠物碗|猫碗|狗碗 满碗共享 aid healHit 13
鱼缸|水族箱 水箱御浪 fortify tide anchor 12
鱼食|鱼饲料 投喂浮粒 supply bounce cleanse 13
增氧泵|气泵 气泡增氧 teamCleanse gust 10
喷灌器|洒水器 转盘喷灌 teamCleanse orbit 10
园艺水管 清泉引流 aid leash 11
雨水桶|储水桶 雨水储存 supply cushion 11
遮阳棚|遮雨棚 凉棚共护 fortify tailwind 10
遮阳网 绿网成荫 fortify vine 10
防盗网 网格反制 teamThorns vine 10
庭院灯|草坪灯 庭院暖光 aid center 11
#烹饪与分享
餐车|餐饮推车 移动餐台 supply gear cleanse 13
外卖箱|外卖保温箱 趁热分餐 supply burn 13
外卖袋|打包袋 轻装送餐 supply tailwind cleanse 13
便当|盒饭|快餐盒饭 午间便当 aid mend cleanse 15
野餐篮 草坪分食 supply vine cleanse 13
水果篮 鲜果接力 supply healHit cleanse 15
生日蛋糕刀|蛋糕刀 切糕分享 relay cut 10
蛋糕架 转盘甜品 supply orbit cleanse 13
奶油枪|奶油喷枪 奶油云团 aid gust cleanse 13
果盘|水果拼盘 拼盘回转 aid orbit cleanse 13
火锅漏勺 锅底除沫 teamCleanse spinDrain 10
公筷 双筷传菜 relay sting 10
公勺|分餐勺 汤勺传递 relay tide bounce 12
餐巾|餐巾布 擦手净身 teamCleanse cleanse gust 12
餐巾环 餐环护卫 fortify orbit anchor 12
纸吸管 细管净流 teamCleanse leash cleanse 12
饮料机|自动饮料机 饮料续杯 supply charge mend 13
饮水桶|桶装水 大桶分水 aid tide cleanse 13
茶壶盖 茶盖封护 fortify shell anchor 12
公道杯 分茶匀露 aid swap 11
茶漏|滤茶器 滤茶清心 teamCleanse purge 10
咖啡壶|手冲壶 早咖唤醒 teamHaste burn 12
咖啡研磨机|磨豆机 研豆蓄转 refresh spinDrain 10
保温餐桶 热餐封存 supply barrier 13
便携冰箱|车载冰箱 冰镇分享 supply frost 11
#联结与修补
创可贴盒|创口贴盒 伤口封护 aid barrier 13
医用胶布|透气胶带 贴合修护 aid vine 11
弹力绷带|运动绷带 弹性包扎 aid bounce cleanse 13
三角巾|急救三角巾 三角承托 escort cushion 11
冰敷贴|冷敷贴 低温修补 aid frost 11
暖手宝|电暖宝 掌心供暖 aid burn guard 15
暖风机|热风机 暖风助跑 teamHaste gust boost 12
护踝|脚踝护具 踝部支撑 escort bounce anchor 13
护掌|掌垫 掌心反拨 teamThorns mirror 10
防滑垫|止滑垫 防滑站稳 fortify stunHit 10
补胎片 胎面回弹 relay bounce tailwind 12
打气筒|自行车气筒 充气起跳 teamHaste bounce 10
千斤顶 液压托起 escort sprint 11
拖车绳|拖车带 拖带接力 relay leash bounce 12
跨接线|搭电线 搭电救急 relay rescue 12
电工包 带电快修 refresh sting 10
急停按钮|紧急停止按钮 紧停排障 teamCleanse stunHit 10
安全卡扣|插扣 卡扣固守 fortify silenceHit anchor 12
工字钢|钢梁 钢梁支护 fortify armor anchor 12
脚手架 架设掩体 escort anchor 11
防撞垫|缓冲垫 侧撞减震 fortify cushion tailwind 12
救援气垫 充气救险 escort cushion anchor 13
安全网|防坠网 织网托底 escort vine 11
缝纫线|棉线 穿线修复 relay mend 12
毛衣针|编织针 编织修复 aid sting 11
#自然与群落
大雁|雁群 雁阵破风 teamHaste tailwind boost 12
信鸽 信鸽归航 relay recall 10
蜂王|蜂后 蜂后指令 rally sting 11
工蜂 采蜜归队 supply tailwind regen 13
蚁后 巢心号令 rally center boost 13
工蚁 协作搬运 relay armor 10
兵蚁 守巢反扑 teamThorns armor 10
蚁巢|蚂蚁窝 地穴屏障 fortify vine anchor 12
狼群 狼群合击 rally lock boost 13
象群 象阵护幼 escort gravity 11
鱼群 鱼群回游 relay tide tailwind 12
海豚群 踏浪齐跃 teamHaste tide 10
候鸟群|鸟群 迁徙气流 teamHaste gust tailwind 12
竹筏|竹排 竹筏同渡 fortify tide cushion 12
松林 松针防线 fortify sting anchor 12
枫林 风叶回击 teamThorns tailwind 10
红树林 湿地护岸 escort tide anchor 13
雨林|热带雨林 雨林复苏 aid vine cleanse 13
草甸 草甸疗养 supply center regen 13
花海 群芳清露 teamCleanse vine 10
麦田|麦地 麦田收获 supply gust regen 13
果园 丰果分赠 supply mend cleanse 15
苗圃 幼苗共生 aid tailwind 11
珊瑚岛 礁岸反浪 teamThorns tide 10
北斗七星|北斗星 七星导航 refresh center lock 12
`;

export const expansionRecords = `
#手势与身体
拳头|握拳|拳头手势|拳击手势|紧握的拳头|拳|握紧拳头|握拳手势|fist 蓄势重拳 dash strike double 12
手掌|手|张开的手|五指张开|巴掌|手心|人手|手掌心|张开手掌|五指|手掌手势|手掌正面|palm|hand 排云掌 push rebound rally 14
剪刀手|比耶|胜利手势|耶手势|V字手势|耶|比耶手势|剪刀手手势|V手势|胜利手势V 双指交剪 cut double sprint 13
大拇指|拇指|点赞手势|竖起大拇指|点赞|大拇指手势|竖拇指|点赞的手 全队打气 rally charge 12
食指|指向手势 指哪打哪 lock sting focus 12
比心|比心手势|手指爱心|爱心手势|双手比心|单手比心|手势比心|手指比心|爱心手势比心 心心相印 aid barrier cleanse 14
握手|握手手势 握手接力 relay leash cleanse 13
合十|双手合十|祈祷手势 净心祈愿 teamCleanse center 11
鼓掌|拍手|双手击掌 掌声雷动 rally echo charge 16
击掌|高五 击掌传力 relay pulse pass 13
OK手势|好的手势|OK手型|OK|OK的手势 满环重置 orbit refresh brake 14
挥手|招手手势|招手|挥手手势 挥手来风 gust pull 9
手指|手指头 一指点穴 lock stunHit 9
小拇指|小指 拉钩约定 leash relay tailwind 12
无名指 同心指环 orbit fortify escape 14
中指 无声挑衅 jam gravity purge 13
手背 反手回击 mirror rebound lock 12
手腕 翻腕借力 reverse mirror 9
指关节 指节叩击 double pulse brake 12
指甲|手指甲 破甲划痕 cut trail 10
肘部|胳膊肘|手肘 贴身肘击 dash stunHit 9
手臂|胳膊 援手相助 aid pull 11
前臂 横臂拦截 guard push rebound 13
肩膀|肩部 铁肩靠山 anchor armor sprint 12
膝盖|膝关节 腾空膝撞 leap stunHit sprint 12
脚|脚掌|脚丫 无影飞踢 leap push teamThorns 12
脚趾|脚趾头 踮脚轻跃 leap tailwind armor 11
脚踝 脚踝重击 strike bounce guard 12
腿|大腿|小腿 扫堂腿 push stunHit 10
脚跟|脚后跟 回身踢 reverse rebound teamThorns 12
眼睛|眼|眼球|双眼 目光锁定 mirror escape focus 11
眼睫毛|睫毛 眨眼闪避 escape slide echo 12
眉毛 扬眉吐气 gust push purge 12
耳朵|耳 听声辨位 echo lock rally 14
鼻子|鼻 嗅觉锁定 lock tailwind mirror 11
嘴巴|嘴唇|嘴 祸从口出 echo jam lock 13
脸|人脸|面部|脸部|面孔 变脸迷踪 slide mirror escape 11
头发|发丝 发丝缠绕 vine leash cushion 13
牙齿|牙|牙齿模型 咬住不放 leash sting escape 12
舌头 卷舌回拉 leash pull echo 14
心脏|心脏模型 心跳重启 echo rescue mend 15
大脑|脑模型 思维回溯 rewind refresh rescue 15
头骨|骷髅头|颅骨 颅骨硬化 armor guard center 13
骨头|骨骼|骨骼模型 骨头格挡 guard charge pulse 14
脊柱|脊椎 中轴稳定 anchor center charge 13
肋骨 肋骨反击 teamThorns pulse rapid 12
假发 金蝉脱壳 escape purge 9
发辫|辫子 双辫回旋 double orbit cushion 14
脚印|足迹 步步留痕 trail sprint pulse 13
指纹|指印 纹路解锁 purge lock teamThorns 12
#兵器与护甲
剑|长剑|宝剑|剑模型 一剑破阵 cut dash 9
武士刀|日本刀 居合一闪 blink cut 10
太刀 月弧斩 leap cut sting 12
短剑 短剑破甲 cut rally dash 13
匕首|短匕 暗影背刺 escape sting 9
弯刀 弯刀穿刺 sting strike sprint 13
砍刀 砍刀穿刺 sting strike cleanse 13
大刀|关刀 大刀穿刺 sting rally double 14
双刀|双剑 左右开弓 double sting dash 12
佩剑|西洋剑 佩剑破甲 cut sprint 10
长矛|矛|长枪矛 长矛穿刺 sting gear 10
戟|方天画戟 戟反击 teamThorns boost 11
三叉戟 海神怒涛 tide sting stunHit 13
战斧|双刃斧 开山裂甲 strike cut push 13
战锤|大锤 撼地重锤 pulse stunHit 10
狼牙棒 狼牙棒穿刺 sting teamThorns armor 13
铁棍|长棍|木棍 铁棍装甲 armor pulse gear 13
双截棍 连环敲击 double crescendo anchor 13
双拐|拐棍武器 双拐换挡 gear boost sting 12
流星锤 铁索流星 orbit leash teamThorns 14
弓箭|弓|弓和箭 满弓追月 lock strike cut 12
弩|弩弓 弦响穿甲 cut sting lock 12
复合弓 复合弓重击 strike double leash 13
反曲弓 反曲弓回响 echo rally double 15
箭|箭矢|羽箭 箭牵引 leash orbit trail 14
箭筒|箭袋 箭筒环星 orbit trail blink 14
飞刀 飞刃追魂 lock cut trail 12
回旋镖|飞去来器 去而复返 recall sting 9
手里剑|飞镖星 手里剑破甲 cut lock double 12
飞斧 飞斧破甲 cut lock leash 12
盾牌|盾|圆盾 以盾还击 mirror guard barrier 13
防暴盾牌 防暴盾牌屏障 barrier fortify armor 14
盔甲|铠甲|战甲 铁壁不动 armor anchor barrier 12
锁子甲 锁子甲封印 jam shell anchor 12
胸甲 胸甲护壳 shell anchor thorn 12
护臂|臂甲 护臂屏障 barrier fortify guard 14
钢盔|军盔|战术头盔|军用钢盔 钢盔屏障 barrier thorn 10
骑士头盔 骑士头盔屏障 barrier armor mirror 13
防弹衣|防弹背心 弹道吸收 absorb armor 10
护心镜 镜返护心 mirror rescue 11
手枪|手枪模型 快枪点射 shock sprint 10
左轮手枪|左轮枪 转轮速射 rapid sting stunHit 12
步枪|步枪模型 步枪破甲 cut pulse lock 12
狙击枪|狙击步枪 一击锁定 lock stunHit rally 13
霰弹枪|散弹枪 近距轰击 pulse push shock 13
冲锋枪 冲锋枪爆发 flare lock bounce 12
机枪 机枪追踪 lock bounce stunHit 11
火炮|大炮 轰鸣震荡 echo pulse rally 15
炮弹 炮弹弹射 bounce stunHit 9
炸弹|炸弹模型 延时爆破 mine flare stunHit 15
#幻想与传说
龙|中国龙|神龙|龙形雕塑|龙形玩具|dragon 盘龙吐焰 orbit burn sprint 15
西方龙|巨龙|飞龙 焚风龙息 burn gust fortify 14
凤凰|火凤凰|凤|凤凰鸟|phoenix 浴火重生 rescue burn sprint 15
麒麟 麒麟震波 pulse sting rescue 14
独角兽 圣角赐福 aid sting rescue 15
飞马 飞翼顺风 teamHaste gust leap 11
九尾狐 狐影换形 swap slide flare 13
美人鱼|人鱼 潮声引路 tide echo gust 13
鲛人 鲛人侧风 gust orbit sprint 13
仙女|精灵 仙女联防 fortify orbit sprint 15
外星人|外星生物 失重实验 gravity swap 10
飞碟|不明飞行物 光束捕获 gravity pull leap 12
幽灵|鬼魂|幽灵玩偶 幽影穿行 blink slide silenceHit 12
吸血鬼 暗夜血契 lifesteal drain 11
狼人 月下狂奔 sprint lifesteal drain 14
僵尸|丧尸 不死执念 rescue slow 11
木乃伊 绷带束缚 vine slow recall 12
骷髅|骷髅模型 骷髅净场 teamCleanse recall 11
独眼巨人 独眼巨人换位 swap reverse silenceHit 12
小恶魔|恶魔 小恶魔逆转 reverse silenceHit 9
魔法棒|魔杖 星光点燃 flare orbit gravity 15
水晶球 预见未来 mirror recall 9
魔法书|魔导书 咏唱重置 refresh echo sting 15
巫师帽|魔法帽 巫师帽净化 cleanse rapid flare 13
魔法扫帚 魔法扫帚疾旋 rapid flare 10
魔法阵|法阵 封魔结界 vine jam fortify 14
传送门|传送阵 异次元交换 swap recall 9
宝箱|藏宝箱 藏宝陷阱 mine shell gravity 14
神灯|魔法灯 三愿同辉 supply orbit flare 16
皇冠权杖|权杖 皇冠权杖联防 fortify leash sting 14
青龙 苍龙卷云 gust orbit gravity 13
白虎 虎啸破军 echo cut 11
朱雀 赤羽焚径 burn trail armor 14
玄武 玄甲反刺 armor thorn teamCleanse 13
貔貅|貔貅摆件 貔貅装甲 armor thorn orbit 14
石狮子|石狮 石狮子定势 anchor thorn orbit 13
舞狮|狮头 舞狮环星 orbit dash gravity 13
舞龙|龙头道具 舞龙净场 teamCleanse dash 11
招财猫 招财入袋 pull drain sprint 14
不倒翁达摩|达摩摆件 不倒翁达摩换挡 gear pulse sting 13
笑佛|弥勒佛像 笑佛格挡 guard center bounce 12
佛像|佛雕 佛像补给 supply guard 11
天使|天使雕像 圣翼救援 aid rescue 12
圣杯 圣杯修复 mend center 10
双翼|翅膀 双翼侧风 gust bounce cleanse 11
龙蛋 龙蛋急救 aid cleanse 11
宝石|魔法宝石 宝石定势 anchor shell rescue 13
魔法药水|药水瓶 魔法药水潮涌 tide rescue guard 14
护身符|平安符 护身符屏障 barrier guard center 13
梦捕网|捕梦网 捕梦结界 vine silenceHit supply 14
#美妆与护肤
粉底液|粉底 无瑕底妆 barrier cushion mirror 13
遮瑕膏|遮瑕液 隐匿瑕疵 cleanse slide barrier 12
散粉|蜜粉 雾面柔焦 slide sap shell 12
定妆喷雾 定妆喷雾净场 teamCleanse cushion 11
隔离霜 隔离霜霜冻 frost barrier mend 13
妆前乳 妆前乳修复 mend tailwind guard 12
气垫粉扑|粉扑 轻拍回弹 cushion rebound tailwind 12
美妆蛋|化妆海绵 柔软弹跳 cushion bounce teamCleanse 12
化妆棉|卸妆棉 化妆棉缓冲 cushion mirror 10
化妆刷|粉底刷 化妆刷格挡 guard shell barrier 13
眉笔 眉峰勾勒 trail sting 10
眉粉 眉粉护送 escort slide 11
睫毛膏 睫毛膏侧风 gust rapid mirror 11
睫毛夹 瞬间夹停 brake stunHit 9
眼线笔|眼线液 眼尾飞线 leap trail leash 12
眼影|眼影盘 迷离幻影 slide mirror escort 13
假睫毛 假睫毛环星 orbit sting slide 13
腮红|腮红盘 腮红穿刺 sting trail slide 12
高光粉|高光盘 高光粉爆发 flare trail slide 13
修容棒 修容棒护送 escort slide gust 12
卸妆水|卸妆液 一抹清空 cleanse purge tide 13
卸妆油 卸妆油回春 regen tide cushion 14
洗面奶|洁面乳 泡沫净场 teamCleanse tide mend 13
爽肤水|化妆水 爽肤水潮涌 tide aid cushion 14
精华液|精华 精华液缓冲 cushion purge mend 13
乳液 乳液缓冲 cushion purge regen 14
眼霜 眼霜霜冻 frost purge mend 13
面膜|面膜纸 水润修复 mend barrier aid 14
泥膜 泥膜陷阱 vine mend tide 13
润唇膏|护唇膏 润唇膏回春 regen tide purge 14
指甲油|甲油胶 亮甲反光 mirror armor shell 13
洗甲水|卸甲水 洗甲水潮涌 tide escort barrier 14
指甲锉|磨甲棒 指甲锉护壳 shell orbit vine 14
美甲灯|光疗灯 美甲灯护壳 shell vine double 13
假指甲|甲片 假指甲护壳 shell double 10
纹身贴 纹身贴护送 escort blink trail 14
唇线笔 唇线笔牵引 leash trail 10
唇刷 唇刷镜返 mirror barrier orbit 14
唇彩 唇彩镜返 mirror barrier vine 13
口红盖 口红盖护送 escort barrier orbit 15
修眉刀 修眉刀穿刺 sting cleanse 10
眉夹|拔毛镊 眉夹封印 jam shell bounce 12
化妆盒|化妆箱 化妆盒弹射 bounce tailwind 8
化妆棉棒|棉棒盒 化妆棉棒缓冲 cushion teamCleanse tailwind 12
吸油面纸|面部吸油纸 油光吸附 absorb purge 10
美容仪|洁面仪 美容仪环星 orbit cut rapid 13
按摩滚轮|美容滚轮 按摩滚轮换挡 gear rapid purge 12
刮痧板 刮痧板定势 anchor teamCleanse 11
香水小样|香水试管 香水小样潮涌 tide cleanse shell 13
香膏|固体香水 香膏护壳 shell bounce tailwind 11
#头发与洗护
卷发棒|卷发器 高温螺旋 burn rapid cushion 13
直发夹板|直发器 直发夹板定势 anchor teamHaste 11
电推剪|理发器 推平防线 cut push sprint 13
理发剪 理发剪破甲 cut sprint gust 12
打薄剪|牙剪 打薄剪破甲 cut gust 9
圆梳|卷发梳 圆梳领跑 teamHaste tailwind rapid 11
气垫梳 气垫梳缓冲 cushion rapid sting 12
宽齿梳|排梳 宽齿梳穿刺 sting orbit leash 14
发卷|卷发筒 发卷缓冲 cushion orbit leash 14
盘发器 盘发器缓冲 cushion teamHaste 11
洗发皂 洗发皂缓冲 cushion shell cleanse 13
护发素 柔顺脱身 slide escape barrier 11
发膜 发膜缓冲 cushion cleanse vine 13
护发精油|发油 护发精油屏障 barrier teamCleanse 11
发胶|定型喷雾 发胶陷阱 vine regen mirror 14
发蜡 发蜡缓冲 cushion mirror purge 13
啫喱水 啫喱水潮涌 tide purge trail 13
染发剂|染发膏 染发剂缓冲 cushion teamCleanse trail 13
干发帽|干发巾 干发帽修复 mend shell purge 13
浴盐 浴盐缓冲 cushion cleanse regen 14
沐浴刷|长柄浴刷 沐浴刷回能 healHit tide gust 12
泡澡球|浴盐球 泡澡球环星 orbit teamCleanse tide 14
浴室拖鞋 浴室拖鞋潮涌 tide cleanse gust 12
浴帘 浴帘净化 cleanse gust jam 12
浴室镜|浴镜 雾镜反射 mirror tide 10
浴室柜 浴室柜定势 anchor teamCleanse jam 12
毛巾架 毛巾架定势 anchor purge spinDrain 12
皂盒|肥皂盒 皂盒夺速 spinDrain healHit tide 13
洗手液瓶|按压瓶 洗手液瓶回能 healHit tide jam 13
洗手台 洗手台定势 anchor teamCleanse tide 12
马桶盖|坐便器盖 翻盖弹射 rebound bounce leash 12
马桶水箱 马桶水箱潮涌 tide gravity stunHit 13
脚踏垃圾桶 脚踏垃圾桶潮涌 tide stunHit bounce 12
地漏 旋涡排水 gravity spinDrain teamCleanse 13
排水塞|浴缸塞 排水塞潮涌 tide bounce anchor 11
疏通弹簧 疏通弹簧回勾 pull anchor lock 11
淋浴房 淋浴房屏障 barrier anchor lock 11
淋浴杆 淋浴杆净场 teamCleanse lock 11
浴室防滑垫 浴室防滑垫屏障 barrier leash gravity 13
浴缸塞链|水塞链 浴缸塞链牵引 leash gravity tide 13
漱口水|漱口液 清新吐息 teamCleanse gust tide 12
牙粉 粉末清洁 cleanse purge sting 13
牙刷架|牙刷座 刷头列阵 fortify anchor 11
牙膏盖 牙膏盖穿刺 sting mend gust 12
刷头|电动牙刷头 刷头追踪 lock gust mirror 11
牙缝刷|齿间刷 牙缝刷穿刺 sting teamHaste 11
舌苔刷 舌苔刷修复 mend mirror 10
义齿盒 义齿盒潮涌 tide purge orbit 14
剃须泡沫|剃须膏 剃须泡沫驱散 purge orbit cut 14
剃须刷 剃须刷领跑 teamHaste orbit cut 14
#婴幼儿用品
奶瓶|婴儿奶瓶 温奶补给 supply mend cushion 14
奶嘴|安抚奶嘴 安抚静音 silenceHit sap mend 13
奶瓶盖 奶瓶盖修复 mend cushion 10
奶瓶刷 奶瓶刷修复 mend aid shell 14
奶粉勺 奶粉勺修复 mend tailwind cushion 12
奶粉盒|分奶盒 奶粉盒修复 mend tailwind shell 12
恒温调奶器|调奶器 恒温调奶器修复 mend tailwind leash 12
温奶器|暖奶器 温奶器修复 mend aid cushion 14
婴儿辅食碗 婴儿辅食碗修复 mend cushion recall 12
学饮杯|鸭嘴杯 学饮杯修复 mend cushion rapid 12
婴儿床|婴儿小床 安睡守护 escort cushion guard 14
婴儿摇篮|摇篮 摇篮小调 echo regen 12
床围|婴儿床围 床围屏障 barrier regen cushion 14
婴儿睡袋 婴儿睡袋陷阱 vine regen rescue 15
襁褓|包被 襁褓回春 regen cushion rescue 15
纸尿裤|尿不湿|尿布 纸尿裤护送 escort regen 12
隔尿垫 隔尿垫缓冲 cushion rescue guard 14
婴儿背带|背娃神器 婴儿背带牵引 leash rescue guard 14
婴儿腰凳 婴儿腰凳格挡 guard cleanse regen 14
安全座椅|儿童安全座椅 五点守护 fortify anchor cleanse 13
拨浪鼓|波浪鼓 双面鼓点 echo double tide 14
牙胶|磨牙棒 牙胶穿刺 sting leap bounce 11
婴儿摇铃|摇铃 铃音传递 echo relay bounce 13
安抚巾 安抚巾接力 relay pulse echo 14
音乐盒|八音盒 八音摇篮 echo aid 12
床铃 床铃回响 echo gust orbit 14
积木杯|叠叠杯 积木杯修复 mend gust orbit 13
彩虹塔|套圈塔 彩虹塔环星 orbit relay rapid 13
布书|婴儿布书 布书缓冲 cushion rapid leap 11
儿童绘本|绘本 儿童绘本斜掠 leap bounce pulse 11
学步车 学步车换挡 gear bounce armor 12
婴儿学步带 婴儿学步带牵引 leash teamHaste armor 13
婴儿提篮 婴儿提篮定势 anchor boost tailwind 10
儿童餐椅|宝宝餐椅 儿童餐椅定势 anchor boost escape 10
儿童滑步车 儿童滑步车换挡 gear boost tailwind 11
儿童自行车 儿童自行车换挡 gear teamHaste tailwind 12
摇摇车|儿童摇摆机 摇摇车换挡 gear escape 9
蹦蹦床|儿童跳床 腾空弹射 bounce leap gust 10
婴儿浴盆 婴儿浴盆弹射 bounce armor anchor 11
儿童坐便器 儿童坐便器领跑 teamHaste armor 11
防撞条|儿童防撞条 边界缓冲 bounce cushion barrier 12
防撞角 防撞角屏障 barrier shell center 13
安全护栏|儿童围栏 安全护栏屏障 barrier center absorb 13
安全锁|儿童锁 安全锁封印 jam fortify 11
婴儿监视器 婴儿监视器吸收 absorb barrier bounce 12
耳温枪|耳温计 耳温枪吸收 absorb barrier pulse 13
湿巾盖 湿巾盖屏障 barrier guard cushion 13
婴儿润肤油|婴儿油 婴儿润肤油联防 fortify guard 11
婴儿帽 婴儿帽缓冲 cushion shell center 13
口水兜|围嘴 口水兜潮涌 tide shell center 13
#宠物用品
猫砂 埋伏沙坑 mine vine 11
猫砂盆|猫厕所|猫砂盒 猫砂盆追击 sprint supply recall 13
猫砂铲 猫砂铲追击 sprint vine 10
猫抓柱 磨爪破甲 thorn cut 10
猫隧道 猫隧道追击 sprint purge 10
猫薄荷|猫薄荷球 亢奋追逐 rapid sprint supply 13
猫包|宠物背包|猫咪背包 猫包修复 mend cushion escape 12
猫笼 猫笼追击 sprint cushion 10
猫罐头 开罐加餐 supply charge sprint 15
猫条 美味诱捕 pull mend 10
飞盘玩具|狗飞盘 飞盘玩具斜掠 leap sting recall 11
狗咬胶|磨牙骨 狗咬胶陷阱 vine dash 9
宠物球|狗玩具球 宠物球环星 orbit bounce double 13
宠物飞环 宠物飞环环星 orbit relay recall 13
训犬响片|响片 训犬响片追击 sprint double healHit 13
伸缩牵引绳 放长线 leash pull healHit 13
宠物胸背带 宠物胸背带牵引 leash sprint 10
狗牌|宠物名牌 狗牌接力 relay sting dash 12
狗屋门|宠物门 狗屋门屏障 barrier sting 10
宠物尿垫 宠物尿垫缓冲 cushion dash 9
自动喂食器|自动投喂器 定时投喂 mend supply tide 14
宠物饮水机 宠物饮水机潮涌 tide supply healHit 14
宠物食盆|双碗 宠物食盆修复 mend tide push 13
宠物奶瓶 宠物奶瓶修复 mend tide guard 13
宠物梳|除毛梳 宠物梳净化 cleanse push guard 13
宠物指甲钳 宠物指甲钳护壳 shell teamCleanse push 13
宠物沐浴露 宠物沐浴露击退 push guard regen 14
宠物烘干箱 宠物烘干箱修复 mend guard 10
伊丽莎白圈|宠物头套 伊丽莎白圈环星 orbit regen tide 15
宠物航空箱|航空箱 宠物航空箱补给 supply healHit push 14
水族箱过滤器|鱼缸过滤器 水族箱过滤器潮涌 tide tailwind orbit 13
水草|水族草 水草潮涌 tide orbit lock 13
鱼缸灯 鱼缸灯爆发 flare gravity 11
鱼缸加热棒|加热棒 鱼缸加热棒灼烧 burn relay 11
鱼缸造景石 鱼缸造景石定势 anchor lock leash 11
氧气石|气泡石 氧气石定势 anchor leash tide 12
鱼缸背景板 鱼缸背景板定势 anchor slide 8
鱼缸水泵 鱼缸水泵潮涌 tide relay orbit 14
金鱼缸 金鱼缸顺风 tailwind orbit gravity 13
乌龟缸|龟缸 乌龟缸护壳 shell orbit gravity 14
仓鼠笼 仓鼠笼定势 anchor gust leash 11
仓鼠跑轮|跑轮 空转加速 rapid gear teamThorns 12
木屑|垫材 木屑牵引 leash armor barrier 13
兔笼 兔笼装甲 armor barrier bounce 12
鸟食盆 鸟食盆修复 mend barrier rapid 12
鸟窝箱|繁殖箱 鸟窝箱斜掠 leap teamThorns 11
鸟架 鸟架定势 anchor rapid bounce 10
鹦鹉玩具 鹦鹉玩具弹射 bounce anchor gust 10
激光逗猫笔 红点围猎 trail anchor focus 12
逗猫球 逗猫球环星 orbit teamThorns 11
#居室与布置
单人沙发|沙发椅 单人沙发陷阱 vine mend tailwind 12
折叠沙发|沙发床 折叠沙发陷阱 vine barrier tailwind 12
懒人沙发|豆袋沙发 躺平回血 regen cushion tailwind 13
摇椅 来回摇摆 reverse recall fortify 12
藤椅 藤椅牵引 leash center 10
躺椅垫|躺椅靠垫 躺椅垫缓冲 cushion guard tailwind 12
吧台椅|高脚凳 吧台椅定势 anchor guard mend 12
马扎|折叠凳 马扎联防 fortify shell mend 14
矮凳 矮凳修复 mend barrier anchor 12
脚凳|换鞋凳 脚凳屏障 barrier tailwind anchor 11
床头柜 床头柜定势 anchor rebound boost 11
电视柜 电视柜定势 anchor escort boost 12
橱柜|厨柜 橱柜定势 anchor armor center 12
斗柜|五斗柜 斗柜定势 anchor armor shell 12
边柜 边柜定势 anchor armor boost 11
餐边柜 餐边柜定势 anchor escort armor 13
展示柜|玻璃柜 展示柜定势 anchor center rebound 12
保险柜|保险箱 金库封锁 armor jam barrier 13
梳妆台 梳妆台定势 anchor rebound shell 12
玄关柜 玄关柜定势 anchor escort center 13
书桌|写字桌 伏案专注 anchor lock guard 11
学习桌|课桌 学习桌定势 anchor leash tailwind 11
餐桌 围桌聚餐 center supply anchor 13
办公桌 办公桌定势 anchor fortify center 13
圆桌 圆桌同盟 orbit fortify shell 15
折叠床 折叠床震波 pulse dash cushion 12
双层床|上下铺 双层护垫 shell cushion dash 12
榻榻米 榻榻米联防 fortify cushion guard 14
床头板 床头板定势 anchor guard leash 12
床架 床架定势 anchor leash center 12
屏风|隔断 隔屏藏影 barrier slide gust 11
门槛 门槛封印 jam escort 11
窗纱 窗纱迷踪 slide gust shell 11
纱帘 纱帘侧风 gust mirror shell 12
遮光帘 遮光帘屏障 barrier mirror shell 13
浴巾 浴巾护送 escort shell cleanse 14
方毯|小毯子 方毯屏障 barrier cleanse escape 12
电热毯 温热疗养 burn regen vine 15
空调被 空调被缓冲 cushion escape 9
凉席|竹席 夏夜清凉 frost mend escort 14
挂画|装饰画 挂画镜返 mirror cleanse flare 14
墙纸|壁纸 墙纸定势 anchor mirror cleanse 12
挂毯 挂毯屏障 barrier cleanse orbit 14
壁挂钟|挂钟 壁挂钟回响 echo fortify 12
落地钟 整点报时 echo recall 10
装饰摆件|摆件 装饰摆件震波 pulse healHit 10
香薰机 香薰机回能 healHit echo 11
扩香石 扩香石定势 anchor fortify echo 14
电子蜡烛 电子蜡烛充能 charge burn mirror 15
烛台 烛台定势 anchor mirror flare 13
#灯具与电器
落地灯 落地灯爆发 flare lock barrier 13
壁灯 壁灯爆发 flare teamHaste lock 13
床头灯 床头灯爆发 flare barrier mirror 14
夜灯|小夜灯 伴夜守望 escort lock 11
护眼灯 护眼灯爆发 flare orbit cleanse 15
筒灯 筒灯爆发 flare teamHaste gravity 14
射灯|轨道灯 射灯爆发 flare cleanse 11
灯带|LED灯带 灯带牵引 leash tailwind flare 13
日光灯|灯管|荧光灯 日光灯环星 orbit flare barrier 15
煤油灯|油灯 煤油灯爆发 flare teamHaste barrier 14
灯座|灯头 灯座定势 anchor lock brake 10
灯罩 灯罩屏障 barrier leash brake 12
开关|电灯开关|墙壁开关 开关制动 brake cut 9
电源按钮|开机键 电源按钮充能 charge fortify 12
插头 插拔瞬充 charge blink 11
插座|墙面插座|充电插座|电源插座|墙壁插座 并联供电 refresh charge anchor 14
延长线|延长电线 延长线牵引 leash pulse lock 12
遥控开关 遥控开关联防 fortify pulse 11
触摸开关 触摸开关追踪 lock leash brake 11
漏电保护器 漏电保护器屏障 barrier leash cut 13
吊扇 旋风压顶 gust rapid push 11
塔扇 塔扇环星 orbit teamHaste push 14
落地扇 落地扇疾旋 rapid tailwind tide 11
台扇|台式风扇 台扇定势 anchor tide slow 12
循环扇 循环扇环星 orbit slow 11
无叶风扇 无叶风扇疾旋 rapid teamHaste 11
排气扇|换气扇 排气扇疾旋 rapid gust tailwind 10
空调外机 空调外机疾旋 rapid frost 9
空调遥控器 一键制冷 frost brake 9
冷风机|空调扇 极冷送风 frost push teamHaste 13
干衣机|衣物烘干机 干衣机修复 mend armor tide 13
洗烘一体机 洗烘一体机装甲 armor tide purge 13
挂烫机 挂烫机灼烧 burn tide purge 14
除湿机|抽湿机 除湿机净场 teamCleanse purge mend 13
除螨仪 除螨仪环星 orbit mend armor 14
电暖炉 电暖炉灼烧 burn mend armor 14
油汀|电油汀 油汀修复 mend armor purge 13
燃气热水器 燃气热水器潮涌 tide teamCleanse frost 13
浴霸 浴霸回能 healHit armor tide 13
新风机|新风系统 新风机侧风 gust armor 9
机顶盒 机顶盒装甲 armor cut guard 13
电视盒子|网络盒子 电视盒子充能 charge refresh cut 15
智能音箱|智能音响 智能音箱回响 echo guard lock 13
智能门锁|指纹锁 拒绝访问 jam barrier 10
可视门铃|智能门铃 可视门铃封印 jam lock slide 11
门禁机 门禁机封印 jam refresh 11
智能插座 智能插座定势 anchor slide gravity 11
燃气报警器 燃气报警器引力 gravity armor 10
烟雾报警器|烟感器 警报疏散 echo teamHaste 11
智能猫眼|电子猫眼 智能猫眼追击 sprint refresh cut 14
#电脑零件与外设
显示器支架 显示器支架定势 anchor double trail 12
显示器底座 显示器底座定势 anchor crescendo trail 13
曲面屏|曲面显示器 曲面屏修复 mend trail 10
触摸屏|触控屏 触摸屏重置 refresh rapid 11
便携屏 便携屏换挡 gear sprint shock 13
机械键盘|机械式键盘|mechanicalkeyboard 青轴连响 echo crescendo 12
数字键盘 数字键盘震荡 shock sap 10
无线键盘 无线键盘牵引 leash refresh 11
键盘托|腕托 键盘托换挡 gear double crescendo 14
键盘膜 键盘膜连破 crescendo trail 11
轨迹球|轨迹球鼠标 轨道漂移 slide orbit lock 12
触控板 双指滑行 slide double anchor 11
游戏鼠标|电竞鼠标|无线游戏鼠标|有线游戏鼠标|电竞游戏鼠标|gamingmouse 连点追杀 double sprint dash 12
鼠标滚轮|鼠标中键 滚动换档 gear rapid boost 11
鼠标接收器|无线接收器 鼠标接收器闪避 escape trail double 12
鼠标脚贴 鼠标脚贴鼓舞 rally trail 11
电脑摄像头|网络摄像头 电脑摄像头充能 charge double tailwind 13
摄像头支架 摄像头支架定势 anchor tailwind lock 10
拾音器 拾音器回响 echo lock gear 13
声卡|外置声卡 声卡回响 echo rally gear 15
处理器散热器|CPU散热器 核心降温 frost tailwind 9
水冷头 水冷头潮涌 tide gear armor 13
冷排 冷排霜冻 frost armor sprint 13
机箱风扇 全速散热 gust frost rapid 11
显存芯片 显存芯片归位 recall gust shell 11
硬盘盒 硬盘盒归位 recall gust spinDrain 11
固态硬盘|SSD 极速读写 sprint rewind 10
机械硬盘|HDD 磁头寻址 lock rapid shell 11
光盘盒 光盘盒爆发 flare spinDrain 11
磁盘|软盘 磁盘引力 gravity gear armor 13
电源模块|电脑电源 电源模块充能 charge shock leash 14
电源适配器 电源适配器充能 charge refresh leash 15
网线钳 网线钳牵引 leash swap purge 13
水晶头|网线头 水晶头潮涌 tide purge lifesteal 13
网络面板 网络面板定势 anchor lifesteal 9
读写器|刷卡器 读写器重置 refresh lock cut 13
网关 网关陷阱 vine cut shock 13
网卡天线 网卡天线牵引 leash shock 10
路由器天线 路由器天线牵引 leash shock swap 13
网络机柜 网络机柜定势 anchor refresh 11
控制器|控制板 控制器震波 pulse gear gravity 13
开发板 开发板定势 anchor gear gravity 12
树莓派|单板计算机 树莓派引力 gravity orbit echo 15
面包板 面包板定势 anchor refresh orbit 14
跳线|杜邦线 跳线牵引 leash echo 11
电路板|印刷电路板 电路板定势 anchor mirror blink 12
芯片|集成电路 双核并行 double refresh 11
电阻 电流限幅 sap slow charge 14
二极管 单向导通 reverse leash pulse 12
发光二极管|LED灯珠 发光二极管爆发 flare gear gravity 14
#手机与随身电子
手机卡|SIM卡|电话卡|手机SIM卡 手机卡驱散 purge jam lock 12
取卡针|卡针|手机取卡针|SIM卡针 一针弹出 sting rebound refresh 14
手机卡托 手机卡托换挡 gear lock charge 13
镜头膜|手机镜头膜|镜头保护膜 碎膜挡击 absorb thorn charge 14
手机屏幕 手机屏幕归位 recall swap shock 12
手机镜头|手机摄像头|手机后置摄像头 手机镜头镜返 mirror refresh 11
手机电池 满格续航 charge tailwind tide 13
手机后盖 手机后盖震荡 shock purge jam 13
手机按键 手机按键驱散 purge jam charge 14
手机散热器|散热背夹 清凉快充 frost refresh 11
懒人支架|床头手机支架 懒人支架定势 anchor cut vine 12
车载手机支架 车载手机支架定势 anchor vine lock 11
充电宝线|短充电线 充电宝线牵引 leash anchor rapid 11
数据线|USB数据线|手机数据线|TypeC数据线|USB连接线 同步传输 relay leash lock 12
快充线|快充数据线 极速回电 refresh sprint 11
磁吸充电器 磁吸补能 gravity charge leash 14
手机挂件 手机挂件环星 orbit boost cut 13
理线器|绕线器 理线器牵引 leash refresh boost 13
耳机收纳袋 耳机收纳袋陷阱 vine cut lock 12
耳机套|耳机耳罩|耳罩套 耳机套陷阱 vine anchor rapid 11
头戴式耳机|头戴耳机 头戴式耳机顺风 tailwind orbit mirror 13
有线耳机 有线耳机牵引 leash relay orbit 14
骨传导耳机 颅内回响 echo shock mirror 14
降噪耳机 主动降噪 silenceHit cleanse lock 12
真无线耳机|TWS耳机 真无线耳机牵引 leash echo silenceHit 14
耳夹式耳机|耳挂式耳机 耳夹式耳机封印 jam relay 11
蓝牙耳机接收器 频段切换 echo swap sting 14
耳机插头 耳机插头震停 stunHit tailwind 9
音频转接线 音频转接线牵引 leash tailwind orbit 13
手持麦克风 手持麦克风侧风 gust relay orbit 13
智能手环 心率同步 relay rapid 11
运动手表 运动手表瞬移 blink recall orbit 13
机械表 机械表归位 recall orbit lock 12
石英表 石英表定势 anchor refresh recall 12
怀表 拨回指针 rewind reverse orbit 13
表带 表带牵引 leash lock charge 13
表盘 表盘留痕 trail charge 11
表扣 表扣重置 refresh charge gear 15
电子闹钟 电子闹钟回响 echo gear 11
手表充电器 手表充电器充能 charge blink recall 13
虚拟现实头显|VR眼镜|VR头显 虚实交换 swap mirror 10
智能眼镜 智能眼镜镜返 mirror supply 11
运动相机支架 运动相机支架定势 anchor slide mirror 11
电子墨水屏 电子墨水屏潮涌 tide mirror swap 13
电子相框 电子相框充能 charge swap rapid 13
翻译机 翻译机补给 supply blink 11
电子宠物|电子宠物机 电子宠物充能 charge dash rapid 12
游戏方向盘 游戏方向盘疾旋 rapid slide mirror 11
游戏摇杆|街机摇杆 摇杆反向 reverse slide spinDrain 11
游戏耳机 游戏耳机补给 supply slide 11
#学习与办公设备
碎纸机 碎成千条 cut purge lock 12
复印机 双份复刻 double mirror cut 13
传真机 传真机连击 double pulse purge 13
打印一体机 打印一体机重置 refresh pulse purge 14
标签机|标签打印机 标签机驱散 purge silenceHit recall 12
热敏打印机 热敏打印机灼烧 burn silenceHit recall 13
塑封机|过塑机 塑封机归位 recall brake lock 10
装订机 装订机重置 refresh brake 11
打卡机 打卡机追踪 lock cut silenceHit 12
考勤机 考勤机破甲 cut double purge 13
扫码枪|条码枪 扫码枪留痕 trail vine purge 13
收银机 收银机鼓舞 rally vine 11
刷卡机|POS机 刷卡机驱散 purge lock sting 12
点钞机|验钞机 点钞机追踪 lock sting mirror 12
条形码|条码 黑白条纹 trail jam 10
二维码 扫码换位 swap lock rally 13
扫描笔|点读笔 扫描笔留痕 trail sprint strike 13
点读机 点读机重击 strike trail 10
电子白板 电子白板定势 anchor trail vine 12
幻灯机 幻灯机爆发 flare rally vine 15
中性笔|签字笔 落墨成线 trail lock rapid 11
走珠笔 滚珠疾书 trail rapid stunHit 12
针管笔 针管笔留痕 trail stunHit 10
勾线笔 勾线笔牵引 leash rally 11
白板笔 随写随擦 trail purge anchor 12
油性笔 油性笔留痕 trail lock stunHit 12
记号笔 重点标记 silenceHit trail focus 12
蜡笔 彩虹蜡痕 trail slide rally 13
水笔 水笔潮涌 tide cut rapid 12
彩笔|彩色笔 彩笔留痕 trail rapid strike 12
三角尺|三角板|三角形尺子|三角尺子|三角板尺 锐角突刺 leap sting mirror 12
直尺|刻度尺|钢尺|钢直尺|直尺子|直板尺 直线横扫 dash push rally 13
丁字尺|T形尺 丁字尺震停 stunHit anchor push 12
皮尺|软尺 回卷测距 leash pull anchor 12
曲线尺 曲线绕行 orbit leap leash 13
绘图模板|模板尺 绘图模板定势 anchor rally 11
铅笔刀|削笔小刀|削铅笔的小刀 铅笔刀穿刺 sting leash swap 13
电动削笔器 电动削笔器留痕 trail leash swap 13
铅笔延长器 铅笔延长器留痕 trail swap mirror 13
橡皮屑 橡皮屑鼓舞 rally mirror 11
算盘 拨珠连击 crescendo double rapid 13
几何模型|几何体 几何模型弹射 bounce orbit leash 13
地球仪|世界地球仪|globe 自转公转 orbit rapid thorn 13
天平|天平秤 两端互换 swap mirror refresh 14
沙盘|沙盘模型 沙盘陷阱 vine thorn center 13
教鞭 教鞭归心 center armor pulse 13
磁贴|黑板磁贴 磁贴引力 gravity armor pulse 13
课桌椅|学生椅 课桌椅定势 anchor refresh pulse 13
文件架|文件筐 分类归档 center shell anchor 12
桌面收纳架 桌面收纳架定势 anchor bounce orbit 12
#证件与票据
银行卡|储蓄卡|借记卡|银行储蓄卡|bankcard 余额划转 drain refresh 12
公交卡|交通卡 换乘接力 relay dash 11
地铁卡 进站穿梭 blink lock armor 12
校园卡|校卡|校园一卡通 同窗互助 aid tailwind rewind 13
饭卡|餐卡 刷卡开饭 supply mend rewind 14
学生证 同桌护航 escort tailwind regen 14
工作证|员工证 工作证换位 swap drain charge 15
社保卡|医保卡 社保卡屏障 barrier drain 11
读者证|借书证 读者证充能 charge lifesteal 11
贵宾卡 贵宾卡重置 refresh lifesteal 11
火车票 火车票换挡 gear sprint jam 13
高铁票 极速直达 sprint dash armor 12
飞机票根|登机凭证 飞机票根斜掠 leap recall lock 10
车票夹 车票夹封印 jam relay recall 12
电影票 倒带重映 rewind echo charge 15
景区门票|门票 景区门票封印 jam escape 9
演唱会门票 演唱会门票封印 jam lock tailwind 11
停车票|停车券 停车票换挡 gear relay tailwind 12
船票 船票追击 sprint jam 10
彩票|刮刮乐 延时开奖 mine charge jam 15
户口本 户口本穿刺 sting mirror silenceHit 13
通行证|出入证 通行证急救 aid mirror 11
行驶证 行驶证缄默 silenceHit center anchor 12
居住证|居住卡 居住证归心 center anchor jam 12
护照夹 护照夹封印 jam anchor swap 12
毕业证|毕业证书 毕业证急救 aid shell jam 14
学位证书 学位证书封印 jam swap sting 13
营业执照 营业执照换位 swap sting 10
资格证书|资格证 资格证书穿刺 sting mirror center 13
结婚证 同心守护 fortify leash mirror 14
合同|合同书 合同屏障 barrier trail 10
简历|个人简历 简历留痕 trail double 10
表格|登记表 表格连击 double cut swap 13
通知书|录取通知书 通知书补给 supply cut 11
考试准考证|准考证 考试准考证换位 swap boost recall 11
成绩单 成绩单加速 boost recall 8
报告单|化验单 报告单归位 recall purge barrier 12
病历本|病历 病历本补给 supply purge 11
处方单|处方 处方单屏障 barrier trail double 13
说明书|使用手册 说明书留痕 trail double swap 13
优惠券|折扣券 优惠券回能 healHit recall dash 11
代金券|现金券 代金券补给 supply recall dash 12
礼品卡 礼品卡归位 recall dash slide 10
购物卡 购物卡冲阵 dash slide tailwind 10
充值卡 余额到账 charge recall slide 12
提货券 提货券补给 supply tailwind charge 14
兑换码卡|兑换券 兑换码卡充能 charge recall dash 12
明星小卡|小卡 明星小卡环星 orbit charge recall 14
纪念卡|纪念票 纪念卡回能 healHit recall slide 11
生日邀请函 生日祝福 aid regen 12
#生活用纸与包装
卷纸|卫生纸卷|卷筒纸|卫生卷纸|卷筒卫生纸 一卷到底 trail rapid cleanse 12
卫生纸 吸水护层 absorb tide purge 13
抽纸|抽纸包|纸抽|抽取式纸巾|一包抽纸 连抽两张 shell regen purge 14
手帕纸 手帕纸联防 fortify gust vine 13
厨房纸|厨房纸巾 厨房纸屏障 barrier vine shell 13
擦手纸 擦手纸护壳 shell regen cushion 14
面巾纸 面巾纸修复 mend cushion gust 12
餐巾纸 餐巾纸联防 fortify cushion cleanse 14
湿厕纸 擦拭净化 cleanse mend tide 13
棉柔巾|洗脸巾 棉柔巾缓冲 cushion tide purge 13
纸箱|瓦楞纸箱|纸箱子|纸皮箱 瓦楞缓冲 cushion shell guard 13
纸盒|纸盒子|纸制盒子 纸盒联防 fortify leash absorb 14
铁盒|金属盒 铁盒装甲 armor absorb anchor 12
木盒|木箱 木盒定势 anchor bounce shell 11
泡沫箱 泡沫箱弹射 bounce shell barrier 12
塑料箱 塑料箱联防 fortify bounce shell 13
整理箱 整理箱护壳 shell barrier leash 13
鞋袋|防尘袋 鞋袋陷阱 vine barrier guard 13
牛皮纸袋 牛皮纸袋陷阱 vine guard leash 13
手提纸袋 手提纸袋陷阱 vine fortify leash 14
塑料袋|塑料购物袋 兜风缠绕 gust vine trail 12
保鲜袋 保鲜袋屏障 barrier mine 11
自封口袋|密实袋 自封口袋陷阱 vine thorn healHit 13
食品袋|零食袋 食品袋修复 mend fortify 11
真空包装袋 真空包装袋修复 mend cleanse leash 13
透明袋 透明袋陷阱 vine leash sap 13
包装纸|礼品纸 包装纸修复 mend leash 10
牛皮纸 牛皮纸联防 fortify sap 11
气泡袋 气泡爆裂 cushion pulse 10
塑料薄膜 塑料薄膜反刺 thorn healHit 10
纱布胶带 纱布胶带缓冲 cushion rapid reverse 11
透明胶|透明胶带 无形黏缚 slide vine teamCleanse 12
纸胶带|美纹纸胶带 纸胶带陷阱 vine lock jam 12
封箱胶带 封箱胶带陷阱 vine jam cut 13
胶带芯 胶带芯陷阱 vine cut trail 13
白乳胶|木工胶 白乳胶陷阱 vine teamCleanse trail 13
固体胶|胶棒 原地粘牢 anchor brake vine 11
胶水瓶 胶水瓶潮涌 tide gust rapid 11
液体胶 液体胶陷阱 vine rapid reverse 11
瞬间胶|速干胶 秒速凝固 brake slow vine 12
包装盒|商品包装盒 包装盒修复 mend mirror barrier 13
披萨盒 披萨盒屏障 barrier tide dash 12
蛋糕盒 蛋糕盒修复 mend tide dash 12
牛奶盒|盒装牛奶|牛奶纸盒 牛奶盒修复 mend fortify cushion 14
饮料盒 饮料盒修复 mend dash 9
快递袋|快递包装袋 快递袋陷阱 vine recall 9
方便面袋|泡面袋 方便面袋修复 mend stunHit 10
薯片袋 充气防摔 cushion push 10
塑料瓶盖 塑料瓶盖镜返 mirror barrier tide 13
瓶身标签 瓶身标签屏障 barrier tide recall 12
#饰品与随身小物
吊坠|项坠 吊坠爆发 flare orbit mirror 15
耳钉 耳钉穿刺 sting relay orbit 14
手镯|镯子 手镯环星 orbit mirror reverse 13
手串|佛珠 手串镜返 mirror reverse sting 12
念珠 念珠逆转 reverse sting leash 12
金项链 金项链牵引 leash relay sting 13
银项链 银项链牵引 leash pulse flare 14
珍珠项链 珍珠项链牵引 leash pulse orbit 14
钻戒|钻石戒指 钻光折返 mirror sting flare 14
婚戒|结婚戒指 誓约之环 orbit relay mirror 14
发箍饰品|发饰 发箍饰品缓冲 cushion barrier gust 12
头饰 头饰屏障 barrier mirror recall 12
发带 发带牵引 leash mirror 10
蝴蝶结 蝴蝶结反击 teamThorns gust 11
发簪|簪子 发簪缓冲 cushion recall 9
发卡|发夹子|头发卡子 发卡缓冲 cushion orbit rapid 13
鲨鱼夹 咬合封锁 sting silenceHit rapid 12
橡皮筋|皮筋 拉伸回弹 leash rebound 10
头绳 头绳牵引 leash barrier mirror 13
胸花|襟花 胸花屏障 barrier mirror rapid 12
皮带扣 皮带扣牵引 leash anchor sting 12
领带扣|领针 领带扣牵引 leash relay stunHit 13
袖标|臂章 袖标震停 stunHit leash guard 13
纪念章|徽章 纪念章牵引 leash guard slow 13
别针|安全别针 别针穿刺 sting guard 10
挂绳扣|龙虾扣 挂绳扣牵引 leash relay slow 13
拉链头 拉链头牵引 leash rebound swap 13
纽扣电池盖|电池盖 纽扣电池盖潮涌 tide swap anchor 12
鞋扣 鞋扣定势 anchor sting guard 12
按扣|暗扣 按扣接力 relay sting stunHit 13
汽车钥匙|车钥匙 一键启动 gear sprint blink 13
摩托车钥匙 摩托车钥匙换挡 gear lock purge 12
门钥匙 开门突围 purge dash 9
钥匙串|一串钥匙|一把钥匙串 连环解锁 double purge escort 14
钥匙圈 环扣追踪 orbit lock swap 13
钥匙链 钥匙链牵引 leash recall 9
钥匙包 钥匙包修复 mend tailwind blink 12
钥匙牌 钥匙牌护送 escort leash blink 14
行李牌|行李吊牌 行李牌瞬移 blink lock purge 12
挂件|吊饰 挂件追踪 lock purge vine 12
硬币卷|硬币筒 硬币卷闪避 escape charge 10
纪念币 岁月回转 recall rapid relay 11
金币 金光夺取 flare drain 12
银币 银币换位 swap mirror bounce 12
铜钱|古钱币 铜钱镜返 mirror bounce drain 13
纸钞夹|钱夹 纸钞夹封印 jam relay bounce 12
零钱包 零钱包修复 mend drain thorn 14
卡包|名片包 卡包修复 mend thorn 10
眼镜片|镜片 眼镜片镜返 mirror escape charge 13
美瞳盒|隐形眼镜护理盒 美瞳盒接力 relay charge 11
#碗盘与饮具
瓷碗 瓷碗装甲 armor mirror orbit 14
汤碗 汤碗修复 mend mirror orbit 14
面碗 面碗修复 mend orbit rebound 14
沙拉碗 沙拉碗陷阱 vine supply rebound 14
饭碗 饭碗修复 mend barrier shell 13
木碗 木碗护壳 shell guard armor 13
玻璃碗 玻璃碗镜返 mirror guard cushion 13
不锈钢碗 不锈钢碗装甲 armor supply cushion 14
碗盖 碗盖装甲 armor mirror rebound 13
小碟子|碟子 小碟子镜返 mirror orbit rebound 14
玻璃杯 折光水幕 mirror tide sting 13
陶瓷杯 陶瓷杯修复 mend fortify sting 14
塑料杯 塑料杯修复 mend guard leap 12
啤酒杯 啤酒杯修复 mend tide leap 12
咖啡杯 提神醒脑 cleanse rapid mend 12
旅行杯 旅行杯修复 mend fortify tailwind 13
奶茶杯 奶茶杯修复 mend rapid 9
量勺|量匙 量勺留痕 trail sting guard 13
茶匙 茶匙修复 mend frost guard 13
汤勺 汤勺修复 mend fortify guard 14
茶壶 回甘续水 mend tide swap 13
电热水壶|烧水壶 沸腾喷涌 burn tide gust 13
玻璃壶 玻璃壶镜返 mirror pull 10
咖啡滤杯 咖啡滤杯修复 mend supply thorn 14
摩卡壶 摩卡壶换挡 gear tide mend 13
法压壶 法压壶修复 mend thorn swap 13
茶滤杯|滤茶杯 茶滤杯修复 mend thorn gust 12
冷水壶 冷水壶潮涌 tide supply sting 14
保温壶 保温壶屏障 barrier swap 10
保温瓶 恒温续航 tailwind mend barrier 12
瓶盖|饮料瓶盖 开盖弹飞 bounce rebound gear 12
壶盖 壶盖接力 relay gear bounce 12
水杯盖 水杯盖潮涌 tide leash bounce 12
吸管杯 吸管杯修复 mend bounce 9
玻璃吸管 玻璃吸管镜返 mirror lock cut 12
金属吸管 金属吸管接力 relay cut stunHit 13
吸管刷 吸管刷震停 stunHit sprint 10
餐刀|西餐刀 餐刀穿刺 sting sprint gear 13
竹筷 竹筷换挡 gear leash bounce 12
筷子筒|筷笼 筷子筒接力 relay gear lock 12
隔热手套 隔热手套灼烧 burn shell 11
锅垫 锅垫缓冲 cushion vine push 13
餐巾纸盒 餐巾纸盒击退 push anchor 9
托碟 托碟换挡 gear fortify anchor 13
餐具架 餐具架定势 anchor tide orbit 13
沥水篮|洗菜篮 沥水篮潮涌 tide orbit armor 14
洗菜盆 洗菜盆修复 mend armor shell 13
水果刀 一刀去皮 cut purge sting 13
剪骨刀|厨房剪刀 剪骨刀穿刺 sting shell vine 13
外卖餐盒|餐盒 外卖餐盒陷阱 vine push 10
#瓶装与休闲饮品
苏打水|无糖苏打水 苏打水潮涌 tide sprint mend 13
纯净水 澄澈净化 teamCleanse charge 11
矿泉水 山泉回涌 tide mend rapid 12
折叠水瓶|折叠水杯 折叠水瓶潮涌 tide cleanse rapid 12
塑料瓶|塑料水瓶|透明塑料瓶|PET瓶|plasticbottle 挤压回弹 cushion rebound rapid 12
饮料瓶 饮料瓶修复 mend refresh 11
玻璃瓶|玻璃水瓶|玻璃空瓶 碎片飞溅 thorn pulse 10
啤酒瓶 开瓶冲击 push pulse mend 13
饮料罐 饮料罐修复 mend sprint cleanse 13
铝罐 铝罐重置 refresh mend cleanse 14
拿铁|拿铁咖啡 拿铁装甲 armor rapid charge 13
美式咖啡 美式咖啡充能 charge cleanse swap 14
浓缩咖啡|意式浓缩 双倍浓缩 double sprint charge 14
卡布奇诺 卡布奇诺缓冲 cushion rally 11
摩卡咖啡 摩卡咖啡换挡 gear mend swap 13
冰咖啡 冷萃提速 frost sprint swap 13
热巧克力|可可饮料 暖流补给 burn supply rapid 14
豆奶 豆奶修复 mend rally 11
燕麦奶 燕麦奶修复 mend rapid swap 12
巧克力牛奶 巧克力牛奶修复 mend cleanse swap 13
绿茶 绿茶修复 mend orbit frost 14
红茶 红茶修复 mend aid gust 13
乌龙茶 乌龙茶修复 mend gust tide 12
普洱茶 普洱茶修复 mend tide frost 13
花茶 花茶修复 mend frost cushion 13
茉莉花茶 茉莉花茶修复 mend aid orbit 15
抹茶 抹茶修复 mend cleanse orbit 14
冰红茶 冰红茶修复 mend cleanse lifesteal 13
柠檬茶 柠檬茶修复 mend orbit trail 14
珍珠奶茶 珍珠环流 orbit tide mend 14
橙汁 橙汁修复 mend sap 10
苹果汁 苹果汁修复 mend sap bounce 12
西瓜汁 西瓜汁修复 mend bounce pulse 12
葡萄汁 葡萄汁修复 mend supply bounce 13
芒果汁 芒果汁修复 mend pulse 10
番茄汁 番茄汁修复 mend pulse orbit 14
椰汁 椰汁修复 mend orbit sap 14
柠檬汽水 柠檬汽水潮涌 tide supply frost 14
果茶 果茶修复 mend sap pulse 13
酸梅汤 酸梅汤修复 mend sap cleanse 13
乳酸菌饮料 乳酸菌饮料修复 mend echo 11
运动饮料罐|运动饮料瓶 赛中补能 charge sprint slow 14
气泡饮料|碳酸饮料|芬达|橙味汽水 气泡饮料修复 mend sprint crescendo 14
能量饮料 满格冲锋 charge dash crescendo 14
鸡尾酒 鸡尾酒修复 mend cushion swap 13
香槟 香槟补给 supply swap 11
葡萄酒瓶 葡萄酒瓶修复 mend slide jam 12
威士忌 威士忌封印 jam echo slow 14
清酒 清酒修复 mend echo slow 14
米酒 米酒修复 mend supply slow 14
#糖果坚果与甜食
软糖|水果软糖 软糖修复 mend crescendo 11
硬糖 硬糖修复 mend swap 10
奶糖 奶糖修复 mend tailwind rapid 11
牛轧糖 牛轧糖修复 mend supply vine 14
巧克力豆 巧克力豆修复 mend vine rapid 12
巧克力棒 巧克力棒牵引 leash rapid bounce 11
巧克力酱 巧克力酱修复 mend rapid bounce 11
糖豆 糖豆修复 mend supply crescendo 15
跳跳糖 连环蹦跳 bounce leap mend 11
话梅 话梅换位 swap tailwind 9
核桃 硬壳反震 shell rebound mend 13
开心果 开壳鼓舞 rally shell 11
腰果 腰果修复 mend shell sting 13
杏仁 杏仁修复 mend sting stunHit 13
榛子 榛子反刺 thorn stunHit 10
松子 松子急救 aid stunHit 11
夏威夷果 夏威夷果修复 mend armor strike 13
碧根果 碧根果修复 mend strike 10
巴旦木 巴旦木屏障 barrier healHit shell 13
南瓜子 南瓜子修复 mend aid sting 14
牛肉干 牛肉干修复 mend bounce sting 12
猪肉脯 猪肉脯穿刺 sting trail stunHit 13
鱿鱼丝 鱿鱼丝留痕 trail stunHit strike 13
肉松 肉松补给 supply stunHit 11
薯条袋|薯条盒 薯条袋修复 mend strike pulse 13
虾条 虾条修复 mend strike recall 12
锅巴 锅巴震波 pulse recall 9
豆干|豆腐干 韧性缓冲 cushion guard mend 13
辣椒干 辣椒干修复 mend bounce trail 12
海苔 海苔修复 mend sting trail 13
冰棍|冰棒 冰封直刺 frost sting mend 13
雪糕 冰融回血 frost regen aid 15
甜品杯|冰淇淋杯 甜品杯修复 mend bounce spinDrain 12
冰淇淋球 冰球弹射 frost bounce orbit 13
双皮奶 双皮奶修复 mend tide absorb 13
龟苓膏 龟苓膏护壳 shell aid bounce 13
芒果布丁 芒果布丁修复 mend shell frost 13
芋圆 芋圆护壳 shell mend bounce 12
珍珠粉圆|粉圆 珍珠粉圆修复 mend bounce tide 12
西米露 西米露急救 aid mend bounce 13
曲奇|曲奇饼干 曲奇回响 echo cushion 11
苏打饼干 苏打饼干修复 mend shell orbit 14
夹心饼干|夹心饼 夹心饼干修复 mend orbit slide 13
威化饼|威化 威化饼修复 mend supply orbit 15
蛋卷|鸡蛋卷 蛋卷回春 regen gust cushion 13
泡芙 泡芙侧风 gust mine cushion 13
可颂|牛角包 可颂缓冲 cushion shell charge 14
法棍|法式长棍 硬面重击 armor strike supply 14
吐司 吐司缓冲 cushion shell orbit 14
面包片 面包片修复 mend shell gust 12
#烤点与街头菜
戚风蛋糕 戚风蛋糕修复 mend tide shell 13
芝士蛋糕|奶酪蛋糕 芝士蛋糕修复 mend supply guard 14
巧克力蛋糕 巧克力蛋糕修复 mend guard shell 13
纸杯蛋糕 纸杯蛋糕修复 mend shell pulse 13
草莓蛋糕 莓香分享 supply cushion pulse 14
提拉米苏 提拉米苏补给 supply pulse 11
瑞士卷 瑞士卷缓冲 cushion bounce mend 12
毛巾卷 毛巾卷弹射 bounce mend guard 12
千层蛋糕 千层蛋糕修复 mend tide pulse 13
磅蛋糕 磅蛋糕修复 mend supply shell 14
煎鸡蛋卷 煎鸡蛋卷灼烧 burn stunHit 11
烤肠 烤肠灼烧 burn stunHit sprint 14
炸猪排 炸猪排追击 sprint gust sting 12
炸鸡排 炸鸡排鼓舞 rally gust 11
鸡翅 鸡翅侧风 gust sting double 12
炸鸡腿 炸鸡腿穿刺 sting double rapid 12
薯饼 薯饼修复 mend double 10
炸鱼 炸鱼鼓舞 rally rapid 11
蛋包饭 蛋包饭修复 mend stunHit sprint 13
咖喱饭 咖喱饭修复 mend stunHit gust 12
意大利面|意面 意大利面修复 mend tide silenceHit 13
通心粉 通心粉接力 relay silenceHit 11
拉面 拉丝缠身 leash vine mend 13
荞麦面 荞麦面修复 mend vine reverse 12
凉面 凉面修复 mend vine silenceHit 13
牛肉粉 牛肉粉接力 relay leash reverse 12
炒面 炒面修复 mend reverse 9
拌粉 拌粉顺风 tailwind tide silenceHit 12
年糕条 年糕条修复 mend tide purge 13
脆面|干脆面 脆面修复 mend relay silenceHit 13
炒河粉|干炒牛河 炒河粉潮涌 tide thorn cut 13
牛排饭 牛排饭修复 mend tide cut 13
三文鱼寿司 三文鱼寿司破甲 cut swap bounce 12
饭团 饭团修复 mend supply swap 14
海苔卷|紫菜包饭 海苔卷修复 mend swap bounce 12
卷饼 卷饼修复 mend bounce rebound 12
墨西哥卷饼 墨西哥卷饼修复 mend leap 9
玉米饼 玉米饼修复 mend supply rebound 14
华夫饼|格子饼 华夫饼修复 mend thorn cut 13
松饼 松饼修复 mend tide rebound 13
煎饼果子 煎饼果子修复 mend flare strike 14
肉包 肉包修复 mend relay flare 14
小笼包 爆汁蒸汽 flare pulse mend 14
蒸饺 蒸饺重击 strike sap gust 12
虾饺 虾饺修复 mend sap gust 12
盒子饼|韭菜盒子 盒子饼修复 mend relay gust 12
烙饼 烙饼修复 mend cleanse flare 14
馕|馕饼 馕净化 cleanse regen flare 15
肠粉 肠粉回春 regen flare 12
粽子糖 粽子糖修复 mend relay strike 13
#菜园与水果摊
橘子|桔子 橘子潮涌 tide sap cushion 13
柑橘 柑橘潮涌 tide sap charge 14
青苹果|绿色苹果 青涩减速 slow sap mend 13
红苹果|红色苹果 熟果坠击 gravity strike 10
水蜜桃 水蜜桃修复 mend cushion crescendo 14
油桃 油桃修复 mend gust crescendo 13
雪梨 雪梨修复 mend crescendo frost 14
香梨 香梨修复 mend rally crescendo 15
红提|提子 红提潮涌 tide sap crescendo 14
青提|青葡萄 青提潮涌 tide sap anchor 12
莲子 莲子穿刺 sting slide rapid 11
杏干 杏干修复 mend rally slide 13
葡萄柚|西柚 葡萄柚疾旋 rapid absorb orbit 13
香瓜|甜瓜 香瓜修复 mend absorb spinDrain 13
牛奶枣|青枣 牛奶枣修复 mend mirror spinDrain 13
金瓜|小南瓜 金瓜修复 mend rally spinDrain 14
黄桃 黄桃修复 mend orbit sting 14
火参果 火参果修复 mend sting slide 12
蛇果 蛇果修复 mend sting rapid 12
西梅 鲜果助威 rally slide 11
樱桃番茄|圣女果 樱桃番茄修复 mend vine bounce 12
小黄瓜 小黄瓜修复 mend bounce cut 12
紫薯 紫芯滋补 mend supply cut 14
青椒 青椒修复 mend supply rapid 13
彩椒 彩椒修复 mend gravity tailwind 12
小米椒 辣劲上头 burn sprint mend 14
红辣椒 火辣灼心 burn shock 11
辣椒粉 辣椒粉修复 mend supply leash 14
蒜头 蒜头陷阱 vine bounce 9
生菜叶|菜叶 生菜叶修复 mend bounce gravity 12
花椰菜|菜花 花椰菜修复 mend spinDrain 10
紫洋葱 紫洋葱潮涌 tide aid spinDrain 14
小葱 小葱削弱 sap cleanse 10
大葱 大葱削弱 sap cleanse thorn 13
芥菜 芥菜修复 mend cleanse thorn 13
芥蓝 芥蓝急救 aid thorn 11
芥菜疙瘩|榨菜 芥菜疙瘩修复 mend thorn spinDrain 13
红豆 红豆修复 mend barrier spinDrain 13
绿豆 绿豆修复 mend spinDrain sap 13
黑豆 黑豆修复 mend aid spinDrain 14
鸭蛋 鸭蛋格挡 guard reverse 9
鹌鹑蛋 鹌鹑蛋逆转 reverse pulse charge 13
鸡蛋壳|蛋壳 脆壳格挡 absorb thorn reverse 12
咸蛋黄 咸蛋黄补给 supply pulse charge 15
香菇 香菇修复 mend shell drain 14
茶树菇 茶树菇修复 mend shell reverse 12
松茸 松茸镜返 mirror drain 11
海鲜菇 海鲜菇修复 mend supply drain 15
冬菇干|干香菇 冬菇干修复 mend guard reverse 12
白蘑菇|口蘑 白蘑菇修复 mend reverse pulse 12
#传统节庆与民俗
鞭炮|爆竹 连环炸响 mine echo gust 14
烟花棒|仙女棒 烟花棒鼓舞 rally pulse strike 14
烟花筒 烟花筒重击 strike flare 11
孔明灯 祈愿升空 aid gust flare 14
走马灯 灯影轮回 rapid recall flare 12
宫灯 宫灯爆发 flare rally trail 15
水灯|河灯 水灯潮涌 tide trail orbit 14
纸灯笼 纸灯笼爆发 flare gust orbit 14
彩球 彩球环星 orbit pulse 11
花车|巡游花车 花车换挡 gear rally 11
春联|对联 对仗双击 double fortify 11
横批 横批回能 healHit center barrier 13
福字|福字贴 福到万家 supply center barrier 14
红绳 千里相牵 leash relay center 13
平安结 平安结屏障 barrier gust rewind 12
铜铃|铃铛 铜铃回响 echo gust leash 13
风铃 风铃侧风 gust leash rewind 12
油纸伞 油纸伞屏障 barrier fortify rewind 14
扇面 扇面修复 mend cut 10
团扇 团扇疾旋 rapid healHit center 12
京剧脸谱|脸谱 瞬息变脸 swap mirror flare 14
戏曲面具|面具 戏曲面具修复 mend rally bounce 13
皮影|皮影人偶 影随身动 slide leash thorn 12
舞扇 舞扇疾旋 rapid echo swap 13
手摇鼓 手摇鼓回响 echo swap slide 13
腰铃 腰铃回响 echo rally leap 14
龙舟桨 龙舟桨迷踪 slide leash flare 13
舞龙绣球|龙珠 舞龙绣球环星 orbit leash flare 15
香囊|香包 香囊爆发 flare bounce thorn 13
五彩绳 五彩绳牵引 leash rally bounce 13
香炉 香炉装甲 armor healHit center 13
线香|香棒 线香牵引 leash healHit center 13
盘香 盘香归心 center sap cleanse 13
莲花灯 莲花灯爆发 flare teamCleanse 11
如意 如意净化 cleanse guard charge 14
元宝|金元宝 元宝格挡 guard charge armor 14
铜镜 古镜回光 mirror flare charge 15
玉佩 玉佩净场 teamCleanse armor 11
玉镯 玉镯装甲 armor healHit sap 13
桃木剑 驱邪破障 cut teamCleanse mend 13
圣诞树 树下赠礼 supply orbit rapid 14
圣诞帽 圣诞帽鼓舞 rally rapid charge 14
圣诞袜 圣诞袜充能 charge recall tailwind 12
圣诞球 圣诞球环星 orbit recall tailwind 12
圣诞花环 圣诞花环环星 orbit tailwind escape 12
南瓜灯 鬼火埋伏 burn mine mend 15
万圣节面具 万圣节面具修复 mend escape 9
彩蛋|复活节彩蛋 彩蛋续命 rescue orbit 12
情人节巧克力|心形巧克力 情人节巧克力环星 orbit rapid charge 14
许愿瓶|漂流瓶 许愿瓶鼓舞 rally rapid recall 12
#景点与地标
长城|万里长城|长城模型|greatwall 万里联防 armor fortify center 14
故宫|紫禁城 九重宫阙 barrier anchor thorn 12
天安门 天安门封印 jam barrier thorn 13
天坛|祈年殿 圜丘回音 center echo 11
颐和园 颐和园归位 recall pulse armor 12
鸟巢体育场|国家体育场 鸟巢体育场斜掠 leap pulse armor 12
水立方 水泡屏障 tide barrier armor 13
东方明珠|东方明珠塔 东方明珠联防 fortify armor thorn 14
上海中心大厦 上海中心大厦潮涌 tide center anchor 12
广州塔|小蛮腰 广州塔环星 orbit anchor barrier 13
埃菲尔铁塔|巴黎铁塔 埃菲尔铁塔环星 orbit armor 11
大本钟|伊丽莎白塔 午夜钟鸣 echo rewind teamHaste 14
自由女神像 自由女神像追踪 lock echo blink 13
比萨斜塔 倾斜不倒 leap rescue orbit 14
凯旋门 凯旋门封印 jam blink 10
罗马斗兽场 罗马斗兽场领跑 teamHaste center 11
悉尼歌剧院 悉尼歌剧院环星 orbit mirror lock 13
伦敦塔桥 伦敦塔桥环星 orbit mirror echo 15
金门大桥 金门大桥封印 jam armor flare 14
哈利法塔|迪拜塔 哈利法塔环星 orbit teamHaste flare 15
长江 万里奔流 tide sprint tailwind 12
黄河 九曲回澜 tide recall sprint 12
西湖 平湖秋月 tide mirror leash 13
洞庭湖 洞庭湖潮涌 tide relay push 13
鄱阳湖 鄱阳湖潮涌 tide gravity tailwind 12
青海湖 青海湖潮涌 tide gravity sprint 13
太平洋 洋流席卷 tide gust orbit 13
大西洋 大西洋潮涌 tide relay sprint 13
尼罗河 尼罗河潮涌 tide tailwind leash 12
亚马孙河|亚马逊河 亚马孙河潮涌 tide sprint leash 13
珠穆朗玛峰|珠峰 极巅冰封 frost anchor guard 12
黄山 黄山定势 anchor teamThorns center 12
泰山 泰山压顶 strike pulse anchor 12
华山 华山定势 anchor flare 10
峨眉山 峨眉山定势 anchor flare gust 12
富士山 雪顶喷发 frost flare 11
喜马拉雅山|喜马拉雅山脉 喜马拉雅山定势 anchor shell strike 12
撒哈拉沙漠 撒哈拉沙漠陷阱 vine cleanse 10
大峡谷|科罗拉多大峡谷 大峡谷格挡 guard center strike 13
东非大裂谷 东非大裂谷反击 teamThorns center 11
太阳系模型 太阳系模型汲取 drain orbit 12
月球仪 绕月运行 orbit tide gravity 14
火星仪 火星仪环星 orbit gravity mirror 14
星图 星图环星 orbit aid gravity 15
星空投影灯 星空投影灯环星 orbit mirror sting 14
日晷 日影倒流 rewind trail orbit 14
浑天仪 天轨推演 orbit rapid sting 13
风水罗盘 风水罗盘潮涌 tide aid rapid 13
航海图|海图 航海图潮涌 tide drain 11
地形图 地形图环星 orbit gravity sting 14
#汽车部件
车灯|汽车大灯|前照灯 车灯换挡 gear bounce dash 11
尾灯|汽车尾灯 尾灯爆发 flare rally dash 14
刹车灯 刹车灯换挡 gear dash flare 13
雾灯 雾灯爆发 flare gust slide 12
转向灯 转向灯爆发 flare gust mirror 13
车窗|汽车玻璃 车窗换挡 gear rally slide 13
挡风玻璃 挡风玻璃镜返 mirror regen 11
雨刷|雨刮器 雨刷回春 regen bounce 10
遮阳板 遮阳板屏障 barrier bounce 9
车顶天窗|天窗 车顶天窗换挡 gear rally dash 13
仪表盘|汽车仪表 仪表盘环星 orbit lock gear 13
中控屏 中控屏换挡 gear center 10
导航仪|车载导航 全队导航 center tailwind focus 12
油门|油门踏板 一脚到底 gear boost jam 12
刹车|刹车踏板 紧急制动 brake slow gear 12
离合器|离合器踏板 离合器疾旋 rapid gust swap 11
挡把|换挡杆 挡把侧风 gust swap lock 11
手刹 甩尾漂移 brake slide 8
车喇叭 车喇叭换挡 gear lock center 12
车标|汽车标志 车标换挡 gear center tailwind 12
汽车座椅 汽车座椅定势 anchor cushion armor 12
汽车头枕 汽车头枕缓冲 cushion fortify armor 14
儿童增高垫 儿童增高垫缓冲 cushion anchor barrier 12
车门 车门封印 jam barrier push 13
车门把手 车门把手封印 jam thorn 10
引擎盖|发动机盖 遮护引擎 armor gear fortify 14
后备箱|行李厢 后备箱弹射 bounce rebound cushion 12
保险杠|防撞梁 前杠回弹 armor rebound barrier 13
挡泥板 挡泥板定势 anchor cushion thorn 12
车顶行李架 车顶行李架定势 anchor fortify barrier 13
雪地轮胎|防滑轮胎 雪地轮胎霜冻 frost orbit rebound 14
备胎 备胎弹射 bounce rebound shell 12
轮圈 轮圈环星 orbit rebound 11
轮毂盖 轮毂盖疾旋 rapid teamHaste shell 12
轮胎气门嘴 轮胎气门嘴封印 jam sting 10
轮胎扳手 轮胎扳手疾旋 rapid armor double 12
刹车盘 刹车盘换挡 gear double cut 13
刹车片 刹车片换挡 gear teamHaste cut 13
减震器|避震器 弹簧缓冲 cushion anchor orbit 13
传动轴 传动轴弹射 bounce rebound sting 12
排气管|汽车尾气管 排气管冲阵 dash echo gravity 13
进气格栅 进气格栅补给 supply echo 12
油箱 油箱引力 gravity spinDrain burn 14
加油口盖 加油口盖夺速 spinDrain push 10
机油桶|机油瓶 机油桶击退 push burn gust 13
水箱|散热水箱 水箱潮涌 tide supply gust 13
活塞 活塞侧风 gust dash echo 12
火花塞 火花塞灼烧 burn gust dash 12
涡轮增压器 涡轮全开 rapid sprint dash 11
发动机皮带 发动机皮带牵引 leash supply 11
#两轮车与通勤
电动滑板车 电动滑板车定势 anchor bounce strike 11
折叠自行车 折叠自行车换挡 gear strike leash 13
共享电单车 共享电单车换挡 gear leash lock 12
死飞自行车|死飞 死飞自行车换挡 gear teamHaste lock 12
双人自行车|双人单车 双人冲线 relay gear pass 12
电动三轮车 电动三轮车换挡 gear rapid bounce 11
货运三轮车 货运三轮车换挡 gear rapid strike 12
黄包车|人力车 黄包车修复 mend teamHaste 11
老年代步车 老年代步车换挡 gear bounce strike 12
沙滩车 沙滩车潮涌 tide strike leash 13
自行车轮|自行车轮胎 自行车轮换挡 gear sting tide 13
自行车链条|车链子 链传加速 leash gear relay 13
自行车把|自行车车把|车把手 自行车把换挡 gear cushion 10
自行车脚踏板|脚蹬 自行车脚踏板定势 anchor orbit cut 13
自行车座|车座 自行车座定势 anchor orbit tailwind 12
自行车车架 自行车车架定势 anchor relay 11
自行车铃铛|车铃 自行车铃铛换挡 gear cut 10
自行车锁 自行车锁封印 jam tailwind sting 12
自行车篮|车筐 自行车篮换挡 gear sting cushion 13
自行车灯 自行车灯换挡 gear relay tide 13
摩托车头盔 摩托车头盔屏障 barrier anchor mirror 12
摩托车后视镜 摩托车后视镜镜返 mirror guard shell 13
摩托车车把|摩托车把手 摩托车车把换挡 gear guard shell 13
摩托车尾箱 摩托车尾箱换挡 gear teamHaste shell 13
摩托车排气管 摩托车排气管换挡 gear gust pulse 12
摩托车护膝 摩托车护膝换挡 gear pulse cleanse 13
骑行手套 骑行手套净化 cleanse blink anchor 12
骑行眼镜 骑行眼镜镜返 mirror teamHaste 11
护颈套|骑行面罩 护颈套屏障 barrier anchor guard 12
骑行码表 骑行码表镜返 mirror guard gust 12
火车头|机车头 全队牵引 teamHaste leash gear 13
地铁车厢 同车共行 teamHaste gear thorn 13
铁路道口 铁路道口装甲 armor center dash 12
站牌 站牌冲阵 dash leash sprint 12
高铁站 高铁站装甲 armor leash sprint 13
汽车客运站 汽车客运站换挡 gear teamHaste sprint 13
候车室 候车室换挡 gear rapid thorn 12
售票机|自动售票机 售票机弹射 bounce thorn 9
检票口 检票口反刺 thorn center 10
行李传送带 行李传送带牵引 leash teamHaste thorn 13
航站楼 航站楼定势 anchor lock orbit 12
飞机舷窗 飞机舷窗斜掠 leap orbit gust 12
飞机起落架 飞机起落架定势 anchor gust tailwind 10
直升机螺旋桨 直升机螺旋桨疾旋 rapid teamHaste flare 13
无人机遥控器 无人机遥控器护壳 shell flare guard 14
无人机桨叶 无人机桨叶爆发 flare guard 11
降落伞包 降落伞包修复 mend guard swap 13
船头 船头领跑 teamHaste swap 11
船尾 船尾追踪 lock orbit gust 12
船舱 船舱环星 orbit gust tailwind 12
#工程与农机
盾构机 旋盾掘进 armor rapid barrier 12
压实机 压实机反击 teamThorns push 11
平地机 平地机重击 strike gear gust 12
打桩机 定点重锤 anchor stunHit gear 12
夯土机 夯土机侧风 gust stunHit 9
铲斗|挖斗 铲斗反击 teamThorns stunHit anchor 12
挖掘机履带|履带 挖掘机履带牵引 leash anchor armor 12
推土铲 推土铲弹射 bounce armor push 12
沥青摊铺机 沥青摊铺机装甲 armor push strike 13
路面切割机 路面切割机修复 mend teamThorns 11
龙门吊 龙门吊封印 jam leash orbit 14
起重吊钩|吊钩 起重吊钩牵引 leash orbit recall 13
绞盘 绞盘归位 recall armor 9
输送机 输送机鼓舞 rally armor 11
液压缸 液压缸换挡 gear shell charge 14
气缸 气缸护壳 shell charge gravity 14
焊枪 焊枪灼烧 burn charge gravity 15
高压水枪|洗车枪 水柱击退 tide push rally 14
空压机|空气压缩机 空压机牵引 leash orbit armor 14
柴油发电机 柴油发电机缓冲 cushion orbit recall 13
砂轮机 砂轮机疾旋 rapid cut stunHit 12
冲击钻 冲击钻反击 teamThorns cut stunHit 13
台钻 台钻定势 anchor stunHit thorn 12
钻床 钻床反刺 thorn shell crescendo 14
铣床 铣床护壳 shell crescendo 11
数控机床 数控机床反击 teamThorns crescendo 11
车床 车床换挡 gear orbit rapid 13
切割机 切割机破甲 cut orbit stunHit 14
打磨机 磨去锋芒 rapid sap 9
激光切割机 热线切割 cut burn 11
播种机 播种机击退 push tailwind 9
插秧机 插秧机顺风 tailwind thorn 9
农用喷雾器 农用喷雾器反刺 thorn vine lifesteal 13
犁|犁头 犁鼓舞 rally vine lifesteal 14
脱粒机 脱粒机噬能 lifesteal trail 10
打谷机 打谷机留痕 trail rapid tide 12
农用无人机 农用无人机疾旋 rapid tide push 12
旋耕机 旋耕机疾旋 rapid rally tide 13
轧草机|铡草机 轧草机击退 push tailwind thorn 12
风箱 风箱侧风 gust tailwind thorn 11
缝纫机踏板 缝纫机踏板定势 anchor armor cut 12
纺车 纺车换挡 gear supply cut 14
织布机 织布机缓冲 cushion rapid healHit 12
印刷机 印刷机回能 healHit purge sprint 13
制冰机 制冰机霜冻 frost healHit 10
磨面机|磨粉设备 磨面机修复 mend supply purge 14
石磨 石磨定势 anchor sprint cut 12
碾米机 碾米机追击 sprint armor cut 13
搅面机|和面机 搅面机修复 mend armor cut 13
绞盘手柄 绞盘手柄补给 supply cut rapid 13
#五金与材料
扁头螺丝 扁头螺丝牵引 leash mend guard 13
刺钉|图画钉 刺钉穿刺 sting mend guard 13
木螺丝 木螺丝格挡 guard cut 10
膨胀螺栓 膨胀螺栓反击 teamThorns cut armor 13
螺栓 螺栓装甲 armor anchor thorn 12
六角螺母 六角螺母穿刺 sting anchor pulse 12
弹簧垫圈 弹簧垫圈缓冲 cushion thorn pulse 13
金属片 金属片反击 teamThorns pulse leash 13
铁板 铁板定势 anchor leash mend 12
钢丝 钢丝装甲 armor mend guard 13
铁链 铁索连环 leash gravity lifesteal 13
钢丝绳 钢丝绳牵引 leash fortify bounce 13
拉簧 拉簧环星 orbit strike leash 14
弹片 弹片重击 strike leash swap 13
滚珠|钢珠 滚珠牵引 leash swap reverse 12
万向轮 万向轮疾旋 rapid fortify 11
皮带轮 皮带轮牵引 leash reverse vine 12
飞轮 飞轮疾旋 rapid vine bounce 11
联轴器 联轴器噬能 lifesteal bounce 9
锁芯 锁芯封印 jam fortify bounce 13
尖嘴钳 尖嘴钳穿刺 sting gravity 10
水口钳|斜嘴钳 水口钳潮涌 tide recall stunHit 12
大力钳 大力钳震停 stunHit purge 10
钢锯 钢锯破甲 cut teamThorns purge 13
弓锯 弓锯破甲 cut thorn rapid 12
羊角锤 羊角锤穿刺 sting cut rapid 12
橡皮锤|橡胶锤 橡皮锤破甲 cut rapid gravity 12
撬棍 撬棍反击 teamThorns rapid 11
凿子|木凿 凿子穿刺 sting gravity recall 12
刨子|木刨 刨子归位 recall stunHit 9
电工刀 电工刀穿刺 sting trail rapid 12
铆钉枪 铆钉枪穿刺 sting fortify rapid 13
热风枪 热风枪灼烧 burn reverse mirror 13
泡沫胶|发泡胶 泡沫胶陷阱 vine mirror 10
玻璃胶 玻璃胶陷阱 vine lock sap 12
塞尺 塞尺联防 fortify sap swap 14
直角尺 直角尺穿刺 sting swap double 13
墨斗 墨斗留痕 trail double rapid 12
水平仪支架 水平仪支架定势 anchor trail rapid 11
工具板|洞洞板 工具板定势 anchor fortify rapid 12
木头|木块 木头屏障 barrier cushion thorn 13
木条|木方 木条缓冲 cushion thorn bounce 12
竹片 竹片反刺 thorn bounce orbit 13
竹签 竹签反击 teamThorns bounce 11
亚克力板 亚克力板定势 anchor orbit guard 13
塑料板 塑料板定势 anchor guard tide 12
海绵垫 海绵垫缓冲 cushion silenceHit 10
橡胶圈 橡胶圈陷阱 vine teamThorns tide 13
橡胶管 橡胶管陷阱 vine barrier cushion 13
软管|水软管 软管缓冲 cushion thorn orbit 14
#矿石与自然材料
紫水晶 紫水晶潮涌 tide charge barrier 14
白水晶 白水晶潮涌 tide escort sting 14
粉水晶 粉水晶潮涌 tide sting pulse 13
石英|石英石 石英定势 anchor pulse 9
玛瑙 玛瑙连击 double orbit mirror 14
翡翠 翡翠护送 escort orbit mirror 15
玉石|玉 玉石定势 anchor mirror charge 13
红宝石 红宝石定势 anchor flare charge 14
蓝宝石 蓝宝石定势 anchor charge barrier 13
绿宝石|祖母绿 绿宝石定势 anchor escort barrier 13
花岗岩 花岗岩定势 anchor mirror rapid 11
大理石 大理石定势 anchor mirror stunHit 12
石灰岩 石灰岩定势 anchor rapid stunHit 11
砂岩 砂岩定势 anchor teamThorns bounce 11
页岩 页岩定势 anchor bounce guard 11
黑曜石 黑镜护甲 mirror armor guard 13
浮石 浮石定势 anchor armor rapid 11
鹅卵石 鹅卵石定势 anchor teamThorns mirror 12
碎石|石子 碎石定势 anchor mirror bounce 11
砾石|砂砾 砾石定势 anchor mirror guard 12
煤炭|煤 煤炭穿刺 sting drain 11
铁矿石 铁矿石装甲 armor escort drain 15
铜矿石 铜矿石定势 anchor spinDrain 9
金矿石 金矿石定势 anchor tide thorn 12
磁铁矿 磁场聚拢 gravity pull armor 13
水银|汞 水银潮涌 tide escort armor 14
黄金|金块 黄金破甲 cut gravity 10
银块 银块引力 gravity sting drain 14
铜块 铜块穿刺 sting drain spinDrain 14
铝块 铝块护送 escort drain 12
琥珀 琥珀冲阵 dash rescue 10
绿松石 绿松石定势 anchor rescue cleanse 13
孔雀石 孔雀石定势 anchor cleanse trail 12
青金石 青金石定势 anchor teamThorns trail 12
萤石 萤石定势 anchor reverse 8
石膏晶体 石膏晶体镜返 mirror reverse slide 11
陨铁 陨铁装甲 armor orbit slide 13
盐晶|岩盐 盐晶镜返 mirror teamThorns slide 12
石英砂 石英砂定势 anchor dash 8
水泥砖|空心砖 水泥砖潮涌 tide rescue cleanse 14
羽毛 轻羽飘移 escape gust bounce 10
鸟蛋|鸟卵 鸟蛋斜掠 leap teamThorns tailwind 11
鹿角 鹿角穿刺 sting tailwind leash 12
牛角 牛角穿刺 sting leash absorb 13
羊角 羊角穿刺 sting gust absorb 12
象牙 象牙穿刺 sting teamThorns absorb 13
鲨鱼牙|鲨鱼齿 锯齿撕咬 sting cut shell 13
海螺 海螺潮涌 tide charge bounce 13
海贝|扇贝壳 海贝潮涌 tide bounce tailwind 11
珍珠母贝 珍珠母贝反击 teamThorns tailwind leash 12
#树木与花果
柳叶 柳叶回春 regen center shell 14
枫叶 霜叶飘飞 frost gust center 12
银杏叶 银杏叶护壳 shell charge tailwind 13
松针 松针穿刺 sting aid charge 15
竹叶 竹叶顺风 tailwind orbit healHit 13
荷叶 滴水不沾 cleanse tide orbit 14
桑叶 桑叶回能 healHit center shell 13
芭蕉叶 芭蕉叶急救 aid regen shell 15
四叶草标本|压花标本 四叶草标本回春 regen center tailwind 13
树根 扎根生长 anchor regen center 13
树枝 树枝牵引 leash anchor mirror 12
树干 树干修复 mend escort 11
树皮 树皮镜返 mirror lock vine 12
树桩 寸步不移 anchor shell lock 11
年轮 岁月成环 orbit rewind rapid 13
树苗|幼苗 树苗护送 escort orbit vine 15
种子 破土新生 rescue mend 11
树脂 树脂侧风 gust leash mirror 12
松枝 松枝牵引 leash anchor orbit 13
树藤 树藤牵引 leash escort mirror 14
桦树|白桦树 桦树定势 anchor regen thorn 13
榆树 榆树回春 regen thorn shell 14
槐树 槐树反刺 thorn shell cushion 13
杉树 杉树急救 aid shell cushion 14
桉树 桉树缓冲 cushion gravity 10
樟树|香樟树 樟树引力 gravity armor anchor 12
桑树 桑树装甲 armor anchor regen 13
紫藤|紫藤花 紫藤牵引 leash aid armor 14
棕榈叶 棕榈叶定势 anchor regen cushion 13
柳絮 柳絮回春 regen thorn cushion 14
山茶树 山茶树修复 mend slide shell 12
石榴树 石榴树定势 anchor relay shell 12
枣树 枣树修复 mend gust slide 11
核桃树 核桃树修复 mend gust sprint 12
芒果树 芒果树修复 mend gust armor 12
柠檬树 柠檬树接力 relay healHit gust 12
柚子树 柚子树侧风 gust orbit slide 12
杏树 杏树环星 orbit slide shell 13
李树 李树迷踪 slide shell healHit 12
樱桃树 樱桃树修复 mend relay shell 13
木兰花|玉兰花 木兰花震荡 shock drain sting 14
迎春花 迎春花汲取 drain sting barrier 14
一品红 一品红穿刺 sting barrier blink 13
紫罗兰 紫罗兰急救 aid barrier blink 14
矢车菊 矢车菊换挡 gear blink 10
勿忘我 勿忘我留痕 trail flare leash 14
芍药 芍药修复 mend flare leash 14
芙蓉花 芙蓉花急救 aid leash shock 14
木槿花 木槿花震荡 shock drain barrier 14
向日葵花盘|葵花盘 向日葵花盘环星 orbit drain sting 15
#山野与水岸
山坡 山坡定势 anchor thorn bounce 11
山顶 山顶定势 anchor teamCleanse bounce 11
山脊 山脊定势 anchor silenceHit armor 12
山脚 山脚定势 anchor armor escape 11
峭壁岩洞|岩洞 峭壁岩洞定势 anchor armor lock 11
沙洲 沙洲陷阱 vine teamCleanse center 13
浅滩石|河石 浅滩石潮涌 tide shell pulse 13
大石头|巨石 大石头定势 anchor pulse thorn 12
岩壁 岩壁定势 anchor thorn silenceHit 12
石林 石林定势 anchor teamCleanse silenceHit 12
沙砾地 沙砾地陷阱 vine slow gravity 13
沙地 沙地陷阱 vine gravity anchor 12
沙坑 沙坑陷阱 vine anchor gust 11
戈壁|戈壁滩 戈壁联防 fortify gust charge 14
沼泽地|泥沼 深沼缚足 vine slow charge 14
绿地|草坪 绿地留痕 trail vine slow 13
竹林小路|林间小路 竹林小路陷阱 vine slow anchor 12
泥地 泥地陷阱 vine fortify slow 14
泥石流 泥石流陷阱 vine slow gust 12
山体滑坡 山体滑坡定势 anchor gravity gust 11
溪边 溪边牵引 leash drain 11
河堤 河堤潮涌 tide teamCleanse drain 14
湖面 湖面修复 mend tide tailwind 12
浪花泡沫|海泡沫 浪花泡沫潮涌 tide tailwind gust 11
海水 海水潮涌 tide gravity gust 12
潮汐池 潮汐池潮涌 tide teamCleanse gravity 13
岸边|河岸 岸边潮涌 tide gust leash 12
河床 河床潮涌 tide orbit leash 14
河口 河口潮涌 tide leash drain 14
码头栈桥 码头栈桥净场 teamCleanse drain 11
冰凌 冰凌霜冻 frost barrier mirror 13
冰河 冰河潮涌 tide barrier purge 13
冰层 冰层霜冻 frost mirror purge 13
冰窟窿 冰窟窿霜冻 frost fortify purge 14
冰雕 冰雕霜冻 frost orbit blink 14
雪花 六角冰晶 frost orbit leap 13
雪松 雪松霜冻 frost blink barrier 13
海风 海风潮涌 tide fortify spinDrain 14
海雾 海雾潮涌 tide frost barrier 13
露水珠|小水珠 露水珠潮涌 tide barrier orbit 14
层云|低层云 层云换挡 gear gust trail 12
雷雨 暴雨惊雷 tide shock teamCleanse 13
闪电云 闪电云爆发 flare trail reverse 13
暴风雪 风雪封路 frost vine 10
冰霜 冰霜霜冻 frost reverse 9
尘埃|灰尘 尘埃净场 teamCleanse jam 11
烟尘 烟尘伏雷 mine shock gear 14
浪尖 浪尖潮涌 tide shock gear 13
火把 火把灼烧 burn gear gust 13
火球 烈焰爆裂 burn flare teamCleanse 15
#更多哺乳动物
美洲豹 美洲豹追击 sprint sting lifesteal 13
雪豹 雪地突袭 frost dash sprint 12
美洲狮 美洲狮噬能 lifesteal lock cut 12
黑豹 黑豹追击 sprint teamHaste 11
猞猁|猞猁猫 猞猁破甲 cut strike escape 12
豹猫 豹猫追击 sprint strike escape 12
薮猫 薮猫追击 sprint escape sting 12
狞猫 狞猫追击 sprint teamHaste dash 12
鼩鼱|尖嘴鼠 鼩鼱追击 sprint sting cut 13
蜜獾 蜜獾穿刺 sting lifesteal lock 12
马来熊 马来熊缓冲 cushion regen gravity 14
眼镜熊 眼镜熊镜返 mirror teamThorns regen 14
浣熊犬|貉 浣熊犬追击 sprint healHit gravity 13
貂熊|狼獾 貂熊引力 gravity anchor guard 12
鼬|黄鼠狼 鼬定势 anchor guard armor 12
臭鼬 臭气驱散 push sap teamThorns 13
獾 獾护壳 shell armor cushion 13
旱獭|土拨鼠 旱獭装甲 armor cushion regen 14
花栗鼠 花栗鼠缓冲 cushion regen guard 14
鼯鼠|飞鼠 鼯鼠反击 teamThorns regen 11
长臂猿 长臂猿顺风 tailwind double gravity 12
金丝猴 金丝猴连击 double gravity spinDrain 13
狒狒 狒狒引力 gravity spinDrain lock 12
山魈 山魈定势 anchor teamHaste spinDrain 12
黑猩猩 黑猩猩追踪 lock escape leash 11
红毛猩猩 红毛猩猩闪避 escape leash orbit 13
树袋鼯|蜜袋鼯 树袋鼯陷阱 vine leash orbit 14
眼镜猴 眼镜猴镜返 mirror teamHaste orbit 14
刺豚鼠 刺豚鼠穿刺 sting tailwind double 12
野兔|灰兔 野兔连击 double gravity lock 12
黑犀牛 黑犀牛定势 anchor thorn strike 12
白犀牛 白犀牛领跑 teamHaste thorn 11
水牛 水牛潮涌 tide strike armor 13
小牛|牛犊 小牛装甲 armor lock gear 12
羊羔|小羊 羊羔装甲 armor lock bounce 11
绵羊 绵羊缓冲 cushion teamHaste lock 12
马驹|小马 马驹换挡 gear bounce anchor 11
野马 野马弹射 bounce anchor lock 10
野驴 野驴定势 anchor thorn lock 11
羚牛 羚牛领跑 teamHaste thorn strike 13
北极狐 北极狐加速 boost blink stunHit 12
沙漠狐|耳廓狐 沙漠狐陷阱 vine blink stunHit 13
象海豹 象海豹追击 sprint stunHit tide 13
海牛 海牛潮涌 tide teamHaste gravity 13
儒艮 儒艮引力 gravity anchor rescue 13
独角鲸 破浪长刺 tide sting anchor 12
白鲸 白鲸续命 rescue sap 11
座头鲸 座头鲸定势 anchor teamHaste sap 12
抹香鲸 抹香鲸加速 boost blink tide 12
蓝鲸 深海长歌 tide echo blink 14
#羽翼与爬虫
乌鸫 乌鸫顺风 tailwind double gust 11
椋鸟 椋鸟斜掠 leap relay 11
八哥 八哥侧风 gust escape lock 10
鹩哥 鹩哥闪避 escape lock cut 11
画眉鸟 画眉鸟斜掠 leap lock 8
百灵鸟 百灵鸟斜掠 leap relay cut 12
金丝雀 金丝雀冲阵 dash sting tailwind 11
山雀 山雀定势 anchor sting tailwind 11
知更鸟|红胸知更鸟 知更鸟斜掠 leap tailwind double 11
鸲|红尾鸲 鸲接力 relay double gust 12
金刚鹦鹉 金刚鹦鹉追踪 lock orbit echo 14
虎皮鹦鹉 虎皮鹦鹉追击 sprint orbit echo 15
玄凤鹦鹉 玄凤鹦鹉回响 echo swap gust 13
凤头鹦鹉 凤头鹦鹉领跑 teamHaste swap gust 12
白头鹎 白头鹎侧风 gust blink 9
杜鹃鸟|布谷鸟 杜鹃鸟斜掠 leap rapid tailwind 10
夜莺 夜莺疾旋 rapid tailwind lock 10
戴胜|戴胜鸟 戴胜领跑 teamHaste tailwind lock 11
啄花鸟 啄花鸟斜掠 leap lock orbit 12
长尾山雀 长尾山雀定势 anchor orbit echo 14
鸬鹚 鸬鹚潮涌 tide bounce strike 12
鹈鹕 鹈鹕接力 relay bounce strike 12
鹳|白鹳 鹳重击 strike leash healHit 13
鸳鸯 鸳鸯牵引 leash healHit guard 13
野鸭|绿头鸭 野鸭回能 healHit guard 10
黑天鹅 暗羽滑行 slide tide relay 12
鸿雁|雁 鸿雁回勾 pull armor bounce 12
灰鹤 灰鹤装甲 armor tide bounce 12
信天翁 信天翁潮涌 tide bounce healHit 12
海鹦 海鹦潮涌 tide relay strike 13
变色树蜥|树蜥 变色树蜥护壳 shell sap 10
科莫多巨蜥|巨蜥 科莫多巨蜥护壳 shell sting slide 12
鬣蜥 鬣蜥护壳 shell thorn slide 12
石龙子 石龙子定势 anchor teamHaste slide 11
蛇蜥 蛇蜥护壳 shell lifesteal vine 13
蟒蛇 盘身绞缚 leash spinDrain 10
响尾蛇 尾铃威慑 echo sap shell 14
眼镜王蛇 眼镜王蛇护壳 shell teamHaste 11
竹叶青蛇 竹叶青蛇护壳 shell sap sting 13
蝰蛇 蝰蛇护壳 shell sting lifesteal 13
树蛙 树蛙缓冲 cushion dash rescue 13
牛蛙 牛蛙接力 relay dash rescue 13
雨蛙 雨蛙续命 rescue spinDrain 11
蝾螈 蝾螈夺速 spinDrain bounce 9
六角恐龙|美西螈 断肢再生 rescue regen sting 15
箭毒蛙 箭毒蛙接力 relay purge 11
鳄龟 甲壳撕咬 shell sting double 13
巴西龟 巴西龟护壳 shell stunHit 10
陆龟 陆龟护壳 shell cushion rescue 14
箱龟 箱龟护壳 shell relay 11
#昆虫与海底
大黄蜂|胡蜂|大胡蜂 大黄蜂追击 sprint dash sting 12
熊蜂 熊蜂追击 sprint escape stunHit 12
食蚜蝇 食蚜蝇修复 mend sting tailwind 12
蜂蛹 蜂蛹追击 sprint teamThorns 11
蝶蛹 蝶蛹疾旋 rapid tailwind trail 11
蚕茧 蚕茧疾旋 rapid tailwind dash 10
蛾茧 蛾茧顺风 tailwind trail dash 11
独角仙 角力掀翻 sting push teamThorns 13
锹形虫 锹形虫追击 sprint dash stunHit 12
天牛 天牛闪避 escape sting stunHit 12
屎壳郎|蜣螂 屎壳郎护壳 shell jam purge 13
蠹虫 蠹虫追击 sprint relay purge 13
螟蛾 螟蛾弹射 bounce silenceHit 9
枯叶蝶 拟态脱身 slide escape silenceHit 11
凤蝶 凤蝶穿刺 sting cut jam 13
菜粉蝶 菜粉蝶修复 mend relay cut 13
螽斯 螽斯护壳 shell thorn jam 13
竹节虫 竹节虫追击 sprint thorn 10
豆娘 豆娘修复 mend jam 10
水黾 水黾潮涌 tide relay purge 13
跳蚤 跳蚤弹射 bounce gust slide 10
虱子 虱子迷踪 slide push vine 12
螨虫 螨虫追击 sprint push vine 13
蜱虫 蜱虫追击 sprint teamThorns vine 13
蚜虫 蚜虫追击 sprint purge drain 14
蚁狮 蚁狮驱散 purge drain leash 14
蛛网|蜘蛛网 丝网束缚 vine leash drain 14
蜘蛛卵囊 蜘蛛卵囊反击 teamThorns leash 11
蜂蜜巢|蜂巢蜜 蜂蜜巢追击 sprint gust slide 11
蝉蜕 蝉蜕迷踪 slide push sprint 12
斑马鱼 斑马鱼定势 anchor tide rapid 11
龙鱼 龙鱼接力 relay tide rapid 12
罗非鱼 罗非鱼潮涌 tide rapid lifesteal 12
鳕鱼 鳕鱼疾旋 rapid gravity lifesteal 12
秋刀鱼 秋刀鱼穿刺 sting gravity lifesteal 13
沙丁鱼 沙丁鱼陷阱 vine relay lifesteal 13
鲱鱼 鲱鱼制动 brake cut anchor 11
鲳鱼 鲳鱼破甲 cut anchor tide 12
海鳗 海鳗潮涌 tide anchor lifesteal 12
海龙 海龙潮涌 tide relay gravity 13
梭子蟹 梭子蟹护壳 shell healHit vine 13
大闸蟹 双钳封锁 double silenceHit 10
青蟹 青蟹护壳 shell orbit silenceHit 14
皮皮虾|濑尿虾 弹簧重拳 bounce strike mend 12
基围虾 基围虾修复 mend rapid pulse 12
小龙虾 甩尾逃脱 escape rebound 9
磷虾 磷虾修复 mend pulse guard 13
鱿鱼圈 鱿鱼圈环星 orbit teamThorns guard 14
墨鱼仔 墨鱼仔留痕 trail healHit 10
海蛞蝓 海蛞蝓潮涌 tide vine orbit 14
#球拍与训练
羽毛球网 羽毛球网陷阱 vine leap 9
网球网 网球网陷阱 vine relay bounce 12
乒乓球台 乒乓球台定势 anchor guard recall 11
台球桌 台球桌定势 anchor recall sprint 11
台球杆|球杆 一杆连传 anchor sprint pass 12
乒乓球网 乒乓球网陷阱 vine relay strike 13
球筒 球筒环星 orbit swap 11
球袋 球袋环星 orbit crescendo 12
篮球网 空接入网 vine leap pass 11
篮球板 篮球板定势 anchor relay bounce 11
守门员手套 扑救反传 jam reverse pass 11
足球鞋钉 足球鞋钉穿刺 sting pull lock 12
足球门网 门前做球 vine lock pass 12
足球袜 足球袜环星 orbit rally strike 15
网球鞋 网球鞋陷阱 vine cut push 13
排球网 网前配合 vine push pass 11
排球护膝 排球护膝环星 orbit stunHit 11
棒球手套 棒球手套环星 orbit rally armor 15
棒球帽 棒球帽环星 orbit reverse lock 12
棒球头盔 棒球头盔屏障 barrier pull 10
壶铃 壶铃回响 echo crescendo center 15
弹力带|阻力带 拉力反弹 leash rebound rally 14
拉力器|扩胸器 拉力器顺风 tailwind healHit guard 12
握力器 握力器回能 healHit guard pulse 13
瑜伽球|健身球 瑜伽球环星 orbit guard 11
瑜伽砖 瑜伽砖鼓舞 rally pulse boost 13
泡沫轴|筋膜滚筒 泡沫轴震波 pulse boost crescendo 13
健腹轮 健腹轮疾旋 rapid boost crescendo 12
杠铃片 杠铃片回响 echo crescendo tailwind 14
卧推凳 卧推凳鼓舞 rally center tailwind 13
动感单车 全速踩踏 sprint rapid gear 12
椭圆机 椭圆机净化 cleanse healHit armor 13
划船机 划船机回能 healHit armor stunHit 13
登山机 登山机定势 anchor rally armor 13
踏步机 踏步机震停 stunHit gear rapid 12
史密斯机|深蹲架 史密斯机换挡 gear rapid tailwind 11
战绳 战绳牵引 leash rapid tailwind 11
健身手套 健身手套鼓舞 rally tailwind 11
助力带 助力带牵引 leash silenceHit cleanse 13
按摩枪|筋膜枪 按摩枪换挡 gear cleanse healHit 13
双排轮滑鞋|四轮溜冰鞋 双排轮滑鞋疾旋 rapid lock gust 10
滑板轮 滑板轮定势 anchor fortify gust 12
滑雪杖 滑雪杖霜冻 frost brake sprint 12
滑雪靴 滑雪靴霜冻 frost sprint gravity 13
冰刀 冰面刻痕 frost trail sting 13
攀岩扣|主锁 攀岩扣定势 anchor fortify gravity 13
曲棍球门 曲棍球门环星 orbit shell lock 13
水上滑板|尾波板 水上滑板定势 anchor shell gust 11
桨板 桨板定势 anchor lock gust 10
脚绳|冲浪脚绳 脚绳牵引 leash fortify gust 13
#游艺与收藏
陀螺|战斗陀螺|玩具陀螺|电子陀螺|旋转陀螺|陀螺玩具|spinningtop 超速自旋 rapid crescendo sprint 13
陀螺发射器 弹射起步 dash gear cushion 12
拉条|陀螺拉条 拉动蓄能 pull rapid 9
魔方块|魔方零件 魔方块鼓舞 rally bounce rapid 12
二阶魔方 二阶魔方疾旋 rapid orbit slide 12
四阶魔方 四阶魔方环星 orbit slide boost 12
镜面魔方 镜面错位 mirror swap mend 13
魔尺 魔尺鼓舞 rally boost 11
九连环 九连环环星 orbit sprint mirror 14
华容道 移形让路 swap push 10
拼装积木|乐高积木 拼装积木震停 stunHit dash leash 12
磁力片 磁力片引力 gravity refresh dash 13
磁力棒 磁力棒引力 gravity leash sting 13
变形积木 变形积木穿刺 sting spinDrain swap 13
鲁班锁|孔明锁 环环相扣 leash jam spinDrain 13
七巧板 七巧拼合 mend orbit 11
塑料小人|玩具士兵 塑料小人换位 swap armor stunHit 13
模型车|汽车模型 模型车换挡 gear armor stunHit 13
飞机模型 飞机模型斜掠 leap stunHit leash 12
铁轨模型|模型轨道 沿轨加速 gear trail 10
音乐玩具 音乐玩具回响 echo charge 12
水彩画 水彩画潮涌 tide charge orbit 15
画册 画册环星 orbit sting brake 13
贴纸 贴纸急救 aid sting brake 13
相纸贴|大头贴 相纸贴修复 mend brake 9
手账 手账制动 brake trail 9
日记本 日记本环星 orbit trail escape 13
明星海报|偶像海报 明星海报环星 orbit aid escape 14
纪念章盒|徽章盒 纪念章盒充能 charge orbit sting 15
签名照 签名照充能 charge orbit brake 14
盲盒|玩具盲盒 开盒惊喜 mine recall 10
扭蛋壳 扭蛋壳护壳 shell relay purge 13
毛绒挂件 毛绒挂件破甲 cut reverse blink 12
玩具剑|塑料剑 泡沫斩击 cut cushion 10
玩具盾牌 塑胶反弹 cushion rebound barrier 13
玩具弓箭 玩具弓箭接力 relay trail shell 13
玩具手枪 玩具手枪护壳 shell drain 11
泡沫剑|海绵剑 泡沫剑破甲 cut drain 11
泡泡水 泡泡水潮涌 tide drain purge 14
橡皮球|小皮球 橡皮球环星 orbit relay purge 14
桥牌 桥牌闪避 escape lock reverse 10
黑桃牌|黑桃 黑桃突刺 sting dash mend 12
红桃牌|红桃 红心救援 aid healHit reverse 13
梅花牌|梅花扑克 梅花牌鼓舞 rally leash barrier 14
方块牌|方块扑克 方块牌屏障 barrier armor pulse 13
王牌|大小王 王牌逆转 reverse rescue 10
骰子塔 骰子塔环星 orbit pulse escape 13
麻将桌 麻将桌定势 anchor rally double 13
麻将牌尺 麻将牌尺闪避 escape lock barrier 11
桌上足球|桌式足球 双杆接力 double relay pass 12
#街巷与旅行
牌匾 牌匾定势 anchor leash swap 12
砖墙 砖墙定势 anchor supply 11
围墙 围墙定势 anchor orbit swap 13
胡同|小巷 胡同换位 swap tide barrier 13
巷口 巷口潮涌 tide barrier blink 13
石桥 石桥定势 anchor supply barrier 13
木桥 木桥装甲 armor blink anchor 12
独木桥 独木桥瞬移 blink anchor 9
拱桥 拱桥定势 anchor leash barrier 12
吊脚楼 吊脚楼定势 anchor supply leash 13
四合院 庭院合围 center fortify regen 15
小木屋|木屋 小木屋屏障 barrier thorn purge 13
茅草屋|草屋 茅草屋屏障 barrier purge 10
蒙古包 蒙古包修复 mend fortify center 14
风车小屋|风磨坊 风车小屋屏障 barrier shell orbit 14
玻璃房 玻璃房屏障 barrier center orbit 14
阳光房 阳光房屏障 barrier orbit cushion 14
集装箱房 集装箱房屏障 barrier fortify cushion 14
观景台 观景台定势 anchor regen purge 13
瞭望塔 高塔哨戒 orbit thorn focus 12
城门|城门楼 闭门御敌 brake anchor jam 11
鼓楼 鼓楼定势 anchor supply stunHit 13
寺庙大门 寺庙大门封印 jam flare 11
钟|大钟 钟声回荡 echo pulse gust 13
旗杆 旗杆震波 pulse gust lock 11
国旗 国旗补给 supply gust lock 12
广场 广场追踪 lock trail swap 12
音乐喷泉 音乐喷泉潮涌 tide trail swap 13
广场舞音箱 广场舞音箱回响 echo swap stunHit 14
天桥楼梯 天桥楼梯定势 anchor supply flare 14
便利店 全天补给 supply tailwind bounce 12
菜摊 菜摊修复 mend tailwind lock 11
水果摊 水果摊修复 mend gust lock 11
报刊亭 报刊亭重置 refresh gust lock 12
花摊 花摊追踪 lock recall pull 11
奶茶杯架|饮品杯托 奶茶杯架定势 anchor recall pull 11
自助点餐机 自助点餐机回勾 pull bounce tailwind 11
移动餐车|小吃车 移动餐车换挡 gear refresh pull 14
路边摊 路边摊弹射 bounce tailwind lock 10
霓虹招牌 霓光引路 flare teamHaste tailwind 13
旅馆 旅馆换挡 gear cleanse swap 13
客房|酒店房间 客房屏障 barrier supply cleanse 14
房卡 刷卡入室 blink purge 10
酒店前台|前台 酒店前台定势 anchor center gear 12
行李架 行李架定势 anchor center cleanse 12
行李推车 行囊冲锋 dash push gear 12
行李牌套|行李牌保护套 寻迹归位 lock recall echo 12
旅行枕|颈枕|U形枕 轻眠回能 cushion regen gear 14
折叠伞 瞬开弹挡 rebound barrier 10
遮阳伞 阴凉庇护 fortify frost barrier 14
`;
