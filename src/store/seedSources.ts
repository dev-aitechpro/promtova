// Реестр внешних коллекций промтов (GitHub). Подобрано поиском по GitHub
// (awesome prompts / prompt collection / system prompts / jailbreak prompts).
// Формат 'auto' у большинства: парсер сам выбирает csv/таблицу/секции/код-блоки
// по содержимому файла. Синк идёт в папку «Коллекции GitHub».
import type { PromptSource } from '../shared/types';

const mk = (
  id: string,
  name: string,
  repo: string,
  filePath: string,
  format: PromptSource['format'],
  category: string,
): PromptSource => ({
  id,
  name,
  repo,
  url: `https://github.com/${repo}`,
  filePath,
  format,
  category,
  enabled: true,
  createdAt: '2026-12-20T00:00:00Z',
});

export const seedPromptSources: PromptSource[] = [
  mk('src-prompts-chat', 'Awesome ChatGPT Prompts (prompts.chat)', 'f/prompts.chat', 'prompts.csv', 'csv', 'Текст и роли'),
  mk('src-l1b3rt4s', 'L1B3RT4S (джейлбрейк-промты)', 'elder-plinius/L1B3RT4S', 'README.md', 'auto', 'Джейлбрейки'),
  mk('src-chatgpt-dan', 'ChatGPT DAN и джейлбрейки', '0xk1h0/ChatGPT_DAN', 'README.md', 'auto', 'Джейлбрейки'),
  mk('src-system-prompts-leaks', 'System Prompts Leaks', 'asgeirtj/system_prompts_leaks', 'README.md', 'sections', 'Системные промты'),
  mk('src-chatgpt-system-prompt', 'ChatGPT System Prompts (LouisShark)', 'LouisShark/chatgpt_system_prompt', 'README.md', 'sections', 'Системные промты'),
  mk('src-agency-agents', 'Agency Agents (персоны специалистов)', 'msitarzewski/agency-agents', 'README.md', 'sections', 'Агенты и персоны'),
  mk('src-prompt-eng-guide', 'Prompt Engineering Guide (DAIR)', 'dair-ai/Prompt-Engineering-Guide', 'README.md', 'sections', 'Промт-инжиниринг'),
  mk('src-langgpt', 'LangGPT (шаблоны промтов)', 'langgptai/LangGPT', 'README.md', 'sections', 'Промт-инжиниринг'),
  mk('src-gpt-image-2', 'GPT Image 2 (промты и кейсы)', 'freestylefly/awesome-gpt-image-2', 'README.md', 'sections', 'Изображения и видео'),
  mk('src-mustvlad-system', 'ChatGPT System Prompts (mustvlad)', 'mustvlad/ChatGPT-System-Prompts', 'README.md', 'sections', 'Системные промты'),
];
