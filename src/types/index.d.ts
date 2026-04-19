export interface Meta {
  views: number;
  likes: number;
  comments: number;
}

export interface NavListItem {
  index: string;
  path: string;
  name: string;
}

export interface ArticleListItem {
  _id: string;
  title: string;
  desc: string;
  img_url: string;
  create_time: string;
  meta: Meta;
  tags: string[];
}

export interface ArticleDetailData {
  _id: string;
  title: string;
  desc: string;
  author: string;
  create_time: string;
  content: string;
  tags: string[];
  meta: Meta;
}

export interface ResumeItem {
  label: string;
  value: string;
}

export interface ProjectCard {
  title: string;
  time: string;
  stack: string;
  desc: string;
  highlights: string[];
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface GithubActivityCard {
  title: string;
  desc: string;
}
