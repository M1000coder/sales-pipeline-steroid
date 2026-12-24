// Extract pure logic from index.html and verify it. Run: node tests/test.js
const fs=require('fs'),path=require('path'),assert=require('assert');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const m=html.match(/\/\/PURE_START([\s\S]*?)\/\/PURE_END/);
assert.ok(m,'PURE block not found');
const {STAGES,STAGE_PROB,weightedValue,totalPipeline,forecastByStage,winRate,avgDeal,conversionRates,bottleneck,toCSV,csvEscape,validateDeal}=new Function(m[1]+';return {STAGES,STAGE_PROB,weightedValue,totalPipeline,forecastByStage,winRate,avgDeal,conversionRates,bottleneck,toCSV,csvEscape,validateDeal}')();

const d=[{name:'A',company:'X',value:10000,stage:'Proposal'},{name:'B',company:'Y, Inc',value:20000,stage:'Won'},{name:'C',company:'Z',value:5000,stage:'Lost'}];
assert.strictEqual(weightedValue(d),25000);
assert.strictEqual(totalPipeline(d),30000);
const f=forecastByStage(d);assert.strictEqual(f.Proposal.count,1);assert.strictEqual(f.Won.weighted,20000);
assert.strictEqual(winRate(d),50);assert.ok(Math.abs(avgDeal(d)-35000/3)<1e-9);
assert.strictEqual(conversionRates(d).length,4);
assert.ok(bottleneck(d).from);
assert.strictEqual(csvEscape('Y, Inc'),'"Y, Inc"');
assert.ok(toCSV(d).includes('"Y, Inc"'));assert.ok(toCSV(d).startsWith('name,company'));
assert.strictEqual(validateDeal(d[0]),true);assert.strictEqual(validateDeal({name:'',value:1,stage:'Lead'}),false);
assert.strictEqual(STAGE_PROB.Negotiation,75);

console.log('All sales-pipeline-steroid tests passed');
