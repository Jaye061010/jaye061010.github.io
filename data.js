
/* Each bilingual pair is [English, 中文]. Leave the portrait and email empty to omit them. */
const person={name:'Yu Ye',cn:'叶宇',portrait:'',email:'yeyu20061010@gmail.com',orcid:'0009-0007-5664-5376',github:'Jaye061010'};
const papers=[
{
 title:['Fundamental Diagram Modeling and Simulation of Mixed Traffic Flow Considering Functional Degradation','考虑功能退化的混合交通流基本图建模与仿真'],
 authors:'Xia, X., Deng, H.*, **Ye, Y.**',
 venue:['26th CICTP','第 26 届 CICTP 国际会议'],type:['Conference paper','会议论文'],
 year:2026, doi:'10.1061/9780784486948.031',url:'https://ascelibrary.org/doi/10.1061/9780784486948.031',
 summary:['How much traffic can a road carry when connected vehicles lose the ability to cooperate? We modeled how vehicles change their following distances when cooperation breaks down and tested the model in a SUMO simulation of an expressway merge. Ignoring these changes can lead to overestimates of road capacity.','当网联车辆无法与前车协同时，道路还能容纳多大流量？我们将协同功能退化引起的跟驰间距变化纳入基本图模型，并在 SUMO 中模拟快速路合流。结果显示，忽略功能退化可能高估道路通行能力。'],
 bib:`@inproceedings{xia2026fundamental,
  author = {Xia, Xinhai and Deng, Haopeng and Ye, Yu},
  title = {Fundamental Diagram Modeling and Simulation of Mixed Traffic Flow Considering Functional Degradation},
  booktitle = {CICTP 2026},
  publisher = {American Society of Civil Engineers},
  year = {2026},
  doi = {10.1061/9780784486948.031}
}`
},{
 title:['Structural Equation Modeling of the Relationships among Traffic Safety KAP in Small-Medium Cities','中小城市交通安全KAP关系的结构方程模型分析'],
 authors:'Deng, H., Ma, K., Zhan, L., **Yu, Y.**, et al.',cnAuthors:'邓浩彭，马楷祥，詹琳，**叶宇**，陈沛玲，周颖菡，雷虎',
 venue:['Journal of Transportation Engineering (交通工程), 26(4), 9–14','交通工程，26 (4)，9–14'],type:['Journal article','期刊论文'],
 year:2026, doi:'10.13986/j.cnki.jote.2026.04.002',url:'https://www.chndoi.org/Resolution/Handler?doi=10.13986/j.cnki.jote.2026.04.002',
 summary:['We analyzed 502 survey responses from Kaiping, Guangdong, to study how traffic safety knowledge and attitudes relate to behavior. Both were associated with safer behavior. Attitudes accounted for part of the relationship between knowledge and behavior.','我们分析了广东开平 502 份有效问卷，通过结构方程模型研究交通安全认知、态度和行为的关系。安全认知和态度均与更安全的行为相关，态度在认知与行为之间发挥部分中介作用。'],
 bib:`@article{deng2026kap,
  author = {{邓浩彭} and {马楷祥} and {詹琳} and {叶宇} and {陈沛玲} and {周颖菡} and {雷虎}},
  title = {中小城市交通安全{KAP}关系的结构方程模型分析},
  journal = {交通工程},
  volume = {26},
  number = {4},
  pages = {9--14},
  year = {2026},
  doi = {10.13986/j.cnki.jote.2026.04.002}
}`
}];

const accepted=[
{
 title:['Assessing Driver Response Quality in Hazard Events: A Process-Based Event-Level Index and Its Robustness Across Scenarios','危险事件中的驾驶员响应质量评估：基于过程的事件级指标及其跨场景稳健性'],
 authors:'Zhu, J., Kang, G., **Ye, Y.**',
 venue:['106th Transportation Research Board (TRB) Annual Meeting','美国交通运输研究委员会第 106 届年会（TRB）'],
 year:2027,
 type:['Conference paper','会议论文'],
 status:['Accepted','已录用']
},{
 title:['Information and Learning Benefits in Budgeted Critical Link Screening','预算约束下关键链路筛查中的信息与学习收益'],
 authors:'Tan, Y., Wang, S.*, **Ye, Y.**, et al.',
 venue:['27th CICTP','第 27 届 CICTP 国际会议'],
 year:2027,
 type:['Conference paper','会议论文'],
 status:['Accepted','已录用']
},{
 title:['Modelling and Simulation of Fundamental Diagram for Mixed Traffic Flow Considering Functional Degradation','考虑功能退化的混合交通流基本图建模与仿真'],
 authors:'Xia, X., **Ye, Y.**, Deng, H.*',
 venue:['Journal of Chongqing Jiaotong University (Natural Science)','重庆交通大学学报（自然科学版）'],
 year:2027,
 type:['Journal article','期刊论文'],
 status:['Accepted','已录用']
},{
 title:['Inversion of Traffic Flow Phase Probability Field Based on Physical Constraints and Adaptive Model Selection','基于物理约束与自适应模型选择的交通流相态概率场反演'],
 authors:'Xia, X., Zheng, F., **Ye, Y.***',
 venue:['Mathematics in Practice and Theory','数学的实践与认识'],
 year:2026,
 type:['Journal article','期刊论文'],
 status:['Under Review','在审']
}
];

const project={
 title:['Research on Dynamic Path Planning Method of Maritime UAV under Disturbed Sea Conditions','扰动海况下海上无人机动态路径规划方法研究'],
 program:['Guangdong Provincial College Student Innovation and Entrepreneurship Training Program','广东省大学生创新创业训练计划项目'],
 dates:['July 2026 – Present','2026 年 7 月至今'],
 info:['I study how maritime drones can adjust their routes as winds shift and vessels move, while keeping clear of restricted airspace.','我研究海上无人机如何根据风场变化和船舶运动调整航线，同时避开禁飞区。']};

const competitions=[
 ['The 10th National Innovation and Entrepreneurship Competition of Intelligent Transportation for College Students','第十届全国高校智能交通创新与创业大赛'],
 ['ITSAC 2026 Innovation Challenge, Qingtu Track of China Intelligent Transportation Systems Association','中国智能交通协会 ITSAC 2026 创新挑战赛 · 青途赛道']];

const awards=[
[0,['National Third Prize','国家级三等奖'],['Map-Condition Diffusion UAV Trajectory Generation and Safety Repair System for Water Traffic Support of Port and Waterway','面向港航水上交通保障的地图条件扩散式无人机航迹生成与安全修复系统'],2026],
[0,['National Third Prize','国家级三等奖'],['Multi-modal Driver Emotion Perception and Closed-Loop Driving Risk Intervention System','多模态驾驶员情绪感知与驾驶风险闭环干预系统'],2026],
[1,['Second Prize','二等奖'],['Multi-Strategy Intelligent UAV Trajectory Planning and Dynamic Obstacle Avoidance System for Port and Waterway Traffic Safety Guarantee','面向港航交通安全保障的多策略智能无人机航迹规划与动态避障系统'],2026],
[1,['Third Prize','三等奖'],['Benefit Boundary and Group Burden Constrained Decision Scheme for Cooperative Diversion at Urban Confluence Bottlenecks','收益边界与群体负担约束下的城市合流瓶颈协同分流决策方案'],2026]
];

const life = [
  'At home, I enjoy reading all kinds of books and playing video games. When I have time off, I love hiking in the mountains and traveling on my own.',
  '在家时，我喜欢读各类书籍，也喜欢玩电子游戏。到了假期，我喜欢徒步登山，也很享受一个人旅行的时光。'
];
const researchExtra = {
  description: [
    'I led a team in developing a map-conditioned diffusion framework for maritime UAV path planning, enabling multi-strategy trajectory generation, safety repair, and dynamic vessel avoidance. Our project received the National Third Prize at the 10th National Collegiate Intelligent Transportation Innovation and Entrepreneurship Competition, held at Wuhan University of Technology.',
    '我带领团队开发了面向海上无人机路径规划的地图条件扩散框架，实现了多策略航迹生成、安全修复与动态船舶避障。该项目在武汉理工大学举办的第十届全国高校智能交通创新与创业大赛中获得国家级三等奖。'
  ],
  images: [
    'research1.jpg',
    'research2.jpg'
  ]
};
