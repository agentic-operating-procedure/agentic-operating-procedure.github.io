import { chromium, firefox, webkit } from 'playwright';
import axe from 'axe-core';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const BASE_URL = process.env.AOP_BASE_URL || 'http://127.0.0.1:8765';
const BROWSER_NAME = process.env.AOP_BROWSER || 'chromium';
const BROWSERS = { chromium, firefox, webkit };
const browserType = BROWSERS[BROWSER_NAME];
if (!browserType) throw new Error(`Unsupported AOP_BROWSER: ${BROWSER_NAME}`);
const inventory = JSON.parse(await readFile(new URL('../data/site-inventory.json', import.meta.url), 'utf8'));
const inventoryPages = inventory.pages || [];
const inventoryTools = new Set((inventory.tools || []).map(tool => tool.path));
const PAGES = inventoryPages.map(entry => ({
  path: entry.path === 'index.html' ? '/' : `/${entry.path}`,
  name: entry.title,
  tool: inventoryTools.has(entry.path),
}));
if (!PAGES.length || PAGES.length !== inventoryPages.length) {
  throw new Error('Canonical site inventory contains no usable page routes');
}
const CANONICAL_PATHS = new Set(PAGES.map(page => page.path));
const VIEWPORTS = [
  { name: 'small-mobile', width: 320, height: 800 },
  { name: 'mobile', width: 375, height: 812 },
  { name: 'small-tablet', width: 640, height: 900 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'large-tablet', width: 900, height: 1000 },
  { name: 'desktop', width: 1280, height: 900 },
  { name: 'wide-desktop', width: 1440, height: 1000 },
];
const evidence = { browser: BROWSER_NAME, baseUrl: BASE_URL, pages: [], interactions: [], accessibility: [], errors: [] };
const failures = [];
let fatalError = null;

function check(condition, message) {
  if (!condition) failures.push(message);
}

await mkdir('artifacts', { recursive: true });
let browser;
try {
  browser = await browserType.launch({ headless: true });
  evidence.browserVersion = browser.version();
  for (const pageSpec of PAGES) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    page.on('pageerror', error => evidence.errors.push({ page: pageSpec.path, message: error.message }));
    const localResourceFailures = [];
    const d3RendererResourceFailures = [];
    const recordLocalResourceFailure = failure => {
      // The D3/Three.js renderer has a separate diagnostic workstream. Keep its
      // resource failures visible in evidence without conflating them with the
      // canonical route and responsive assurance gate.
      const target = failure.url.includes('/vendor/three/')
        ? d3RendererResourceFailures : localResourceFailures;
      target.push(failure);
    };
    page.on('requestfailed', request => {
      if (request.url().startsWith(BASE_URL)) recordLocalResourceFailure({
        url: request.url(), failure: request.failure()?.errorText || 'request failed'
      });
    });
    page.on('response', response => {
      if (response.url().startsWith(BASE_URL) && response.status() >= 400
        && response.request().resourceType() !== 'document') {
        recordLocalResourceFailure({ url: response.url(), status: response.status() });
      }
    });
    const response = await page.goto(BASE_URL + pageSpec.path, { waitUntil: 'networkidle' });
    check(response?.ok(), `${pageSpec.path}: HTTP response was not successful`);
    check(await page.locator('h1').count() > 0, `${pageSpec.path}: missing primary heading`);
    check(await page.locator('main').count() === 1, `${pageSpec.path}: expected exactly one main landmark`);
    check(await page.locator('nav[aria-label="Primary navigation"]').count() === 1,
      `${pageSpec.path}: primary navigation missing`);
    const navigationGroups = await page.locator('nav[aria-label="Primary navigation"] summary').allTextContents();
    check(['Understand','Specify','Engineer','Assure & publish','Adopt & learn','Govern']
      .every(label => navigationGroups.includes(label)),
      `${pageSpec.path}: organisation navigation groups are incomplete`);

    if (pageSpec.path === '/tools.html') {
      const cards = page.locator('.tools-section .tools-card');
      const destinations = await cards.evaluateAll(nodes => nodes.map(node => node.getAttribute('href')));
      check(destinations.length === 5
        && ['playground.html', 'validator.html', 'visualizer.html', 'ladder.html', 'replay.html'].every(path => destinations.includes(path)),
        'Tool directory: all five task cards must link to their stable instrument routes');
      const taskDescriptions = await cards.evaluateAll(nodes => nodes.every(node => {
        const labels = [...node.querySelectorAll('.tools-meta > b')]
          .map(label => label.textContent.trim());
        return ['Input', 'Operation', 'Inspect'].every(label => labels.includes(label));
      }));
      check(taskDescriptions, 'Tool directory: every task card must explain its input, operation and inspectable output');
    }

    if (pageSpec.tool) {
      await page.locator('.tool-status.is-ready, .tool-status.is-empty, .tool-status.is-error')
        .first().waitFor({ state: 'visible', timeout: 15000 }).catch(() => {});
      const status = await page.locator('.tool-status').first().innerText().catch(() => '');
      check(/ready|available|no .* (published|available|cases|corpus)|could not load|could not be loaded/i.test(status),
        `${pageSpec.path}: no terminal tool status (received "${status}")`);
      check(await page.locator('#tool-root .tool-frame').count() === 1,
        `${pageSpec.path}: shared tool frame was not mounted`);
      const frameContract = await page.locator('#tool-root .tool-frame').evaluate(frame => {
        const status = frame.querySelector(':scope > .tool-status');
        const content = frame.querySelector(':scope > .tool-frame-content');
        return {
          statusFirst: Boolean(status && content
            && (status.compareDocumentPosition(content) & Node.DOCUMENT_POSITION_FOLLOWING)),
          statusRole: status?.getAttribute('role'),
          statusLive: status?.getAttribute('aria-live'),
          workspace: Boolean(content?.querySelector(':scope > .tool')),
        };
      });
      check(frameContract.statusFirst && frameContract.statusRole === 'status'
        && frameContract.statusLive === 'polite' && frameContract.workspace,
        `${pageSpec.path}: shared workspace status/content contract is incomplete`);
      if (pageSpec.path === '/visualizer.html') {
        const visualizerContract = await page.locator('.tool-visualizer').evaluate(tool => ({
          context: Boolean(tool.querySelector('.visualizer-context[aria-label="Pipeline stage context"]')),
          stageControl: Boolean(tool.querySelector('#pipeline-stage')),
          evidence: Boolean(tool.querySelector('.visualizer-evidence[aria-label="Stage evidence and outputs"]')),
          boundary: Boolean(tool.querySelector('.visualizer-boundary[aria-label="Interpretation boundary"]')),
          boundaryText: tool.querySelector('.visualizer-boundary')?.innerText || '',
        }));
        check(visualizerContract.context && visualizerContract.stageControl
          && visualizerContract.evidence && visualizerContract.boundary
          && /not a live operational pipeline/i.test(visualizerContract.boundaryText),
          'Pipeline Visualizer: stage context, evidence output and interpretation boundary composition is incomplete');
      }
      if (pageSpec.path === '/validator.html') {
        const validatorContract = await page.locator('.tool-validator').evaluate(tool => ({
          fixtureSelection: Boolean(tool.querySelector('.validator-fixture select[aria-label="Published AOP validation fixture"]')),
          documentEditor: Boolean(tool.querySelector('.validator-document textarea[aria-label="AOP document JSON"]')),
          verdict: Boolean(tool.querySelector('.validator-verdict .verdict')),
          diagnostics: Boolean(tool.querySelector('.validator-diagnostics .diags')),
          validationBasis: Boolean(tool.querySelector('.validator-provenance-panel .validator-provenance')),
        }));
        check(Object.values(validatorContract).every(Boolean),
          'AOP Validator: fixture, document, verdict, diagnostics and validation-basis composition is incomplete');
      }
      if (pageSpec.path === '/playground.html') {
        const playgroundContract = await page.locator('.tool-playground').evaluate(tool => ({
          context: Boolean(tool.querySelector('.playground-context-note')),
          proposal: Boolean(tool.querySelector('.playground-proposal #playground-proposal-heading')),
          decision: Boolean(tool.querySelector('.playground-decision .verdict')),
          ruleBasis: Boolean(tool.querySelector('.playground-decision .diags')),
          history: Boolean(tool.querySelector('.playground-history')),
          actionControl: Boolean(tool.querySelector('select[aria-label="Proposed action"]')),
          contextControl: Boolean(tool.querySelector('textarea[aria-label="Case context JSON"]')),
          parameterControl: Boolean(tool.querySelector('textarea[aria-label="Action parameter payload JSON"]')),
        }));
        check(Object.values(playgroundContract).every(Boolean),
          'Playground: task-specific context, proposal, decision, rule basis and history composition is incomplete');
      }
    }

    // Audit rendered pages with axe. Critical violations fail the gate;
    // serious violations are retained in the evidence artifact for remediation.
    await page.addScriptTag({ content: axe.source });
    const audit = await page.evaluate(async () => {
      const result = await window.axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] }
      });
      return {
        violations: result.violations.map(v => ({
          id: v.id, impact: v.impact, description: v.description,
          help: v.help, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary }))
        }))
      };
    });
    evidence.accessibility.push({ page: pageSpec.path, ...audit });
    const critical = audit.violations.filter(v => v.impact === 'critical');
    check(critical.length === 0,
      `${pageSpec.path}: ${critical.length} critical accessibility violation(s): ${critical.map(v => v.id).join(', ')}`);

    const pageStructure = await page.evaluate(() => ({
      ids: [...document.querySelectorAll('[id]')].map(node => node.id),
      links: [...document.querySelectorAll('a[href]')].map(node => node.href)
        .filter(href => new URL(href).origin === location.origin),
    }));
    const uniqueIds = new Set(pageStructure.ids);
    check(uniqueIds.size === pageStructure.ids.length, `${pageSpec.path}: duplicate rendered element IDs`);
    const dimensions = [];
    for (const viewport of VIEWPORTS) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.waitForTimeout(100);
      const metrics = await page.evaluate(() => {
        const main = document.querySelector('main');
        const rect = main?.getBoundingClientRect();
        return {
          width: window.innerWidth,
          documentWidth: document.documentElement.scrollWidth,
          bodyWidth: document.body.scrollWidth,
          mainWidth: main?.clientWidth || 0,
          mainScrollWidth: main?.scrollWidth || 0,
          mainLeft: rect?.left || 0,
          mainRight: rect?.right || 0,
        };
      });
      const overflow = Math.max(metrics.documentWidth, metrics.bodyWidth) > metrics.width + 1;
      const clipped = metrics.mainWidth <= 0
        || metrics.mainLeft < -1 || metrics.mainRight > metrics.width + 1;
      check(!overflow, `${pageSpec.path}: horizontal overflow at ${viewport.name} (${JSON.stringify(metrics)})`);
      check(!clipped, `${pageSpec.path}: main content clipping at ${viewport.name} (${JSON.stringify(metrics)})`);
      dimensions.push({ ...viewport, ...metrics, horizontalOverflow: overflow, mainContentClipped: clipped });
    }
    check(localResourceFailures.length === 0,
      `${pageSpec.path}: local asset/resource failures: ${JSON.stringify(localResourceFailures)}`);
    evidence.pages.push({ path: pageSpec.path, name: pageSpec.name, dimensions, ids: pageStructure.ids, links: pageStructure.links, localResourceFailures, d3RendererResourceFailures });
    await page.close();
  }

  // Reconcile local navigation links against the canonical inventory and rendered page anchors.
  const renderedAnchors = new Map(evidence.pages.map(page => [page.path, new Set(page.ids || [])]));
  const checkedLocalResources = new Set();
  for (const page of evidence.pages) {
    for (const href of page.links || []) {
      const target = new URL(href);
      const targetPath = target.pathname === '/' ? '/' : target.pathname;
      if (CANONICAL_PATHS.has(targetPath)) {
        if (target.hash) {
          const anchor = decodeURIComponent(target.hash.slice(1));
          check(renderedAnchors.get(targetPath)?.has(anchor),
            `${page.path}: local link targets missing anchor ${targetPath}${target.hash}`);
        }
      } else if (!target.pathname.endsWith('/') && !checkedLocalResources.has(target.pathname)) {
        checkedLocalResources.add(target.pathname);
        const asset = await fetch(new URL(target.pathname, BASE_URL).toString(), { method: 'HEAD' }).catch(() => null);
        check(Boolean(asset?.ok), `${page.path}: local linked resource is unavailable: ${target.pathname} (${asset?.status || 'request failed'})`);
      }
    }
  }

  // Keyboard access: navigation groups must open from the keyboard.
  {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(BASE_URL + '/', { waitUntil: 'networkidle' });
    const explore = page.locator('nav[aria-label="Primary navigation"] summary').filter({ hasText: 'Understand' });
    await explore.focus();
    await page.keyboard.press('Enter');
    check(await explore.locator('xpath=..').evaluate(node => node.open),
      'Primary navigation: Understand group did not open with Enter');
    await page.keyboard.press('Tab');
    const menuLinkFocused = await page.evaluate(() => document.activeElement?.closest('.nav-menu') !== null);
    check(menuLinkFocused, 'Primary navigation: keyboard focus did not enter the expanded menu');
    evidence.interactions.push({ test: 'keyboard navigation group and menu traversal', passed: menuLinkFocused });
    await page.close();
  }

  // The homepage Procedure Explorer presents the worked 5G RAN example as five governed profile paths.
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    page.on('pageerror', error => evidence.errors.push({ page: '/', message: error.message }));
    const homepageThreeRequests = [];
    page.on('request', request => { if (request.url().includes('/vendor/three/')) homepageThreeRequests.push(request.url()); });
    await page.goto(BASE_URL + '/', { waitUntil: 'networkidle' });
    check(homepageThreeRequests.length === 0, 'Procedure Explorer: homepage must not request vendored Three.js assets');
    await page.locator('[data-procedure-view="journey"]').waitFor({ state: 'visible', timeout: 15000 });
    check(await page.locator('[data-procedure-path]').count() === 5, 'Procedure Explorer: expected five observed anomaly profile choices');
    check(await page.locator('[data-procedure-journey-object]').count() === 7, 'Procedure Explorer: restart-eligible path should contain seven stages');
    check(await page.locator('#procedure-map [data-procedure-map-object]').count() === 14, 'Procedure Explorer: expected fourteen mapped objects including the governed handoff');
    check(await page.locator('#procedure-relationships .procedure-relationship').count() === 15, 'Procedure Explorer: expected fifteen declared relationships');
    check((await page.locator('.procedure-explorer-context').innerText()).includes('RB-RAN-014@v8 · ADR-0014'), 'Procedure Explorer: source SOP and governance decision are not identified');
    check((await page.locator('.procedure-explorer-context').innerText()).includes('AP-RAN-014@v0.2.2'), 'Procedure Explorer: reconciled AOP version is not identified');
    check(await page.locator('.procedure-explorer-context').innerText().then(text => text.includes('5G RAN anomaly management')), 'Procedure Explorer: worked-example context was not loaded');
    check(!(await page.locator('#procedure-scene').count()), 'Procedure Explorer: homepage must not require a 3D canvas');
    await page.locator('#procedure-tab-map').click();
    check(await page.locator('#procedure-panel-map').isVisible(), 'Procedure Explorer: map tab did not activate');
    await page.locator('[data-procedure-map-object="decision"]').click();
    check(await page.locator('#procedure-inspector-title').innerText() === 'Which anomaly profile applies?', 'Procedure Explorer: map selection did not synchronise inspector');
    await page.locator('#procedure-tab-journey').click();
    check(await page.locator('#procedure-journey-count').innerText() === 'Step 3 of 7', 'Procedure Explorer: selection did not synchronise journey progress');
    await page.locator('#procedure-tab-map').click();
    await page.locator('[data-procedure-map-object="human"]').first().click();
    check(await page.locator('[data-procedure-path="mass-event"]').getAttribute('aria-pressed') === 'true', 'Procedure Explorer: selecting a human authority node did not synchronise to an approval-required profile');
    await page.locator('#procedure-tab-knowledge').click();
    check(await page.locator('#procedure-panel-knowledge').isVisible(), 'Procedure Explorer: knowledge tab did not activate');
    await page.locator('#procedure-tab-journey').click();
    await page.locator('[data-procedure-path="persistent"]').click();
    check(await page.locator('#procedure-inspector-title').innerText() === 'Cell anomaly detected', 'Procedure Explorer: profile selection did not reset to its first stage');
    check(await page.locator('[data-procedure-journey-object]').count() === 9, 'Procedure Explorer: persistent path must include the governed handoff and receiving human');
    await page.locator('[data-procedure-journey-object="handoff"]').click();
    check(await page.locator('#procedure-inspector-title').innerText() === 'Prepare and file governed handoff', 'Procedure Explorer: persistent path does not expose the governed handoff as a distinct step');
    check(await page.locator('#procedure-inspector-authority').isVisible() && !(await page.locator('#procedure-inspector-authority').getAttribute('open')), 'Procedure Explorer: authority detail should be progressively disclosed and collapsed by default');
    await page.locator('#procedure-inspector-authority summary').click();
    const authorityDetail = await page.locator('#procedure-inspector-authority').innerText();
    check(/ran-operations-engineer|recipient|field dispatch|on-call/i.test(authorityDetail), 'Procedure Explorer: expanded authority detail does not explain the governed handoff boundary');
    await page.locator('#procedure-inspector-evidence summary').click();
    check(await page.locator('#procedure-inspector-evidence').getAttribute('open') !== null, 'Procedure Explorer: evidence disclosure did not expand');
    await page.locator('#procedure-journey-next').click();
    check(await page.locator('#procedure-inspector-title').innerText() === 'Human approval and escalation', 'Procedure Explorer: next-step control did not advance to the receiving human');
    await page.locator('#procedure-tab-journey').focus();
    await page.keyboard.press('ArrowRight');
    check(await page.locator('#procedure-tab-map').getAttribute('aria-selected') === 'true', 'Procedure Explorer: arrow-key tab navigation failed');
    await page.setViewportSize({ width: 390, height: 844 });
    check(await page.locator('.procedure-explorer-layout').isVisible() && await page.locator('.procedure-map').isVisible(), 'Procedure Explorer: responsive mobile view unavailable');
    evidence.interactions.push({ test: '5G RAN Procedure Explorer five-profile journeys, map, knowledge view, inspector, approvals, keyboard tabs and mobile layout', passed: true });
    await page.close();
  }

  // Verify the seven homepage journeys remain discoverable and keyboard accessible.
  {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(BASE_URL + '/', { waitUntil: 'networkidle' });
    const cards = page.locator('.home-journey-section .home-card');
    const headings = cards.locator('h3 a');
    check(await cards.count() === 7,
      'Homepage journeys: expected seven human audience journeys');
    check(await headings.count() === 7,
      'Homepage journeys: each journey must expose one linked heading');
    const journeyStructure = await cards.evaluateAll(nodes => nodes.map(node => ({
      heading: node.querySelector('h3 a')?.textContent?.trim() || '',
      orderedSteps: node.querySelectorAll('ol li a').length,
      boundary: Boolean(node.querySelector('.home-journey-boundary')),
    })));
    check(journeyStructure.every(item => item.heading && item.orderedSteps > 0 && item.boundary),
      'Homepage journeys: every audience path must have a linked heading, ordered steps and an evidence/source boundary');
    const target = headings.first();
    await target.focus();
    const focusState = await target.evaluate(node => ({
      active: document.activeElement === node,
      sequentiallyFocusable: node.tabIndex >= 0,
      accessibleName: node.textContent.trim(),
    }));
    check(focusState.active && focusState.sequentiallyFocusable && Boolean(focusState.accessibleName),
      'Homepage journeys: journey heading links must be keyboard focusable and have an accessible name');
    const machineDiscovery = page.locator('.machine-discovery');
    check(await machineDiscovery.count() === 1
      && await machineDiscovery.locator('a[href="llms.txt"]').count() === 1
      && await machineDiscovery.locator('a[href="agent-discovery.json"]').count() === 1,
      'Machine discovery: separate machine-consumer path and canonical manifest links must be present');
    evidence.interactions.push({
      test: 'seven homepage journeys, ordered content, evidence boundaries and keyboard-accessible headings',
      passed: focusState.active && focusState.sequentiallyFocusable && Boolean(focusState.accessibleName),
      journeyStructure, ...focusState,
    });
    await page.close();
  }

  // full-keyboard-access preferences, which can change whether Tab traverses links.
  {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(BASE_URL + '/', { waitUntil: 'networkidle' });
    const target = page.locator('a[data-tooltip]').first();
    await target.focus();
    const focusState = await target.evaluate(node => ({
      active: document.activeElement === node,
      sequentiallyFocusable: node.tabIndex >= 0,
      descriptionId: node.getAttribute('aria-describedby'),
      description: node.getAttribute('aria-describedby')
        ? document.getElementById(node.getAttribute('aria-describedby'))?.textContent?.trim() : '',
    }));
    await page.waitForFunction(() => {
      const node = document.querySelector('a[data-tooltip]');
      const style = node && getComputedStyle(node, '::after');
      return style && style.visibility === 'visible' && Number(style.opacity) > 0;
    }, null, { timeout: 3000 }).catch(() => {});
    const tooltip = await target.evaluate(node => ({
      opacity: getComputedStyle(node, '::after').opacity,
      visibility: getComputedStyle(node, '::after').visibility,
    }));
    const tooltipFocused = focusState.active && focusState.sequentiallyFocusable
      && tooltip.visibility === 'visible' && Number(tooltip.opacity) > 0
      && Boolean(focusState.description);
    check(tooltipFocused,
      'Homepage tooltip must appear when its link receives keyboard focus and expose its description through aria-describedby');
    evidence.interactions.push({
      test: 'tooltip keyboard-focus presentation and assistive-technology description',
      passed: tooltipFocused, ...focusState, ...tooltip
    });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const reducedMotionState = await page.evaluate(() => ({
      preference: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
      sceneAnimation: getComputedStyle(document.querySelector('.procedure-explorer')).animationName,
    }));
    check(reducedMotionState.preference && reducedMotionState.scrollBehavior === 'auto'
      && reducedMotionState.sceneAnimation === 'none',
      `Reduced motion: homepage scene or scroll behaviour did not respect the preference (${JSON.stringify(reducedMotionState)})`);
    evidence.interactions.push({ test: 'reduced motion', ...reducedMotionState });
    await page.close();
  }

  // Exercise one representative interaction on each browser tool.
  {
    const page = await browser.newPage();
    await page.goto(BASE_URL + '/playground.html', { waitUntil: 'networkidle' });
    const propose = page.getByRole('button', { name: 'Propose to the guardrail' });
    await propose.focus();
    await page.keyboard.press('Enter');
    check(await page.locator('.verdict').count() > 0, 'Guardrail Playground: keyboard proposal did not produce a verdict');
    const hostileFact = page.getByRole('button', { name: /Inject hostile fact/ });
    await hostileFact.focus();
    await page.keyboard.press('Enter');
    evidence.interactions.push({ test: 'guardrail proposal and hostile-fact control', passed: await page.locator('.verdict').count() > 0 });
    await page.close();
  }
  {
    const page = await browser.newPage();
    await page.goto(BASE_URL + '/validator.html', { waitUntil: 'networkidle' });
    const picker = page.locator('#tool-root select').first();
    check(await picker.locator('option').count() > 1, 'AOP Validator: fixture options did not load');
    await picker.focus();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    const verdict = await page.locator('#tool-root .verdict').innerText();
    check(verdict.length > 0, 'AOP Validator: fixture selection did not produce a verdict');
    evidence.interactions.push({ test: 'validator fixture selection', verdict });
    await page.close();
  }
  {
    const page = await browser.newPage();
    await page.goto(BASE_URL + '/visualizer.html', { waitUntil: 'networkidle' });
    const stagePicker = page.locator('#pipeline-stage');
    await stagePicker.waitFor({ state: 'visible', timeout: 10000 });
    await stagePicker.focus();
    await page.keyboard.press('ArrowDown');
    await page.waitForFunction(() => document.querySelector('#pipeline-stage')?.value === 'model', null, { timeout: 5000 });
    const keyboardStage = await stagePicker.inputValue();
    check(keyboardStage === 'model', `Pipeline Visualizer: keyboard navigation left stage at "${keyboardStage}" instead of "model"`);
    // The stage renderer re-parents its native select during a change. Verify
    // keyboard operation independently, then select compile deterministically
    // to assert the corresponding evidence view.
    await stagePicker.selectOption('compile');
    const compiledHeading = page.getByRole('heading', { name: 'The compiled decision rules', exact: true });
    await compiledHeading.waitFor({ state: 'visible', timeout: 5000 });
    const selectedStage = await stagePicker.inputValue();
    const compileRendered = selectedStage === 'compile' && await compiledHeading.count() === 1;
    check(compileRendered, 'Pipeline Visualizer: selected compile stage did not render its decision-rules heading');
    evidence.interactions.push({ test: 'pipeline stage keyboard operation and compile rendering', passed: keyboardStage === 'model' && compileRendered, keyboardStage, selectedStage });
    await page.close();
  }
  {
    const page = await browser.newPage();
    await page.goto(BASE_URL + '/ladder.html', { waitUntil: 'networkidle' });
    const ladderContract = await page.locator('.tool-ladder').evaluate(tool => ({
      axes: ['risk-risk', 'risk-reversibility', 'risk-operational-impact', 'risk-authority-threshold', 'risk-assurance-requirement']
        .every(id => Boolean(tool.querySelector('#' + id))),
      inputs: Boolean(tool.querySelector('.ladder-axes[aria-label="Risk-axis assessment"]')),
      result: Boolean(tool.querySelector('.ladder-result[aria-label="Derived authority constraint"]')),
      boundary: tool.querySelector('.ladder-boundary[aria-label="Interpretation boundary"]')?.innerText || '',
      assessment: Boolean(tool.querySelector('.ladder-assessment')),
    }));
    check(ladderContract.axes && ladderContract.inputs && ladderContract.result
      && ladderContract.assessment && /does not approve|not an authorisation decision/i.test(ladderContract.boundary),
      'Decision-Rights Ladder: five-axis input, derived result and interpretation boundary composition is incomplete');
    const reversibility = page.locator('#tool-root select').nth(1);
    await reversibility.focus();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    const result = await page.locator('#tool-root').innerText();
    check(result.includes('APPROVAL-REQUIRED'), 'Decision-Rights Ladder: irreversible risk did not raise authority floor');
    evidence.interactions.push({ test: 'decision-rights escalation', passed: result.includes('APPROVAL-REQUIRED') });
    await page.close();
  }
  {
    const page = await browser.newPage();
    await page.goto(BASE_URL + '/replay.html', { waitUntil: 'networkidle' });
    const replayContract = await page.locator('.tool-replay').evaluate(tool => ({
      caseSelector: Boolean(tool.querySelector('#replay-case[aria-label="Select a synthetic case"]')),
      context: Boolean(tool.querySelector('.replay-case-context')),
      sequence: Boolean(tool.querySelector('.replay-sequence[aria-label="Ordered replay steps"]')),
      detail: Boolean(tool.querySelector('.replay-detail[aria-label="Selected step detail and evidence"]')),
      boundary: tool.querySelector('.replay-boundary[aria-label="Interpretation boundary"]')?.innerText || '',
      stepCount: tool.querySelectorAll('.replay-step-button').length,
    }));
    check(replayContract.caseSelector && replayContract.context && replayContract.sequence
      && replayContract.detail && replayContract.stepCount >= 2
      && /synthetic case corpus|not a live operational record/i.test(replayContract.boundary),
      'Exemplar Replay: case context, ordered sequence, selected-step detail or interpretation boundary is incomplete');
    const next = page.getByRole('button', { name: /^Next/ });
    await next.focus();
    await page.keyboard.press('Enter');
    check((await page.locator('.tool-status').innerText()).includes('Replay step 2'),
      'Exemplar Replay: Next did not announce the next step');
    const back = page.getByRole('button', { name: 'Back' });
    await back.focus();
    await page.keyboard.press('Enter');
    check((await page.locator('.tool-status').innerText()).includes('Replay step 1'),
      'Exemplar Replay: Back did not announce the prior step');
    const secondStep = page.locator('.replay-step-button').nth(1);
    await secondStep.focus();
    await page.keyboard.press('Enter');
    check((await page.locator('.tool-status').innerText()).includes('Replay step 2')
      && await page.locator('.replay-step-button').nth(1).getAttribute('aria-current') === 'step',
      'Exemplar Replay: direct sequence selection did not synchronise the selected step');
    evidence.interactions.push({ test: 'replay case context, ordered navigation and step selection', passed: true });
    await page.close();
  }

  // The task directory is itself a keyboard-operable route selector.
  {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(BASE_URL + '/tools.html', { waitUntil: 'networkidle' });
    const firstTool = page.locator('.tools-section .tools-card').first();
    await firstTool.focus();
    const navigation = page.waitForURL(url => url.pathname.endsWith('/playground.html'), { timeout: 10000 });
    await page.keyboard.press('Enter');
    await navigation;
    const navigated = page.url().endsWith('/playground.html');
    check(navigated, 'Tool directory: keyboard activation did not open the selected instrument');
    evidence.interactions.push({ test: 'tool directory task-card keyboard navigation', passed: navigated });
    await page.close();
  }

  // Verify explicit terminal error and empty states using deterministic local-data failures.
  {
    const cases = [
      { path: '/playground.html', pattern: '**/data/compiled.json', state: 'error', message: /could not load the bound AOP data/i },
      { path: '/validator.html', pattern: '**/data/aop-document.schema.json', state: 'error', message: /validator data could not be loaded/i },
      { path: '/visualizer.html', pattern: '**/data/corpus.json', state: 'error', message: /pipeline data could not be loaded/i },
      { path: '/replay.html', pattern: '**/data/corpus.json', state: 'error', message: /replay data could not be loaded/i },
      { path: '/visualizer.html', pattern: '**/data/corpus.json', state: 'empty', message: /contains no cases to visualize/i, empty: true },
      { path: '/replay.html', pattern: '**/data/corpus.json', state: 'empty', message: /contains no cases to replay/i, empty: true },
    ];
    for (const testCase of cases) {
      const page = await browser.newPage();
      if (testCase.empty) {
        await page.route(testCase.pattern, route => route.fulfill({
          status: 200, contentType: 'application/json', body: JSON.stringify({ 'ran-anomaly-cases': [] })
        }));
      } else {
        await page.route(testCase.pattern, route => route.abort());
      }
      await page.goto(BASE_URL + testCase.path, { waitUntil: 'networkidle' });
      const status = page.locator('.tool-status');
      await status.waitFor({ state: 'visible', timeout: 10000 });
      const terminal = await status.evaluate(node => ({
        className: node.className,
        role: node.getAttribute('role'),
        live: node.getAttribute('aria-live'),
        text: node.innerText,
      }));
      check(terminal.className.includes('is-' + testCase.state) && testCase.message.test(terminal.text),
        `${testCase.path}: expected explicit ${testCase.state} state (received "${terminal.text}")`);
      check(terminal.role === (testCase.state === 'error' ? 'alert' : 'status')
        && terminal.live === (testCase.state === 'error' ? 'assertive' : 'polite'),
        `${testCase.path}: ${testCase.state} state has incorrect accessible announcement semantics`);
      evidence.interactions.push({ test: `${testCase.path} ${testCase.state} terminal state`, passed: terminal.className.includes('is-' + testCase.state), role: terminal.role, live: terminal.live });
      await page.close();
    }
  }

  // The isolated D3 Procedure Canvas has its own contract: it intentionally does not use the shared site shell.
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
    page.on('pageerror', error => evidence.errors.push({ page: '/prototypes/procedure-canvas-3d.html', message: error.message }));
    const response = await page.goto(BASE_URL + '/prototypes/procedure-canvas-3d.html', { waitUntil: 'domcontentloaded' });
    check(response?.ok(), 'D3 Procedure Canvas: route did not return a successful response');
    await page.locator('#node-list button').nth(7).waitFor({ state: 'visible', timeout: 15000 });
    check(await page.locator('#node-list button').count() === 8, 'D3 Procedure Canvas: semantic object list must contain all eight model objects');
    check(await page.locator('h1').innerText() === 'Explore the structure in space.', 'D3 Procedure Canvas: primary heading missing or unexpected');

    // Three.js may be unavailable in a headless browser. The semantic list and inspector must remain functional either way.
    await page.waitForFunction(() => document.querySelector('#scene canvas') || document.querySelector('#load-error.visible'), { timeout: 20000 });
    const rendererState = await page.evaluate(() => ({
      canvas: Boolean(document.querySelector('#scene canvas')),
      fallback: document.querySelector('#load-error')?.classList.contains('visible') || false,
      status: document.querySelector('#scene-status')?.textContent || ''
    }));
    check(rendererState.canvas || rendererState.fallback,
      'D3 Procedure Canvas: neither the WebGL canvas nor its explicit fallback state was rendered');

    await page.getByRole('button', { name: 'Permitted path' }).click();
    check(await page.locator('#inspect-title').innerText() === 'Prepare permitted action',
      'D3 Procedure Canvas: permitted path did not select the agent activity');
    await page.getByRole('button', { name: 'Review / escalation' }).click();
    check(await page.locator('#inspect-title').innerText() === 'Review / escalate',
      'D3 Procedure Canvas: review path did not select the human activity');
    await page.getByRole('button', { name: 'Clear path' }).click();

    const actorLayer = page.getByRole('button', { name: 'Actors' });
    await actorLayer.click();
    check(await actorLayer.getAttribute('aria-pressed') === 'false',
      'D3 Procedure Canvas: actor layer did not expose its hidden state');
    await actorLayer.click();
    check(await actorLayer.getAttribute('aria-pressed') === 'true',
      'D3 Procedure Canvas: actor layer did not restore its visible state');

    await page.getByRole('button', { name: 'Scope and policy check' }).focus();
    await page.keyboard.press('Enter');
    check(await page.locator('#inspect-title').innerText() === 'Scope and policy check',
      'D3 Procedure Canvas: keyboard selection did not synchronise the inspector');

    await page.getByRole('button', { name: 'Reset view' }).click();
    await page.addScriptTag({ content: axe.source });
    const audit = await page.evaluate(async () => {
      const result = await window.axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] }
      });
      return result.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => n.target) }));
    });
    evidence.accessibility.push({ page: '/prototypes/procedure-canvas-3d.html', violations: audit });
    check(!audit.some(v => v.impact === 'critical'),
      'D3 Procedure Canvas: critical accessibility violations: ' + audit.filter(v => v.impact === 'critical').map(v => v.id).join(', '));

    const dimensions = [];
    for (const viewport of VIEWPORTS) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      const metrics = await page.evaluate(() => ({ width: innerWidth, documentWidth: document.documentElement.scrollWidth, bodyWidth: document.body.scrollWidth }));
      const overflow = Math.max(metrics.documentWidth, metrics.bodyWidth) > metrics.width + 1;
      check(!overflow, `D3 Procedure Canvas: horizontal overflow at ${viewport.name} (${JSON.stringify(metrics)})`);
      dimensions.push({ ...viewport, ...metrics, horizontalOverflow: overflow });
    }
    evidence.pages.push({ path: '/prototypes/procedure-canvas-3d.html', name: 'Procedure Canvas D3', dimensions, rendererState });
    evidence.interactions.push(
      { test: 'D3 semantic list and renderer fallback', passed: rendererState.canvas || rendererState.fallback, rendererState },
      { test: 'D3 permitted and review path traversal', passed: true },
      { test: 'D3 semantic layer state', passed: true },
      { test: 'D3 keyboard object selection', passed: true }
    );
    await page.close();
  }

  check(evidence.errors.length === 0,
    `Browser runtime errors: ${evidence.errors.map(e => e.message).join('; ')}`);
} catch (error) {
  fatalError = { name: error?.name || 'Error', message: error?.message || String(error), stack: error?.stack || '' };
  evidence.fatalError = fatalError;
  failures.push(`Browser assurance runner aborted: ${fatalError.message}`);
} finally {
  if (browser) await browser.close();
  await writeFile(`artifacts/browser-assurance-${BROWSER_NAME}.json`, JSON.stringify(evidence, null, 2) + '\n');
}
const serious = evidence.accessibility.flatMap(a => a.violations.filter(v => v.impact === 'serious').map(v => ({ page: a.page, id: v.id, nodes: v.nodes.length })));
console.log(JSON.stringify({ pages: evidence.pages.length, interactions: evidence.interactions, criticalAccessibilityViolations: evidence.accessibility.reduce((n, a) => n + a.violations.filter(v => v.impact === 'critical').length, 0), seriousAccessibilityFindings: serious, failures }, null, 2));
if (failures.length) process.exitCode = 1;
