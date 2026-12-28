const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  await p.goto('http://localhost:4010/'); await p.waitForTimeout(2500);
  await p.screenshot({ path: 'screens/03-demo-dashboard.png', fullPage: true });
  await p.goto('http://localhost:5678/signin'); await p.waitForTimeout(3000);
  await p.fill('input[type=email], input[name=email]', 'demo@patchwork.local'); await p.fill('input[type=password]', 'DemoPass123!');
  await p.keyboard.press('Enter'); await p.waitForTimeout(4000);
  await p.goto('http://localhost:5678/workflow/StripeToGHL0001'); await p.waitForTimeout(5000);
  await p.keyboard.press('Shift+1').catch(()=>{}); await p.waitForTimeout(1500);
  await p.screenshot({ path: 'screens/01-n8n-workflow-canvas.png' });
  await p.goto('http://localhost:5678/workflow/StripeToGHL0001/executions'); await p.waitForTimeout(4000);
  await p.screenshot({ path: 'screens/04-n8n-executions-list.png' });
  await p.goto('http://localhost:5678/workflow/StripeToGHL0001/executions/6'); await p.waitForTimeout(6000);
  await p.screenshot({ path: 'screens/02-n8n-successful-execution.png' });
  await b.close();
})();
