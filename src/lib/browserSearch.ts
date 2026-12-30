/** Browser-search URL helpers shared by settings and tests. */
export const DSEARCH_SEARCH_ENGINE_TEMPLATE = 'https://dsearch.com/?q=%s';

export function createDsearchSearchUrl(searchTerms: string): string {
  const url = new URL('https://dsearch.com/');
  url.searchParams.set('q', searchTerms);
  return url.toString();
}
