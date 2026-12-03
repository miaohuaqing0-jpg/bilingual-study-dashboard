/* 双语文案字典：zh = 中文，ko = 한국어 */
const I18N = {
  title:        { zh: "学习活动看板", ko: "학습 활동 대시보드" },
  subtitle:     { zh: "本周学习数据一览", ko: "이번 주 학습 데이터 요약" },
  card_tasks:   { zh: "完成任务", ko: "완료한 과제" },
  card_time:    { zh: "学习时长", ko: "학습 시간" },
  card_streak:  { zh: "连续打卡", ko: "연속 학습 일수" },
  card_skills:  { zh: "掌握技能", ko: "익힌 기술" },
  hours:        { zh: "小时", ko: "시간" },
  days:         { zh: "天", ko: "일" },
  skills:       { zh: "个", ko: "개" },
  chart_bar:    { zh: "每日学习时长", ko: "일일 학습 시간" },
  chart_line:   { zh: "任务完成趋势", ko: "과제 완료 추세" },
  chart_pie:    { zh: "时间分配", ko: "시간 배분" },
  recent:       { zh: "最近活动", ko: "최근 활동" },
  col_date:     { zh: "日期", ko: "날짜" },
  col_activity: { zh: "活动", ko: "활동" },
  col_category: { zh: "类别", ko: "분류" },
  col_duration: { zh: "时长", ko: "시간" },
  col_status:   { zh: "状态", ko: "상태" },
  footer:       { zh: "开源软件课程作业", ko: "오픈소스 소프트웨어 과제" },
  status_done:  { zh: "已完成", ko: "완료" },
  status_doing: { zh: "进行中", ko: "진행 중" }
};

/* 星期标签 */
const WEEK_DAYS = {
  zh: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
  ko: ["월", "화", "수", "목", "금", "토", "일"]
};

/* 每日学习时长（小时） */
const BAR_DATA = [2.5, 1.8, 3.0, 2.2, 2.8, 1.5, 1.0];

/* 每日完成任务数 */
const LINE_DATA = [3, 5, 4, 7, 6, 8, 6];

/* 时间分配（百分比） */
const PIE_DATA = [
  { label: { zh: "课程学习", ko: "수업 학습" }, value: 40, color: "#2563eb" },
  { label: { zh: "编码练习", ko: "코딩 연습" }, value: 30, color: "#0ea5a4" },
  { label: { zh: "阅读",   ko: "독서" },     value: 15, color: "#f59e0b" },
  { label: { zh: "复习",   ko: "복습" },     value: 15, color: "#8b5cf6" }
];

/* 最近活动记录 */
const ACTIVITIES = [
  {
    date: "12/02",
    activity: { zh: "搭建开源软件作业框架", ko: "오픈소스 과제 프레임워크 구성" },
    category: { zh: "课程学习", ko: "수업 학습" },
    duration: "2.0h",
    status: "done"
  },
  {
    date: "12/02",
    activity: { zh: "练习 JavaScript 图表绘制", ko: "JS 차트 그리기 연습" },
    category: { zh: "编码练习", ko: "코딩 연습" },
    duration: "1.5h",
    status: "done"
  },
  {
    date: "12/03",
    activity: { zh: "阅读双语界面设计资料", ko: "다국어 UI 디자인 자료 학습" },
    category: { zh: "阅读", ko: "독서" },
    duration: "1.0h",
    status: "done"
  },
  {
    date: "12/03",
    activity: { zh: "整理本周学习笔记", ko: "이번 주 학습 노트 정리" },
    category: { zh: "复习", ko: "복습" },
    duration: "0.8h",
    status: "doing"
  },
  {
    date: "12/04",
    activity: { zh: "准备数据看板演示", ko: "대시보드 시연 준비" },
    category: { zh: "编码练习", ko: "코딩 연습" },
    duration: "1.2h",
    status: "doing"
  }
];
