import type { MembershipEntry } from './types';

export const memberships: MembershipEntry[] = [
  {
    abbreviation: 'ACL',
    organization: {
      ja: 'Association for Computational Linguistics',
      en: 'Association for Computational Linguistics',
    },
    start: '2023-04',
  },
  {
    abbreviation: 'ACM',
    organization: {
      ja: 'Association for Computing Machinery',
      en: 'Association for Computing Machinery',
    },
  },
  {
    abbreviation: 'ANLP',
    organization: {
      ja: '言語処理学会',
      en: 'The Association for Natural Language Processing',
      zh: '日本语言处理学会',
      ko: '일본언어처리학회',
    },
  },
  {
    abbreviation: 'DBSJ',
    organization: {
      ja: '日本データベース学会',
      en: 'The Database Society of Japan',
      zh: '日本数据库学会',
      ko: '일본데이터베이스학회',
    },
  },
  {
    abbreviation: 'IPSJ',
    organization: {
      ja: '情報処理学会',
      en: 'Information Processing Society of Japan',
      zh: '日本信息处理学会',
      ko: '일본정보처리학회',
    },
  },
];
