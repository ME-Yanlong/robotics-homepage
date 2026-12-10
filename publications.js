const publications = [
  {
    title:
      "Industrial-grade trustworthy embodied system for power battery disassembly based on the disassembly NeuroSymbolic World Model",
    authors: [
      "Yanlong Peng",
      "Zhigang Wang",
      "Yuping Zhang",
      "Pengxu Chang",
      "Ziwen He",
      "Ming Chen",
    ],
    venue: "Journal of Manufacturing Systems",
    year: 2026,
    url: "https://doi.org/10.1016/j.jmsy.2026.03.008",
    selected: 1,
    distinction: [
      "First author · Q1 TOP · IF 14.9",
      "第一作者 · Q1 TOP · IF 14.9",
    ],
    image: "assets/world-model.webp",
    summary: [
      "Proposes a disassembly neuro-symbolic world model that combines slow thinking through trustworthy multi-agent planning with fast thinking through a kinematics-informed neural network to complete complex multi-robot disassembly tasks in real industrial settings.",
      "提出拆解神经符号世界模型，基于多智能体可信规划建立慢思维，基于运动学信息神经网络建立快思维，完成复杂的真实工业拆解多机协作任务。",
    ],
  },
  {
    title:
      "RobKiNet: Robotic Kinematics Informed Neural Network for Optimal Robot Configuration Prediction",
    authors: [
      "Yanlong Peng",
      "Zhigang Wang",
      "Yisheng Zhang",
      "Pengxu Chang",
      "Ziwen He",
      "Kai Gu",
      "Hongshen Zhang",
      "Ming Chen",
    ],
    venue: "Robotics and Autonomous Systems",
    year: 2026,
    url: "https://doi.org/10.1016/j.robot.2026.105541",
    selected: 3,
    distinction: ["First author · Q1 · IF 6.0", "第一作者 · Q1 · IF 6.0"],
    image: "assets/robkinet.webp",
    summary: [
      "Embeds differentiable kinematics in neural networks to predict feasible robot configurations for both decoupled and whole-body control.",
      "将可微运动学先验融入神经网络，预测满足任务约束的机器人构型，支持移动操作机器人的解耦控制和全身控制。",
    ],
    project: "https://sites.google.com/view/sjtu-robkinet",
    video:
      "https://drive.google.com/file/d/1n3SaMumEeiGhDtIWkCp5CKOfuOzPZgJT/view",
  },
  {
    title:
      "Decoding RobKiNet: Insights into Efficient Training of Robotic Kinematics Informed Neural Network",
    authors: [
      "Yanlong Peng",
      "Zhigang Wang",
      "Ziwen He",
      "Pengxu Chang",
      "Chuangchuang Zhou",
      "Yu Yan",
      "Ming Chen",
    ],
    venue:
      "2025 IEEE 21st International Conference on Automation Science and Engineering (CASE)",
    year: 2025,
    url: "https://doi.org/10.1109/case58245.2025.11164159",
    image: "assets/decoding-robkinet.webp",
    summary: [
      "Examines how kinematic priors affect training convergence for configuration sampling and validates the method on a mobile manipulator.",
      "分析运动学先验如何影响构型采样的训练收敛，并在移动操作机器人上验证。",
    ],
  },
  {
    title:
      "Embodied Intelligence in Disassembly: Multimodal Perception Cross-validation and Continual Learning in Neuro-Symbolic TAMP",
    authors: [
      "Ziwen He",
      "Zhigang Wang",
      "Yanlong Peng",
      "Pengxu Chang",
      "Hong Yang",
      "Ming Chen",
    ],
    venue:
      "2025 IEEE 21st International Conference on Automation Science and Engineering (CASE)",
    year: 2025,
    url: "https://doi.org/10.1109/CASE58245.2025.11163830",
    image: "assets/perception-cross-validation.webp",
    summary: [
      "Combines multimodal cross-validation with failure backtracking to continually refine perception and neural predicates during disassembly.",
      "结合多模态交叉验证与失败回溯，持续修正机器人拆解中的感知和神经谓词。",
    ],
  },
  {
    title:
      "Experience-Driven NeuroSymbolic System for Efficient Robotic Bolt Disassembly",
    authors: [
      "Pengxu Chang",
      "Zhigang Wang",
      "Yanlong Peng",
      "Ziwen He",
      "Ming Chen",
    ],
    venue: "Batteries",
    year: 2025,
    url: "https://doi.org/10.3390/batteries11090332",
    image: "assets/experience-driven-disassembly.webp",
    summary: [
      "Reuses knowledge from past disassembly trajectories to improve the efficiency of repeated bolt removal.",
      "从历史拆解轨迹中提取并复用操作经验，提高重复螺栓拆解的效率。",
    ],
  },
  {
    title: "Automated TES analysis for polymer recycling via NeuroSymbolic AI",
    authors: [
      "Yikang Li",
      "Zhigang Wang",
      "Ming Chen",
      "Junyuan Cao",
      "Nan Cai",
      "Yanlong Peng",
      "Yisheng Zhang",
      "Hongshen Zhang",
    ],
    venue: "Process Safety and Environmental Protection",
    year: 2025,
    url: "https://doi.org/10.1016/j.psep.2025.108040",
    image: "assets/polymer-recycling.webp",
    summary: [
      "Uses neuro-symbolic AI to identify and count sorted polymer particles and automate the analysis of recycling experiments.",
      "用神经符号方法识别并统计分选后的聚合物颗粒，自动分析回收实验结果。",
    ],
  },
  {
    title:
      "Robotic Autonomous Disassembly System for Automotive Power Battery Remanufacturing",
    authors: [
      "Yanlong Peng",
      "Minxue Huang",
      "Dahai Meng",
      "Zhigang Wang",
      "Yisheng Zhang",
      "Kai Gu",
      "Ming Chen",
    ],
    venue: "Advances in Remanufacturing 2024",
    year: 2025,
    url: "https://doi.org/10.1007/978-3-031-92425-5_6",
    image: "assets/disassembly-digital-twin.webp",
    summary: [
      "Integrates the disassembly workstation with a digital twin for on-site monitoring, simulation, and interactive control.",
      "将拆解工作站接入数字孪生，实现现场监测、仿真和交互控制。",
    ],
  },
  {
    title:
      "Revolutionizing battery disassembly: The design and implementation of a battery disassembly autonomous mobile manipulator robot (BEAM-1)",
    authors: [
      "Yanlong Peng",
      "Zhigang Wang",
      "Yisheng Zhang",
      "Shengmin Zhang",
      "Nan Cai",
      "Fan Wu",
      "Ming Chen",
    ],
    venue:
      "2024 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)",
    year: 2024,
    url: "https://doi.org/10.1109/iros58592.2024.10802225",
    selected: 2,
    distinction: [
      "First author · Presented at IROS 2024",
      "第一作者 · IROS 2024 会议报告",
    ],
    presentation:
      "https://www.nsaihome.org.cn/en/uploadFile/image/20241018/2024101818200198198.pdf#page=2",
    image: "assets/beam-1.webp",
    summary: [
      "Designs and implements a mobile manipulator that integrates perception, decision-making, control, verification, and learning, with validation on real battery packs.",
      "设计并实现 BEAM-1 自主移动操作机器人，集成感知、决策、控制、验证与学习，并在真实电池包上验证自主拆解。",
    ],
    project: "https://sites.google.com/view/sjtubeam-1/home",
    video: "#beam-demo",
  },
  {
    title:
      "Boosting robot intelligence in practice: Enhancing robot task planning with large language models",
    authors: [
      "Yisheng Zhang",
      "Zhigang Wang",
      "Shengmin Zhang",
      "Yanlong Peng",
      "Ming Chen",
    ],
    venue:
      "2023 8th International Conference on Robotics and Automation Engineering (ICRAE)",
    year: 2023,
    url: "https://doi.org/10.1109/icrae59816.2023.10458574",
    image: "assets/llm-task-planning.webp",
    project: "https://sites.google.com/view/robot-llm",
    summary: [
      "Combines large language models with logical verification to generate and check robot action plans.",
      "将大语言模型与逻辑验证结合，生成并检查机器人操作计划。",
    ],
  },
  {
    title:
      "Design and implementation of a multifunctional screw disassembly workstation",
    authors: [
      "Shengmin Zhang",
      "Yisheng Zhang",
      "Zhigang Wang",
      "Hengwei Zhang",
      "Kai Gu",
      "Yanlong Peng",
      "Ming Chen",
    ],
    venue: "International Conference on Intelligent Robotics and Applications",
    year: 2023,
    url: "https://doi.org/10.1007/978-981-99-6501-4_43",
    image: "assets/screw-disassembly-workstation.webp",
    summary: [
      "Integrates task planning, multimodal sensing, and rapid tool changes in a screw disassembly workstation.",
      "将任务规划、多模态感知和机械快换集成到螺钉拆解工作站。",
    ],
  },
  {
    title:
      "An Accurate Activate Screw Detection Method for Automatic Electric Vehicle Battery Disassembly",
    authors: [
      "Huaicheng Li",
      "Hengwei Zhang",
      "Yisheng Zhang",
      "Shengmin Zhang",
      "Yanlong Peng",
      "Zhigang Wang",
      "Huawei Song",
      "Ming Chen",
    ],
    venue: "Batteries",
    year: 2023,
    url: "https://doi.org/10.3390/batteries9030187",
    image: "assets/active-screw-detection.webp",
    summary: [
      "Actively adjusts the camera viewpoint to improve screw detection and localization on battery packs.",
      "机械臂主动调整相机视角，提高电池包螺钉的检测与定位精度。",
    ],
  },
];
