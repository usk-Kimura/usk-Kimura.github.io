import type { CareerEntry, EducationEntry } from './types';

const nagoyaInformatics = {
  ja: '名古屋大学 大学院情報学研究科 知能システム学専攻',
  en: 'Department of Intelligent Systems, Graduate School of Informatics, Nagoya University',
  zh: '名古屋大学 研究生院信息学研究科 智能系统学专业',
  ko: '나고야대학 대학원 정보학연구과 지능시스템학 전공',
};

const doshishaLabAssistant = {
  organization: {
    ja: '同志社大学 文化情報学部・文化情報学研究科事務室',
    en: 'Office of the Faculty and Graduate School of Culture and Information Science, Doshisha University',
    zh: '同志社大学 文化信息学部与文化信息学研究科事务室',
    ko: '도시샤대학 문화정보학부·문화정보학연구과 사무실',
  },
  role: {
    ja: '特定業務職員B（実習助手）',
    en: 'Lab Assistant (Specialized Staff B)',
    zh: '特定业务职员B（实习助理）',
    ko: '특정업무직원 B(실습 조교)',
  },
};

export const career: CareerEntry[] = [
  {
    start: '2026-11',
    organization: nagoyaInformatics,
    role: {
      ja: '研究員（科学研究費助成事業）',
      en: 'Researcher (KAKENHI-funded)',
      zh: '研究员（科学研究费助成事业）',
      ko: '연구원(과학연구비조성사업)',
    },
  },
  {
    start: '2026-09',
    organization: {
      ja: '同志社大学 文化情報学部',
      en: 'Faculty of Culture and Information Science, Doshisha University',
      zh: '同志社大学 文化信息学部',
      ko: '도시샤대학 문화정보학부',
    },
    role: {
      ja: '嘱託講師（2026年度秋学期）',
      en: 'Part-time Lecturer (Fall 2026)',
      zh: '兼职讲师（2026年秋季学期）',
      ko: '시간강사(2026년 가을학기)',
    },
  },
  {
    start: '2026-04',
    end: '2026-10',
    organization: nagoyaInformatics,
    role: {
      ja: '研究員（JST CREST雇用）',
      en: 'Researcher (JST CREST-funded)',
      zh: '研究员（JST CREST资助）',
      ko: '연구원(JST CREST 고용)',
    },
  },
  {
    start: '2019-04',
    end: '2026-03',
    organization: {
      ja: '同志社大学 大学院文化情報学研究科',
      en: 'Graduate School of Culture and Information Science, Doshisha University',
      zh: '同志社大学 研究生院文化信息学研究科',
      ko: '도시샤대학 대학원 문화정보학연구과',
    },
    role: {
      ja: 'TA（データベースシステム，プログラミング入門・基礎・応用 等）',
      en: 'Teaching Assistant (Database Systems, Programming I–III)',
      zh: '助教（TA）：数据库系统、程序设计入门/基础/应用等',
      ko: '조교(TA): 데이터베이스 시스템, 프로그래밍 입문·기초·응용 등',
    },
  },
  {
    start: '2024-04',
    end: '2025-03',
    ...doshishaLabAssistant,
  },
  {
    start: '2023-02',
    end: '2023-03',
    organization: {
      ja: 'NTT コミュニケーション科学基礎研究所',
      en: 'NTT Communication Science Laboratories',
      zh: 'NTT 通信科学基础研究所',
      ko: 'NTT 커뮤니케이션과학기초연구소',
    },
    role: {
      ja: 'インターンシップ',
      en: 'Research Internship',
      zh: '研究实习',
      ko: '연구 인턴십',
    },
  },
  {
    start: '2021-04',
    end: '2023-03',
    ...doshishaLabAssistant,
  },
];

export const education: EducationEntry[] = [
  {
    start: '2021-04',
    end: '2026-03',
    school: {
      ja: '同志社大学 大学院文化情報学研究科',
      en: 'Doshisha University Graduate School',
      zh: '同志社大学 研究生院文化信息学研究科',
      ko: '도시샤대학 대학원 문화정보학연구과',
    },
    program: {
      ja: '文化情報学専攻 博士課程（後期課程）',
      en: 'Doctoral Program in Culture and Information Science',
      zh: '文化信息学专业 博士课程',
      ko: '문화정보학 전공 박사과정',
    },
  },
  {
    start: '2019-04',
    end: '2021-03',
    school: {
      ja: '同志社大学 大学院文化情報学研究科',
      en: 'Doshisha University Graduate School',
      zh: '同志社大学 研究生院文化信息学研究科',
      ko: '도시샤대학 대학원 문화정보학연구과',
    },
    program: {
      ja: '文化情報学専攻 博士課程（前期課程）',
      en: 'Master’s Program in Culture and Information Science',
      zh: '文化信息学专业 硕士课程',
      ko: '문화정보학 전공 석사과정',
    },
  },
  {
    start: '2015-04',
    end: '2019-03',
    school: {
      ja: '同志社大学 文化情報学部',
      en: 'Doshisha University',
      zh: '同志社大学 文化信息学部',
      ko: '도시샤대학 문화정보학부',
    },
    program: {
      ja: '文化情報学科',
      en: 'Bachelor of Culture and Information Science',
      zh: '文化信息学科',
      ko: '문화정보학과',
    },
  },
  {
    start: '2012-04',
    end: '2015-03',
    school: {
      ja: '兵庫県立宝塚北高等学校',
      en: 'Hyogo Prefectural Takarazuka-Kita High School',
      zh: '兵库县立宝冢北高等学校',
      ko: '효고현립 다카라즈카키타고등학교',
    },
    program: { ja: '普通科', en: 'General Course', zh: '普通课程', ko: '일반계 과정' },
  },
];
