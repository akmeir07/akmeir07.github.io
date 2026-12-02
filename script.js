/* Portfolio of Akmeiir Amirseit. Plain JavaScript, no libraries. */
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* Each project lives in its own GitHub repository.
   Change GH or a project's repo name below if yours are different. */
const GH='https://github.com/akmeir07/';

/* Mountain camps (the four pins in the hero picture) */
const stops=[
 {name:'Start: SDU',when:'2024 to 2028',title:'Start: Statistics and Data Science at SDU',text:'Bachelor\'s degree at SDU University in Almaty, graduating in 2028. This is where I learned statistics, probability and Python.',points:['Mathematical statistics and probability theory','Regression analysis','Data analysis in Python with pandas and NumPy'],tags:['Python','pandas','Statistics']},
 {name:'Projects & certificates',when:'2026',title:'Projects and certificates',text:'Four data projects and two certificates.',points:['What drives a company\'s yearly revenue?','Will a graduate get a job related to their studies?','What drives the cost of climate disasters?','What makes people like and save recipes online? (team project)','Certificates: Power BI, supervised machine learning'],tags:['Python','scikit-learn','Power BI'],link:['#projects','See my projects']},
 {name:'EPAM',when:'Oct to Dec 2026',title:'EPAM Data Analytics training',text:'Three months of practice, mostly in SQL: writing queries to select, clean and check data.',points:['SQL queries in PostgreSQL','Processing and validating data'],tags:['SQL','PostgreSQL']},
 {name:'Goal: data analyst',when:'Next',title:'Goal: working as a data analyst',text:'My next step is a data analytics internship from January 2027, and then a job where I help a team make decisions with data.',points:['Stored procedures and functions in SQL','Scoring and machine learning models','BI dashboards that teams use every day'],tags:['Open to internships'],link:['#contact','Contact me']}
];

/* Roadmap list */
const road=[
 ['Start','SDU','2024 to 2028','Statistics and Data Science degree: statistics, probability, Python.'],
 ['Step 1','Projects','2026','Four projects from question to answer, listed below.'],
 ['Step 2','Certificates','2026','Power BI, and supervised machine learning.'],
 ['Step 3','EPAM','Oct to Dec 2026','Data Analytics training with a focus on SQL.'],
 ['Step 4','Internship','From Jan 2027','A data analytics internship on real data.'],
 ['Goal','Data analyst','Next','Helping a team make decisions with data.']
];
$('road').innerHTML=road.map(([s,n,w,t])=>`<li><span class="st">${esc(s)}</span><b>${esc(n)}</b><span class="w">${esc(w)}</span><p>${esc(t)}</p></li>`).join('');

/* Skills */
const skills=[['Python',3],['pandas',3],['SQL (PostgreSQL)',2],['NumPy',2],['scikit-learn',2],['Matplotlib and Seaborn',2],['Plotly',2],['SciPy',2],['Power BI',2],['Statistics and probability',3],['Regression analysis',2],['Jupyter Notebook and Google Colab',3]];
const lvN=['','Learning','Intermediate','Advanced'];
$('skillList').innerHTML=skills.map(([n,l])=>`<li><span>${esc(n)}</span><span class="lvl" aria-label="${lvN[l]}">${[1,2,3].map(k=>`<i class="${k<=l?'f':''}"></i>`).join('')} ${lvN[l]}</span></li>`).join('');
const methods=[
 ['Exploratory data analysis','Looking at distributions, missing values, outliers and relationships before building any model.'],
 ['Linear and logistic regression','Explaining a number (like revenue) or a yes/no outcome (like getting a related job) with a few understandable factors.'],
 ['Model checking','Train and test splits, cross-validation (testing the model on several parts of the data in turn) and bootstrap intervals (repeating the fit on resampled data to see how stable a result is).'],
 ['Data visualization','Charts with clear titles, axis labels and units, in Matplotlib, Seaborn, Plotly and Power BI.']
];
$('methods').innerHTML=methods.map(([n,t])=>`<li><b>${esc(n)}</b><span>${esc(t)}</span></li>`).join('');

/* Education, experience, certifications */
const exp=[
 ['Education','SDU University, Almaty','Bachelor\'s degree, Statistics and Data Science, 2024 to 2028','Courses include statistics, probability and modern regression analysis.'],
 ['Training','EPAM Data Analytics training','October to December 2026','Practice-focused training, mostly in SQL: selecting, cleaning and checking data in PostgreSQL.'],
 ['Certificate','Data Analysis and Visualization with Power BI','2026','Building reports and dashboards from data.'],
 ['Certificate','Supervised Machine Learning: Regression and Classification','2026','Linear and logistic regression and model evaluation.']
];
$('exp').innerHTML=exp.map(([k,b,w,p])=>`<li><span class="k">${esc(k)}</span><b>${esc(b)}</b><span class="w">${esc(w)}</span><p>${esc(p)}</p></li>`).join('');

/* Projects. Every project has the five parts the portfolio asks for. */
const projects=[
 {id:'company-revenue',title:'What drives a company\'s yearly revenue?',one:'Exploratory data analysis of 10,778 company-years of US financial statements.',
  repo:'company-revenue-eda',nb:'company_revenue_eda.ipynb',
  data:[['Data file (CSV)','companies_clean.csv'],['Source: SEC EDGAR','https://www.sec.gov/edgar/search/']],
  question:'Which numbers in a company\'s financial statements move together with its yearly revenue, and does the data meet the conditions for a linear regression model?',
  dataText:'Annual financial statements of US public companies from SEC EDGAR, the public filing database of the US Securities and Exchange Commission, for 2019 to 2024, already cleaned. One row is one company in one fiscal year. The table has 10,778 rows and 20 columns: company name and identifier, fiscal year, revenue and 16 financial numbers such as total assets, liabilities and net income.',
  method:['Histograms and a quantile plot to see the shape of revenue, then a log transform, because revenue is extremely skewed: a few giant companies are thousands of times bigger than a typical one.','A signed log for numbers that can be negative, such as net income, so losses keep their sign.','Three kinds of correlation (Pearson on the raw and on the log scale, and Spearman, which uses only the order of the values) to find the features that move with revenue.','Scatter plots to check that the relationship is a straight line, and the variance inflation factor to find features that repeat the same information.'],
  result:'Revenue is very skewed (skewness 13.4), but after a log transform it is almost symmetric (skewness −0.68), so the model should predict log revenue. Company-size numbers move most closely with revenue: total assets and current liabilities both have a correlation of 0.91, while profit numbers are much weaker (net income 0.48). Several size variables repeat the same information, so the regression needs a reduced set of features.',
  learned:'Looking at the data before modelling changed the model itself: one log transform turned an unusable target into a well-behaved one. I also learned to tell real extreme companies (like Amazon) apart from data problems, such as values filled in with the column average.',
  chart:{title:'Company size, not profit, moves with revenue',sub:'Correlation of each financial number with revenue, both on the log scale (Pearson). Red: company-size numbers.',
    axis:'Correlation with revenue (from 0 to 1, no units)',max:1,ticks:[0,.25,.5,.75,1],fmt:v=>v.toFixed(2),
    rows:[['Total assets',.91,1],['Current liabilities',.91,1],['Current assets',.89,1],['Receivables',.87,1],['Payables',.86,1],['Total liabilities',.84,1],['Cash',.64],['Operating income',.54],['Net income',.48],['Equity',.27]]}},
 {id:'graduate-jobs',title:'Will a graduate get a job related to their studies?',one:'Logistic regression on 12,180 graduates from the Statistics Canada National Graduates Survey.',
  repo:'graduate-jobs-logistic-regression',nb:'graduate_jobs_logistic_regression.ipynb',
  data:[['Source: Statistics Canada, National Graduates Survey 2020','https://www150.statcan.gc.ca/n1/en/catalogue/81M0011X2024001']],
  question:'Which features of a graduate and of their study program are linked to working in a job closely related to the program, and how well can a model predict it?',
  dataText:'The National Graduates Survey, class of 2020, public file from Statistics Canada. One row is one graduate. The raw file has 16,138 rows and 116 columns. After keeping graduates who were working and answered the question, and removing "not stated" answers, 12,180 graduates and 17 features remain. The target is yes (63%) or no (37%): is the job closely related to the program?',
  method:['Logistic regression, because the answer is yes or no and the model gives a probability and odds ratios that are easy to explain (how many times the odds go up or down).','A simple model with the two strongest features, to read the effects clearly, and a full model with all 17 features to predict better.','Categories turned into 0/1 columns and features put on one scale, both learned on the training data only. The decision threshold was chosen with cross-validation on the training data, and the stability of the odds ratios was checked with the bootstrap.'],
  result:'The full model is right for 68.4% of graduates in the test set, against 63.7% for a model that always says "yes". A work placement during studies is the strongest factor: in the simple model it doubles the odds of a related job (2.21 times higher odds). Field of study also matters: education and health graduates do best, arts and social sciences graduates do worst.',
  learned:'Accuracy alone can hide a weak model when one answer is much more common, so I compared it with a simple baseline and looked at both kinds of errors. I also learned to check a result with shuffled labels and with 10 different data splits.',
  chart:{title:'A work placement raises the odds of a related job the most',sub:'Odds ratios from the full model for one standard deviation of each feature, with 95% bootstrap intervals. Above 1 raises the odds, below 1 lowers them.',
    or:[['Work placement',1.50,1.43,1.58],['Education field',1.31,1.25,1.38],['Health field',1.15,1.10,1.21],['Number of funding types',1.12,1.08,1.18],['Part-time student',0.92,0.87,0.98],['Youngest age group',0.89,0.86,0.93],['Physical, life sciences',0.89,0.86,0.92],['Social sciences, law',0.85,0.82,0.89],['Arts, humanities',0.84,0.80,0.87]],
    axis:'Odds ratio (times higher or lower odds, no units)'}},
 {id:'climate-disasters',title:'What drives the economic cost of climate disasters?',one:'Exploratory analysis of 3,000 climate events in 2020 to 2025 and their cost.',
  repo:'climate-disasters-eda',nb:'climate_disasters_eda.ipynb',
  data:[['Data file (CSV)','global_climate_events_economic_impact_2020_2025.csv']],
  question:'What drives the economic cost of a climate disaster: how severe it is, how long it lasts, or where it happens? And do money losses and human losses follow the same pattern?',
  dataText:'The Global Climate Events and Economic Impact 2020 to 2025 dataset. One row is one climate event, such as a flood or a heatwave. It has 3,000 rows and 20 columns: date, country, event type, severity, duration, affected population, deaths, injuries, economic impact in million US dollars, infrastructure damage, response time and international aid.',
  method:['Data quality checks: no missing values or duplicate rows. The coordinates for Qatar were scattered across the whole world map, so the latitude and longitude columns were random and I removed them.','Summary indicators by event type and country (number of events, total cost, deaths per event, share covered by aid), because they answer the question directly.','A correlation heatmap and scatter plots to compare severity and duration, and interactive Plotly charts to compare countries.'],
  result:'How long an event lasts matters more for cost than how severe it is: the correlation with cost per person is 0.52 for duration and only 0.21 for severity. The three longest event types (heatwaves, droughts and cold waves, 26 to 28 days on average) caused 81% of all economic damage. Money loss and human loss do not follow the same pattern, and only 2 of 3,000 events received any international aid.',
  learned:'I learned to question a dataset before trusting it: one map was enough to show that a column was not real. I also learned that "worse" can mean different things, so I report money and human losses separately.',
  chart:{title:'Three long-lasting event types caused 81% of all damage',sub:'Total economic impact by event type, 2020 to 2025. Red: event types that last 26 to 28 days on average.',
    axis:'Total economic impact (million US dollars)',max:2500,ticks:[0,500,1000,1500,2000,2500],fmt:v=>Math.round(v).toLocaleString('en-US'),
    rows:[['Heatwave',2157.02,1],['Drought',1336.11,1],['Cold wave',1212.6,1],['Flood',309.94],['Wildfire',247.6],['Hurricane',191.6],['Tornado',126.17],['Landslide',92.58],['Hailstorm',78.21],['Earthquake',27.54],['Tsunami',27.37],['Volcanic eruption',26.36]]}},
 {id:'recipes',title:'What makes people like and save recipes online?',one:'Team project on 10,000+ recipes from eda.ru. My part: the machine learning models.',
  repo:'recipe-data-analysis',nb:'recipe_analysis.ipynb',
  data:[['Data file (CSV)','clean_recipe_dataset.csv'],['Source: eda.ru','https://eda.rambler.ru']],
  question:'Which features of a recipe go together with more likes and saves? And can machine learning fill in missing calories and help people find recipes by meaning, not only by keywords?',
  dataText:'Team project. More than 10,000 recipes collected by web scraping from the public recipe website eda.ru. One row is one recipe, with 15 columns: calories, proteins, fats, carbohydrates, cuisine, dish type, ingredients, portion size, dietary category, cooking time, likes and dislikes. No missing values after cleaning.',
  method:['Team: web scraping with requests and BeautifulSoup (the recipe data was stored as JSON inside each page), cleaning, new features such as likes ratio and calories per portion, and hypothesis tests such as t-tests between cuisines.','My part, model 1: a calorie predictor, a regression model that predicts the calories of a recipe from its proteins, fats and carbohydrates, so recipes without a calorie label can get one automatically.','My part, model 2: semantic search with SentenceTransformer, which turns a search query and every recipe into numbers that capture meaning, then returns the recipes with the most similar meaning.'],
  result:'The calorie predictor explains 96% of the variation in calories (R\u00b2 = 0.96), and fat is the most important input (69% importance). Semantic search finds relevant recipes for everyday searches written in Russian, with top similarity scores from 0.72 to 0.82. The team analysis showed that high-carb comfort food and Italian recipes get more likes (Italian recipes get 36% more likes than Russian ones, p = 0.014).',
  learned:'I learned that a very high score is expected when the inputs almost define the answer: calories come almost directly from proteins, fats and carbohydrates. I also learned that testing a search system with real queries shows gaps in the data, for example very few drinks, and how to split a project in a team so that my models used the data my teammates collected and cleaned.',
  chart:{title:'Search by meaning finds relevant recipes',sub:'Similarity score of the top result for three test searches written in Russian (translated here). Closer to 1 means closer in meaning.',
    axis:'Similarity score of the top result (from 0 to 1, no units)',max:1,ticks:[0,.25,.5,.75,1],fmt:v=>v.toFixed(2),
    rows:[['Healthy breakfast with eggs',.82,1],['Quick dinner with chicken',.81,1],['Breakfast for children',.72,1]]}}
];
const ext=u=>/^https?:/.test(u);
const file=(p,f)=>ext(f)?f:GH+p.repo+'/blob/main/'+f;
$('plist').innerHTML=projects.map((p,i)=>`<li><span class="n">${i+1}</span><span><a class="t" href="#${p.id}">${esc(p.title)}</a><br><span class="one">${esc(p.one)}</span></span><a class="go" href="${file(p,p.nb)}">Notebook →</a></li>`).join('');
function barChart(c){
  const pct=v=>(v/c.max*100).toFixed(1);
  return `<div class="bars">${c.rows.map(([n,v,h])=>`<div class="bar${h?' hot':''}"><span>${esc(n)}</span><span class="tr"><span class="fl" style="display:block;width:${pct(v)}%"></span></span><span class="v">${c.fmt(v)}</span></div>`).join('')}</div>
  <div class="axis" aria-hidden="true"><span></span><span>${c.ticks.map(t=>`<i>${c.fmt(t)}</i>`).join('')}</span><span></span></div><p class="axt">${esc(c.axis)}</p>`;
}
function orChart(c){
  const X=v=>((v-0.8)/0.8*100).toFixed(1);
  return `<div class="ors">${c.or.map(([n,v,l,h])=>`<div class="or${v>1?' up':''}"><span>${esc(n)}</span><span class="ax"><span class="one" style="left:${X(1)}%"></span><span class="ci" style="left:${X(l)}%;width:${(X(h)-X(l)).toFixed(1)}%"></span><span class="pt" style="left:${X(v)}%"></span></span><span class="v">${v.toFixed(2)}</span></div>`).join('')}</div>
  <div class="scale" aria-hidden="true"><span></span><span><i>0.8</i><i>1.0</i><i>1.2</i><i>1.4</i><i>1.6</i></span><span></span></div><p class="axt">${esc(c.axis)}</p>`;
}
$('pdetail').innerHTML=projects.map((p,i)=>`<article class="pj" id="${p.id}">
  <header><div><span class="num">Project ${i+1}</span><h3>${esc(p.title)}</h3></div>
  <div class="btns"><a class="main" href="${file(p,p.nb)}">Read the notebook</a><a href="${GH+p.repo}">Code and data on GitHub</a>${p.data.map(([t,u])=>`<a href="${file(p,u)}">${esc(t)}</a>`).join('')}</div></header>
  <div class="pgrid"><dl class="five">
    <dt>1. Question</dt><dd>${esc(p.question)}</dd>
    <dt>2. Data</dt><dd>${esc(p.dataText)}</dd>
    <dt>3. Method</dt><dd><ul>${p.method.map(m=>`<li>${esc(m)}</li>`).join('')}</ul></dd>
    <dt>4. Main result</dt><dd>${esc(p.result)}</dd>
    <dt>5. What I learned</dt><dd>${esc(p.learned)}</dd>
  </dl>
  <figure class="chart" style="margin:0"><h4>${esc(p.chart.title)}</h4><p class="sub">${esc(p.chart.sub)}</p>${p.chart.or?orChart(p.chart):barChart(p.chart)}<figcaption class="note">Key chart, made from the results in the notebook.</figcaption></figure></div>
</article>`).join('');

/* world model: a height field of N x N columns */
const N=20,G=[];
const peak=(x,y)=>Math.max(13*Math.exp(-((x-7)**2+(y-7)**2)/55),6.5*Math.exp(-((x-15)**2+(y-4.5)**2)/16),2.6*Math.exp(-((x-4)**2+(y-17)**2)/10));
let sd=19;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
for(let i=0;i<N;i++){G[i]=[];for(let j=0;j<N;j++){const h=Math.max(.5,Math.round((peak(i+.5,j+.5)+(rnd()-.5)*.35)*2)/2);G[i][j]={h,k:'land'}}}
const lake=(i,j)=>((i+.5-3.6)/2.7)**2+((j+.5-12.2)/1.9)**2<1;
for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(lake(i,j)){G[i][j].h=.3;G[i][j].k='water'}
const camps=[[16,16],[12,11],[10,7],[6,6]];
const inCamp=(i,j)=>camps.findIndex(([ci,cj])=>Math.abs(i-ci)<=1&&Math.abs(j-cj)<=1);
const wp=[[16,16],[16,13],[14,13],[14,11],[12,11],[12,9],[13,9],[13,7],[10,7],[10,4],[8,4],[8,6],[6,6]];
const trail=[];
for(let s=0;s<wp.length-1;s++){let [i,j]=wp[s];const [ti,tj]=wp[s+1];
  while(i!==ti||j!==tj){if(i!==ti)i+=Math.sign(ti-i);else j+=Math.sign(tj-j);trail.push([i,j,wp[s][0]===ti?1:0])}}
const runs=[];{let run=[],from=0;trail.forEach(c=>{const k=inCamp(c[0],c[1]);if(k<0){run.push(c);return}if(k!==from){runs.push({from,to:k,cells:run});from=k}run=[]})}
const campH=camps.map(([i,j])=>G[i][j].h);
runs.forEach(r=>{campH[r.to]=Math.min(campH[r.to],Math.floor((campH[r.from]+.85*(r.cells.length+1))*2)/2)});
camps.forEach(([ci,cj],k)=>{for(let i=ci-1;i<=ci+1;i++)for(let j=cj-1;j<=cj+1;j++){G[i][j].h=campH[k];G[i][j].k='camp'}});
runs.forEach(({from,to,cells})=>{const h0=campH[from],h1=campH[to];
  cells.forEach(([ri,rj,v],n)=>{const h=Math.round((h0+(h1-h0)*(n+1)/(cells.length+1))*2)/2;
    [[0,0],v?[1,0]:[0,1]].forEach(([a,b])=>{const cell=G[ri+a]?.[rj+b];if(cell&&cell.k!=='camp'&&cell.k!=='water'&&(cell.k!=='path'||(a===0&&b===0))){cell.h=h;cell.k='path'}})})});
const piste=[];{const pw=[[7,8],[7,16],[14,16]];let [i,j]=[7,7];for(let s=0;s<pw.length;s++){const [ti,tj]=pw[s];while(i!==ti||j!==tj){if(i!==ti)i+=Math.sign(ti-i);else j+=Math.sign(tj-j);piste.push([i,j,i===ti&&s===0?1:0])}}}
piste.forEach(([i,j,v],n)=>{const h=Math.max(.5,campH[3]+(campH[0]-campH[3])*(n+1)/(piste.length+1));
  [[0,0],v?[1,0]:[0,1]].forEach(([a,b])=>{const c=G[i+a]?.[j+b];if(c&&c.k!=='camp'&&c.k!=='water'){c.h=h;c.k='piste'}})});
for(let i=0;i<N;i++)for(let j=0;j<N;j++){const c=G[i][j];c.cliff=[[1,0],[0,1],[-1,0],[0,-1]].some(([a,b])=>{const n=G[i+a]?.[j+b];return n&&Math.abs(n.h-c.h)>=2})}
const cz=(x,y)=>{let s=0,n=0;for(const [a,b] of [[x-1,y-1],[x,y-1],[x-1,y],[x,y]]){const q=G[a]?.[b];if(q&&q.k==='piste'){s+=q.h;n++}}return s/n};
const surf=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),c=G[i]?.[j];if(!c)return 0;if(c.k!=='piste')return c.h;const fx=x-i,fy=y-j,a=cz(i,j),b=cz(i+1,j),d=cz(i,j+1),e=cz(i+1,j+1);return a*(1-fx)*(1-fy)+b*fx*(1-fy)+d*(1-fx)*fy+e*fx*fy};
const objs=[],pins=[];
camps.forEach(([ci,cj],k)=>{pins.push({x:ci+.5,y:cj+.5,i:k,h:G[ci][cj].h});objs.push({t:k===3?'flag':'tent',x:k===3?ci-.9:ci-.3,y:k===3?cj+.1:cj-.2,h:G[ci][cj].h})});
for(let i=0;i<N;i++)for(let j=0;j<N;j++){const c=G[i][j];if(c.k==='land'&&c.h<=6&&!c.cliff&&rnd()<.3)objs.push({t:'tree',x:i+.3+rnd()*.4,y:j+.3+rnd()*.4,h:c.h,s:.7+rnd()*.4,apple:false})}
piste.forEach(([i,j,v],n)=>{if(n%2)return;const c=G[i][j];objs.push({t:'pole',x:v?i+.08:i+.5,y:v?j+.5:j+.08,h:surf(v?i+.08:i+.5,v?j+.5:j+.08),red:n%4===0});const o=v?G[i+1]?.[j]:G[i]?.[j+1];if(o&&o.k==='piste')objs.push({t:'pole',x:v?i+1.92:i+.5,y:v?j+.5:j+1.92,h:surf(v?i+1.92:i+.5,v?j+.5:j+1.92),red:n%4!==0})});
const walkable=(i,j)=>{const c=G[i]?.[j];return !!c&&(c.k==='path'||c.k==='camp'||c.k==='piste')};
const cellAt=(x,y)=>[Math.floor(x),Math.floor(y)];
const me={x:16.5,y:15.5,z:.5,route:[],face:1,walk:0,board:0,ang:0,gon:null,after:null};
const tracks=[];
const GA={x:18.4,y:14.4},GB={x:7.5,y:5.5};
const flakes=Array.from({length:140},()=>({x:Math.random(),y:Math.random(),r:.6+Math.random()*1.8,v:.03+Math.random()*.05,d:Math.random()*6}));
const spray=[];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const keys={};

const cv=$('cv'),ctx=cv.getContext('2d');
let W=0,H=0,u=20,ox=0,oy=0,dpr=1,C={};
const P=(x,y,z)=>[ox+(x-y)*u,oy+(x+y)*u/2-z*u*.85];
const toRGB=c=>{const m=c.match(/[\d.]+/g)||[0,0,0];return m.slice(0,3).map(Number)};
const sh=(c,f)=>{const [r,g,b]=toRGB(c);return `rgb(${Math.round(r*f)},${Math.round(g*f)},${Math.round(b*f)})`};
function readColors(){
  const pr=document.createElement('i');document.body.appendChild(pr);
  ['sky1','sky2','m1','m2','m3','snow','sand','grass','alp','rock','dirt','water','tree','apple','ink','card','line','bld2'].forEach(k=>{pr.style.color=`var(--${k})`;C[k]=getComputedStyle(pr).color});
  pr.remove();
}
function size(){
  dpr=Math.min(window.devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;
  cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
  const wide=W>700,rx0=wide?W*.3:W*.03,rx1=W*.97,ry0=H*(wide?.06:.1),ry1=H*.97;
  u=1;ox=0;oy=0;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
  for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){const h=G[Math.min(i,N-1)][Math.min(j,N-1)].h;for(const z of [h+(i<N&&j<N&&G[i][j].h>=6?2.2:0),-.9]){const [a,b]=P(i,j,z);x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}}
  u=Math.min((rx1-rx0)/(x1-x0),(ry1-ry0)/(y1-y0));
  ox=(rx0+rx1)/2-(x0+x1)/2*u;oy=(ry0+ry1)/2-(y0+y1)/2*u;
}
function poly(pts,fill){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
function topCol(c){if(c.k==='water')return C.water;if(c.k==='piste')return C.snow;if(c.k==='path'||c.k==='camp')return C.sand;if(c.cliff&&c.h>=3)return C.rock;if(c.h>=8)return C.snow;if(c.h>=3.5)return C.alp;return C.grass}
function slope(i,j,c,top){
  const z00=cz(i,j),z10=cz(i+1,j),z01=cz(i,j+1),z11=cz(i+1,j+1);
  const nL=G[i]?.[j+1],nR=G[i+1]?.[j],bL=nL?nL.h:-.9,bR=nR?nR.h:-.9;
  if(!(nL&&nL.k==='piste')&&bL<Math.max(z01,z11))poly([P(i,j+1,z01),P(i+1,j+1,z11),P(i+1,j+1,bL),P(i,j+1,bL)],sh(C.dirt,.9));
  if(!(nR&&nR.k==='piste')&&bR<Math.max(z10,z11))poly([P(i+1,j,z10),P(i+1,j+1,z11),P(i+1,j+1,bR),P(i+1,j,bR)],sh(C.dirt,.74));
  poly([P(i,j,z00),P(i+1,j,z10),P(i+1,j+1,z11),P(i,j+1,z01)],top);
  ctx.strokeStyle=sh(C.alp,.97);ctx.lineWidth=.8;ctx.beginPath();
  for(let k=1;k<4;k++){const f=k/4,a=P(i+f,j,z00+(z10-z00)*f),b=P(i+f,j+1,z01+(z11-z01)*f);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1])}ctx.stroke();
}
function column(i,j){
  const c=G[i][j],h=c.h,top=topCol(c);
  if(c.k==='piste'){slope(i,j,c,top);return}
  const nL=j+1<N?G[i][j+1].h:-.9,nR=i+1<N?G[i+1][j].h:-.9;
  if(nL<h){poly([P(i,j+1,h),P(i+1,j+1,h),P(i+1,j+1,nL),P(i,j+1,nL)],sh(C.dirt,.9));const b=Math.min(.18,h-nL);poly([P(i,j+1,h),P(i+1,j+1,h),P(i+1,j+1,h-b),P(i,j+1,h-b)],sh(top,.85))}
  if(nR<h){poly([P(i+1,j,h),P(i+1,j+1,h),P(i+1,j+1,nR),P(i+1,j,nR)],sh(C.dirt,.74));const b=Math.min(.18,h-nR);poly([P(i+1,j,h),P(i+1,j+1,h),P(i+1,j+1,h-b),P(i+1,j,h-b)],sh(top,.7))}
  poly([P(i,j,h),P(i+1,j,h),P(i+1,j+1,h),P(i,j+1,h)],top);
  ctx.strokeStyle=sh(top,.95);ctx.lineWidth=.6;ctx.stroke();
  if(c.k==='piste'){ctx.strokeStyle=sh(C.alp,.97);ctx.lineWidth=.8;ctx.beginPath();for(let k=1;k<4;k++){const a=P(i+k/4,j,h),b=P(i+k/4,j+1,h);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1])}ctx.stroke()}
}
function drawPole(o){const a=P(o.x,o.y,o.h),b=P(o.x,o.y,o.h+.9);ctx.strokeStyle=o.red?C.apple:'#f39c12';ctx.lineWidth=Math.max(2,u*.09);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();ctx.strokeStyle='#ffffff';ctx.beginPath();ctx.moveTo(a[0],a[1]-(a[1]-b[1])*.45);ctx.lineTo(a[0],a[1]-(a[1]-b[1])*.6);ctx.stroke()}
const gz=()=>[G[18][14].h+3,campH[3]+3.2];
const cab=(q,off)=>{const [za,zb]=gz();const x=GA.x+(GB.x-GA.x)*q+off,y=GA.y+(GB.y-GA.y)*q-off,z=za+(zb-za)*q-Math.sin(q*Math.PI)*.8;return P(x,y,z)};
function station(x,y,z,lab){
  slabBox(x-.45,y-.45,.9,.9,z,z+1,C.bld2);poly([P(x-.6,y-.6,z+1),P(x+.6,y-.6,z+1),P(x+.6,y+.6,z+1),P(x-.6,y+.6,z+1)],C.apple);
  if(lab){const [lx,ly]=P(x,y,z+1.6);pill(lab,lx,ly-26)}}
function slabBox(x,y,w,d,z0,z1,col){poly([P(x,y+d,z1),P(x+w,y+d,z1),P(x+w,y+d,z0),P(x,y+d,z0)],sh(col,.86));poly([P(x+w,y,z1),P(x+w,y+d,z1),P(x+w,y+d,z0),P(x+w,y,z0)],sh(col,.72));poly([P(x,y,z1),P(x+w,y,z1),P(x+w,y+d,z1),P(x,y+d,z1)],col)}
function tower(q){const [za,zb]=gz(),x=GA.x+(GB.x-GA.x)*q,y=GA.y+(GB.y-GA.y)*q,g=G[Math.floor(x)][Math.floor(y)].h,top=za+(zb-za)*q-Math.sin(q*Math.PI)*.8+.25;
  const a=P(x,y,g),b=P(x,y,top);ctx.strokeStyle=sh(C.ink,1);ctx.globalAlpha=.75;ctx.lineWidth=Math.max(2,u*.1);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();
  ctx.lineWidth=Math.max(1.5,u*.07);ctx.beginPath();ctx.moveTo(b[0]-u*.35,b[1]);ctx.lineTo(b[0]+u*.35,b[1]);ctx.stroke();ctx.globalAlpha=1}
function gondola(t){
  ctx.strokeStyle=C.ink;ctx.globalAlpha=.6;ctx.lineWidth=1.2;
  [-.18,.18].forEach(off=>{ctx.beginPath();for(let k=0;k<=24;k++){const [x,y]=cab(k/24,off);k?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()});ctx.globalAlpha=1;
  const n=6,sp=still?0:t/1000*.025;
  for(let k=0;k<n;k++){const ph=(sp+k/n)%1,up=ph<.5,q=up?ph*2:2-ph*2;drawCabin(cab(q,up?-.18:.18),k%2?C.bld2:C.apple,false)}
  if(me.gon!==null){const q=Math.min(1,(t-me.gon)/7000);drawCabin(cab(q,-.18),C.apple,true);if(q>=1){me.gon=null;me.x=7.5;me.y=6.5;me.z=campH[3];me.route=[];show(3)}}
}
function drawCabin([x,y],col,her){const w=u*.62,h=u*.62;ctx.strokeStyle=C.ink;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+u*.3);ctx.stroke();
  ctx.fillStyle=col;ctx.beginPath();ctx.roundRect(x-w/2,y+u*.3,w,h,u*.14);ctx.fill();ctx.fillStyle='rgba(190,225,240,.95)';ctx.beginPath();ctx.roundRect(x-w*.36,y+u*.38,w*.72,h*.42,u*.06);ctx.fill();
  if(her){ctx.fillStyle='#f0c9a8';ctx.beginPath();ctx.arc(x,y+u*.58,u*.11,0,7);ctx.fill();ctx.fillStyle=C.m3;ctx.beginPath();ctx.arc(x,y+u*.54,u*.12,Math.PI,0);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y+u*.41,u*.05,0,7);ctx.fill()}}
function pill(tx,x,yy){ctx.font=`700 ${Math.max(12,Math.min(14,u*.6))}px Manrope,system-ui,sans-serif`;const w=ctx.measureText(tx).width+28,h=24;
  ctx.fillStyle=C.card;ctx.beginPath();ctx.roundRect(x-w/2,yy,w,h,12);ctx.fill();ctx.fillStyle=C.m3;ctx.beginPath();ctx.arc(x-w/2+12,yy+h/2,3.5,0,7);ctx.fill();ctx.fillStyle=C.ink;ctx.textBaseline='middle';ctx.fillText(tx,x-w/2+20,yy+h/2+1)}
function drawTree(o){
  const [bx,by]=P(o.x,o.y,o.h),r=u*.38*o.s,h=u*1.35*o.s;
  ctx.fillStyle='rgba(30,20,60,.15)';ctx.beginPath();ctx.ellipse(bx,by,r,r*.45,0,0,7);ctx.fill();
  ctx.fillStyle=sh(C.dirt,.55);ctx.fillRect(bx-u*.05,by-u*.3,u*.1,u*.3);
  if(o.apple){ctx.fillStyle=C.tree;ctx.beginPath();ctx.arc(bx,by-h*.6,r*1.05,0,7);ctx.fill();ctx.fillStyle=C.apple;[[-.45,-.3],[.35,-.5],[.2,.25]].forEach(([a,b])=>{ctx.beginPath();ctx.arc(bx+a*r,by-h*.6+b*r,Math.max(1.5,u*.08),0,7);ctx.fill()});return}
  poly([[bx-r,by-u*.22],[bx,by-h],[bx,by-u*.22]],C.tree);poly([[bx,by-u*.22],[bx,by-h],[bx+r,by-u*.22]],sh(C.tree,.78));
  const k=.42;poly([[bx-r*k,by-h+(h-u*.22)*k],[bx,by-h],[bx+r*k,by-h+(h-u*.22)*k],[bx+r*k*.3,by-h+(h-u*.22)*k*.8],[bx-r*k*.2,by-h+(h-u*.22)*k*.95]],C.snow);
  ctx.fillStyle=C.snow;ctx.fillRect(bx-r*.85,by-u*.25,r*.7,u*.06);
}
function drawTent(o){
  const z=o.h,a=P(o.x,o.y,z),b=P(o.x+.8,o.y,z),c=P(o.x+.8,o.y+.7,z),d=P(o.x,o.y+.7,z),t1=P(o.x,o.y+.35,z+.75),t2=P(o.x+.8,o.y+.35,z+.75);
  poly([d,c,t2,t1],C.apple);poly([b,c,t2],sh(C.apple,.7));
}
function drawFlag(o){
  const a=P(o.x+.4,o.y+.4,o.h),b=P(o.x+.4,o.y+.4,o.h+2.2);ctx.strokeStyle=C.ink;ctx.lineWidth=Math.max(1.5,u*.07);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();
  poly([b,[b[0]+u*.8,b[1]+u*.22],[b[0],b[1]+u*.45]],C.apple);
}
function drawPin(p,t){
  const [bx,by]=P(p.x,p.y,p.h),lift=u*(1.4+.12*Math.sin(t/300+p.i));
  ctx.fillStyle='rgba(30,20,60,.18)';ctx.beginPath();ctx.ellipse(bx,by,u*.28,u*.13,0,0,7);ctx.fill();
  const hx=bx,hy=by-lift,r=Math.max(8,u*.34);p.sx=hx;p.sy=hy;p.r=r;
  poly([[hx-r*.7,hy+r*.5],[hx+r*.7,hy+r*.5],[hx,hy+r*1.9]],C.apple);
  ctx.fillStyle=C.apple;ctx.beginPath();ctx.arc(hx,hy,r,0,7);ctx.fill();
  ctx.fillStyle=C.snow;ctx.beginPath();ctx.arc(hx,hy,r*.42,0,7);ctx.fill();
  if(near===p.i){ctx.strokeStyle=C.apple;ctx.lineWidth=2;ctx.beginPath();ctx.arc(hx,hy,r+5+2*Math.sin(t/200),0,7);ctx.stroke()}
}
function drawMe(t){
  if(me.gon!==null)return;
  let [bx,by]=P(me.x,me.y,me.z);const s=u*1.15,f=me.face;
  if(me.board&&me.walk&&!still){const c=Math.sin(t/170)*u*.32;bx+=Math.cos(me.ang+Math.PI/2)*c;by+=Math.sin(me.ang+Math.PI/2)*c*.5;me.bx=bx;me.by=by}
  const bob=me.walk&&!me.board?Math.abs(Math.sin(t/90))*s*.08:0,step=me.walk&&!me.board?Math.sin(t/90)*s*.12:0;
  ctx.fillStyle='rgba(30,20,60,.2)';ctx.beginPath();ctx.ellipse(bx,by,s*.36,s*.15,0,0,7);ctx.fill();
  let footY=by-s*.03,crouch=0;
  if(me.board){crouch=s*.12;footY=by-s*.1;
    ctx.save();ctx.translate(bx,by-s*.04);ctx.rotate(me.ang);ctx.scale(1,.55);
    ctx.fillStyle='rgba(30,20,60,.25)';ctx.beginPath();ctx.ellipse(s*.05,s*.12,s*.8,s*.22,0,0,7);ctx.fill();
    ctx.fillStyle='#14a3b4';ctx.beginPath();ctx.roundRect(-s*.78,-s*.2,s*1.56,s*.4,s*.2);ctx.fill();
    ctx.strokeStyle='#0b6f7c';ctx.lineWidth=2;ctx.stroke();
    ctx.fillStyle='#ffd23f';ctx.fillRect(-s*.62,-s*.05,s*1.24,s*.1);
    ctx.fillStyle='#1d1c33';ctx.fillRect(-s*.32,-s*.17,s*.16,s*.34);ctx.fillRect(s*.16,-s*.17,s*.16,s*.34);ctx.restore()}
  ctx.strokeStyle='#2b2a44';ctx.lineWidth=Math.max(2.5,s*.15);ctx.lineCap='round';
  const hipY=by-s*.38+crouch;
  ctx.beginPath();
  if(me.board){ctx.moveTo(bx-s*.12,hipY);ctx.lineTo(bx-s*.22,hipY+s*.15);ctx.lineTo(bx-s*.18,footY);ctx.moveTo(bx+s*.12,hipY);ctx.lineTo(bx+s*.22,hipY+s*.15);ctx.lineTo(bx+s*.18,footY)}
  else{ctx.moveTo(bx-s*.1,hipY);ctx.lineTo(bx-s*.1+step,footY);ctx.moveTo(bx+s*.1,hipY);ctx.lineTo(bx+s*.1-step,footY)}
  ctx.stroke();
  ctx.fillStyle='#3a2a2a';[[-s*.1+(me.board?-.08*s:step),footY],[s*.1+(me.board?.08*s:-step),footY]].forEach(([x,y])=>{ctx.beginPath();ctx.ellipse(bx+x,y,s*.09,s*.06,0,0,7);ctx.fill()});
  const y0=hipY-bob+s*.04,lean=me.board?f*s*.08:0;
  ctx.fillStyle=C.apple;ctx.beginPath();ctx.roundRect(bx-s*.3+lean,y0-s*.68,s*.6,s*.72,s*.2);ctx.fill();
  ctx.strokeStyle=sh(C.apple,.8);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(bx-s*.26+lean,y0-s*.3);ctx.lineTo(bx+s*.26+lean,y0-s*.3);ctx.stroke();
  ctx.strokeStyle=C.apple;ctx.lineWidth=Math.max(2.5,s*.15);ctx.lineCap='round';ctx.beginPath();
  if(me.board){ctx.moveTo(bx-s*.26+lean,y0-s*.55);ctx.lineTo(bx-s*.6+lean,y0-s*.45);ctx.moveTo(bx+s*.26+lean,y0-s*.55);ctx.lineTo(bx+s*.6+lean,y0-s*.62)}
  else{ctx.moveTo(bx-s*.28,y0-s*.55);ctx.lineTo(bx-s*.34-step*.5,y0-s*.2);ctx.moveTo(bx+s*.28,y0-s*.55);ctx.lineTo(bx+s*.34+step*.5,y0-s*.2)}
  ctx.stroke();
  ctx.fillStyle='#ffffff';(me.board?[[-s*.62,-s*.45],[s*.62,-s*.62]]:[[-s*.34-step*.5,-s*.18],[s*.34+step*.5,-s*.18]]).forEach(([x,y])=>{ctx.beginPath();ctx.arc(bx+x+lean,y0+y,s*.07,0,7);ctx.fill()});
  const hy=y0-s*.92,hx=bx+lean;
  ctx.fillStyle='#2a1d1f';ctx.beginPath();ctx.ellipse(hx-f*s*.05,hy+s*.16,s*.26,s*.32,0,0,7);ctx.fill();
  ctx.fillStyle='#f0c9a8';ctx.beginPath();ctx.arc(hx+f*s*.04,hy+s*.02,s*.2,0,7);ctx.fill();
  ctx.fillStyle='#ffffff';ctx.beginPath();ctx.roundRect(hx-s*.24,hy+s*.18,s*.48,s*.13,s*.06);ctx.fill();
  ctx.fillRect(hx+f*s*.12,hy+s*.24,s*.09,s*.22);
  ctx.fillStyle=C.m3;ctx.beginPath();ctx.arc(hx,hy-s*.04,s*.23,Math.PI,0);ctx.lineTo(hx+s*.24,hy+s*.02);ctx.lineTo(hx-s*.24,hy+s*.02);ctx.closePath();ctx.fill();
  ctx.fillStyle='#ffffff';ctx.fillRect(hx-s*.25,hy-s*.03,s*.5,s*.07);ctx.beginPath();ctx.arc(hx,hy-s*.3,s*.09,0,7);ctx.fill();
}
function snow(dt){
  ctx.fillStyle='rgba(255,255,255,.85)';
  flakes.forEach(fl=>{if(!still){fl.y+=fl.v*dt*(.6+fl.r*.3);fl.x+=Math.sin(fl.d+fl.y*6)*.0006;if(fl.y>1.02){fl.y=-.02;fl.x=Math.random()}}
    ctx.beginPath();ctx.arc(fl.x*W,fl.y*H,fl.r,0,7);ctx.fill()});
  ctx.fillStyle='#ffffff';
  for(let k=spray.length-1;k>=0;k--){const p=spray[k];p.life-=dt*2.2;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=60*dt;if(p.life<=0){spray.splice(k,1);continue}
    ctx.globalAlpha=p.life;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill();ctx.globalAlpha=1}
}
function label(p){
  const tx=stops[p.i].name;if(p.sx===undefined)return;
  ctx.font=`700 ${Math.max(12,Math.min(14,u*.6))}px Manrope,system-ui,sans-serif`;
  const w=ctx.measureText(tx).width+28,h=24,x=p.sx,yy=p.sy-p.r-h-8;
  ctx.fillStyle=C.card;ctx.beginPath();ctx.roundRect(x-w/2,yy,w,h,12);ctx.fill();
  ctx.fillStyle=C.apple;ctx.beginPath();ctx.arc(x-w/2+12,yy+h/2,3.5,0,7);ctx.fill();
  ctx.fillStyle=C.ink;ctx.textBaseline='middle';ctx.fillText(tx,x-w/2+20,yy+h/2+1);
}
function backdrop(){
  const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,C.sky1);g.addColorStop(1,C.sky2);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.fillStyle=C.snow;ctx.globalAlpha=.8;ctx.beginPath();ctx.arc(W*.62,H*.13,Math.min(W,H)*.06,0,7);ctx.fill();ctx.globalAlpha=1;
  const layer=(base,amp,col,seed)=>{let s=seed;const r=()=>(s=s*16807%2147483647)/2147483647;const pts=[[0,H],[0,H*base]];let x=0;
    while(x<=W+120){const st=W*(.09+r()*.09),y=H*base-(.35+r()*.65)*H*amp;pts.push([x+st*(.35+r()*.3),y]);x+=st;pts.push([x,H*base-r()*H*amp*.25])}
    pts.push([W,H]);poly(pts,col)};
  ctx.globalAlpha=.55;layer(.46,.2,C.m1,11);layer(.56,.14,C.m2,23);ctx.globalAlpha=1;
}
function route(ti,tj){
  const [si,sj]=cellAt(me.x,me.y),key=(i,j)=>i*N+j,prev=new Map([[key(si,sj),null]]),q=[[si,sj]];
  while(q.length){const [i,j]=q.shift();if(i===ti&&j===tj)break;
    for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const ni=i+a,nj=j+b;if(walkable(ni,nj)&&!prev.has(key(ni,nj))&&Math.abs(G[ni][nj].h-G[i][j].h)<=1){prev.set(key(ni,nj),[i,j]);q.push([ni,nj])}}}
  if(!prev.has(key(ti,tj)))return [];
  const out=[];let c=[ti,tj];while(c){out.unshift([c[0]+.5,c[1]+.5]);c=prev.get(key(c[0],c[1]))}return out.slice(1);
}
let near=-1,open=-1,last=0;
function frame(t){
  const dt=Math.min(.05,(t-(last||t))/1000);last=t;
  let dx=0,dy=0;
  if(keys.up){dx--;dy--}if(keys.down){dx++;dy++}if(keys.left){dx--;dy++}if(keys.right){dx++;dy--}
  const sp=(me.board?8:3.4)*dt;let snap=null;
  if(dx||dy){me.route=[];if(me.board&&!keys.shift)me.board=0}else if(me.route.length){const [tx,ty]=me.route[0];dx=tx-me.x;dy=ty-me.y;if(Math.hypot(dx,dy)<=sp)snap=[tx,ty]}
  else if(me.board&&!keys.shift)me.board=0;
  if(keys.shift&&(dx||dy))me.board=1;
  me.walk=0;
  if(snap){const mx=snap[0]-me.x,my=snap[1]-me.y;me.x=snap[0];me.y=snap[1];me.route.shift();me.walk=1;const sx=mx-my;if(Math.abs(sx)>1e-4)me.face=sx>0?1:-1;if(Math.hypot(mx,my)>1e-4)me.ang=Math.atan2((mx+my)/2,mx-my);dx=dy=0}
  if(dx||dy){const L=Math.hypot(dx,dy),mx=dx/L*sp,my=dy/L*sp,[ci,cj]=cellAt(me.x,me.y);let moved=0;
    const ok=(x,y)=>{const [i,j]=cellAt(x,y);return walkable(i,j)&&Math.abs(G[i][j].h-G[ci][cj].h)<=1};
    if(ok(me.x+mx,me.y)){me.x+=mx;moved=1}if(ok(me.x,me.y+my)){me.y+=my;moved=1}
    if(!moved)me.route=[];else{me.walk=1;const sx=mx-my;if(Math.abs(sx)>1e-4)me.face=sx>0?1:-1;me.ang=Math.atan2((mx+my)/2,mx-my)}}
  if(me.board&&me.walk&&!still&&me.bx){for(let k=0;k<4;k++)spray.push({x:me.bx+(Math.random()-.5)*u*.5,y:me.by,vx:(Math.random()-.5)*u*3-Math.cos(me.ang)*u*2.5,vy:-u*(1.2+Math.random()*2),r:1.2+Math.random()*2.6,life:1});tracks.push({x:me.bx,y:me.by,d:me.x+me.y,life:1})}
  for(let k=tracks.length-1;k>=0;k--){tracks[k].life-=dt*.18;if(tracks[k].life<=0)tracks.splice(k,1)}
  {const [ci,cj]=cellAt(me.x,me.y);me.z+=(surf(me.x,me.y)-me.z)*Math.min(1,dt*(me.board?9:12))}
  if(!me.route.length&&me.after==='gondola'){me.after=null;me.gon=performance.now()}
  near=-1;pins.forEach(p=>{if(Math.hypot(p.x-me.x,p.y-me.y)<1.6)near=p.i});
  if(me.arrive!==undefined&&near===me.arrive){me.arrive=undefined}
  ctx.setTransform(dpr,0,0,dpr,0,0);
  backdrop();
  const items=[];
  for(let i=0;i<N;i++)for(let j=0;j<N;j++)items.push({d:i+j+1.02,f:()=>column(i,j)});
  objs.forEach(o=>items.push({d:o.x+o.y+(o.t==='tent'?.9:0)+.05,f:()=>o.t==='tree'?drawTree(o):o.t==='tent'?drawTent(o):o.t==='pole'?drawPole(o):drawFlag(o)}));
  pins.forEach(p=>items.push({d:p.x+p.y+.1,f:()=>drawPin(p,t)}));
  items.push({d:me.x+me.y+.07,f:()=>{ctx.strokeStyle='rgba(120,130,170,.5)';ctx.lineWidth=1.6;for(let k=1;k<tracks.length;k++){const a=tracks[k-1],b=tracks[k];if(Math.hypot(a.x-b.x,a.y-b.y)>u*1.2)continue;ctx.globalAlpha=b.life*.8;ctx.beginPath();ctx.moveTo(a.x-3,a.y);ctx.lineTo(b.x-3,b.y);ctx.moveTo(a.x+3,a.y+1);ctx.lineTo(b.x+3,b.y+1);ctx.stroke()}ctx.globalAlpha=1}});
  items.push({d:me.x+me.y+.08,f:()=>drawMe(t)});
  items.sort((a,b)=>a.d-b.d).forEach(it=>it.f());
  snow(dt);
  pins.forEach(label);
  requestAnimationFrame(frame);
}
function pickCell(sx,sy){
  let best=null,bd=-1;
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){const h=G[i][j].h,q=[P(i,j,h),P(i+1,j,h),P(i+1,j+1,h),P(i,j+1,h)];let inside=false;
    for(let a=0,b=3;a<4;b=a++){if((q[a][1]>sy)!==(q[b][1]>sy)&&sx<(q[b][0]-q[a][0])*(sy-q[a][1])/(q[b][1]-q[a][1])+q[a][0])inside=!inside}
    if(inside&&i+j>bd){bd=i+j;best=[i,j]}}
  return best;
}
function show(i){
  open=i;const s=stops[i],c=$('card');
  c.innerHTML=`<button class="x" id="cx" aria-label="Close">×</button><p class="when">${esc(s.when)}</p><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><ul>${s.points.map(p=>`<li>${esc(p)}</li>`).join('')}</ul><div class="tags">${s.tags.map(x=>`<span>${esc(x)}</span>`).join('')}</div>${s.link?`<p style="margin-top:10px"><a href="${s.link[0]}" style="font-weight:700;color:var(--apple)">${esc(s.link[1])} →</a></p>`:''}`;
  c.hidden=false;$('hint').hidden=true;$('cx').onclick=()=>{c.hidden=true;$('hint').hidden=false;open=-1;cv.focus()};
}
const keyMap={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ShiftLeft:'shift',ShiftRight:'shift'};
function gondolaUp(){
  if(me.gon!==null)return;$('card').hidden=true;$('hint').hidden=false;me.board=0;
  const [ci,cj]=cellAt(me.x,me.y);if(inCamp(ci,cj)===0){me.route=[];me.gon=performance.now()}else{me.route=route(camps[0][0],camps[0][1]);me.after='gondola'}
  cv.focus({preventScroll:true});
}

function ride(){
  if(me.gon!==null)return;
  const r=route(camps[0][0],camps[0][1]),b=$('ride');
  if(!r.length){b.textContent='Walk up the trail first';setTimeout(()=>{b.textContent='Ride down on a snowboard'},1800);return}
  $('card').hidden=true;$('hint').hidden=false;me.route=r;me.board=1;cv.focus({preventScroll:true});
}
$('ride').addEventListener('click',ride);
addEventListener('keydown',e=>{
  if(e.target.closest&&e.target.closest('input,textarea,a,button:not(#cx)'))return;
  const k=keyMap[e.code];
  if(k&&(document.activeElement===cv||document.activeElement===document.body)){keys[k]=1;e.preventDefault()}
  if((e.code==='KeyE'||e.code==='Enter')&&near>=0&&document.activeElement===cv){show(near);e.preventDefault()}
  if(e.code==='KeyB'&&document.activeElement===cv){ride();e.preventDefault()}

  if(e.code==='Escape'){$('card').hidden=true;$('hint').hidden=false;open=-1}
});
addEventListener('keyup',e=>{const k=keyMap[e.code];if(k)keys[k]=0});
addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
cv.addEventListener('pointerdown',e=>{
  cv.focus({preventScroll:true});
  const r=cv.getBoundingClientRect(),sx=e.clientX-r.left,sy=e.clientY-r.top;
  const hit=pins.find(p=>p.sx!==undefined&&Math.hypot(sx-p.sx,sy-p.sy)<p.r+8);
  if(hit){show(hit.i);me.route=route(Math.floor(hit.x),Math.floor(hit.y)+1);if(!me.route.length)me.route=route(Math.floor(hit.x),Math.floor(hit.y));return}
  const c=pickCell(sx,sy);if(c&&walkable(c[0],c[1]))me.route=route(c[0],c[1]);
});
if(matchMedia('(hover:none)').matches)$('hint').textContent='Tap the trail to walk. Tap a red pin to open a stage.';
const ro=new ResizeObserver(size);ro.observe(cv);
const mo=new MutationObserver(readColors);mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',readColors);
readColors();size();
requestAnimationFrame(frame);

}
