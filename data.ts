import { Chapter } from './types';

export const mmogData: Chapter[] = [
  {
    id: "1",
    titleEn: "STRATEGY AND IMPROVEMENT",
    titleCn: "战略与改进",
    subChapters: [
      {
        id: "1.1",
        titleEn: "Vision and Strategy",
        titleCn: "愿景与战略",
        requirementEn: "The organization has a documented Supply Chain Management (SCM) vision and strategy.",
        requirementCn: "组织拥有书面的供应链管理 (SCM) 愿景和战略。",
        importanceEn: "The organization's SCM vision and strategy should be a fundamental part of the overall business vision and strategy. Vision and strategy develop a continual improvement culture to achieve a higher level of performance.",
        importanceCn: "组织的 SCM 愿景和战略应是整体业务愿景和战略的基础部分。愿景和战略能培养持续改进的文化，以在给定时间内实现更高水平的绩效。为了使 SCM 流程高效且有效，SCM 愿景（包括 MMOG/LE）应被视为运营的重要组成部分并分配相应资源。",
        criteria: [
          {
            id: "1.1.1.1",
            weight: "F3",
            textEn: "There is a documented vision which includes an SCM strategy that supports the organization's overall business objectives. The strategy should incorporate customer requirements, continual improvement, and reviewed at planned intervals. The strategy is communicated to and understood by all employees within the organization.",
            textCn: "有一个书面的愿景，其中包括支持组织整体业务目标的 SCM 战略。该战略应包含客户要求、持续改进，并按计划的时间间隔进行审查。该战略已传达给组织内的所有员工并为他们所理解。",
            evidence: "《供应链/物流战略规划书》（PPT/Word）。内容需包含：未来1-3年的物流目标（如库存周转率提升、数字化转型路线图）。全员沟通记录（如会议签到、布告栏）。"
          }
        ]
      },
      {
        id: "1.2",
        titleEn: "Environmental, Social and Governance (ESG)",
        titleCn: "环境、社会和治理 (ESG)",
        requirementEn: "The organization has an Environmental, Social and Governance (ESG) program focusing on their expectations towards business ethics, working conditions, human rights, health and safety and environmental leadership.",
        requirementCn: "组织拥有 ESG 计划，重点关注商业道德、工作条件、人权、健康与安全及环境领导力。",
        importanceEn: "ESG programs are based on fundamental principles of social, environmental and governance responsibility that are consistent with applicable laws and international standards.",
        importanceCn: "ESG 计划基于社会、环境和治理责任的基本原则，与适用法律和国际标准一致。",
        criteria: [
          {
            id: "1.2.1.1",
            weight: "F1",
            textEn: "In its strategic plan, the organization has taken into consideration ESG. ESG considers topics such as business ethics, environment, working conditions, health & safety, responsible supply chain management, human rights.",
            textCn: "在其战略计划中，组织已考虑到 ESG。ESG 考虑的主题包括商业道德、环境、工作条件、健康与安全、负责任的供应链管理、人权。",
            evidence: "战略文件中是否包含 ESG 章节？是否参考 UN Global Compact？是否有反腐败、反奴役政策？"
          },
          {
            id: "1.2.1.2",
            weight: "F1",
            textEn: "The SCM function is involved in ESG action plans (e.g. reduction of CO footprint of the transport chain, reduction of waste, sustainable packaging).",
            textCn: "SCM 职能部门参与 ESG 行动计划（例如减少运输链的碳足迹、减少浪费、可持续包装）。",
            evidence: "物流部门的 ESG 具体行动计划（如：提高运输装载率以减少碳排放、使用可循环包装、减少塑料废弃物）。"
          }
        ]
      },
      {
        id: "1.3",
        titleEn: "Objectives & Indicators",
        titleCn: "目标与指标",
        requirementEn: "There is a process in place to define SCM objectives. Objectives should be measurable, communicated, reviewed and understood within the organization.",
        requirementCn: "有一个适当的流程来定义 SCM 目标。目标应是可测量的、已沟通的、经过审查的，并在组织内被理解。",
        importanceEn: "SCM objectives should define the deliverables necessary to achieve the strategy in terms that can be quantified and measured.",
        importanceCn: "SCM 目标应定义实现战略所需的可交付成果，且这些成果可以量化和衡量，并为部门和员工提供关注点以确定改进活动的优先级。",
        criteria: [
          {
            id: "1.3.1.1",
            weight: "F2",
            textEn: "Objectives are documented, specific, measurable, achievable, realistic, timely and consistent with the organization's SCM strategy. The objectives should be considered when the organization establishes its annual SCM plan and should be clearly communicated to all levels of the organization.",
            textCn: "目标是书面的、具体的、可衡量的、可实现的、现实的、及时的，并与组织的 SCM 战略一致（SMART原则）。组织在制定年度 SCM 计划时应考虑这些目标，并向组织各级明确传达。",
            evidence: "年度 KPI 目标设定书。目标需符合 SMART 原则。"
          },
          {
            id: "1.3.1.2",
            weight: "F2",
            textEn: "Objectives are accepted by all relevant personnel/functions and reviewed with top management at planned intervals.",
            textCn: "目标被所有相关人员/职能部门接受，并按计划的时间间隔与最高管理层一起审查。",
            evidence: "目标确认签字页。管理评审会议记录（高层审查证据）。"
          },
          {
            id: "1.3.2.1",
            weight: "F3",
            textEn: "Customer supply chain performance indicators (e.g. customer performance rating, ASN accuracy and timeliness, ship-to-schedule, shipping discrepancies, corrective action report/problem report and resolution, production losses) shall be defined and measured.",
            textCn: "应定义并衡量客户供应链绩效指标（例如客户绩效评级、ASN 准确性和及时性、按计划发货、发货差异、纠正措施报告/问题报告和解决、生产损失）。",
            evidence: "客户视角 KPI：OTD (准时交付率)、PPM (物流质量)、ASN 准确率、客户计分卡 (Scorecard) 跟踪。"
          },
          {
            id: "1.3.2.2",
            weight: "F3",
            textEn: "Supplier performance indicators (e.g. on-time delivery, receipt discrepancies, ASN accuracy) shall be defined and measured for suppliers, subcontractors, and service providers.",
            textCn: "应为供应商、分包商和服务提供商定义并衡量供应商绩效指标（例如准时交货、收货差异、ASN 准确性）。",
            evidence: "供应商视角 KPI：供应商准时交货率、收货差异率。需展示供应商绩效月报。"
          },
          {
            id: "1.3.2.3",
            weight: "F3",
            textEn: "Internal performance indicators (e.g. build to schedule, scrap/rework, labor performance, labor effectiveness) shall be defined and measured. Customer specific requirements shall be considered when KPI s are developed.",
            textCn: "应定义并衡量内部绩效指标（例如按计划生产、废品/返工、劳动绩效、劳动效率）。制定 KPI 时应考虑客户的具体要求。",
            evidence: "内部视角 KPI：BTS (按计划生产率)、库存准确率 (IRA)、加急运费 (Premium Freight)。"
          },
          {
            id: "1.3.2.4",
            weight: "F2",
            textEn: "Lead times for all supply chain processes within the organization's responsibility (e.g. procurement, manufacturing, transport, schedule preparation) are defined and measured, including standard and expedited lead-times.",
            textCn: "对组织职责范围内的所有供应链流程（例如采购、制造、运输、计划编制）的提前期进行定义和衡量，包括标准和加急提前期。",
            evidence: "提前期 (Lead Time) 分析表或价值流图 (VSM)，包含采购、生产、交付各阶段时间。"
          },
          {
            id: "1.3.2.5",
            weight: "F2",
            textEn: "Indicators are defined to measure the quality of work within SCM processes that specifically include indicators monitored by the customer business process (e.g. incorrect/missing documentation, IT system downtime, EDI error messages, packaging and labeling errors, on-time delivery, receipt discrepancies, ASN accuracy).",
            textCn: "定义指标以衡量 SCM 流程中的工作质量，具体包括客户业务流程监控的指标（例如错误/丢失的文件、IT 系统停机时间、EDI 错误消息、包装和标签错误、准时交货、收货差异、ASN 准确性）。",
            evidence: "过程质量指标：如 EDI 传输成功率、标签错误率、单据准确率。"
          },
          {
            id: "1.3.2.6",
            weight: "F2",
            textEn: "Standard costs related to SCM processes (e.g. freight, labor, packaging) and extraordinary costs associated with inefficiencies (e.g. premium freight, overtime, damaged or alternative packaging) are identified and measured in order to be used in continuous improvement process.",
            textCn: "识别并衡量与 SCM 流程相关的标准成本（例如运费、劳动力、包装）以及与低效相关的额外成本（例如额外运费、加班费、损坏或替代包装），以便用于持续改进流程。",
            evidence: "物流成本分析表。重点关注超额运费 (Premium Freight) 和额外人工成本。"
          }
        ]
      },
      {
        id: "1.4",
        titleEn: "Measurement, Analysis, and Action Plans",
        titleCn: "测量、分析和行动计划",
        requirementEn: "The organization has a process in place for monitoring, measuring, and analyzing SCM performance indicators throughout the supply chain.",
        requirementCn: "组织有一个流程，定期监控、测量和分析整个供应链的 SCM 绩效指标，以确保客户满意度和目标的实现。",
        importanceEn: "Regular review and analysis of indicators is essential to monitor progress and performance against objectives.",
        importanceCn: "定期审查和分析指标对于监控进度和绩效至关重要。SCM 流程的监控、测量和分析是证明符合性和持续改进组织有效性的必要条件。",
        criteria: [
          {
            id: "1.4.1.1",
            weight: "F2",
            textEn: "Performance against objectives is measured and reviewed with top management and communicated to all relevant personnel/functions/supply chain partners at planned intervals. Graphical analysis tools (e.g. pareto charts) displaying historical and trend data are used to track key metrics over time.",
            textCn: "对照目标衡量绩效，并按计划的时间间隔与最高管理层进行审查，并传达给所有相关人员/职能部门/供应链合作伙伴。使用显示历史和趋势数据的图形分析工具（例如帕累托图）来跟踪关键指标。",
            evidence: "月度经营分析会 (MOR) 报告。包含 KPI 趋势图（柱状图/折线图）、柏拉图分析。"
          },
          {
            id: "1.4.2.1",
            weight: "F3",
            textEn: "The organization shall have a documented process(es) for problem solving including: a) defined approaches for various types and scale of problems; b) containment, interim actions; c) root cause analysis; d) implementation of systemic corrective actions; e) verification of effectiveness; f) reviewing and updating documented information; g) lessons learned.",
            textCn: "组织应有书面的问题解决流程，包括：a) 针对不同类型和规模问题的定义方法；b) 围堵、临时措施；c) 根本原因分析；d) 实施系统性纠正措施；e) 验证有效性；f) 审查和更新文件化信息；g) 经验教训总结。",
            evidence: "针对未达标 KPI 或客户投诉的 8D 报告 / A3 报告。重点检查：根因分析是否深入？是否有横向展开 (Lessons Learned)？"
          }
        ]
      },
      {
        id: "1.5",
        titleEn: "Continual Improvement",
        titleCn: "持续改进",
        requirementEn: "There is a process in place that engages management, employees, and business partners in continually improving the efficiency and effectiveness of the SCM processes.",
        requirementCn: "有一个流程让管理层、员工和业务伙伴参与持续改进整个组织及所有供应链合作伙伴的 SCM 流程的效率和有效性。",
        importanceEn: "The deployment of improvement activities throughout the supply chain is necessary in order to increase efficiency, reduce waste and cost.",
        importanceCn: "在整个供应链中部署改进活动对于提高效率、减少浪费和成本以及提高整体客户满意度至关重要。",
        criteria: [
          {
            id: "1.5.1.1",
            weight: "F2",
            textEn: "A documented continual improvement process is in place and used throughout the entire organization with all supply chain partners. The supply chain improvement action plan emphasizes the reduction of process variation, risk and waste.",
            textCn: "建立并在整个组织及所有供应链合作伙伴中使用的书面持续改进流程。供应链改进评估行动计划强调减少过程变异、风险和浪费。",
            evidence: "持续改进 (CI) 程序文件。CI 项目清单（如：Kaizen 活动记录）。"
          },
          {
            id: "1.5.1.2",
            weight: "F1",
            textEn: "The organization's material flow is designed to minimize handling and transportation. Lean techniques are employed to optimize the material flow for new and current parts and production processes.",
            textCn: "组织的物料流设计旨在最大限度地减少搬运和运输（例如单件流、单元制造、使用循环取货、拼载）。采用精益技术（例如价值流图）来优化新零件和当前零件及生产过程的物料流。",
            evidence: "工厂布局图 (Layout)。VSM (价值流图) 现状图与未来图。"
          },
          {
            id: "1.5.1.3",
            weight: "F1",
            textEn: "The continual improvement process encourages employees and all supply chain stakeholders to submit proposals for continual improvement and time is given to employees to actively participate.",
            textCn: "持续改进流程鼓励员工和所有供应链利益相关者提交持续改进建议，并给予员工时间积极参与持续改进活动。",
            evidence: "合理化建议系统/建议箱。员工建议奖励记录。"
          },
          {
            id: "1.5.1.4",
            weight: "F1",
            textEn: "The organization leverages an advanced technology supply chain project (e.g., IoT, machine learning, data lakes, augmented reality, blockchain) to improve outcomes.",
            textCn: "组织利用先进技术供应链项目（例如物联网、机器学习、数据湖、增强现实、区块链）来改善成果（如车间数字化、提高供应商绩效、提供全面可追溯性等）。",
            evidence: "数字化/智能化项目案例（如 AGV、RFID、AI 预测）。"
          },
          {
            id: "1.5.2.1",
            weight: "F3",
            textEn: "There shall be a process in place to identify and, where appropriate, manage constraining processes throughout the supply chain to maximize output while ensuring that production and delivery to the customer are not compromised.",
            textCn: "应有一个流程来识别并在适当情况下管理整个供应链中的约束过程（例如生产能力、物料流分析、劳动力、供应商），以最大限度地提高产出，同时确保生产和向客户的交付不受影响。",
            evidence: "瓶颈分析报告 (Bottleneck Analysis)。TOC (约束理论) 应用证据。"
          },
          {
            id: "1.5.2.2",
            weight: "F2",
            textEn: "Production batch/lot size and throughput times are evaluated on a regular basis and are adjusted accordingly in support of lean objectives.",
            textCn: "定期评估生产批次/批量大小和产出时间，并相应调整以支持精益目标。",
            evidence: "批次优化记录 (Batch Size Optimization)。EPEI 分析。"
          },
          {
            id: "1.5.2.3",
            weight: "F1",
            textEn: "Set-up/change-over time is evaluated on a regular basis and is adjusted accordingly in support of lean objectives.",
            textCn: "定期评估设置/换型时间，并相应调整以支持精益目标。",
            evidence: "SMED (快速换模) 项目记录。换型时间跟踪表。"
          },
          {
            id: "1.5.2.4",
            weight: "F1",
            textEn: "An effective cycle counting program is in place to identify root causes of inventory variation and implement corrective actions to prevent recurrence of the cause of variation.",
            textCn: "建立有效的周期盘点计划，以识别库存差异的根本原因，并实施纠正措施以防止差异原因再次发生。",
            evidence: "周期盘点计划 (Cycle Count Plan)。差异分析报告 (IRC)。"
          }
        ]
      },
      {
        id: "1.6",
        titleEn: "Supply Chain Development and Collaboration",
        titleCn: "供应链开发与协作",
        requirementEn: "There is a process in place to continually develop the relationship between partners in the supply chain.",
        requirementCn: "有一个流程不断发展供应链伙伴之间的关系。",
        importanceEn: "Successful supply chain relationships begin with mutual trust and respect. The development process should consider customer expectations as well as aspects of ESG.",
        importanceCn: "成功的供应链关系始于相互信任和尊重。发展过程应考虑客户期望以及 ESG 的各个方面（如社会、环境、经济和法律要求）。",
        criteria: [
          {
            id: "1.6.1.1",
            weight: "F2",
            textEn: "The organization has a processes and documented action plans in place for the continual development of relationships with supply chain partners. (e.g. Suppliers, subcontractors, service providers)",
            textCn: "组织拥有持续发展与供应链合作伙伴（例如供应商、分包商、服务提供商）关系的流程和书面行动计划。",
            evidence: "供应商发展计划。年度供应商大会记录。"
          },
          {
            id: "1.6.1.2",
            weight: "F1",
            textEn: "A formal method of analysis (e.g. Strengths Weaknesses Opportunities Threats [SWOT] analysis, Benchmarking) is used to assess all supply chain partners.",
            textCn: "使用正式的分析方法（例如优势劣势机会威胁 [SWOT] 分析、基准测试）来评估所有供应链合作伙伴。",
            evidence: "关键供应商 SWOT 分析报告。"
          },
          {
            id: "1.6.2.1",
            weight: "F2",
            textEn: "There are procedures and/or work instructions in place to identify, record, and communicate internal customer and supplier requirements.",
            textCn: "制定了程序和/或作业指导书，以识别、记录和传达内部客户和供应商的要求。",
            evidence: "内部服务协议 (SLA)。跨部门流程定义。"
          },
          {
            id: "1.6.2.2",
            weight: "F2",
            textEn: "There is a process in place to continually develop working relationships between internal customers and suppliers. Internal customer satisfaction is measured, analyzed, and reviewed on a regular basis (e.g. internal service rate).",
            textCn: "有一个流程不断发展内部客户和供应商之间的工作关系。定期测量、分析和审查内部客户满意度（例如内部服务率）。",
            evidence: "内部客户满意度调查。"
          }
        ]
      },
      {
        id: "1.7",
        titleEn: "Risk Assessment and Development",
        titleCn: "风险评估与开发",
        requirementEn: "The organization's top management ensures that a risk management process is in place to assure continuity of supply when it is required to deviate from normal operations.",
        requirementCn: "最高管理层确保有风险管理流程，以保证在偏离正常运营时的供应连续性。",
        importanceEn: "An active risk management analysis process ensures the organization's and customer's requirements are supported during a deviation or disruption from normal business processes.",
        importanceCn: "积极的风险管理分析流程确保在偏离或中断正常业务流程期间支持组织和客户的要求。",
        criteria: [
          {
            id: "1.7.1.1",
            weight: "F3",
            textEn: "A documented risk assessment process shall be in place to identify areas within the supply chain process that could affect the ability to meet the customer's requirements in the event of a deviation. This could include capacity analysis, cybersecurity threats, pandemic, supplier risk, etc.",
            textCn: "应建立书面的风险评估流程，以识别供应链流程中在发生偏差时可能影响满足客户要求能力的领域。这可能包括产能分析、网络安全威胁、流行病、供应商风险、IT 系统、EDI、劳动力中断、运输、包装、设备故障、自然灾害、地缘政治事件等。",
            evidence: "《供应链风险评估报告》。必须包含 V6 新增的“网络安全”、“流行病”、“地缘政治”维度。"
          },
          {
            id: "1.7.1.2",
            weight: "F3",
            textEn: "The organization shall develop policies regarding supply chain cybersecurity threats.",
            textCn: "组织应制定有关供应链网络安全威胁的政策。典型的供应链网络安全活动包括仅从受信任的供应商处购买、断开关键机器与外部网络的连接、以及教育用户了解威胁和可采取的保护措施等。",
            evidence: "信息安全政策。员工网络安全培训记录。IT 采购规范。"
          },
          {
            id: "1.7.1.3",
            weight: "F2",
            textEn: "The organization's risk assessment process prioritizes which processes should be documented within the contingency/back-up procedures based on probability of occurrence, severity of the impact, detection, etc.",
            textCn: "组织的风险评估流程根据发生的概率、影响的严重程度、检测难易度等，优先确定哪些流程应记录在应急/备份程序中。",
            evidence: "风险矩阵 (Risk Matrix)，含 RPN 计算。"
          },
          {
            id: "1.7.1.4",
            weight: "F1",
            textEn: "The organization proactively manages and reduces the level of risk identified during the assessment and prioritization process.",
            textCn: "组织主动管理并降低评估和优先排序过程中识别的风险水平（例如：根据最新的预防工具和技术修改现有的网络安全计划）。",
            evidence: "风险缓解行动计划 (Risk Mitigation Plan)。"
          },
          {
            id: "1.7.2.1",
            weight: "F3",
            textEn: "The organization's back-up/contingency plans, based on the risk assessment, shall be documented and shall include, as a minimum, key internal/external contacts, containment actions, recovery steps to return to normal operations, and identification of key personnel responsible for execution.",
            textCn: "基于风险评估的组织备份/应急计划应形成文件，并至少包括关键的内部/外部联系人、围堵措施、恢复正常运营的步骤，以及确定负责执行的关键人员。",
            evidence: "《物流应急预案》。内容需具体（针对 EDI、运输、包装中断的具体操作）。包含紧急联系人清单。"
          },
          {
            id: "1.7.2.2",
            weight: "F3",
            textEn: "The organization periodically reviews, tests and validates its back-up/contingency plans and procedures. All relevant personnel are trained to ensure a successful execution. The organization incorporates lessons learned and/or incorporates corrective actions.",
            textCn: "组织定期审查、测试和验证其备份/应急计划和程序。培训所有相关人员以确保成功执行。组织结合经验教训和/或纳入纠正措施。",
            evidence: "应急演练记录。必须有定期的演练报告（不仅仅是书面计划）。"
          },
          {
            id: "1.7.2.3",
            weight: "F2",
            textEn: "There is a process in place to analyze and identify tolerable downtimes for IT systems involved in the supply chain, to ensure customer service levels are maintained. Based on the analysis, service levels are defined and maintained with internal and external IT partners.",
            textCn: "有一个流程来分析和确定供应链中涉及的 IT 系统的可容忍停机时间，以确保维持客户服务水平。基于分析，与内部和外部 IT 合作伙伴定义并维护服务水平。",
            evidence: "IT 系统 RTO/RPO 定义。SLA 协议。"
          },
          {
            id: "1.7.2.4",
            weight: "F2",
            textEn: "The organization maps its supply base in order to assess and critically manage potential risks such as natural disaster, geopolitical risk, trade war, port closure, etc.",
            textCn: "组织绘制其供应基地地图，以便评估和严格管理潜在风险，如自然灾害、地缘政治风险、贸易战、港口关闭等。",
            evidence: "供应链地图 (Supply Chain Map)，标注供应商地理位置及风险点。"
          },
          {
            id: "1.7.2.5",
            weight: "F2",
            textEn: "In the event that a deviation or disruption occurs, the organization evaluates the effectiveness of the back-up/contingency plans and incorporates lessons learned and/or corrective actions as necessary.",
            textCn: "在发生偏差或中断的情况下，组织评估备份/应急计划的有效性，并在必要时纳入经验教训和/或纠正措施。",
            evidence: "实际中断事件的事后分析报告。"
          },
          {
            id: "1.7.2.6",
            weight: "F1",
            textEn: "The organization has a process that ensures that all instructions to be provided to suppliers are updated, to enable them to act in the event of problems, delays in delivery, or disruptions.",
            textCn: "组织有一个流程，确保更新提供给供应商的所有指令，使其能够在出现问题、交付延迟或中断时采取行动（例如替代运输、替代包装、标签等）。",
            evidence: "供应商应急操作指南。"
          }
        ]
      }
    ]
  },
  {
    id: "2",
    titleEn: "WORK ORGANIZATION",
    titleCn: "工作组织",
    subChapters: [
      {
        id: "2.1",
        titleEn: "Organizational Processes",
        titleCn: "组织过程",
        requirementEn: "The organizational structure recognizes the importance within the business of supply chain management, SCM interfaces, and information and physical flows.",
        requirementCn: "组织结构认可供应链管理、SCM 接口以及信息流和物理流在业务中的重要性。",
        importanceEn: "It is vital to gain a clear understanding of the organizational structure and processes in order to provide a solid foundation for achieving customer satisfaction.",
        importanceCn: "为了实现客户满意度、内部战略和目标以及持续改进，必须清楚地了解组织结构和流程。",
        criteria: [
          {
            id: "2.1.1.1",
            weight: "F1",
            textEn: "The organizational structure is documented and regularly reviewed to ensure there is sufficient focus and resource for all SCM processes.",
            textCn: "组织结构已形成文件并定期审查，以确保所有 SCM 流程有足够的关注和资源。",
            evidence: "组织架构图。"
          },
          {
            id: "2.1.1.2",
            weight: "F1",
            textEn: "Documentation exists (e.g. flow charts) describing the physical/material and information flow of all SCM processes, including interfaces with customers, other internal functions, suppliers, subcontractors, and service providers.",
            textCn: "存在描述所有 SCM 流程的物理/物料和信息流的文件（例如流程图），包括与客户、其他内部职能部门、供应商、分包商和服务提供商的接口。",
            evidence: "宏观物流流程图、SIPOC 图。"
          }
        ]
      },
      {
        id: "2.2",
        titleEn: "Operating Procedures and Work Instructions",
        titleCn: "操作程序和作业指导书",
        requirementEn: "SCM processes are documented and controlled in procedures and/or work instructions for key elements of the supply chain.",
        requirementCn: "SCM 流程在程序和/或作业指导书中被记录和控制，涵盖供应链的关键要素，包括与客户、供应商和其他内部/外部合作伙伴的接口。",
        importanceEn: "Procedures and/or work instructions that employees can follow supports consistent, reliable and sustainable processes.",
        importanceCn: "员工可遵循的程序和/或作业指导书支持一致、可靠和可持续的流程，并可用于培训新员工和/或后备人员。",
        criteria: [
          {
            id: "2.2.1.1",
            weight: "F2",
            textEn: "Procedures and/or work instructions are evaluated and reviewed at regular intervals to ensure compliance with the SCM vision, strategies, objectives, and processes.",
            textCn: "定期评估和审查程序和/或作业指导书，以确保符合 SCM 愿景、战略、目标和流程。",
            evidence: "文件定期评审记录。"
          },
          {
            id: "2.2.1.2",
            weight: "F2",
            textEn: "Procedures and/or work instructions documentation is controlled as defined within the organization's Quality Management System (e.g. IATF 16949)",
            textCn: "程序和/或作业指导书文件按照组织质量管理体系（例如 IATF 16949）中的定义进行控制。",
            evidence: "文件控制程序。"
          },
          {
            id: "2.2.1.3",
            weight: "F2",
            textEn: "Procedures and/or work instructions exist for customer interface aspects of the SCM process (e.g. SCM agreements, capacity planning, customer order planning, stock control, packaging procedures, and transport management).",
            textCn: "存在针对 SCM 流程中客户接口方面的程序和/或作业指导书（例如 SCM 协议、产能规划、客户订单规划、库存控制、包装程序和运输管理）。",
            evidence: "客户接口流程文件（如订单处理、发运）。"
          },
          {
            id: "2.2.1.4",
            weight: "F2",
            textEn: "Procedures and/or work instructions exist for internal aspects of the SCM process (e.g. assembly and production planning, scheduling, material handling, stock control, and warehousing including MRO inventory).",
            textCn: "存在针对 SCM 流程中内部方面的程序和/或作业指导书（例如装配和生产计划、排程、物料搬运、库存控制和仓储，包括 MRO 库存）。",
            evidence: "内部流程文件（如生产计划、仓库管理）。"
          },
          {
            id: "2.2.1.5",
            weight: "F2",
            textEn: "Procedures and/or work instructions exist for the interface with suppliers and other partners in the supply chain process (e.g. performance assessment, receipt of material, stock control, and requirement calculations).",
            textCn: "存在针对供应链流程中与供应商和其他合作伙伴接口的程序和/或作业指导书（例如绩效评估、物料接收、库存控制和需求计算）。",
            evidence: "供应商接口流程文件（如收货、供应商管理）。"
          }
        ]
      },
      {
        id: "2.3",
        titleEn: "Resource Planning",
        titleCn: "资源规划",
        requirementEn: "A process exists to ensure that adequate resources are in place and that availability and flexibility are assured.",
        requirementCn: "存在一个流程以确保有足够的资源，并保证可用性和灵活性。",
        importanceEn: "It is essential that resources (e.g. employees, IT systems, equipment) are optimized and adaptable to meet the requirements of all SCM operations.",
        importanceCn: "资源（如员工、IT 系统、设备）必须优化且适应性强，以满足所有 SCM 运营的要求。",
        criteria: [
          {
            id: "2.3.1.1",
            weight: "F2",
            textEn: "The organization has the ability to adapt its human resources in order to manage and balance workload in compliance with customer requirements.",
            textCn: "组织有能力调整其人力资源，以管理和平衡工作量（例如灵活性协议、高峰时段、避免将加班作为长期解决方案、缺勤和不同的工业日历），并符合客户要求。",
            evidence: "灵活用工协议、加班管理记录。"
          },
          {
            id: "2.3.1.2",
            weight: "F2",
            textEn: "The organization conducts reviews periodically and/or at key events to ensure sufficient resources are allocated for all SCM processes.",
            textCn: "组织定期和/或在关键事件（例如新产品引入、客户需求重大变化）时进行审查，以确保为所有 SCM 流程分配足够的资源（例如空间和设备）。",
            evidence: "资源需求分析报告。"
          },
          {
            id: "2.3.2.1",
            weight: "F2",
            textEn: "There is a process in place to formally review and communicate deviations from the supply plan (e.g. scheduling changes, quality issues) to all relevant parties.",
            textCn: "有一个适当的流程来正式审查并将供应计划的偏差（例如排程变更、质量问题）传达给所有相关方（例如正式会议、报告、零件短缺的书面警报）。",
            evidence: "每日晨会记录、缺料报告。"
          }
        ]
      },
      {
        id: "2.4",
        titleEn: "Work Environment and Human Resources",
        titleCn: "工作环境与人力资源",
        requirementEn: "A process exists for the control and continual improvement of the work environment.",
        requirementCn: "存在控制和持续改善工作环境的流程。",
        importanceEn: "People are the organization's main asset. Management is responsible for providing safe and healthy working conditions.",
        importanceCn: "人是组织的主要资产。管理层负责提供安全健康的工作条件。环境应为各级组织之间的有效沟通提供平台。",
        criteria: [
          {
            id: "2.4.1.1",
            weight: "F2",
            textEn: "The working environment should be in compliance with the customers corporate social responsibilities.",
            textCn: "工作环境应符合客户的企业社会责任要求。",
            evidence: "EHS 检查记录。"
          },
          {
            id: "2.4.1.2",
            weight: "F2",
            textEn: "The organization performs regular reviews to ensure compliance with all applicable health and safety rules.",
            textCn: "组织定期进行审查，以确保遵守所有适用的健康和安全规则。",
            evidence: "安全巡检记录。"
          },
          {
            id: "2.4.2.1",
            weight: "F2",
            textEn: "Job descriptions for each job function within the SCM department are documented with clearly defined roles and responsibilities. Where applicable job descriptions should reference internal, customer, industry, and government/international requirements. Job descriptions are reviewed regularly and updated as required.",
            textCn: "SCM 部门内每个工作职能的职位描述都已形成文件，并明确定义了角色和职责。在适用的情况下，职位描述应参考内部、客户、行业和政府/国际要求。定期审查职位描述并按需更新。",
            evidence: "岗位说明书 (JD)。"
          },
          {
            id: "2.4.2.2",
            weight: "F2",
            textEn: "Standardized work sheets are made available for all SCM personnel. (e.g. a. presented in the language(s) understood by the personnel responsible to follow them; b. include rules for operator safety).",
            textCn: "为所有 SCM 人员提供标准化作业单。（例如：a. 用负责执行人员能理解的语言呈现；b. 包含操作员安全规则）。",
            evidence: "现场 SOS/JIS 作业指导书。"
          },
          {
            id: "2.4.3.1",
            weight: "F1",
            textEn: "The effectiveness of each function is assessed to ensure the needs of the organization are met. The skills and qualifications required for each function within the SCM department are documented.",
            textCn: "评估每个职能的有效性，以确保满足组织的需求。记录 SCM 部门内每个职能所需的技能和资格。",
            evidence: "岗位能力要求矩阵。"
          },
          {
            id: "2.4.4.1",
            weight: "F3",
            textEn: "There is a process in place to ensure that sufficient, fully trained employees are in place for all job functions including primary, new hires, contract, third party, relief coverage, and back-ups.",
            textCn: "有一个适当的流程，以确保所有工作职能（包括主要员工、新员工、合同工、第三方、替班和备份人员）都有充足且受过全面培训的员工到位。",
            evidence: "技能矩阵 (Skill Matrix)。必须明确标识 Backup (备份) 人员。"
          },
          {
            id: "2.4.5.2",
            weight: "F1",
            textEn: "There is a regular (minimum once a year) performance review process with the employee that includes an evaluation of their performance against department and the organization's objectives. Opportunities for professional development may also be discussed.",
            textCn: "与员工进行定期的（至少每年一次）绩效审查流程，其中包括对照部门和组织目标评估其绩效。也可能讨论职业发展机会。",
            evidence: "年度绩效考核表。"
          }
        ]
      },
      {
        id: "2.5",
        titleEn: "Crisis Management",
        titleCn: "危机管理",
        requirementEn: "The organization is prepared to deal with a force majeure situation during which supply chain processes need to be managed outside of normal operating routines.",
        requirementCn: "组织准备好应对不可抗力情况（例如零件短缺、劳动力短缺、运输网络不可用、健康和安全问题），在此期间，需要管理偏离正常运营常规的供应链流程。",
        importanceEn: "In times of a crisis situation the stakes can become critically high for the organization. The supply chain should be agile to adapt to rapidly changing situations.",
        importanceCn: "在危机时刻，组织的风险变得极高。供应链应敏捷以适应快速变化的情况和/或应对高度不确定性。在此背景下，至关重要的是在整个组织内建立跨职能团队，并在整个供应链中建立协作工作关系。",
        criteria: [
          {
            id: "2.5.1.1",
            weight: "F2",
            textEn: "The organization has established a business continuity plan to anticipate a major crisis. The business continuity plan identifies the responsibilities, the functions, and the resources which would need to be activated in the case of such an event.",
            textCn: "组织已建立业务连续性计划以预测重大危机。业务连续性计划确定了在此类事件发生时需要激活的职责、职能和资源。",
            evidence: "业务连续性计划 (BCP)。"
          },
          {
            id: "2.5.1.2",
            weight: "F2",
            textEn: "There is a process in place to notify/respond immediately to any situation that has impacted the customer's operation, regardless of origin (e.g. geopolitical, cybersecurity, organization, customer, supplier).",
            textCn: "有一个适当的流程来立即通知/响应任何影响客户运营的情况，无论起因如何（例如地缘政治、网络安全、组织、客户、供应商）。",
            evidence: "危机沟通计划。"
          },
          {
            id: "2.5.1.3",
            weight: "F2",
            textEn: "There is a process in place for the organization to notify their supply base of any situation that has impacted the organization, regardless of origin.",
            textCn: "有一个适当的流程，让组织通知其供应基地任何影响组织的情况，无论起因如何（例如地缘政治、网络安全、组织、客户、供应商）。沟通计划应涵盖已识别/潜在的问题（例如意外停产、提前期短于正常的计划变更、运输、IT 系统）。",
            evidence: "供应商通知模板。"
          },
          {
            id: "2.5.2.1",
            weight: "F2",
            textEn: "The organization has a process to identify and confirm that it is in a position to restart normal operations (e.g. requirements are stable, transportation networks have resumed normal routings, labor situation is stable, supplies are available). The restart process includes an acknowledgment from supply chain partners that normal operation can resume.",
            textCn: "组织有一个流程来识别并确认其处于恢复正常运营的状态（例如需求稳定、运输网络恢复正常路线、劳动力状况稳定、供应可用）。重启流程包括供应链合作伙伴确认可以恢复正常运营。",
            evidence: "复工检查清单 (Restart Checklist)。"
          }
        ]
      }
    ]
  },
  {
    id: "3",
    titleEn: "CAPACITY and PRODUCTION PLANNING",
    titleCn: "产能与生产计划",
    subChapters: [
      {
        id: "3.1",
        titleEn: "Product Realization",
        titleCn: "产品实现",
        requirementEn: "The SCM function shall formally participate in, and sign off on, the Product Realization process.",
        requirementCn: "SCM 职能部门应正式参与产品实现过程（例如新产品、工程变更）并签字确认。",
        importanceEn: "The material organization is involved in each stage of the Product Realization process to ensure that supply chain issues are addressed.",
        importanceCn: "物料组织参与产品实现过程（例如新产品、工程变更）的每个阶段（例如报价、工程），以确保解决供应链问题，并且零件在生产的所有阶段（例如原型、预生产、生产）都可用。",
        criteria: [
          {
            id: "3.1.1.1",
            weight: "F3",
            textEn: "The SCM function shall participate in the Product Realization process (e.g. new product, engineering changes) to ensure that all material planning and logistics requirements are considered (e.g. capacity, bill of material [BOM], routings, material flow, effectivity dates, supplier notification, scheduling, shipping).",
            textCn: "SCM 职能部门应参与产品实现过程（例如新产品、工程变更），以确保考虑所有物料计划和物流要求（例如产能、物料清单 [BOM]、工艺路线、物料流、生效日期、供应商通知、排程、发运）。",
            evidence: "新项目节点评审 (Gate Review) 记录。必须有物流经理签字。检查是否包含包装定义、运输方案、初期流动管理等交付物。"
          }
        ]
      },
      {
        id: "3.2",
        titleEn: "Capacity Planning",
        titleCn: "产能规划",
        requirementEn: "The organization periodically performs a comparison of its anticipated resources against the customer's long-term projections.",
        requirementCn: "组织定期将其预期资源与客户的长期预测进行比较，使用合同产能、预测、新项目、行业演变和战略业务情景（例如新材料、新技术、新法规、新供应商、本地化、全球化）。",
        importanceEn: "Part of the strategic plan is to review requirements far enough in advance to ensure sufficient resources will be in place.",
        importanceCn: "战略计划的一部分是提前审查要求，以确保有足够的资源到位并满足未来的业务情景。",
        criteria: [
          {
            id: "3.2.1.1",
            weight: "F2",
            textEn: "The organization has developed a strategic planning process including future business scenarios. SCM considerations have been taken into account (e.g. equipment requirements, internal/external capacities, infrastructure needs).",
            textCn: "组织已制定包括未来业务情景的战略规划流程。已考虑 SCM 因素（例如设备要求、内部/外部产能、基础设施需求）。",
            evidence: "长期产能规划 (LRP)。"
          },
          {
            id: "3.2.2.1",
            weight: "F3",
            textEn: "There shall be procedures and/or work instructions in place to review resources (e.g. employees, equipment) upon receipt of the production and service/spare parts forecasts and shipping schedules and notify the customer of any limitations in meeting the requirements.",
            textCn: "应制定程序和/或作业指导书，以便在收到生产和服务/备件预测及发运计划（例如 830/DELFOR/计划发布和 862/DELJIT、866/DELJIT/排序计划）后审查资源（例如员工、设备），并通知客户在满足要求方面的任何限制。",
            evidence: "产能分析流程。演示：当客户需求 > 产能时，系统如何报警或如何通知客户。"
          },
          {
            id: "3.2.2.2",
            weight: "F3",
            textEn: "The SCM function shall participate in the capacity management process throughout the product life cycle. The customer's requirements regarding capacity planning management and communication are understood, incorporated, managed, and reviewed regularly.",
            textCn: "SCM 职能部门应参与整个产品生命周期的产能管理流程。理解、纳入、管理并定期审查客户关于产能规划管理和沟通的要求（例如：客户/供应商合同量、产能规划系统、物流、仓储、集装箱车队规模）。",
            evidence: "全生命周期产能管理记录。"
          },
          {
            id: "3.2.3.1",
            weight: "F1",
            textEn: "PPAP requirements are incorporated into the capacity planning process and scheduled accordingly.",
            textCn: "PPAP 要求被纳入产能规划流程并相应安排进度。",
            evidence: "PPAP 生产计划。"
          },
          {
            id: "3.2.4.1",
            weight: "F2",
            textEn: "A process is in place to manage running changes and phase-out parts, to ensure sufficient lead time to communicate within the entire supply chain. The process ensures continuity of supply of the current part.",
            textCn: "建立管理滚动变更和停产零件的流程，以确保有足够的提前期在整个供应链（例如客户、供应商、分包商和服务提供商）内进行沟通。该流程确保当前零件的供应连续性（例如库存缓冲）。",
            evidence: "断点管理流程 (Breakpoint Management)。"
          },
          {
            id: "3.2.5.1",
            weight: "F2",
            textEn: "When requirements for current production end and change to service/spare parts only, there is a procedure and/or work instruction in place to ensure the contents of a SCM agreement are reviewed and revised.",
            textCn: "当当前生产要求结束并变为仅服务/备件时，有程序和/或作业指导书确保审查和修订 SCM 协议的内容（例如提前期、最小起订量、包装、物流）。",
            evidence: "售后件协议审查记录。MOQ (最小起订量) 调整记录。"
          }
        ]
      },
      {
        id: "3.3",
        titleEn: "Production Planning",
        titleCn: "生产计划",
        requirementEn: "A process shall exist to automatically integrate and synchronize production requirements and to maintain the parameters of the production planning system.",
        requirementCn: "应存在一个流程来自动整合和同步生产需求，并维护生产计划系统的参数。在使用 ERP 系统外部系统的情况下，应有一个稳健的流程来确保所有数据同步。",
        importanceEn: "An effective production planning process integrates customer requirements with key operational parameters to support on-time delivery to the customer.",
        importanceCn: "有效的生产计划流程将客户要求与关键操作参数相结合，以支持向客户准时交付。产生的计划应既现实又可实现。",
        criteria: [
          {
            id: "3.3.1.1",
            weight: "F3",
            textEn: "The production planning and scheduling system shall automatically integrate customer requirements when generating production schedules. It includes error checking and validation throughout the process.",
            textCn: "生产计划和排程系统在生成生产进度表时应自动整合客户要求。它包括整个过程中的错误检查和验证（例如无效的零件号、采购订单或客户站点、累计数量不一致、错误的客户设置、库存水平、效率系数、生产时间、到期日）。",
            evidence: "系统演示：展示 ERP 如何直接读取 EDI 数据生成生产订单。严禁人工 Excel 计算后录入系统。"
          },
          {
            id: "3.3.1.2",
            weight: "F3",
            textEn: "Operational parameters (e.g. transport time, lead times, inventory levels, packaging) and internal production requirements (e.g. supplier constraints, scrap rates, set-up times, lot sizes) shall be reviewed and integrated into the planning and production schedules.",
            textCn: "应审查操作参数（例如运输时间、提前期、库存水平、包装）和内部生产要求（例如供应商限制、废品率、设置时间、批量大小）并将其整合到计划和生产进度表中。",
            evidence: "ERP 系统参数设置：安全库存、废品率、标准包装量等。"
          },
          {
            id: "3.3.3.1",
            weight: "F3",
            textEn: "The organization sets the timing and frequency of the Material Requirements Planning (MRP) system process to ensure most recent/optimum customer requirements are used.",
            textCn: "组织设定物料需求计划 (MRP) 系统流程的时间和频率，以确保使用最新/最佳的客户要求。",
            evidence: "MRP 运行日志（建议每日运行）。"
          }
        ]
      },
      {
        id: "3.5",
        titleEn: "Systems Integration",
        titleCn: "系统集成",
        requirementEn: "The organization electronically integrates delivery forecasts and shipping schedules using customer specified web-based tools.",
        requirementCn: "组织使用客户指定的基于网络的工具（例如 EDI、Web EDI、Web Portal）电子化整合交付预测和发运计划。",
        importanceEn: "Electronic transfer of data eliminates manual data entry errors and increases efficiency.",
        importanceCn: "数据的电子传输消除了人工数据输入错误，并通过在供应链中更快地传达进度信息来提高效率，从而减少反应时间和成本。减少行政任务使资源能够通过从事其他增值活动来提高生产力。",
        criteria: [
          {
            id: "3.5.1.1",
            weight: "F3",
            textEn: "The organization automatically integrates delivery forecasts and delivery requirements into the planning system, when available electronically from the customer. The automatic integration includes all sites involved in the manufacturing and shipping process to the customer.",
            textCn: "当客户以电子方式提供时，组织自动将交付预测和交付要求（例如 830/DELFOR/计划发布和 862/DELJIT/发运计划、866/DELJIT/排序发运计划）整合到计划系统中。自动整合包括参与制造和向客户发运过程的所有站点，包括仓储和第三方设施。",
            evidence: "自动集成演示：无人工断点。检查是否覆盖所有站点（包括外部仓库）。"
          },
          {
            id: "3.5.2.1",
            weight: "F3",
            textEn: "The production planning system shall automatically create and manage supplier schedules.",
            textCn: "生产计划系统应自动创建和管理供应商计划。",
            evidence: "系统演示：MRP 跑完后自动生成供应商预测/订单。"
          }
        ]
      }
    ]
  },
  {
    id: "4",
    titleEn: "CUSTOMER INTERFACE",
    titleCn: "客户接口",
    subChapters: [
      {
        id: "4.1",
        titleEn: "Collaboration",
        titleCn: "协作",
        requirementEn: "The communication processes are defined and agreed between the customer and the organization.",
        requirementCn: "客户与组织之间定义并商定了沟通流程。沟通方法已形成文件，随时可用，完全可操作，并在双方之间持续维持。",
        importanceEn: "The methods of communication for day-to-day operations should be fully defined and documented.",
        importanceCn: "日常运营的沟通方法应完全定义并记录，以明确角色和职责、期望和承诺，并避免误解和冲突的可能性。理想情况下，沟通流程应在物料管理和物流协议（例如汽车供应链管理协议 (ASCMA)）中定义。",
        criteria: [
          {
            id: "4.1.2.1",
            weight: "F3",
            textEn: "The organization shall use all customer's business systems as required (e.g. inventory management, container management, capacity planning, supplier portals, transport management).",
            textCn: "组织应按要求使用所有客户的业务系统（例如库存管理、容器管理、产能规划、供应商门户、运输管理）。",
            evidence: "客户门户操作演示（如 Ford Q1, Stellantis e-Supplier）。"
          },
          {
            id: "4.1.2.2",
            weight: "F3",
            textEn: "There shall be documented procedures and/or work instructions in place to notify the customer and respond immediately to any situation that could negatively impact the customer's operation. This process should include a) on what it will communicate; b) when; c) with whom; d) how; e) who.",
            textCn: "应制定书面程序和/或作业指导书，以便通知客户并立即响应任何可能对客户运营产生负面影响的情况，无论该情况是由组织、客户、供应商、物流提供商、分包商还是其他服务提供商引起的。此流程应包括 a) 沟通内容；b) 何时沟通；c) 与谁沟通；d) 如何沟通；e) 谁来沟通。",
            evidence: "异常升级流程。规定通知时限。"
          },
          {
            id: "4.1.2.3",
            weight: "F3",
            textEn: "Deviations from customer requirements (e.g. quantity, transportation mode, packaging) shall be resolved with the appropriate customer contact prior to shipment time. Backup packaging may be used based on customer specific requirements and approval.",
            textCn: "偏离客户要求（例如数量、运输方式、包装）的情况应在发货前与适当的客户联系人解决。根据客户的具体要求和批准，可以使用备用包装。",
            evidence: "偏差许可 (Derogation)。"
          }
        ]
      },
      {
        id: "4.2",
        titleEn: "Packaging and Labeling",
        titleCn: "包装与标签",
        requirementEn: "The organization shall have a process in place that ensures packaging solutions are agreed by all involved parties and that the labeling meets the customer's specification.",
        requirementCn: "组织应有一个流程，确保包装解决方案得到所有相关方的同意，并且标签符合客户的规范。",
        importanceEn: "Packaging and labeling solutions should support the efficient flow and identification of material.",
        importanceCn: "包装和标签解决方案应支持物料的高效流动和识别。有效的包装有助于零件的高效存储、运输和取用，同时提供保护并防止变质。标签允许对物料进行视觉识别并支持自动数据输入，从而提高生产计划和库存管理系统中数据的准确性。",
        criteria: [
          {
            id: "4.2.1.1",
            weight: "F3",
            textEn: "The organization shall have a documented process to develop and define labeling and packaging solutions for standard and back-up packaging, including pack size, in conjunction with all involved parties and before the start of production. The process should define whether packaging is supplied by the customer or supplier.",
            textCn: "组织应有一个书面流程，在生产开始前与所有相关方共同开发和定义标准及备用包装的标签和包装解决方案，包括包装尺寸。该流程应定义包装是由客户还是供应商提供。",
            evidence: "包装数据表 (Packaging Data Sheet)，含客户签字。必须包含备用包装定义。"
          }
        ]
      },
      {
        id: "4.3",
        titleEn: "Shipping",
        titleCn: "发运",
        requirementEn: "The organization has a shipping process that ensures dock operations are optimized and the quantity shipped reconciles with the customer's requirements.",
        requirementCn: "组织拥有发运流程，确保码头操作优化，并且发运数量与客户要求一致。",
        importanceEn: "An efficient dock operation minimizes the risk of shipping errors.",
        importanceCn: "高效的码头操作可最大限度地减少发运错误的风险。漏发或不准确的发货会导致额外运费和/或客户生产中断。",
        criteria: [
          {
            id: "4.3.2.1",
            weight: "F3",
            textEn: "The shipping process shall ensure that all shipments, including documentation, shipping labels, and any additional labels are prepared to customer, industry, and government/international standards and requirements including carrier routings.",
            textCn: "发运流程应确保所有发货，包括文件、发货标签和任何附加标签（例如危险材料、目的地标签、新型号标签），均按照客户、行业和政府/国际标准及要求（例如海关处理、C-TPAT、PIP、AEO）准备，包括承运人路线。",
            evidence: "发货单据包检查。"
          },
          {
            id: "4.3.2.2",
            weight: "F3",
            textEn: "The content of the shipping label shall be reconciled against the customer requirements at the last possible point in the shipping process. When master/mixed load labels are used, they shall be reconciled to the individual container labels.",
            textCn: "发货标签的内容应在发运流程的最后一个可能节点与客户要求进行核对。当使用主/混合负载标签时，应将其与单个容器标签进行核对。",
            evidence: "发货前的最后校验记录。"
          },
          {
            id: "4.3.2.3",
            weight: "F3",
            textEn: "The data content of the shipping labels and/or RFID tag shall be verified using automated systems (e.g. bar code scanning/RFID) to ensure consistency between container content, labels, documentation, and ASN. Verification shall be in accordance with customer requirements.",
            textCn: "应使用自动化系统（例如条形码扫描/RFID）验证发货标签和/或 RFID 标签的数据内容，以确保容器内容、标签、文件和 ASN 之间的一致性。验证应符合客户要求。",
            evidence: "现场演示：扫描枪验证发货。无扫描枪直接不合格。"
          },
          {
            id: "4.3.2.4",
            weight: "F3",
            textEn: "The shipment process shall ensure that the content of each ASN is accurate. The format and content of the ASN and the timing of transmission are all in accordance with customer requirements.",
            textCn: "发货流程应确保每个 ASN 的内容准确。ASN 的格式、内容和传输时间均符合客户要求。",
            evidence: "ASN 发送日志。"
          }
        ]
      },
      {
        id: "4.4",
        titleEn: "Transportation",
        titleCn: "运输",
        requirementEn: "A process is in place to ensure effective and efficient transportation of finished goods in compliance with customer, industry, and government/international requirements.",
        requirementCn: "存在一个流程，确保成品的运输有效且高效，并符合客户、行业和政府/国际要求。",
        importanceEn: "An efficient and effective transportation process provides the means for finished goods to be delivered on-time, undamaged, and at minimum cost.",
        importanceCn: "高效的运输流程提供了成品准时、无损、以最低成本交付的手段。",
        criteria: [
          {
            id: "4.4.1.1",
            weight: "F3",
            textEn: "For customer-managed transportation, the organization shall monitor carrier activity and communicate issues (e.g. timeliness, trailer capacity constraint, safety concerns, cleanliness) that can negatively impact the customer. And/or: For supplier-managed transportation, the organization shall measure and monitor carrier performance and implement corrective actions for deficiencies that are identified.",
            textCn: "对于客户管理的运输，组织应监控承运人活动并沟通可能对客户产生负面影响的问题（例如及时性、拖车容量限制、安全问题、清洁度）。和/或：对于供应商管理的运输，组织应衡量和监控承运人绩效，并针对识别出的缺陷实施纠正措施。",
            evidence: "承运商绩效监控记录 / 事故记录。"
          }
        ]
      }
    ]
  },
  {
    id: "5",
    titleEn: "PRODUCTION and PRODUCT CONTROL",
    titleCn: "生产与产品控制",
    subChapters: [
      {
        id: "5.1",
        titleEn: "Material Identification",
        titleCn: "物料标识",
        requirementEn: "The organization shall have a process in place to ensure all material is labeled accurately and/or identified clearly at all stages in the supply chain.",
        requirementCn: "组织应有一个流程，确保所有物料在供应链的所有阶段（例如成品、在制品和原材料）都被准确标记和/或清晰识别。",
        importanceEn: "Material that is properly identified reduces the risk of misplaced material, delays, and/or production disruptions.",
        importanceCn: "正确标识的物料可降低错放物料、延误和/或生产中断的风险。",
        criteria: [
          {
            id: "5.1.1.1",
            weight: "F3",
            textEn: "The organization shall have a process in place to correctly identify all material from the point of receipt to shipment (e.g. direct part marking, product label, routing card, RFID).",
            textCn: "组织应有一个流程，从接收点到发货点正确识别所有物料（例如直接零件标记、产品标签、流程卡、RFID）。",
            evidence: "现场检查：所有料箱必须有标签。"
          },
          {
            id: "5.1.1.2",
            weight: "F3",
            textEn: "The organization makes sure that all part and/or container labels are available at the appropriate time and are applied correctly.",
            textCn: "组织确保在适当的时间提供所有零件和/或容器标签，并正确粘贴。",
            evidence: "标签打印流程。"
          },
          {
            id: "5.1.1.3",
            weight: "F3",
            textEn: "The organization shall have a documented procedure in place to ensure the appropriate identification of all unusable or damaged material (e.g. scrap, returns, rejections).",
            textCn: "组织应制定书面程序，以确所有不可用或损坏的物料（例如废品、退货、拒收品）得到适当标识。",
            evidence: "不合格品标签（通常为红色）。"
          }
        ]
      },
      {
        id: "5.2",
        titleEn: "Inventory",
        titleCn: "库存",
        requirementEn: "There is a process in place to identify and control the storage conditions and access to all stages of inventory.",
        requirementCn: "有一个流程来识别和控制库存所有阶段（成品、在制品和原材料）的存储条件和访问权限。",
        importanceEn: "Optimal conditions for the storage of inventory should be in place in order to avoid loss and consequential cost.",
        importanceCn: "应具备最佳的库存存储条件，以避免因损坏、变质或盗窃造成的损失和随之而来的成本。",
        criteria: [
          {
            id: "5.2.1.1",
            weight: "F3",
            textEn: "The organization shall have a process in place to accurately and clearly identify all storage locations (e.g. signage, rack labels) for all types of inventory (e.g. scrap, rework, obsolete).",
            textCn: "组织应有一个流程，准确、清晰地标识所有类型库存（例如废品、返工、过时品）的所有存储位置（例如标牌、货架标签）。",
            evidence: "库位标识（如 A-01-01）。地面划线。"
          },
          {
            id: "5.2.4.1",
            weight: "F3",
            textEn: "The organization shall have a process in place that ensures all defective or obsolete material is segregated, marked, contained, reworked, and/or disposed of properly and in a timely manner. This inventory is properly blocked in the organization's ERP and not available for planning purposes.",
            textCn: "组织应有一个流程，确保所有缺陷或过时物料被隔离、标记、围堵、返工和/或及时妥善处理。该库存在组织的 ERP 中被正确冻结，不可用于计划目的。",
            evidence: "系统演示：展示在 ERP 中如何“冻结 (Block)”不合格品库存。"
          }
        ]
      },
      {
        id: "5.3",
        titleEn: "Engineering Change Control",
        titleCn: "工程变更控制",
        requirementEn: "The organization shall have a documented process for managing engineering change throughout the supply chain.",
        requirementCn: "组织应有书面的流程来管理整个供应链的工程变更。",
        importanceEn: "The effective management and implementation of engineering change ensures the correct part or level is produced and delivered to the customer.",
        importanceCn: "有效管理和实施工程变更确保生产和交付给客户的是正确的零件或版本，并最大限度地减少过时和保修成本。",
        criteria: [
          {
            id: "5.3.3.1",
            weight: "F3",
            textEn: "There shall be a process in place to obtain formal authorization from the customer whenever the product or process deviates from that which was approved during PPAP. The organization shall retain documented information describing the results of the review of deviation.",
            textCn: "应建立一个流程，每当产品或过程偏离 PPAP 批准的状态时，从客户处获得正式授权。组织应保留描述偏差审查结果、授权偏差的人员以及审查产生的任何必要行动的书面信息。",
            evidence: "偏差许可 (Deviation) 签署文件。"
          }
        ]
      },
      {
        id: "5.4",
        titleEn: "Traceability",
        titleCn: "可追溯性",
        requirementEn: "A lot or serial traceability process shall be in place, as required, which meets customer, industry and regulatory requirements.",
        requirementCn: "应按要求建立批次或序列号追溯流程，该流程符合客户、行业和监管要求（例如 TREAD 法案、FMVSS、ELV）。",
        importanceEn: "When an issue occurs, it is vital to be able to trace the affected parts.",
        importanceCn: "当发生问题（例如安全、质量）时，能够追溯受影响的零件、围堵问题、确定根本原因并及时采取纠正措施至关重要。追溯流程提供了保护消费者、最大限度地减少保修和潜在法律费用的手段。",
        criteria: [
          {
            id: "5.4.1.1",
            weight: "F3",
            textEn: "There shall be a process that ensures traceability and reporting requirements are met and records are retained according to customer, industry and regulatory requirements. Records shall remain legible, readily identifiable, and retrievable.",
            textCn: "应有一个流程，确保满足追溯和报告要求，并根据客户、行业和监管要求保留记录。记录应保持清晰、易于识别和检索。这可能涉及库存所有阶段（成品、在制品、原材料）的部分批次和/或单个零件/托盘/批次的追溯。",
            evidence: "追溯演练记录。正向/反向追溯。"
          }
        ]
      }
    ]
  },
  {
    id: "6",
    titleEn: "SUPPLIER INTERFACE",
    titleCn: "供应商接口",
    subChapters: [
      {
        id: "6.1",
        titleEn: "Supplier Selection",
        titleCn: "供应商选择",
        requirementEn: "The requirements of the SCM function shall be considered when selecting suppliers, subcontractors, or service providers for new or existing products or services.",
        requirementCn: "在为新的或现有的产品或服务选择供应商、分包商或服务提供商时，应考虑 SCM 职能的要求。",
        importanceEn: "The selection of capable and agile suppliers who can demonstrate their ability to manage quality, cost, and delivery performance is extremely important.",
        importanceCn: "选择有能力且敏捷的供应商，能够证明其管理质量、成本和交付绩效的能力，对于发展有效且高效的供应链极其重要。",
        criteria: [
          {
            id: "6.1.1.1",
            weight: "F3",
            textEn: "The organization shall have a documented process involving the SCM function for the selection process for suppliers, subcontractors, and service providers.",
            textCn: "组织应有一个涉及 SCM 职能部门的供应商、分包商和服务提供商选择的书面流程。",
            evidence: "供应商定点信 (Nomination Letter) 上有物流经理签字。"
          },
          {
            id: "6.1.1.2",
            weight: "F3",
            textEn: "Supply chain performance indicators are part of the supplier, subcontractor, and service provider selection process.",
            textCn: "供应链绩效指标是供应商、分包商和服务提供商选择过程的一部分。",
            evidence: "新供应商审核表（物流部分）。"
          }
        ]
      },
      {
        id: "6.3",
        titleEn: "Supply Chain Management Agreement",
        titleCn: "供应链管理协议",
        requirementEn: "A formal Supply Chain Management (SCM) Agreement shall exist with suppliers, subcontractors, and service providers.",
        requirementCn: "应与供应商、分包商和服务提供商签订正式的供应链管理 (SCM) 协议。",
        importanceEn: "The day-to-day operational relationship shall be properly defined and documented.",
        importanceCn: "应正确定义和记录日常运营关系，以明确角色和职责、期望和承诺，并避免误解和冲突的可能性。建议使用汽车供应链管理协议 (ASCMA) 或同等协议。",
        criteria: [
          {
            id: "6.3.1.1",
            weight: "F3",
            textEn: "A formal SCM agreement (e.g. terms and conditions, supplier manual) is in place specifying the conditions of the relationship and is agreed by all parties before the first delivery; deviations from the SCM agreement are immediately investigated, communicated, and rectified.",
            textCn: "签订正式的 SCM 协议（例如条款和条件、供应商手册），规定关系条件，并在首次交付前得到所有方同意；SCM 协议的偏差会被立即调查、沟通和纠正。",
            evidence: "签署的《供应商物流协议》或《供应商手册》。"
          }
        ]
      },
      {
        id: "6.4",
        titleEn: "Collaboration",
        titleCn: "协作",
        requirementEn: "A process is in place for two-way communication with suppliers, subcontractors, and service providers to resolve day-to-day issues and emergency situations.",
        requirementCn: "有一个与供应商、分包商和服务提供商进行双向沟通的流程，以解决日常问题和紧急情况。每个成员都准备好在发生中断时进行沟通。",
        importanceEn: "The methods of communication for day-to-day operations should be fully defined and documented.",
        importanceCn: "应充分定义和记录日常运营的沟通方法，以明确角色和职责、期望和承诺，并避免误解和冲突的可能性。",
        criteria: [
          {
            id: "6.4.1.1",
            weight: "F3",
            textEn: "There is a process in place to ensure that suppliers, subcontractors, and logistics providers have procedures and/or work instructions in place to immediately notify the organization and respond to any situation that could negatively impact the organization's operation.",
            textCn: "有一个流程确保供应商、分包商和物流提供商制定程序和/或作业指导书，以便立即通知组织并响应任何可能对组织运营产生负面影响的情况。此流程应包括 a) 沟通内容；b) 何时沟通；c) 与谁沟通；d) 如何沟通；e) 谁来沟通。",
            evidence: "供应商手册中的异常通知要求。"
          },
          {
            id: "6.4.2.1",
            weight: "F3",
            textEn: "The organization shall electronically exchange materials and logistics information with suppliers, subcontractors, and service providers using web based tools. The use of emails, paper documents, faxes, and PDFs are not acceptable.",
            textCn: "组织应使用基于网络的工具（例如 EDI、Web EDI、Web Portal）与供应商、分包商和服务提供商电子交换物料和物流信息（例如计划发布、交付预测/要求、ASN）。EDI 数据应采用行业标准格式。电子邮件、纸质文件、传真和 PDF 的使用是不可接受的。组织应努力与 100% 的供应基地实施电子数据交换，并应符合客户要求。",
            evidence: "Web-EDI 平台演示。拒绝 PDF 订单。"
          }
        ]
      },
      {
        id: "6.9",
        titleEn: "Supply Chain Resilience",
        titleCn: "供应链韧性",
        requirementEn: "The organization shall implement a risk assessment program dedicated to improve the supply chain resilience and minimize supply chain disruptions.",
        requirementCn: "组织应实施风险评估计划，致力于提高供应链韧性并最大限度地减少供应链中断。",
        importanceEn: "In order to maintain continuity of operations the organization must involve the supply chain in identifying risks, developing contingency plans and fast recovery plans.",
        importanceCn: "为了维持运营连续性，组织必须让供应链参与识别风险、制定应急计划和快速恢复计划。",
        criteria: [
          {
            id: "6.9.1.1",
            weight: "F3",
            textEn: "The organization requires its suppliers to have a risk assessment process in place to identify areas within the supply chain process that could affect the ability to meet the organization's requirements.",
            textCn: "组织要求其供应商建立风险评估流程，以识别供应链流程中可能影响满足组织要求能力的领域。供应商的风险评估流程根据发生的概率、影响的严重程度、检测难易度等，优先确定哪些流程应记录在应急/备份程序中。该流程可酌情包括使用分析工具。",
            evidence: "检查供应商档案，是否包含供应商的《风险评估报告》。"
          },
          {
            id: "6.9.1.2",
            weight: "F3",
            textEn: "The organization shall require its suppliers to develop contingency plans that would be implemented in the event of a deviation or disruption from the normal business process.",
            textCn: "组织应要求其供应商制定应急计划，以便在偏离或中断正常业务流程时实施。这可能包括 IT 系统（例如 EDI）、运输、包装、设备故障、缺勤等。",
            evidence: "检查供应商档案，是否包含供应商的《应急计划》。"
          }
        ]
      }
    ]
  }
];
