export type SourceRow = {
  source: string
  exactDataset: string
  access: string
  cadence: string
  layerUse: string
  notes: string
}

export type SourceBucket = {
  title: string
  role: string
  rows: SourceRow[]
}

export type Gate = {
  id: string
  code: string
  shortLabel: string
  fullName: string
  gateType: string
  headline: string
  gateAsWritten: string
  metric: string
  scoreRule: string
  whatItProves: string
  metricNotes: string[]
  buckets: SourceBucket[]
  assemblyRule: string[]
  layerMapping: {
    layerA: string
    layerB: string
  }
  currentAnchor: string
  score: string
  primaryWeeklySource: string
}

export const layerLegend = [
  {
    label: 'Layer A - Score-moving',
    meaning:
      'Directly matches the gate metric and is durable enough to update the official score.',
  },
  {
    label: 'Layer A - Audit / score-moving',
    meaning:
      'Cross-checks or reconciles a score-moving value after annual statistical releases.',
  },
  {
    label: 'Layer A - Audit',
    meaning: 'Cross-check source used to validate or reconcile the main value.',
  },
  {
    label: 'Layer A - Methodology',
    meaning: 'Defines boundaries, formulas, classifications, or assumptions.',
  },
  {
    label: 'Layer A - Validation',
    meaning:
      'Tests whether a modeled or constructed value is plausible; does not define the score alone.',
  },
  {
    label: 'Layer A - Verification',
    meaning:
      'Confirms that an asset, project, or operational behavior is real and measurable.',
  },
  {
    label: 'Layer B - Monitoring only',
    meaning:
      'Weekly or monthly current-year signal; supports Momentum Heat but does not move the official score alone.',
  },
  {
    label: 'Layer B - Scenario only',
    meaning: 'Forecast or trajectory input; used for outlook and watch items only.',
  },
  {
    label: 'Layer B - Weekly watch only',
    meaning:
      'News and event monitoring; flags future movement but is not score-moving by itself.',
  },
  {
    label: 'Layer B - Readiness signal',
    meaning:
      'Commercialization or financing signal that supports monitoring but does not move the score until operational evidence exists.',
  },
  {
    label: 'Context - Background only',
    meaning:
      'Useful background or decomposition, but not the score input.',
  },
]

export const gates: Gate[] = [
  {
    id: 'g1c',
    code: 'G1(c)',
    shortLabel: 'Cost',
    fullName: 'Marginal Cost of Firm Electricity',
    gateType: 'Core gate - Proxy / constructed metric',
    gateAsWritten:
      '<$0.02/kWh marginal cost of firm electricity, population-weighted >=50% global.',
    headline:
      'Determine whether electricity markets covering at least 50% of global population can supply new firm electricity at or below $20/MWh.',
    metric:
      'Population-weighted Levelized Cost of Firm Electricity (LCOFE), in real 2026 dollars, by market.',
    scoreRule:
      'Gate passes if population in markets where LCOFE <= $20/MWh / global population >= 50%. LCOFE = base generation cost + firming cost + grid/transmission/balancing cost.',
    whatItProves:
      'The world has enough low-cost firm electricity markets to cover at least half of the global population.',
    currentAnchor: 'Best firm clean ~$57-85/MWh',
    score: '~15',
    primaryWeeklySource:
      'Ember API for market context; annual cost releases',
    metricNotes: [
      'This is not a direct lookup. No single public dataset publishes global population-weighted firm electricity cost by market.',
      'Use levelized firm cost rather than short-run marginal cost because it better captures the all-in cost of dependable power.',
      'The gate text says firm electricity, not clean firm electricity; cleanliness is handled directly in G3 and G4.',
      'The main analytical risk is falsely treating cheap solar or wind LCOE as cheap firm electricity.',
      'News and weekly sources should identify movement but should not change the official score without durable cost evidence.',
    ],
    buckets: [
      {
        title: 'Base Generation Cost',
        role: 'Measures the cost of electricity before firming, by technology and market.',
        rows: [
          {
            source: 'IRENA Renewable Power Generation Costs',
            exactDataset:
              'Country-level renewable LCOE from real projects plus PPA/auction results.',
            access:
              'Annual PDF, IRENA Data dashboards, IRENASTAT CSV/Excel export.',
            cadence: 'Annual',
            layerUse: 'Layer A - Score-moving',
            notes:
              'Starting point for renewables; not sufficient for firm power alone.',
          },
          {
            source: 'NREL Annual Technology Baseline',
            exactDataset:
              'Capex, opex, capacity factor, LCOE, storage assumptions, projections to 2050.',
            access:
              'atb.nrel.gov; Excel, flat CSV, parquet, ATB-calc, OEDI.',
            cadence: 'Annual',
            layerUse: 'Layer A - Score-moving',
            notes: 'Best open technical input for cost-model assumptions.',
          },
          {
            source: 'Lazard LCOE+',
            exactDataset:
              'Unsubsidized LCOE across generation technologies.',
            access: 'Free PDF at lazard.com.',
            cadence: 'Annual',
            layerUse: 'Layer A - Validation',
            notes:
              'Recognized market benchmark; use as validation, not sole source.',
          },
          {
            source: 'IEA/NEA Projected Costs of Generating Electricity',
            exactDataset:
              'Plant-level LCOE for fossil, nuclear, renewables, and storage; multiple countries.',
            access: 'Free report and OECD-NEA calculator.',
            cadence: 'Periodic',
            layerUse: 'Layer A - Methodology',
            notes: 'Slower source; useful for audit and methodology.',
          },
          {
            source: 'BNEF LCOE benchmarks',
            exactDataset:
              'Global solar, wind, storage, gas, coal cost benchmarks.',
            access: 'Public summaries; full dataset by subscription.',
            cadence: 'Periodic',
            layerUse: 'Layer A - Score-moving',
            notes:
              'Use if subscription access exists; otherwise cite public summaries only.',
          },
          {
            source: 'Fuel price benchmarks',
            exactDataset: 'Henry Hub, TTF gas, coal benchmarks.',
            access: 'EIA Open Data API; Energy Institute tables.',
            cadence: 'Ongoing / annual',
            layerUse: 'Layer A - Score-moving',
            notes:
              'Needed if G1 remains source-agnostic rather than clean-only.',
          },
        ],
      },
      {
        title: 'Firming Cost',
        role: 'Adds the cost of making power deliverable 24/7.',
        rows: [
          {
            source: 'BNEF Energy Storage Benchmark',
            exactDataset:
              'Four-hour battery benchmark; solar-plus-storage economics.',
            access: 'Public summaries; full data by subscription.',
            cadence: 'Annual + updates',
            layerUse: 'Layer A - Score-moving',
            notes: 'Core firming-cost source, especially for batteries.',
          },
          {
            source: 'Lazard LCOS',
            exactDataset:
              'Levelized cost of storage by configuration and use case.',
            access: 'Inside Lazard LCOE+ PDF.',
            cadence: 'Annual',
            layerUse: 'Layer A - Score-moving',
            notes: 'Public benchmark for storage and firming cost ranges.',
          },
          {
            source: 'NREL ATB storage',
            exactDataset:
              'Battery and pumped storage capex, opex, duration, efficiency, projections.',
            access: 'Same ATB access paths as generation data.',
            cadence: 'Annual',
            layerUse: 'Layer A - Score-moving',
            notes: 'Best open modeling source for storage inputs.',
          },
          {
            source: 'IRENA hybrid firm analysis',
            exactDataset:
              'High-reliability solar-plus-battery firm LCOE analysis.',
            access: 'Inside IRENA renewable cost report.',
            cadence: 'Annual',
            layerUse: 'Layer A - Score-moving',
            notes:
              'Shows firm clean power remains above $20/MWh in best current cases.',
          },
          {
            source: 'IEA grid and flexibility analysis',
            exactDataset:
              'Electricity security, grids, storage, and flexibility studies.',
            access: 'IEA reports and data explorers.',
            cadence: 'Periodic',
            layerUse: 'Context - Background only',
            notes: 'Useful for grid-cost and flexibility context.',
          },
        ],
      },
      {
        title: 'Power-System Context',
        role: 'Shows each market grid mix and demand profile.',
        rows: [
          {
            source: 'Ember Yearly Electricity Data',
            exactDataset:
              'Generation, capacity, demand, imports, emissions, source mix for 200+ geographies.',
            access: 'Free REST API and CSVs; CC-BY-4.0.',
            cadence: '2x/month',
            layerUse: 'Context - Background only',
            notes: 'Primary market-context source.',
          },
          {
            source: 'Our World in Data energy dataset',
            exactDataset:
              'Full energy/electricity indicators; per-chart CSV/JSON.',
            access: 'Grapher GitHub CSV and Grapher endpoints.',
            cadence: 'Tracks source updates',
            layerUse: 'Layer A - Score-moving',
            notes: 'Best model access layer.',
          },
          {
            source: 'Energy Institute Statistical Review',
            exactDataset: 'Annual global electricity and energy totals.',
            access: 'Free Excel tables and charting tool.',
            cadence: 'Annual',
            layerUse: 'Layer A - Audit',
            notes: 'Use as annual audit against Ember/OWID.',
          },
          {
            source: 'IEA Monthly Electricity Statistics',
            exactDataset:
              'Monthly electricity production and trade for 47 countries.',
            access: 'IEA .Stat Explorer, CSV/SDMX.',
            cadence: 'Monthly',
            layerUse: 'Layer B - Monitoring only',
            notes: 'Momentum only; partial global coverage.',
          },
        ],
      },
      {
        title: 'Market Validation',
        role: 'Checks real contracted prices and market behavior.',
        rows: [
          {
            source: 'LevelTen PPA Price Index',
            exactDataset:
              'PPA offers in North America and Europe, including hybrid/storage products.',
            access: 'Free quarterly summary; full subscription.',
            cadence: 'Quarterly',
            layerUse: 'Layer A - Validation',
            notes: 'Validates cost model; does not define score.',
          },
          {
            source: 'IEA Real-Time Electricity Tracker',
            exactDataset:
              'Demand, generation, spot prices from 50+ sources.',
            access: 'Free IEA data explorer.',
            cadence: 'Real-time',
            layerUse: 'Layer A - Validation',
            notes: 'Layer B signal for market stress and price movement.',
          },
          {
            source: 'EIA Wholesale Electricity Data',
            exactDataset: 'U.S. hub prices at daily granularity.',
            access: 'EIA site and Open Data API.',
            cadence: 'Biweekly',
            layerUse: 'Layer A - Validation',
            notes: 'Useful validation for U.S. markets.',
          },
          {
            source: 'Ember European Wholesale Prices',
            exactDataset:
              'Day-ahead hourly, daily, monthly prices from ENTSO-E.',
            access: 'Free CSVs.',
            cadence: 'Daily',
            layerUse: 'Layer A - Validation',
            notes: 'Useful validation for Europe.',
          },
          {
            source: 'Grid operators',
            exactDataset:
              'ERCOT, CAISO, PJM, Nord Pool, ENTSO-E hourly prices and scarcity signals.',
            access: 'Operator portals/APIs; ENTSO-E registration.',
            cadence: 'Hourly to daily',
            layerUse: 'Layer A - Validation',
            notes: 'Best market-level validation.',
          },
        ],
      },
      {
        title: 'Population Weighting',
        role: 'Runs the >=50% population test.',
        rows: [
          {
            source: 'World Bank WDI',
            exactDataset: 'SP.POP.TOTL total population by country.',
            access: 'World Bank API, CSV, XML, Excel.',
            cadence: 'Annual',
            layerUse: 'Layer A - Score-moving',
            notes: 'Default population denominator and country weights.',
          },
          {
            source: 'UN World Population Prospects',
            exactDataset: 'Population estimates and projections to 2045+.',
            access: 'UN downloads/API.',
            cadence: 'Revision cycles',
            layerUse: 'Layer A - Score-moving',
            notes: 'Useful for threshold-window projections.',
          },
        ],
      },
      {
        title: 'News and Momentum Monitoring',
        role: 'Detects cost breakthroughs and weekly signals.',
        rows: [
          {
            source:
              'Reuters, FT, Bloomberg/BNEF, Canary Media, Utility Dive, PV Magazine, Energy Storage News',
            exactDataset:
              'Energy project news, auctions, storage announcements, transmission policy, grid stress.',
            access:
              'Public web, RSS/newsletters; BNEF full via subscription.',
            cadence: 'Daily to weekly',
            layerUse: 'Layer B - Weekly watch only',
            notes:
              'Layer B only; not score-moving. Use to flag future score movement, not to move Layer A.',
          },
        ],
      },
    ],
    assemblyRule: [
      'Estimate cost by market - Build an LCOFE estimate from base generation cost, firming cost, and grid/transmission/balancing cost.',
      'Apply the threshold - Mark each market as passing if LCOFE is at or below $20/MWh.',
      'Weight by population - Sum the population of passing markets and divide by global population.',
      'Handle missing country data - Use regional estimates adjusted for financing/capital-cost differences; document every substitution.',
      'Validate, do not define - Use market-price data to test whether modeled costs are plausible.',
    ],
    layerMapping: {
      layerA:
        'Annual cost releases, audited benchmarks, verified auction/PPA records, and published methodology updates.',
      layerB:
        'Storage buildout news, auction announcements, grid stress, wholesale prices, and other high-frequency signals.',
    },
  },
  {
    id: 'g2c',
    code: 'G2(c)',
    shortLabel: 'Scale',
    fullName: 'Total Global Electricity Production',
    gateType: 'Core gate - Direct / lookup',
    gateAsWritten:
      '>=100,000 TWh/year of electricity generated globally.',
    headline:
      'Measure whether the world generates at least 100,000 TWh of electricity in a completed calendar year.',
    metric:
      'Annual Global Electricity Generation, measured in TWh per completed calendar year.',
    scoreRule:
      'Score = min(100, 100 x global electricity generation TWh / 100,000).',
    whatItProves:
      'Global electricity output has reached the scale threshold for energy abundance.',
    currentAnchor: '32,202 TWh (2025)',
    score: '~32',
    primaryWeeklySource: 'OWID electricity-generation / Ember API',
    metricNotes: [
      'This gate measures scale only. It does not measure cost, cleanliness, or reliability.',
      'Use electricity generation, not demand, final consumption, installed capacity, retail sales, or primary energy.',
      'Include all electricity sources and exclude battery or pumped-storage discharge if it double-counts electricity already generated.',
      'Use completed calendar years for the official score; forecasts and partial-year data are Layer B only.',
      'This is the cleanest source problem in the Energy domain because the number is directly published.',
    ],
    buckets: [
      {
        title: 'Primary Measurement',
        role: 'Provides the global TWh number used for score.',
        rows: [
          {
            source: 'Ember Yearly Electricity Data',
            exactDataset:
              'Yearly generation by country/source; world coverage.',
            access: 'Free REST API and CSVs; CC-BY-4.0.',
            cadence: '2x/month',
            layerUse: 'Layer A - Score-moving',
            notes: 'Use as underlying primary.',
          },
          {
            source: 'Our World in Data',
            exactDataset:
              'World electricity generation in TWh; model-ready electricity-generation series.',
            access: 'Grapher CSV/JSON endpoints; full GitHub dataset.',
            cadence: 'Tracks Ember / annual refresh',
            layerUse: 'Layer A - Score-moving',
            notes: 'Use OWID as access layer, Ember as underlying source.',
          },
        ],
      },
      {
        title: 'Annual Audit',
        role: 'Checks annual global number.',
        rows: [
          {
            source: 'Energy Institute Statistical Review',
            exactDataset:
              'Annual global electricity totals and source tables.',
            access: 'Free report, Excel tables, charting tool.',
            cadence: 'Annual',
            layerUse: 'Layer A - Audit / score-moving',
            notes: 'Primary annual audit layer.',
          },
          {
            source: 'IEA Electricity Information / World Energy Balances',
            exactDataset:
              'Generation by fuel/plant type; international balances.',
            access: 'IEA .Stat / Data Browser; some extracts free.',
            cadence: '2x/year',
            layerUse: 'Layer A - Audit / score-moving',
            notes: 'Official but slower.',
          },
          {
            source: 'UNSD Energy Statistics Database',
            exactDataset:
              'UN energy balances and electricity profiles.',
            access: 'Free portal and SDMX API.',
            cadence: 'Annual, lagged',
            layerUse: 'Layer A - Audit / score-moving',
            notes: 'Useful for methodology and official reconciliation.',
          },
          {
            source: 'EIA International Energy Data',
            exactDataset:
              'International electricity generation series.',
            access: 'EIA Open Data API with free key.',
            cadence: 'Annual, lagged',
            layerUse: 'Layer A - Audit / score-moving',
            notes: 'Backup source; not main score source.',
          },
        ],
      },
      {
        title: 'Monthly Momentum Monitoring',
        role: 'Shows current-year direction.',
        rows: [
          {
            source: 'Ember Monthly Electricity Data',
            exactDataset:
              'Monthly generation/demand for major countries.',
            access: 'Same API/CSVs as Ember.',
            cadence: '2x/month',
            layerUse: 'Layer B - Monitoring only',
            notes: 'Momentum Heat only.',
          },
          {
            source: 'IEA Monthly Electricity Statistics',
            exactDataset:
              'Monthly electricity production and trade for 47 countries.',
            access: 'IEA .Stat, CSV/SDMX ZIP.',
            cadence: 'Monthly',
            layerUse: 'Layer B - Monitoring only',
            notes: 'Partial coverage; never moves official score alone.',
          },
          {
            source: 'IEA Real-Time Electricity Tracker',
            exactDataset: 'Demand, generation, prices from 50+ sources.',
            access: 'Free IEA data explorer.',
            cadence: 'Real-time',
            layerUse: 'Layer B - Monitoring only',
            notes: 'Momentum and release detection.',
          },
          {
            source: 'National agencies',
            exactDataset:
              'China NBS, India CEA, EIA, Eurostat, Japan, Brazil ONS.',
            access: 'National statistics pages and grid operators.',
            cadence: 'Monthly to quarterly',
            layerUse: 'Layer B - Monitoring only',
            notes:
              'Important because large markets drive global movement.',
          },
        ],
      },
      {
        title: 'Forecast and Trajectory',
        role: 'Projects near-term supply and demand.',
        rows: [
          {
            source: 'IEA Electricity report',
            exactDataset:
              'Global electricity demand/supply forecasts through 2030.',
            access: 'Free annual report.',
            cadence: 'Annual',
            layerUse: 'Layer B - Scenario only',
            notes: 'Narrative and monitoring only.',
          },
          {
            source: 'IEA World Energy Outlook',
            exactDataset:
              'Long-term energy and electricity scenarios.',
            access: 'Free report and scenario tables.',
            cadence: 'Annual',
            layerUse: 'Layer B - Scenario only',
            notes: 'Trajectory input only; not score-moving.',
          },
          {
            source: 'EIA International Energy Outlook',
            exactDataset:
              'International electricity and energy projections.',
            access: 'Free report and open data.',
            cadence: 'Periodic',
            layerUse: 'Layer B - Scenario only',
            notes: 'Scenario comparison.',
          },
          {
            source: 'Ember Global Electricity Review',
            exactDataset:
              'Annual power-sector review and open dataset.',
            access: 'Free report and dataset.',
            cadence: 'Annual',
            layerUse: 'Layer B - Scenario only',
            notes: 'Trend narrative and release detection.',
          },
        ],
      },
      {
        title: 'News and Momentum Monitoring',
        role: 'Detects demand drivers and supply constraints.',
        rows: [
          {
            source: 'Reuters, AP, FT, Bloomberg, Utility Dive',
            exactDataset:
              'Data centers, electrification, grid buildout, fuel shortages, policy moves.',
            access: 'Public web/RSS/newsletters.',
            cadence: 'Daily to weekly',
            layerUse: 'Layer B - Weekly watch only',
            notes:
              'Layer B only; use to explain why annual TWh may accelerate or slow.',
          },
        ],
      },
    ],
    assemblyRule: [
      'Pull the annual value - Take the latest completed-year World electricity generation value from OWID or Ember.',
      'Apply boundary pins - Use electricity generation, not demand, capacity, retail sales, or primary energy; avoid double-counting storage discharge.',
      'Compute the score - Score = min(100, 100 x generation TWh / 100,000).',
      'Reconcile revisions - Compare against Energy Institute, IEA, UNSD, and EIA releases; document restatements.',
    ],
    layerMapping: {
      layerA:
        'Completed-year global generation updates from Ember/OWID, Energy Institute, IEA, UNSD, or EIA.',
      layerB:
        'Monthly generation data, real-time trackers, large-country statistics, and demand-growth news.',
    },
  },
  {
    id: 'g3c',
    code: 'G3(c)',
    shortLabel: 'Clean',
    fullName: 'Clean Energy Share',
    gateType: 'Core gate - Direct / lookup',
    gateAsWritten:
      '>=70% of global electricity from clean sources: renewables, nuclear, fusion, geothermal, sustainable bioenergy, ocean.',
    headline:
      'Measure whether clean sources produce at least 70% of total global electricity generation.',
    metric:
      'Global Clean (Low-Carbon) Electricity Share, percent of generation, per completed calendar year.',
    scoreRule:
      'Clean share = clean generation TWh / total generation TWh x 100. Score = min(100, 100 x clean share / 70).',
    whatItProves:
      'Clean generation has become the dominant global source of electricity.',
    currentAnchor: '~42.8% (2025)',
    score: '~61',
    primaryWeeklySource: 'OWID share-electricity-low-carbon',
    metricNotes: [
      'The practical public-data proxy is low-carbon electricity share, defined as renewables plus nuclear.',
      'The numerator should include solar, wind, hydro, nuclear, geothermal, ocean/tidal, fusion when it exists, and bioenergy as reported.',
      'Most global datasets report bioenergy but do not certify sustainability; count it as reported and disclose the caveat.',
      'Use generation share, not capacity share.',
      'G3 denominator is the same total generation number used in G2, so rapid demand growth can make G3 harder even when clean generation rises.',
    ],
    buckets: [
      {
        title: 'Primary Measurement',
        role: 'Provides clean-share score input.',
        rows: [
          {
            source: 'Our World in Data',
            exactDataset:
              'Low-carbon electricity as percent of generation; World share-electricity-low-carbon entity ready.',
            access: 'Grapher CSV/JSON endpoints; GitHub dataset.',
            cadence: 'Annual refresh',
            layerUse: 'Layer A - Score-moving',
            notes: 'Direct model-readable score input.',
          },
          {
            source: 'Ember Yearly Electricity Data',
            exactDataset: 'Generation by source and geography.',
            access: 'Free REST API and CSVs; CC-BY-4.0.',
            cadence: '2x/month',
            layerUse: 'Layer A - Score-moving',
            notes:
              'Underlying primary source for source-level calculation.',
          },
          {
            source: 'Ember Global Electricity Review',
            exactDataset:
              'Global clean electricity share and source trends.',
            access: 'Free report and open dataset.',
            cadence: 'Annual',
            layerUse: 'Layer B - Scenario only',
            notes: 'Best annual narrative companion.',
          },
        ],
      },
      {
        title: 'Clean-Source Breakdown',
        role: 'Decomposes numerator by source.',
        rows: [
          {
            source: 'OWID per-source slugs',
            exactDataset:
              'share-electricity-renewables, share-electricity-nuclear, share-electricity-bioenergy, electricity-prod-source-stacked.',
            access: 'Grapher CSV/JSON endpoints.',
            cadence: 'Annual',
            layerUse: 'Layer A - Score-moving',
            notes: 'Confirms numerator components.',
          },
          {
            source: 'IAEA PRIS',
            exactDataset:
              'Reactor-level nuclear generation and operating data.',
            access: 'Free country/world statistics pages.',
            cadence: 'Actively updated',
            layerUse: 'Layer A - Audit',
            notes: 'Independent audit for nuclear share.',
          },
          {
            source: 'IEA Renewables Information',
            exactDataset:
              'Renewables and waste supply/consumption; electricity and heat output.',
            access: 'IEA .Stat data product.',
            cadence: '2x/year',
            layerUse: 'Layer A - Score-moving',
            notes:
              'Best official check on bioenergy/waste categories.',
          },
          {
            source: 'IRENA Renewable Capacity Statistics',
            exactDataset: 'Renewable capacity additions by technology.',
            access: 'Free PDF and IRENASTAT.',
            cadence: 'Annual',
            layerUse: 'Context - Background only',
            notes: 'Context only; capacity is not generation.',
          },
        ],
      },
      {
        title: 'Annual Audit',
        role: 'Checks global source mix.',
        rows: [
          {
            source: 'Energy Institute Statistical Review',
            exactDataset: 'Generation by fuel/source.',
            access: 'Free Excel tables and charting tool.',
            cadence: 'Annual',
            layerUse: 'Layer A - Audit / score-moving',
            notes:
              'Annual audit; not fully independent if using Ember pipeline.',
          },
          {
            source: 'IEA Electricity Information / World Energy Balances',
            exactDataset: 'Generation and balances by source/product.',
            access: 'IEA Data Browser / .Stat.',
            cadence: '2x/year',
            layerUse: 'Layer A - Audit / score-moving',
            notes: 'Independent official reconciliation.',
          },
          {
            source: 'UNSD Energy Statistics',
            exactDataset: 'Energy balances and electricity profiles.',
            access: 'Free portal and SDMX API.',
            cadence: 'Annual, lagged',
            layerUse: 'Layer A - Audit / score-moving',
            notes: 'Methodology and backup.',
          },
          {
            source: 'EIA International Energy Data',
            exactDataset: 'International electricity generation by source.',
            access: 'EIA Open Data API.',
            cadence: 'Annual, lagged',
            layerUse: 'Layer A - Audit / score-moving',
            notes: 'Backup cross-check.',
          },
        ],
      },
      {
        title: 'High-Frequency Monitoring',
        role: 'Tracks sub-annual clean mix movement.',
        rows: [
          {
            source: 'Ember Monthly Data + Mid-Year Insights',
            exactDataset:
              'Monthly mix for major countries and mid-year global insight reports.',
            access: 'API/CSVs and reports.',
            cadence: '2x/month / semiannual',
            layerUse: 'Layer B - Monitoring only',
            notes: 'Momentum monitoring only.',
          },
          {
            source: 'IEA Monthly Electricity Statistics',
            exactDataset:
              'Monthly electricity production and trade for 47 countries.',
            access: 'IEA .Stat, CSV/SDMX.',
            cadence: 'Monthly',
            layerUse: 'Layer B - Monitoring only',
            notes: 'Partial coverage; momentum only.',
          },
          {
            source: 'Carbon Monitor-Power',
            exactDataset:
              'Near-real-time generation by source group for selected countries.',
            access: 'Public research dataset.',
            cadence: 'Near-real-time',
            layerUse: 'Layer B - Monitoring only',
            notes:
              'Closest weekly signal; partial coverage keeps it out of Layer A.',
          },
          {
            source: 'National agencies and grid operators',
            exactDataset:
              'China NBS, India CEA, Eurostat/ENTSO-E, EIA, Brazil ONS, Japan METI.',
            access: 'National pages/APIs.',
            cadence: 'Monthly to hourly',
            layerUse: 'Layer B - Monitoring only',
            notes: 'Large-market nowcasting.',
          },
        ],
      },
      {
        title: 'Forecast and Trajectory',
        role: 'Projects low-emissions electricity share.',
        rows: [
          {
            source: 'IEA Electricity report',
            exactDataset:
              'Near-term low-emissions electricity forecasts.',
            access: 'Free annual report.',
            cadence: 'Annual',
            layerUse: 'Layer B - Scenario only',
            notes: 'Narrative and monitoring only.',
          },
          {
            source: 'IEA Global Energy Review',
            exactDataset: 'Annual global energy and power trends.',
            access: 'Free report.',
            cadence: 'Annual',
            layerUse: 'Layer B - Scenario only',
            notes: 'Narrative only.',
          },
          {
            source: 'Ember Global Electricity Review',
            exactDataset: 'Annual global power-sector review.',
            access: 'Free report and dataset.',
            cadence: 'Annual',
            layerUse: 'Layer B - Scenario only',
            notes: 'Useful for interpreting clean-share movement.',
          },
        ],
      },
      {
        title: 'News and Momentum Monitoring',
        role: 'Detects policy, deployment, and outage effects.',
        rows: [
          {
            source:
              'Reuters, AP, FT, Bloomberg/BNEF, Canary Media, PV Magazine, Utility Dive',
            exactDataset:
              'Clean-power records, nuclear restarts/shutdowns, hydro droughts, coal/gas rebounds, policy changes.',
            access:
              'Public web/RSS/newsletters; subscription where applicable.',
            cadence: 'Daily to weekly',
            layerUse: 'Layer B - Weekly watch only',
            notes: 'Layer B only; not score-moving.',
          },
        ],
      },
    ],
    assemblyRule: [
      'Pull the clean-share value - Use OWID share-electricity-low-carbon for the World value, or compute clean generation directly from Ember.',
      'Use the G2 denominator - Divide clean electricity generation by total global electricity generation using the same boundary as G2.',
      'Check the components - Audit nuclear, renewables, bioenergy/waste, and other clean categories with IAEA PRIS, IEA, Energy Institute, UNSD, and EIA.',
      'Treat bioenergy transparently - Count reported bioenergy but disclose that most datasets do not separate sustainable from non-sustainable bioenergy.',
    ],
    layerMapping: {
      layerA:
        'Annual clean-share releases and reconciled electricity-source datasets.',
      layerB:
        'Ember monthly data, Carbon Monitor-Power, IEA monthly data, national agencies, and clean-power news.',
    },
  },
  {
    id: 'g4c',
    code: 'G4(c)',
    shortLabel: 'Firmness',
    fullName: 'Firmness',
    gateType: 'Core gate - Proxy / constructed AND gate',
    gateAsWritten:
      'Grid reliability >=99.95% in markets representing >=80% GDP, AND >=60% of clean generation from dispatchable/firm sources.',
    headline:
      'Determine whether the electricity system is both reliable in major economies and clean-firm in its generation mix.',
    metric:
      'Two-part AND gate: G4A grid reliability and G4B firm clean generation share. Overall score is the lower of the two.',
    scoreRule:
      'G4(c) score = min(G4A, G4B). G4A passes if markets with SAIDI <=263 min/customer/year represent >=80% of global GDP. G4B passes if firm clean generation TWh / total clean generation TWh >=60%.',
    whatItProves:
      'Major economies have reliable grids and the clean supply mix is sufficiently dispatchable or firm.',
    currentAnchor:
      'US ~330 min SAIDI; firm-clean share under pressure',
    score: '~40-50',
    primaryWeeklySource:
      'Ember API for G4B; B-READY / regulators for G4A',
    metricNotes: [
      '99.95% uptime equals no more than 263 outage minutes per customer per year.',
      'Use SAIDI as the practical reliability metric, with a scope note for major-event days, planned outages, and load shedding.',
      'G4A is GDP-weighted, unlike G1, which is population-weighted.',
      'G4B should not treat all clean power as firm; firm categories include nuclear, geothermal, reservoir hydro, sustainable bioenergy, ocean/tidal, fusion, and verified storage-firmed renewables.',
      'The main data gap is global reliability; the second gap is verified storage-firmed renewables outside markets with hourly operator data.',
    ],
    buckets: [
      {
        title: 'Grid Reliability Measurement',
        role: 'Measures whether major markets meet 99.95% uptime.',
        rows: [
          {
            source: 'World Bank B-READY, Utility Services',
            exactDataset:
              'Successor to Doing Business; utility services pillar includes electricity reliability/governance.',
            access: 'World Bank B-READY reports and data.',
            cadence: 'Annual; expanding coverage',
            layerUse: 'Layer A - Score-moving',
            notes: 'Go-forward global primary as coverage matures.',
          },
          {
            source: 'EIA Form 861 / Electric Power Annual',
            exactDataset:
              'SAIDI/SAIFI with and without major event days, 2013-present.',
            access: 'EIA detailed data files/API; PUDL cleaned data.',
            cadence: 'Annual',
            layerUse: 'Layer A - Score-moving',
            notes: 'Best U.S. reliability source.',
          },
          {
            source: 'CEER/ECRB Benchmarking Report',
            exactDataset:
              'SAIDI, SAIFI, quality of electricity supply indicators.',
            access: 'Free PDF reports.',
            cadence: 'Periodic',
            layerUse: 'Layer A - Score-moving',
            notes: 'Best cross-Europe reliability benchmark.',
          },
          {
            source: 'World Bank Enterprise Surveys',
            exactDataset:
              'Outages per month, firms affected by outages, value lost due to outages.',
            access: 'World Bank WDI API and Enterprise Surveys portal.',
            cadence: 'Survey waves',
            layerUse: 'Layer A - Score-moving',
            notes: 'Proxy where formal SAIDI is missing.',
          },
          {
            source: 'World Bank Doing Business archive',
            exactDataset:
              'Historical Getting Electricity SAIDI/SAIFI indicators through 2020.',
            access: 'World Bank DataBank archive.',
            cadence: 'Discontinued',
            layerUse: 'Layer A - Score-moving',
            notes: 'Baseline only; not a live score source.',
          },
          {
            source: 'National regulators',
            exactDataset:
              'India CEA, China NEA, Japan, Ofgem, AER, ANEEL, Gulf regulators.',
            access: 'Regulator sites and annual PDFs.',
            cadence: 'Annual',
            layerUse: 'Layer A - Score-moving',
            notes: 'Required until global series is complete.',
          },
        ],
      },
      {
        title: 'GDP Weighting',
        role: 'Runs the >=80% GDP test.',
        rows: [
          {
            source: 'World Bank WDI',
            exactDataset:
              'NY.GDP.MKTP.CD, GDP current US dollars.',
            access: 'World Bank API/CSV/DataBank.',
            cadence: 'Annual',
            layerUse: 'Layer A - Score-moving',
            notes: 'Default GDP weighting source.',
          },
          {
            source: 'IMF World Economic Outlook',
            exactDataset:
              'GDP by country, current prices and forecasts.',
            access: 'Free WEO database.',
            cadence: '2x/year',
            layerUse: 'Layer B - Monitoring only',
            notes: 'Useful for current-year or forward-looking weights.',
          },
        ],
      },
      {
        title: 'Clean Generation Denominator',
        role: 'Provides total clean generation denominator.',
        rows: [
          {
            source: 'Ember Yearly Electricity Data',
            exactDataset: 'Generation by source, all countries.',
            access: 'Free REST API and CSVs.',
            cadence: '2x/month',
            layerUse: 'Layer A - Score-moving',
            notes: 'Shared with G3.',
          },
          {
            source: 'OWID share-electricity-low-carbon + per-source slugs',
            exactDataset:
              'Low-carbon share and source-specific electricity series.',
            access: 'Grapher CSV/JSON.',
            cadence: 'Annual',
            layerUse: 'Layer A - Score-moving',
            notes: 'Shared with G3.',
          },
          {
            source:
              'Energy Institute Statistical Review / IEA Electricity Information',
            exactDataset:
              'Annual electricity generation by source.',
            access: 'Free Excel / IEA .Stat.',
            cadence: 'Annual / 2x-year',
            layerUse: 'Layer A - Audit',
            notes: 'Audit and reconciliation.',
          },
        ],
      },
      {
        title: 'Firm Clean Numerator',
        role: 'Classifies firm versus variable clean generation.',
        rows: [
          {
            source: 'Ember Yearly Electricity Data',
            exactDataset:
              'Source-level generation for firm/variable split.',
            access: 'Free API and CSVs.',
            cadence: '2x/month',
            layerUse: 'Layer A - Score-moving',
            notes: 'Conservative numerator input.',
          },
          {
            source: 'IAEA PRIS',
            exactDataset:
              'Reactor-level nuclear production and operating data.',
            access: 'Free PRIS statistics.',
            cadence: 'Actively updated',
            layerUse: 'Layer A - Audit',
            notes: 'Independent nuclear audit.',
          },
          {
            source: 'IEA Renewables Information',
            exactDataset:
              'Official renewables/waste categories, including hydro and bioenergy detail.',
            access: 'IEA .Stat.',
            cadence: '2x/year',
            layerUse: 'Layer A - Score-moving',
            notes: 'Important for firm-clean classification caveats.',
          },
          {
            source: 'ENTSO-E Actual Generation per Production Type',
            exactDataset:
              'Hourly generation by source in European markets.',
            access: 'ENTSO-E Transparency Platform API.',
            cadence: 'Hourly',
            layerUse: 'Layer A - Score-moving',
            notes:
              'Tests whether annual labels match real dispatch behavior.',
          },
        ],
      },
      {
        title: 'Storage-Firming Verification',
        role: 'Verifies storage that can firm VRE.',
        rows: [
          {
            source: 'DOE Global Energy Storage Database (Sandia)',
            exactDataset:
              'Project-level grid-connected storage worldwide.',
            access: 'Free Excel/JSON export.',
            cadence: 'Continuously maintained',
            layerUse: 'Layer A - Verification',
            notes: 'Enhanced numerator evidence.',
          },
          {
            source:
              'IEA battery storage commentaries + Electricity report analysis',
            exactDataset:
              'Storage deployment, dispatchable capacity, flexibility analysis.',
            access: 'Free IEA reports.',
            cadence: 'Annual + rolling',
            layerUse: 'Layer A - Verification',
            notes: 'Global context for storage-firmed renewables.',
          },
          {
            source: 'BNEF Energy Storage Outlook / benchmark',
            exactDataset: 'Fleet size, duration, economics.',
            access: 'Public summaries; full subscription.',
            cadence: 'Annual',
            layerUse: 'Layer A - Verification',
            notes: 'Market benchmark if accessible.',
          },
          {
            source: 'Lazard LCOS',
            exactDataset: 'Storage costs and firming analysis.',
            access: 'Free inside LCOE+ PDF.',
            cadence: 'Annual',
            layerUse: 'Layer A - Verification',
            notes: 'Public storage-cost benchmark.',
          },
          {
            source: 'Grid operators',
            exactDataset:
              'CAISO, ERCOT, AEMO, ENTSO-E storage charge/discharge, curtailment, co-location.',
            access: 'Operator APIs/downloads.',
            cadence: 'Hourly to daily',
            layerUse: 'Layer A - Verification',
            notes:
              'Required to verify storage-firmed VRE in enhanced numerator.',
          },
          {
            source: 'IEA-PVPS Firm Power Generation reports',
            exactDataset:
              'Firm-power methodology for solar-plus-storage or hybrid systems.',
            access: 'Free reports.',
            cadence: 'Periodic',
            layerUse: 'Layer A - Verification',
            notes:
              'Methodology for converting storage evidence into firm clean TWh.',
          },
        ],
      },
      {
        title: 'News and Momentum Monitoring',
        role: 'Detects reliability and firmness signals.',
        rows: [
          {
            source:
              'Reuters, Bloomberg/BNEF, Utility Dive, Canary Media, Energy Storage News, Grid operator alerts',
            exactDataset:
              'Blackouts, reserve-margin warnings, storage projects, nuclear/geothermal/hydro updates, capacity-market reforms.',
            access: 'Public web/RSS/newsletters; operators.',
            cadence: 'Daily to weekly',
            layerUse: 'Layer B - Weekly watch only',
            notes:
              'Layer B only; useful because reliability events appear before annual data.',
          },
        ],
      },
    ],
    assemblyRule: [
      'Score grid reliability (G4A) - For each market, select the highest-priority reliability source, normalize where possible, mark pass/fail at 263 outage minutes per customer per year, and weight passing markets by GDP.',
      'Score clean firmness (G4B) - Use total clean generation from G3 as the denominator; build a conservative firm-clean numerator from nuclear, reservoir hydro, geothermal, bioenergy, ocean/tidal, and verified firm clean sources.',
      'Add verified storage-firmed VRE only when proven - Include solar/wind firmed by storage only where project-level or operator data confirms deliverable firm output.',
      'Combine conservatively - Final G4 score = min(G4A, G4B).',
    ],
    layerMapping: {
      layerA:
        'B-READY waves, regulator SAIDI releases, Ember annual source data, IEA/BNEF storage releases, PRIS reconciliation, and verified firming methodology updates.',
      layerB:
        'Blackout and grid-stress news, reserve-margin warnings, storage project announcements, nuclear/geothermal/hydro updates, and operator alerts.',
    },
  },
  {
    id: 'g1v',
    code: 'G1(v)',
    shortLabel: 'Access',
    fullName: 'Energy Poverty Eliminated',
    gateType: 'Validation gate - Direct floor + reliability proxy',
    gateAsWritten:
      '<1% of global population without reliable electricity access.',
    headline:
      'Measure whether reliable electricity access has become effectively universal, not just technically connected.',
    metric:
      '% without reliable access = no-access population + connected population below reliability standard, divided by global population.',
    scoreRule:
      'Reliable-access deficit = people with no basic access + connected people below reliable-service standard. Gate passes if reliable-access deficit / global population < 1%.',
    whatItProves:
      'Reliable electricity access has become nearly universal, including an adjustment for service quality.',
    currentAnchor:
      '~8% without any access; larger reliability gap',
    score: 'Low',
    primaryWeeklySource: 'OWID access series / World Bank WDI',
    metricNotes: [
      'Basic electricity access is not enough for this gate; reliable requires an adequacy and outage adjustment.',
      'Use SDG 7.1.1 / World Bank / OWID as the no-access floor.',
      'Use ESMAP Multi-Tier Framework Tier 3+ as the working reliability threshold; Tier 4/5 can be tracked as a stricter sensitivity.',
      'The remaining gap is concentrated geographically, especially in Sub-Saharan Africa; country and off-grid data matter.',
      'Weekly sources mostly detect new releases or program movement; Layer A should change only on validated access or reliability data.',
    ],
    buckets: [
      {
        title: 'Basic Access Floor',
        role: 'Counts people with no electricity access at all.',
        rows: [
          {
            source: 'Tracking SDG7 Energy Progress Report',
            exactDataset:
              'Official SDG 7.1.1 electricity access estimates; global, regional, country, urban/rural.',
            access:
              'Free report and datasets at Tracking SDG7 / ESMAP.',
            cadence: 'Annual',
            layerUse: 'Layer A - Score-moving',
            notes: 'Canonical headline source for basic access.',
          },
          {
            source: 'World Bank WDI',
            exactDataset:
              'EG.ELC.ACCS.ZS - access to electricity, % of population.',
            access: 'World Bank API / CSV / DataBank.',
            cadence: 'Annual',
            layerUse: 'Layer A - Score-moving',
            notes: 'Direct API layer behind the access floor.',
          },
          {
            source: 'Our World in Data',
            exactDataset:
              'share-of-the-population-with-access-to-electricity; people-without-electricity-country.',
            access: 'Grapher CSV/JSON endpoints.',
            cadence: 'Annual',
            layerUse: 'Layer A - Score-moving',
            notes: 'Best model-readable access layer.',
          },
          {
            source: 'UN SDG Global Database / IEA SDG7 projections',
            exactDataset:
              'Indicator 7.1.1; IEA ministry-data estimates and projections.',
            access: 'Free SDG API; IEA report pages.',
            cadence: 'Annual',
            layerUse: 'Layer A - Score-moving',
            notes: 'Independent official comparison.',
          },
        ],
      },
      {
        title: 'Reliability Adjustment',
        role: 'Measures whether connected households receive reliable, adequate service.',
        rows: [
          {
            source: 'ESMAP Multi-Tier Framework',
            exactDataset:
              'Household electricity access tiers: capacity, availability, reliability, quality, affordability, formality, safety.',
            access:
              'EnergyData.info CKAN portal/API; World Bank Microdata Catalog.',
            cadence: 'Country survey waves',
            layerUse: 'Layer A - Score-moving',
            notes: 'Best framework for reliable-access adjustment.',
          },
          {
            source: 'World Bank Enterprise Surveys',
            exactDataset:
              'Outage frequency/duration and firms affected by outages.',
            access: 'World Bank WDI API and Enterprise Surveys portal.',
            cadence: 'Survey waves',
            layerUse: 'Layer A - Score-moving',
            notes: 'Proxy where household reliability data is missing.',
          },
          {
            source: 'Afrobarometer',
            exactDataset:
              'Household-reported electricity supply and reliability, especially Sub-Saharan Africa.',
            access: 'Free data portal and API.',
            cadence: '2-3 year rounds',
            layerUse: 'Layer A - Score-moving',
            notes: 'Useful household-reported reliability proxy.',
          },
          {
            source: 'World Bank B-READY',
            exactDataset:
              'Utility services reliability pillar, shared with G4A.',
            access: 'World Bank B-READY reports and data.',
            cadence: 'Annual; expanding coverage',
            layerUse: 'Layer A - Score-moving',
            notes: 'Go-forward reliability proxy as coverage expands.',
          },
        ],
      },
      {
        title: 'Off-Grid and Distributed Access',
        role: 'Tracks systems that close the last-mile access gap.',
        rows: [
          {
            source: 'IRENA Off-grid Renewable Energy Statistics',
            exactDataset: 'Off-grid capacity and population served.',
            access: 'Free PDF and IRENASTAT.',
            cadence: 'Annual',
            layerUse: 'Layer A - Score-moving',
            notes:
              'Captures off-grid access not always reflected quickly in grid statistics.',
          },
          {
            source: 'GOGLA Off-Grid Solar Market Report',
            exactDataset:
              'Solar home system and kit sales; off-grid market activity.',
            access: 'Free reports at gogla.org.',
            cadence: 'Semiannual',
            layerUse: 'Layer A - Score-moving',
            notes: 'Fastest market signal for off-grid access.',
          },
          {
            source: 'ESMAP Mini Grids / Market Trends',
            exactDataset: 'Mini-grid deployment and market trends.',
            access: 'Free reports.',
            cadence: 'Periodic',
            layerUse: 'Layer A - Score-moving',
            notes:
              'Important for countries where mini-grids are least-cost electrification.',
          },
        ],
      },
      {
        title: 'Population denominator and deficit map',
        role: 'Turns access deficit into a global population share.',
        rows: [
          {
            source: 'World Bank SP.POP.TOTL / UN WPP',
            exactDataset:
              'Population by country and projections.',
            access: 'World Bank API; UN downloads/API.',
            cadence: 'Annual / revisions',
            layerUse: 'Layer A - Score-moving',
            notes: 'Default denominator and 2035-2045 projection layer.',
          },
          {
            source: 'IEA SDG7 projections / SEforALL analysis',
            exactDataset:
              'Access-deficit projections and country concentration.',
            access: 'Free reports and data.',
            cadence: 'Annual',
            layerUse: 'Layer A - Score-moving',
            notes: 'Shows where remaining deficit is concentrated.',
          },
          {
            source: 'Mission 300 (World Bank / AfDB)',
            exactDataset:
              'Program progress toward 300 million new electricity connections in Africa.',
            access: 'Public web and releases.',
            cadence: 'Rolling',
            layerUse: 'Layer B - Monitoring only',
            notes: 'Momentum only; useful for weekly watch.',
          },
        ],
      },
      {
        title: 'News and Momentum Monitoring',
        role: 'Detects access program updates and release changes.',
        rows: [
          {
            source:
              'World Bank, IEA, AfDB, SEforALL, national ministries, energy-access media',
            exactDataset:
              'Electrification commitments, access programs, mini-grid funding, national access data releases.',
            access: 'Public web, reports, press releases, newsletters.',
            cadence: 'Daily to weekly',
            layerUse: 'Layer B - Weekly watch only',
            notes: 'Layer B only unless reflected in validated datasets.',
          },
        ],
      },
    ],
    assemblyRule: [
      'Build the no-access floor - Use WDI/OWID/SDG7 to count people with no basic electricity access.',
      'Add reliability adjustment - Where MTF or equivalent data exists, count people below Tier 3+ as lacking reliable access.',
      'Apply denominator - Divide reliable-access deficit by global population.',
      'Document substitutions - Where MTF is missing, use Enterprise Surveys, Afrobarometer, B-READY, or national data with a scope note.',
    ],
    layerMapping: {
      layerA:
        'Tracking SDG7, World Bank WDI, OWID access datasets, MTF releases, B-READY releases, and validated national access/reliability surveys.',
      layerB:
        'Mission 300 updates, program announcements, off-grid market reports, energy-access news, and release detection.',
    },
  },
  {
    id: 'g2v',
    code: 'G2(v)',
    shortLabel: 'Storage',
    fullName: 'Grid-Scale Storage',
    gateType: 'Validation gate - Proxy / assembled across technologies',
    gateAsWritten:
      '>=50 TWh deployed globally, with >=10 TWh in long-duration configurations.',
    headline:
      'Measure whether global electricity storage has scaled into infrastructure large enough to support a highly electrified, renewables-heavy grid.',
    metric:
      'Operational grid-scale storage energy capacity in TWh, with a separate long-duration energy-capacity sub-metric.',
    scoreRule:
      'Total storage score = min(100, 100 x total deployed storage TWh / 50). LDES score = min(100, 100 x long-duration storage TWh / 10). Final score = min(total storage score, LDES score).',
    whatItProves:
      'Operational storage has reached infrastructure scale and includes enough long-duration capacity to support a renewables-heavy grid.',
    currentAnchor: '~10 TWh total, mostly pumped hydro',
    score: '~20',
    primaryWeeklySource:
      'IHA, EIA-860M, GESDB, CNESA/BNEF prints',
    metricNotes: [
      'Use energy capacity in TWh, not power capacity in GW; many storage sources lead with GW and need duration to convert into GWh/TWh.',
      'Count only operational, grid-connected, front-of-meter storage for Layer A.',
      'Use DOE >=10 hours as the main long-duration definition; track >=24h and >=48h as multi-day sensitivities.',
      'Pumped hydro should be included unless the framework explicitly excludes legacy storage; it is the dominant existing grid-scale storage energy source.',
      'Project announcements and pipelines are useful weekly signals but do not move the official score until operational.',
    ],
    buckets: [
      {
        title: 'Total Deployed Storage',
        role: 'Measures total operational grid-scale storage energy capacity.',
        rows: [
          {
            source: 'BNEF Energy Storage Market Outlook',
            exactDataset:
              'Global storage additions and cumulative capacity in GW and GWh, generally excluding pumped hydro.',
            access: 'Public summaries; full data by subscription.',
            cadence: '2x/year + updates',
            layerUse: 'Layer A - Score-moving',
            notes:
              'Best market benchmark for battery/non-pumped storage.',
          },
          {
            source: 'Wood Mackenzie / Rystad',
            exactDataset:
              'Independent storage deployment estimates and market milestones.',
            access:
              'Public summaries/releases; subscription for full data.',
            cadence: 'Quarterly / periodic',
            layerUse: 'Layer A - Audit',
            notes: 'Market cross-check.',
          },
          {
            source: 'IEA Global Energy Review - battery storage deployment',
            exactDataset:
              'Annual battery storage additions and regional trends.',
            access: 'Free IEA report pages.',
            cadence: 'Annual',
            layerUse: 'Layer A - Validation',
            notes: 'Public global validation.',
          },
          {
            source: 'DOE/Sandia Global Energy Storage Database',
            exactDataset:
              'Project-level storage worldwide across technologies; status and characteristics.',
            access: 'Free Excel/JSON export.',
            cadence: 'Periodic / maintained',
            layerUse: 'Layer A - Score-moving',
            notes: 'Best open project-level starting point.',
          },
          {
            source: 'Global Energy Monitor Integrated Power Tracker',
            exactDataset:
              'Unit-level power facilities including storage where available.',
            access: 'Free download and dashboards.',
            cadence: 'Periodic',
            layerUse: 'Context - Background only',
            notes: 'Infrastructure/pipeline context.',
          },
        ],
      },
      {
        title: 'Pumped hydro',
        role: 'Captures the largest existing storage-energy block.',
        rows: [
          {
            source: 'IHA World Hydropower Outlook',
            exactDataset:
              'Pumped storage capacity, additions, and pipeline.',
            access: 'Free annual report.',
            cadence: 'Annual',
            layerUse: 'Layer A - Audit',
            notes: 'Annual audit for pumped storage fleet.',
          },
          {
            source: "IHA World's Water Battery",
            exactDataset:
              'Estimate of energy stored in global pumped-storage reservoirs.',
            access: 'Free publication.',
            cadence: 'Periodic',
            layerUse: 'Layer A - Score-moving',
            notes: 'Key GW-to-GWh anchor for pumped hydro.',
          },
          {
            source: 'IHA Pumped Storage Tracking Tool',
            exactDataset:
              'Existing and planned pumped storage projects, status, commissioning dates.',
            access: 'Free online tool.',
            cadence: 'Rolling',
            layerUse: 'Layer A - Score-moving',
            notes: 'Project-level pumped-storage source.',
          },
          {
            source: 'IRENA Renewable Capacity Statistics',
            exactDataset: 'Pumped storage GW by country.',
            access: 'Free PDF and IRENASTAT.',
            cadence: 'Annual',
            layerUse: 'Layer A - Audit',
            notes: 'Power-capacity cross-check.',
          },
        ],
      },
      {
        title: 'Battery storage',
        role: 'Tracks the fastest-growing storage category.',
        rows: [
          {
            source: 'BNEF storage market data',
            exactDataset:
              'Global battery/non-pumped storage additions in GW/GWh.',
            access: 'Public summaries; full subscription.',
            cadence: '2x/year + updates',
            layerUse: 'Layer A - Score-moving',
            notes: 'Main battery deployment benchmark.',
          },
          {
            source: 'IEA battery storage analysis',
            exactDataset:
              'Battery storage additions, utility-scale share, regional trends.',
            access: 'Free IEA reports.',
            cadence: 'Annual',
            layerUse: 'Layer A - Validation',
            notes: 'Public validation.',
          },
          {
            source: 'EIA Form 860M / 860',
            exactDataset:
              'U.S. operating and planned utility-scale storage units.',
            access: 'EIA downloads/API.',
            cadence: 'Monthly / annual',
            layerUse: 'Layer A - Validation',
            notes: 'Best U.S. validation source.',
          },
          {
            source: 'CNESA storage database / white paper',
            exactDataset: 'China storage projects and capacity.',
            access:
              'CNESA summaries; full database may require access.',
            cadence: 'Annual + updates',
            layerUse: 'Layer A - Score-moving',
            notes: 'Critical for China storage scale.',
          },
        ],
      },
      {
        title: 'Long-Duration Classification',
        role: 'Identifies which storage counts toward the >=10 TWh LDES requirement.',
        rows: [
          {
            source: 'DOE LDES definition',
            exactDataset:
              'Long-duration = storage systems capable of delivering electricity for 10 or more hours.',
            access: 'DOE program pages.',
            cadence: 'Static / updated as needed',
            layerUse: 'Layer A - Score-moving',
            notes: 'Primary definition pin.',
          },
          {
            source: 'BNEF LDES / Energy Storage Market Outlook',
            exactDataset:
              'Market definition and forecasts for longer-duration storage.',
            access: 'Public summaries; full subscription.',
            cadence: 'Annual / periodic',
            layerUse: 'Layer A - Score-moving',
            notes: 'Useful market lens; definition may differ.',
          },
          {
            source: 'Project-level databases',
            exactDataset:
              'Duration = energy capacity / power capacity where both are available.',
            access: 'GESDB, EIA-860M, IHA tool, grid operators.',
            cadence: 'Varies',
            layerUse: 'Layer A - Score-moving',
            notes: 'Needed to classify actual projects.',
          },
          {
            source: 'IHA pumped storage resources',
            exactDataset:
              'Pumped hydro duration and energy-capacity context.',
            access: 'IHA factsheets and tool.',
            cadence: 'Periodic / rolling',
            layerUse: 'Layer A - Score-moving',
            notes:
              'Important because many PSH projects qualify as long-duration.',
          },
        ],
      },
      {
        title: 'Operational validation',
        role: 'Confirms storage is installed and operating as grid infrastructure.',
        rows: [
          {
            source: 'Grid operators',
            exactDataset:
              'CAISO, ERCOT, AEMO, ENTSO-E, Nord Pool storage dispatch and charge/discharge data.',
            access: 'Operator APIs/downloads.',
            cadence: 'Hourly to daily',
            layerUse: 'Layer A - Validation',
            notes: 'Validates operational participation.',
          },
          {
            source: 'ENTSO-E power statistics / Transparency Platform',
            exactDataset:
              'European generation, capacity, and storage-related system data.',
            access: 'Transparency Platform API.',
            cadence: 'Hourly / periodic',
            layerUse: 'Layer A - Validation',
            notes: 'European operational validation.',
          },
          {
            source: 'National energy ministries / regulators',
            exactDataset:
              'Country-level storage inventories and commissioning lists.',
            access: 'Government portals and PDFs.',
            cadence: 'Monthly to annual',
            layerUse: 'Layer A - Validation',
            notes: 'Needed where project databases lag.',
          },
        ],
      },
      {
        title: 'News and Momentum Monitoring',
        role: 'Detects project announcements, commissioning, procurement, and policy.',
        rows: [
          {
            source:
              'Energy Storage News, Utility Dive, PV Magazine, Reuters, Canary Media, IHA, DOE, IEA',
            exactDataset:
              'Project awards, commissioning, LDES demonstrations, procurement, grid-storage policy.',
            access: 'Public web/RSS/newsletters.',
            cadence: 'Daily to weekly',
            layerUse: 'Layer B - Weekly watch only',
            notes:
              'Layer B only until operational capacity enters validated datasets.',
          },
        ],
      },
    ],
    assemblyRule: [
      'Build operational project list - Include only operational, grid-connected storage projects.',
      'Convert to energy capacity - Use reported MWh/GWh or calculate power x duration.',
      'Classify duration - LDES if duration >=10 hours; track >=24h and >=48h separately.',
      'Sum globally - Total storage TWh and LDES TWh.',
      'Gate test - Pass only if total storage >=50 TWh and LDES >=10 TWh.',
    ],
    layerMapping: {
      layerA:
        'IHA pumped-storage data, BNEF/IEA storage datasets, DOE/Sandia project data, EIA-860/860M, CNESA, and validated national/operator inventories.',
      layerB:
        'Project announcements, procurement news, commissioning reports, storage policy, market outlook releases, and operator dispatch trends.',
    },
  },
  {
    id: 'g3v',
    code: 'G3(v)',
    shortLabel: 'Fusion',
    fullName: 'Commercial Fusion at Scale',
    gateType: 'Validation gate - Direct once plants exist',
    gateAsWritten: '>=50 commercial fusion plants, combined output >=25 GW.',
    headline:
      'Measure whether fusion has moved from research and pilots into operating commercial power infrastructure.',
    metric:
      'Qualifying commercial fusion plant count plus combined net electric output capacity in GWe.',
    scoreRule:
      'Plant-count score = min(100, 100 x qualifying plants / 50). Capacity score = min(100, 100 x qualifying net GWe / 25). Final score = min(plant-count score, capacity score).',
    whatItProves:
      'Fusion has crossed from demonstration into commercial power infrastructure at meaningful grid scale.',
    currentAnchor: '0 commercial plants; 0 GW',
    score: '0',
    primaryWeeklySource:
      'IAEA FusDIS; regulators; EIA/ENTSO-E once deployed',
    metricNotes: [
      'Commercial should mean revenue-generating power delivery under commercial terms, not a scientific demonstration.',
      'Use net electric output, not thermal power, plasma power, gross output, or fusion gain.',
      'Apply the companion qualification filter where possible: at least 50 MW per plant and more than 50% capacity factor for one verified year.',
      'The 25 GW threshold is the binding constraint; 50 plants at 50 MW each would only produce 2.5 GW.',
      'Fusion news is valuable for weekly momentum, but the official score should remain zero until operational commercial plants deliver power.',
    ],
    buckets: [
      {
        title: 'Facility and company pipeline',
        role: 'Builds the candidate universe; never moves the score alone.',
        rows: [
          {
            source: 'IAEA FusDIS',
            exactDataset:
              'Global fusion device registry: public/private, operating, under construction, planned.',
            access: 'IAEA Fusion Portal web database.',
            cadence: 'Continuously maintained',
            layerUse: 'Layer A - Score-moving',
            notes: 'Best global candidate registry.',
          },
          {
            source: 'IAEA World Fusion Outlook',
            exactDataset:
              'Annual state-of-play, country programs, private-sector developments.',
            access: 'Free annual PDF.',
            cadence: 'Annual',
            layerUse: 'Layer B - Scenario only',
            notes: 'Annual official narrative.',
          },
          {
            source: 'Fusion Industry Association Global Fusion Industry Report',
            exactDataset:
              'Company census, funding, development stage, timelines.',
            access: 'Free report download.',
            cadence: 'Annual',
            layerUse: 'Layer A - Score-moving',
            notes: 'Best private-sector pipeline map.',
          },
          {
            source: 'DOE Fusion S&T Roadmap / Milestone Program',
            exactDataset:
              'U.S. public-private pilot plant and milestone strategy.',
            access: 'DOE pages, awards, roadmap reports.',
            cadence: 'Rolling',
            layerUse: 'Layer A - Score-moving',
            notes: 'Tracks U.S. commercialization pathway.',
          },
          {
            source: 'Company project pages',
            exactDataset:
              'CFS ARC, Helion, Type One, TAE, Zap, General Fusion, Proxima, others.',
            access: 'Company releases and project sites.',
            cadence: 'Event-driven',
            layerUse: 'Layer A - Score-moving',
            notes: 'Candidate evidence only.',
          },
        ],
      },
      {
        title: 'Commercial Qualification',
        role: 'Checks whether a candidate is legally operating and selling power.',
        rows: [
          {
            source: 'NRC fusion regulatory framework',
            exactDataset:
              'U.S. fusion machine rulemaking, licensing, ADAMS filings.',
            access: 'NRC pages, ADAMS, Federal Register.',
            cadence: 'Case-by-case',
            layerUse: 'Layer A - Score-moving',
            notes: 'U.S. regulatory qualification.',
          },
          {
            source: 'National regulators',
            exactDataset:
              'Fusion licenses and operating permissions in UK, EU, Japan, Korea, China, and others.',
            access: 'Regulator portals and filings.',
            cadence: 'Case-by-case',
            layerUse: 'Layer A - Score-moving',
            notes: 'Required outside the U.S.',
          },
          {
            source: 'PPAs / offtakes + utility filings',
            exactDataset:
              'Commercial delivery agreements and utility/procurement filings.',
            access: 'Company/buyer releases, PUC/FERC dockets.',
            cadence: 'Event-driven',
            layerUse: 'Layer A - Score-moving',
            notes: 'Layer A only after power is actually delivering.',
          },
          {
            source: 'Grid interconnection queues',
            exactDataset:
              'Interconnection requests, commercial operation dates, capacity.',
            access: 'ISO/RTO portals and utility queues.',
            cadence: 'Monthly to quarterly',
            layerUse: 'Layer A - Score-moving',
            notes: 'Evidence of grid pathway and status.',
          },
        ],
      },
      {
        title: 'Capacity and performance verification',
        role: 'Measures the 25 GW requirement and one-year operating filter.',
        rows: [
          {
            source: 'EIA-860 / EIA-860M',
            exactDataset:
              'U.S. generator inventory: nameplate capacity, status, energy source.',
            access: 'EIA files and API.',
            cadence: 'Monthly / annual',
            layerUse: 'Layer A - Score-moving',
            notes:
              'Best U.S. capacity/status source once fusion is listed.',
          },
          {
            source: 'EIA-923',
            exactDataset:
              'Plant-level monthly and annual net generation.',
            access: 'EIA files and API.',
            cadence: 'Monthly + annual',
            layerUse: 'Layer A - Score-moving',
            notes: 'Capacity-factor verification for U.S. plants.',
          },
          {
            source: 'ENTSO-E Actual Generation / national registries',
            exactDataset:
              'European installed capacity and actual generation.',
            access: 'ENTSO-E API and national registry downloads.',
            cadence: 'Hourly / varies',
            layerUse: 'Layer A - Score-moving',
            notes: 'Capacity and performance verification in Europe.',
          },
          {
            source: 'Grid and market operators',
            exactDataset:
              'Metered output, dispatch, settlement, generation.',
            access:
              'CAISO, ERCOT, PJM, MISO, AEMO, National Grid, etc.',
            cadence: 'Hourly to monthly',
            layerUse: 'Layer A - Score-moving',
            notes: 'Confirms real delivery.',
          },
        ],
      },
      {
        title: 'Momentum and readiness',
        role: 'Tracks projects moving toward commercial operation.',
        rows: [
          {
            source: 'Named first movers',
            exactDataset:
              'CFS ARC, Helion-Microsoft, Type One, and other early commercial targets.',
            access: 'Company, buyer, and utility releases.',
            cadence: 'Event-driven',
            layerUse: 'Layer B - Readiness signal',
            notes: 'Layer B until operational.',
          },
          {
            source: 'FIA funding survey + supply chain reports',
            exactDataset:
              'Funding, number of firms, supply-chain maturity, buildout readiness.',
            access: 'FIA reports.',
            cadence: 'Annual + news',
            layerUse: 'Layer B - Readiness signal',
            notes:
              'Measures whether 50 plants are financeable and buildable.',
          },
          {
            source: 'DOE FIRE / milestone awards',
            exactDataset:
              'U.S. funding and commercialization milestones.',
            access: 'DOE announcements.',
            cadence: 'Rolling',
            layerUse: 'Layer B - Readiness signal',
            notes: 'Signals technical/commercial progress.',
          },
        ],
      },
      {
        title: 'Scientific and engineering readiness',
        role: 'Assesses technical credibility of the pipeline.',
        rows: [
          {
            source: 'ITER Newsline / EUROfusion / UKAEA STEP',
            exactDataset:
              'Public program milestones and engineering development.',
            access: 'Program websites.',
            cadence: 'Rolling',
            layerUse: 'Context - Background only',
            notes: 'Context, not deployment.',
          },
          {
            source: 'Peer-reviewed literature',
            exactDataset:
              'Tritium breeding, magnets, materials, net energy, economics, plasma control.',
            access: 'Journals, arXiv, Nature, Science, IEEE.',
            cadence: 'Continuous',
            layerUse: 'Layer A - Score-moving',
            notes: 'Technical credibility layer.',
          },
          {
            source: 'Fusion news sources',
            exactDataset:
              'World Nuclear News, Fusion Energy Insights, Reuters, Bloomberg, FT.',
            access:
              'Public web/newsletters; subscription where applicable.',
            cadence: 'Daily to weekly',
            layerUse: 'Layer B - Monitoring only',
            notes: 'Layer B only; not score-moving.',
          },
        ],
      },
    ],
    assemblyRule: [
      'Build candidate list - Start with FusDIS, FIA, DOE/national programs, and company projects.',
      'Apply commercial filter - Keep only plants with legal operation and commercial delivery.',
      'Apply capacity filter - Keep only plants with verified net electric capacity of at least 50 MW.',
      'Apply performance filter - Qualify only after one full year above 50% capacity factor.',
      'Count and sum - Pass if plants >=50 and combined net electric capacity >=25 GW.',
    ],
    layerMapping: {
      layerA:
        'Regulatory approvals, generator registries, grid interconnection/commercial operation data, and verified plant-level generation data.',
      layerB:
        'Company announcements, PPAs, funding rounds, government milestones, construction starts, scientific results, and fusion news.',
    },
  },
  {
    id: 'g4v',
    code: 'G4(v)',
    shortLabel: 'Kardashev',
    fullName: 'Progress Toward Kardashev Type I',
    gateType: 'Validation gate - Direct / unit conversion',
    gateAsWritten:
      'Total global power consumption >=1% of Type I (>=100 TW continuous).',
    headline:
      'Measure whether humanity has reached a civilization-scale energy footprint of 100 TW continuous average power.',
    metric:
      'Total global primary energy or total energy supply converted into average continuous power.',
    scoreRule:
      'TW continuous = annual energy supply in EJ / 31.536. Score = min(100, average continuous TW).',
    whatItProves:
      'Humanity has reached a civilization-scale energy footprint of 100 TW continuous average power.',
    currentAnchor: '~19 TW continuous',
    score: '~19',
    primaryWeeklySource:
      'OWID primary-energy-cons / EI Statistical Review',
    metricNotes: [
      'This is all energy, not electricity. Electricity is already measured in G2(c).',
      'Continuous means annual average power, not peak capacity.',
      'Use one accounting basis consistently; show other methods as sensitivity.',
      'This gate measures scale, not cleanliness. Cleanliness is handled by G3(c) and G4(c).',
      'No true weekly score source exists; high-frequency energy and commodity data are Layer B only.',
    ],
    buckets: [
      {
        title: 'Primary Measurement',
        role: 'Provides total annual energy used to compute TW continuous.',
        rows: [
          {
            source: 'Energy Institute Statistical Review',
            exactDataset:
              'Primary energy consumption / total energy by world, country, and fuel.',
            access: 'Free report, Excel tables, charting tool.',
            cadence: 'Annual',
            layerUse: 'Layer A - Score-moving',
            notes: 'Primary annual source.',
          },
          {
            source: 'Our World in Data',
            exactDataset:
              'Model-ready World primary energy series. primary-energy-cons dataset.',
            access: 'Grapher CSV/JSON endpoints; GitHub.',
            cadence: 'Tracks EI/EIA updates',
            layerUse: 'Layer A - Score-moving',
            notes: 'Best model-access layer.',
          },
          {
            source: 'IEA World Energy Balances / Energy Review',
            exactDataset:
              'Global Total Energy Supply and annual global energy demand.',
            access:
              'IEA Data Browser; free report datasets where available.',
            cadence: '2x/year / annual',
            layerUse: 'Layer A - Audit',
            notes: 'Official audit and sensitivity series.',
          },
        ],
      },
      {
        title: 'Methodology and Audit',
        role: 'Controls accounting method and cross-checks totals.',
        rows: [
          {
            source: 'Energy Institute methodology',
            exactDataset:
              'Physical energy content / primary energy method notes.',
            access: 'EI methodology pages and report.',
            cadence: 'Annual / as updated',
            layerUse: 'Layer A - Methodology',
            notes: 'Methodology control.',
          },
          {
            source: 'OWID methodology notes',
            exactDataset:
              'Primary energy processing notes and source lineage.',
            access: 'OWID metadata and articles.',
            cadence: 'Tracks dataset updates',
            layerUse: 'Layer A - Methodology',
            notes: 'Transparency layer for model pulls.',
          },
          {
            source: 'UNSD Energy Statistics / Balances',
            exactDataset: 'UN-standard total energy balances.',
            access: 'Free portal and SDMX API.',
            cadence: 'Annual, lagged',
            layerUse: 'Layer A - Methodology',
            notes: 'Official backup.',
          },
          {
            source: 'EIA International Energy Data',
            exactDataset: 'Total energy consumption by country.',
            access: 'EIA Open Data API.',
            cadence: 'Annual, lagged',
            layerUse: 'Layer A - Methodology',
            notes: 'Independent backup.',
          },
        ],
      },
      {
        title: 'Fuel and Sector Decomposition',
        role: 'Explains what is driving movement toward 100 TW.',
        rows: [
          {
            source: 'Energy Institute Statistical Review',
            exactDataset:
              'Energy by fuel: oil, gas, coal, nuclear, hydro, renewables, bioenergy, etc.',
            access: 'Excel tables and charting tool.',
            cadence: 'Annual',
            layerUse: 'Layer A - Score-moving',
            notes: 'Main decomposition layer.',
          },
          {
            source: 'IEA Global Energy Review',
            exactDataset:
              'Annual energy demand growth by source and region.',
            access: 'Free report and charts.',
            cadence: 'Annual',
            layerUse: 'Layer B - Monitoring only',
            notes: 'Current-year narrative.',
          },
          {
            source: 'IEA World Energy Balances',
            exactDataset: 'Country/source/flow breakdown.',
            access: 'IEA Data Browser.',
            cadence: 'Annual / preliminary updates',
            layerUse: 'Layer A - Score-moving',
            notes: 'Official decomposition.',
          },
          {
            source: 'OWID energy by source',
            exactDataset:
              'Global primary energy by source and region.',
            access: 'Grapher CSV/JSON.',
            cadence: 'Tracks EI/EIA',
            layerUse: 'Layer A - Score-moving',
            notes: 'Model-readable trend view.',
          },
        ],
      },
      {
        title: 'High-Frequency Monitoring',
        role: 'Tracks monthly proxies before annual energy data updates.',
        rows: [
          {
            source: 'JODI Oil and Gas',
            exactDataset:
              'Monthly oil and gas production/consumption submissions.',
            access: 'JODI database/downloads.',
            cadence: 'Monthly',
            layerUse: 'Layer B - Monitoring only',
            notes: 'Fuel-demand proxy.',
          },
          {
            source: 'EIA Monthly Energy Review',
            exactDataset:
              'U.S. total energy production, consumption, stocks, trade, prices.',
            access: 'EIA data downloads.',
            cadence: 'Monthly',
            layerUse: 'Layer B - Monitoring only',
            notes: 'Major-economy proxy.',
          },
          {
            source: 'IEA Monthly Electricity Statistics',
            exactDataset:
              'Monthly electricity production and trade.',
            access: 'IEA .Stat / CSV / SDMX.',
            cadence: 'Monthly',
            layerUse: 'Layer B - Monitoring only',
            notes: 'Electricity-side momentum.',
          },
          {
            source: 'Ember monthly electricity data',
            exactDataset:
              'Monthly electricity generation and demand for major countries.',
            access: 'Ember API/CSVs.',
            cadence: '2x/month',
            layerUse: 'Layer B - Monitoring only',
            notes: 'Power-sector proxy.',
          },
          {
            source: 'Eurostat energy statistics',
            exactDataset:
              'EU monthly and annual energy indicators.',
            access: 'Eurostat API/Data Browser.',
            cadence: 'Monthly to annual',
            layerUse: 'Layer B - Monitoring only',
            notes: 'Regional proxy.',
          },
        ],
      },
      {
        title: 'Forecast and Trajectory',
        role: 'Estimates when the world could approach 100 TW.',
        rows: [
          {
            source: 'IEA World Energy Outlook',
            exactDataset:
              'Global energy scenarios and projections.',
            access: 'Free report, data tables.',
            cadence: 'Annual',
            layerUse: 'Layer B - Scenario only',
            notes: 'Primary official scenario source.',
          },
          {
            source: 'EIA International Energy Outlook',
            exactDataset: 'Long-term global energy projections.',
            access: 'EIA report and open data.',
            cadence: 'Periodic',
            layerUse: 'Layer B - Scenario only',
            notes: 'U.S. government scenario cross-check.',
          },
          {
            source: 'Energy Institute long-run series',
            exactDataset: 'Long historical primary energy trends.',
            access: 'EI tables/charting tool.',
            cadence: 'Annual',
            layerUse: 'Layer B - Scenario only',
            notes: 'Historical trend baseline.',
          },
          {
            source: 'OWID long-run series',
            exactDataset: 'Long-run primary energy datasets.',
            access: 'Grapher CSV/JSON.',
            cadence: 'Tracks EI/EIA',
            layerUse: 'Layer B - Scenario only',
            notes: 'Model-readable trend source.',
          },
        ],
      },
      {
        title: 'News and Momentum Monitoring',
        role: 'Detects drivers of energy scale.',
        rows: [
          {
            source:
              'Reuters, FT, Bloomberg, WSJ, IEA, EIA, JODI, national energy ministries',
            exactDataset:
              'AI/data center energy demand, industrial growth, electrification, oil/gas/coal demand, policy shifts.',
            access:
              'Public web/RSS/newsletters and official releases.',
            cadence: 'Daily to weekly',
            layerUse: 'Layer B - Weekly watch only',
            notes:
              'Layer B only until annual global energy data updates.',
          },
        ],
      },
    ],
    assemblyRule: [
      'Pull annual total energy - Use Energy Institute or OWID for the latest completed-year global energy value.',
      'Confirm accounting basis - Do not mix electricity-only, final-energy, direct-method, and substitution-method series without labeling.',
      'Convert to continuous power - TW = annual energy in EJ / 31.536.',
      'Compute score - Score = min(100, TW).',
      'Audit - Compare against IEA, UNSD, and EIA where available.',
    ],
    layerMapping: {
      layerA:
        'Energy Institute Statistical Review, OWID primary energy updates, IEA World Energy Balances, UNSD, EIA, and methodology updates.',
      layerB:
        'JODI oil/gas, EIA monthly energy data, monthly electricity data, energy-demand news, AI/data center load news, and scenario updates.',
    },
  },
]

export const getGateById = (id: string | undefined) =>
  gates.find((gate) => gate.id === id)
