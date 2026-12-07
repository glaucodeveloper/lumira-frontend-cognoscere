import mermaid from 'mermaid';

mermaid.initialize({
  startOnLoad: false,
  securityLevel: 'strict',
  theme: 'base',
  themeVariables: {
    fontFamily: 'Inter, Aptos, Segoe UI, sans-serif',
    fontSize: '16px',
    primaryColor: '#edf3f7',
    primaryTextColor: '#102943',
    primaryBorderColor: '#a8bed0',
    lineColor: '#0b477d',
  },
  flowchart: { htmlLabels: false, nodeSpacing: 26, rankSpacing: 35 },
});

async function renderDiagrams(): Promise<void> {
  for (const [index, figure] of [...document.querySelectorAll<HTMLElement>('[data-mermaid]')].entries()) {
    const source = figure.querySelector('[data-diagram-source]')?.textContent?.trim();
    const output = figure.querySelector<HTMLElement>('[data-diagram-output]');
    if (!source || !output) continue;
    try {
      const { svg } = await mermaid.render('lumira-process-' + index, source);
      output.innerHTML = svg;
      figure.querySelector<HTMLElement>('.lm-ai-diagram-fallback')?.setAttribute('hidden', '');
    } catch (error) {
      console.error('Não foi possível renderizar o diagrama Lumira.', error);
    }
  }
}

void renderDiagrams();
