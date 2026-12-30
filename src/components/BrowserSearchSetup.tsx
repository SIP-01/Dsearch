import { useState } from 'react';
import { Check, Copy, ExternalLink, Search } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/useToast';
import { DSEARCH_SEARCH_ENGINE_TEMPLATE } from '@/lib/browserSearch';

const BROWSER_GUIDES = [
  {
    name: 'Chrome for Android',
    steps: 'Open dsearch.com and run a search. Then open Chrome Settings → Search engine and select Dsearch if it appears in the list of recently visited search engines. Chrome controls which providers it accepts; some versions do not expose a manual custom-engine form.',
  },
  {
    name: 'Firefox for Android',
    steps: 'Open Settings → Search and add a custom search engine. Name it Dsearch and use the search URL shown above. Select Dsearch as the default search engine.',
  },
  {
    name: 'Brave for Android',
    steps: 'Open Settings → Search engines → Add search engine. Name it Dsearch, paste the search URL shown above, save it, and select it as the default.',
  },
  {
    name: 'Vivaldi for Android',
    steps: 'Open Settings → Search Engine → Add Search Engine. Add Dsearch with the URL shown above, then select it as the default. On supported versions, you can also long-press the search field on Dsearch and choose Add Search Engine.',
  },
  {
    name: 'Microsoft Edge for Android',
    steps: 'Visit dsearch.com and run a search in Edge. Then open Settings → General → Default search engine and choose Dsearch if Edge offers it. Edge decides which visited providers are eligible.',
  },
  {
    name: 'Samsung Internet',
    steps: 'Open Samsung Internet settings and inspect its Search engine list after visiting Dsearch. Available custom-provider options vary by version; Dsearch cannot force an engine into the list if the browser does not support it.',
  },
];

export function BrowserSearchSetup() {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const copyTemplate = async () => {
    try {
      await navigator.clipboard.writeText(DSEARCH_SEARCH_ENGINE_TEMPLATE);
      setCopied(true);
      toast({
        title: 'Search URL copied',
        description: 'Paste it into your browser’s custom search-engine settings.',
      });
    } catch {
      setCopied(false);
      toast({
        title: 'Copy not available',
        description: 'Select and copy the search URL manually.',
        variant: 'destructive',
      });
    }
  };

  return (
    <section className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Search className="w-4 h-4 text-primary" />
          <h2 className="text-sm font-semibold">Use Dsearch from your browser</h2>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Add Dsearch to each browser that supports custom search providers. Android has no
          universal setting that replaces the search engine inside every browser, and an app
          cannot change another browser’s preference without your action.
        </p>
      </div>

      <Card className="border-primary/20">
        <CardContent className="py-4 space-y-3">
          <div>
            <p className="text-xs font-medium mb-1">Custom search URL</p>
            <code className="block rounded-lg border border-border/60 bg-muted/50 px-3 py-2.5 text-xs break-all select-all">
              {DSEARCH_SEARCH_ENGINE_TEMPLATE}
            </code>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={copyTemplate}>
              {copied ? <Check className="w-3.5 h-3.5 mr-1.5" /> : <Copy className="w-3.5 h-3.5 mr-1.5" />}
              {copied ? 'Copied' : 'Copy search URL'}
            </Button>
            <Button size="sm" variant="outline" asChild>
              <a href="https://dsearch.com/opensearch.xml" target="_blank" rel="noopener noreferrer">
                Open OpenSearch descriptor
                <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
              </a>
            </Button>
          </div>
          <p className="text-[11px] text-muted-foreground">
            The <code className="font-mono">%s</code> token is replaced by the words you search for.
          </p>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {BROWSER_GUIDES.map((browser) => (
          <Card key={browser.name} className="border-border/60">
            <CardContent className="py-3.5">
              <h3 className="text-sm font-medium mb-1">{browser.name}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{browser.steps}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <p className="text-[11px] text-muted-foreground/70 leading-relaxed">
        Dsearch publishes an OpenSearch descriptor for browsers that support discovery.
        Browser menus and custom-provider support can change between versions, so the steps
        above may be labelled slightly differently on your device.
      </p>
    </section>
  );
}

export default BrowserSearchSetup;
