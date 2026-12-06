import type { Project } from "../model";

/** "아이차트(iChart)" → "iChart" — 괄호 속 영문명이 없으면 제목 그대로 */
export const displayName = (project: Project) =>
    project.title.match(/\(([^)]+)\)/)?.[1] ?? project.title;

/** 서비스 링크의 호스트만 — https://www.instiz.net → instiz.net */
export const hostOf = (link?: string) =>
    link ? new URL(link).host.replace(/^www\./, "") : "";
