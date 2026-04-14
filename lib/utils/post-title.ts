const GENERATED_POST_TITLE = /^X post (\d+)$/;
const STATUS_ID_IN_URL = /\/status\/(\d+)/;

export function localizePostTitle(title: string, originalUrl: string, template: string): string {
  const generatedId = title.match(GENERATED_POST_TITLE)?.[1] ?? originalUrl.match(STATUS_ID_IN_URL)?.[1];

  if (!generatedId || !GENERATED_POST_TITLE.test(title)) {
    return title;
  }

  return template.replace("{id}", generatedId);
}
