export type GraphLayer = 'DATA' | 'INDICATOR' | 'REGIME' | 'ALPHA' | 'EXECUTION';

export interface StrategyNode {
  id: string;
  label: string;
  sub: string;
  layer: GraphLayer;
  title: string;
  problem: string;
  formula: string;
  codeRef: string;
  impact: string;
  shape?: 'rect' | 'diamond' | 'ellipse';
}

export interface StrategyEdge {
  from: string;
  to: string;
  label?: string;
}

export const LAYER_META: Record<
  GraphLayer,
  { name: string; color: string; bg: string; text: string; col: number }
> = {
  DATA: { name: 'Data Layer', color: '#06b6d4', bg: '#083344', text: '#e0f2fe', col: 0 },
  INDICATOR: { name: 'Indicators', color: '#a855f7', bg: '#311042', text: '#f3e8ff', col: 1 },
  REGIME: { name: 'Regime FSM', color: '#f59e0b', bg: '#451a03', text: '#fef3c7', col: 2 },
  ALPHA: { name: 'Alpha Logic', color: '#10b981', bg: '#022c22', text: '#ecfdf5', col: 3 },
  EXECUTION: { name: 'Execution / Risk', color: '#f43f5e', bg: '#4c0519', text: '#ffe4e6', col: 4 },
};

export const STRATEGY_NODES: StrategyNode[] = [
  // DATA (7)
  { id: 'klines', label: 'Binance K-Lines', sub: '15m / 1h OHLCV', layer: 'DATA', title: 'Binance Futures Historical & Real-Time Candlesticks', problem: 'Algorithms need consistent OHLCV history without gaps or lookahead bias.', formula: 'Candle_t = { O, H, L, C, V, ts }', codeRef: 'js/scanner.js -> fetchKlinesFromBinance()', impact: '1,000 bars across 520+ perpetual contracts.' },
  { id: 'ws', label: 'WebSocket Stream', sub: '!miniTicker@arr', layer: 'DATA', title: 'Zero-Weight Real-Time Price Stream', problem: 'Polling 520+ pairs via REST hits 429 rate limits (1200 weight/min).', formula: 'wss://fstream.binance.com (!miniTicker)', codeRef: 'js/scanner.js -> initRealtimeTickerWebsocket()', impact: '< 25ms tick-to-trade with 0 REST API weight.' },
  { id: 'funding', label: 'Funding Rates', sub: 'Long/Short Skew', layer: 'DATA', title: 'Perpetual Funding Rate & Squeeze Radar', problem: 'Excessive leverage skew creates explosive liquidation cascades.', formula: 'Funding = Clamp(Premium + Clamp(I-P, ±0.05%), ±0.75%)', codeRef: 'js/strategy.js -> evaluateMatrixConfluence()', impact: 'Flags short squeezes (< -0.03%) and long flush traps (> +0.05%).' },
  { id: 'ob', label: 'L2 Order Book', sub: 'Bid/Ask Depth', layer: 'DATA', title: 'L2 Order Book Microstructure Imbalance', problem: 'Market orders suffer severe slippage on thin altcoin books.', formula: 'Imbalance = (BidVol - AskVol) / (BidVol + AskVol)', codeRef: 'js/scanner.js -> fetchOrderBookData()', impact: 'Guides Maker Post-Only placement and realistic depth slippage.' },
  { id: 'btc', label: 'BTC / ETH Anchor', sub: 'Macro Beta', layer: 'DATA', title: 'Bitcoin Leader Beta & Trend Anchor', problem: 'Altcoin breakouts fail rapidly when BTC pulls back.', formula: 'Veto_Long = (BTC_4h < EMA_50 || BTC_24h < -2.5%)', codeRef: 'js/strategy.js -> vetoAltcoinLongs', impact: 'Vetoes false altcoin breakout longs during macro pullbacks.' },
  { id: 'nlp', label: 'News NLP Engine', sub: 'SEC 8-K & RSS', layer: 'DATA', title: 'Crypto News & SEC EDGAR Sentiment Indexer', problem: 'Technical models alone miss regulatory shocks or hacks.', formula: 'Mult = 1 + Sum(KeywordWeight * Decay(dt))', codeRef: 'js/sentiment.js / js/news.js', impact: 'Scales conviction 0.50x to 1.80x and fires circuit breakers.' },
  { id: 'fg', label: 'Fear & Greed', sub: 'Macro 0-100', layer: 'DATA', title: 'Crypto Market Fear & Greed Index', problem: 'Euphoric tops (>75) and panic bottoms (<25) invert odds.', formula: 'Index in [0, 100]', codeRef: 'js/scanner.js -> fetchFearGreedIndex()', impact: 'Dampens chasing into extremes across scanner scores.' },

  // INDICATORS (8)
  { id: 'dmi', label: 'Wilder DMI', sub: '+DI / -DI', layer: 'INDICATOR', title: 'Wilder Directional Movement System', problem: 'ADX measures strength only, not pump vs dump direction.', formula: '+DI = 100 * Smooth(+DM) / Smooth(TR)', codeRef: 'js/indicators.js -> calculateDMI()', impact: 'Resolves directionality before firing momentum signals.' },
  { id: 'adx', label: 'ADX Filter (14)', sub: 'Trend Velocity', layer: 'INDICATOR', title: 'Average Directional Index Gatekeeper', problem: 'Trend systems bleed in chop; mean-reversion blows up in trends.', formula: 'DX = 100 * |+DI - -DI| / (+DI + -DI)', codeRef: 'js/indicators.js -> calculateADX()', impact: 'Splits Trending (ADX >= 25) vs Range (ADX < 20) playbooks.' },
  { id: 'ema', label: 'EMA Ribbon', sub: 'EMA 20 / 50', layer: 'INDICATOR', title: 'Exponential Moving Average Ribbon', problem: 'Chasing green candles causes poor entries at local highs.', formula: 'EMA_t = C_t*k + EMA_{t-1}*(1-k)', codeRef: 'js/indicators.js -> calculateEMA()', impact: 'Defines dynamic value pullback and retest zones.' },
  { id: 'rsi', label: 'RSI (14)', sub: 'Momentum Osc', layer: 'INDICATOR', title: 'Relative Strength Index (Context-Aware)', problem: 'RSI < 30 in a crash is breakdown momentum, not a buy.', formula: 'RSI = 100 - 100 / (1 + AvgGain/AvgLoss)', codeRef: 'js/indicators.js -> calculateRSI()', impact: 'Pairs 45-68 in trends vs <32 / >68 in ranges.' },
  { id: 'macd', label: 'MACD (12,26,9)', sub: 'Histogram', layer: 'INDICATOR', title: 'MACD Momentum Acceleration', problem: 'Confirms acceleration vs exhaustion before committing margin.', formula: 'Hist = (EMA12 - EMA26) - EMA9(MACD)', codeRef: 'js/indicators.js -> calculateMACD()', impact: 'Filters weak pullbacks with fading momentum.' },
  { id: 'bb', label: 'Bollinger (20,2)', sub: 'BandWidth', layer: 'INDICATOR', title: 'Bollinger Bands & Squeeze Width', problem: 'Static thresholds fail when crypto volatility shifts 500%.', formula: 'BW = (Upper - Lower) / SMA20', codeRef: 'js/indicators.js -> calculateBollingerBands()', impact: 'Detects squeeze (<0.04) and breakout expansion (>0.08).' },
  { id: 'atr', label: 'ATR (14)', sub: 'Volatility Unit', layer: 'INDICATOR', title: 'Average True Range Dynamic Risk Unit', problem: 'Fixed % stops get wick-hunted on volatile altcoins.', formula: 'TR = max(H-L, |H-Cprev|, |L-Cprev|)', codeRef: 'js/indicators.js -> calculateATR()', impact: 'Scales stops dynamically: 1.8x trend / 1.2x range.' },
  { id: 'vol', label: 'Volume Surge', sub: '> 1.25x MA20', layer: 'INDICATOR', title: 'Institutional Volume Surge Filter', problem: 'Thin breakouts frequently trap traders in stop-hunts.', formula: 'Volume_t >= 1.25 * SMA(Volume, 20)', codeRef: 'Grid optimization filter', impact: 'Improves signal confirmation quality on breakouts.' },

  // REGIME FSM (5)
  { id: 'fsm', label: 'Regime FSM', sub: 'Gatekeeper', layer: 'REGIME', shape: 'diamond', title: 'Market Regime Finite State Machine', problem: 'Summing trend + mean-reversion linearly caused conflicting entries.', formula: 'ADX>=25 & +DI>-DI => BULL | -DI>+DI => BEAR | ADX<20 => RANGE', codeRef: 'js/indicators.js -> detectMarketRegime()', impact: 'Routes each symbol into one mutually exclusive playbook.' },
  { id: 's_bull', label: 'TREND BULL', sub: 'ADX>=25, +DI>-DI', layer: 'REGIME', shape: 'ellipse', title: 'Trending Bullish Regime', problem: 'Shorting overbought RSI in bull impulses gets squeezed.', formula: 'Shorts muted; longs on EMA20 pullbacks', codeRef: 'js/strategy.js -> Regime A (Bull)', impact: 'Aligns trend trades strictly with bullish structure.' },
  { id: 's_bear', label: 'TREND BEAR', sub: 'ADX>=25, -DI>+DI', layer: 'REGIME', shape: 'ellipse', title: 'Trending Bearish Regime', problem: 'Buying falling knives on RSI < 30 triggers rapid stops.', formula: 'Longs muted; shorts on overhead EMA20 retests', codeRef: 'js/strategy.js -> Regime A (Bear)', impact: 'Prevents counter-trend longs during liquidation dumps.' },
  { id: 's_mr', label: 'MEAN REVERSION', sub: 'ADX<20, BB Ext.', layer: 'REGIME', shape: 'ellipse', title: 'Sideways Range / Mean Reversion', problem: 'Breakout trades whipsaw repeatedly during chop.', formula: 'Fade Upper/Lower BB with RSI extremes; 1.2x ATR stop', codeRef: 'js/strategy.js -> Regime B', impact: 'Captures oscillating mean reversion with tight risk.' },
  { id: 's_cons', label: 'CONSOLIDATION', sub: '20<=ADX<25', layer: 'REGIME', shape: 'ellipse', title: 'Dormant Consolidation State', problem: 'Over-trading low-energy chop bleeds exchange fees.', formula: 'Scores dampened to [0, ±12]', codeRef: 'js/strategy.js -> Regime C', impact: 'Preserves capital until directional velocity expands.' },

  // ALPHA LOGIC (6)
  { id: 'a_pull', label: 'EMA20 Pullback', sub: 'Long +30 pts', layer: 'ALPHA', title: 'Trend Continuation Pullback Long Engine', problem: 'Buying extended candles reduces R:R dramatically.', formula: 'Bull && Dist(EMA20) in [-1.5%,+1.2%] && Vol>=1.25x', codeRef: 'js/strategy.js -> isBullTrend', impact: 'Targets 1:2.0 to 1:3.5 R:R liquidity retests.' },
  { id: 'a_short', label: 'EMA20 Retest', sub: 'Short -30 pts', layer: 'ALPHA', title: 'Breakdown Retest Short Engine', problem: 'Shorting flash-crash lows invites brutal short squeezes.', formula: 'Bear && Dist(EMA20) in [-1.2%,+1.5%] && RSI in [32,55]', codeRef: 'js/strategy.js -> isBearTrend', impact: 'Enters shorts on failed relief bounces under EMA20.' },
  { id: 'a_fade', label: 'BB 2.0 SD Fader', sub: 'Range ±40 pts', layer: 'ALPHA', title: 'Bollinger Extremes Mean-Reversion Fader', problem: 'Sideways ranges defeat breakout strategies.', formula: 'ADX<20 && (Price<=LowerBB && RSI<35)', codeRef: 'js/strategy.js -> Regime B', impact: 'Fades statistical band extremes back to SMA20.' },
  { id: 'a_knife', label: 'Falling Knife Veto', sub: 'Mutes RSI<30', layer: 'ALPHA', title: 'Falling Knife Veto Circuit Breaker', problem: 'Classic RSI < 30 buy rules trigger right inside crashes.', formula: 'if (Bear && RSI<30) RawTech -= 20', codeRef: 'js/strategy.js', impact: 'Flags oversold acceleration as risk, not an entry.' },
  { id: 'a_beta', label: 'BTC Beta Veto', sub: 'Dump Guard', layer: 'ALPHA', title: 'Altcoin Beta Contagion Veto', problem: 'Cross-margin BTC drops pull altcoins down simultaneously.', formula: 'if (BTC_Dump) Signal = VETO_LONG', codeRef: 'js/strategy.js', impact: 'Blocks aggressive altcoin longs during BTC flushes.' },
  { id: 'scorer', label: 'Conviction Scorer', sub: '-100 to +100', layer: 'ALPHA', title: 'Unified Multi-Factor Conviction Scorer', problem: 'Need one normalized ranking across 520+ contracts.', formula: 'Total = Tech + PA + (News*Mult) + Matrix + Beta', codeRef: 'js/strategy.js -> evaluateStrategyDecision()', impact: 'Drives scanner ranking, risk sizing, and Gemini audit.' },

  // EXECUTION & RISK (6)
  { id: 'rl', label: 'RL Risk Governor', sub: 'Adaptive Sizing', layer: 'EXECUTION', shape: 'diamond', title: 'Differential-Sharpe RL Risk Governor', problem: 'Static risk % fails to throttle down in hostile chop.', formula: 'Risk% in [0.8%, 2.8%], SL in [1.2, 2.4]*ATR', codeRef: 'js/rl_risk.js -> evaluateOptimalRisk()', impact: 'Adapts stop buffers and exposure from closed trade memory.' },
  { id: 'maker', label: 'Maker Router', sub: '0% Post-Only', layer: 'EXECUTION', title: 'Maker Post-Only Limit Order Router', problem: 'Taker fees (0.10% round-trip) compound heavily at 20x.', formula: 'BuyLimit = min(Price, max(EMA20, Price*0.998))', codeRef: 'js/execution.js / js/strategy.js', impact: 'Avoids taker fee drag on entry queues.' },
  { id: 'sl', label: 'ATR Stop Loss', sub: '1.8x / 1.2x ATR', layer: 'EXECUTION', title: 'Regime-Conditioned Volatility Stop', problem: 'Fixed stops lose to normal noise wicks.', formula: 'Trend: Entry ± 1.8*ATR | Range: Entry ± 1.2*ATR', codeRef: 'js/strategy.js', impact: 'Keeps stop distance proportional to realized volatility.' },
  { id: 'tp', label: 'Tiered TP Scaler', sub: '2.0 / 3.5 / 5.0x', layer: 'EXECUTION', title: 'Asymmetric Multi-Tier Take-Profit', problem: 'Exiting 100% too early truncates trend runners.', formula: 'TP1 50% @2ATR · TP2 30% @3.5ATR · TP3 20% @5ATR', codeRef: 'js/strategy.js', impact: 'Secures realized base gains while leaving upside runners.' },
  { id: 'lev', label: 'Leverage Guard', sub: '20x / 10x Meme', layer: 'EXECUTION', title: 'Volatility-Inverted Leverage Cap', problem: '20x on meme coins risks sudden liquidation spikes.', formula: 'Lev = isMeme ? 10x : 20x', codeRef: 'js/strategy.js', impact: 'Caps tail-risk on high-beta meme perpetuals.' },
  { id: 'paper', label: 'Paper & Tracker', sub: 'Live MTM PnL', layer: 'EXECUTION', title: 'Forward Paper Engine & Position Ledger', problem: 'Strategies must be validated live with zero capital risk.', formula: 'PnL = Units * (Mark - Entry) * Dir', codeRef: 'js/paper.js -> monitorActivePositions()', impact: 'Streams real ticks into live PnL & Supabase logs.' },
];

export const STRATEGY_EDGES: StrategyEdge[] = [
  { from: 'klines', to: 'dmi' }, { from: 'klines', to: 'ema' }, { from: 'klines', to: 'rsi' },
  { from: 'klines', to: 'macd' }, { from: 'klines', to: 'bb' }, { from: 'klines', to: 'atr' }, { from: 'klines', to: 'vol' },
  { from: 'dmi', to: 'adx' },
  { from: 'dmi', to: 'fsm' }, { from: 'adx', to: 'fsm' }, { from: 'bb', to: 'fsm' }, { from: 'ema', to: 'fsm' },
  { from: 'fsm', to: 's_bull' }, { from: 'fsm', to: 's_bear' }, { from: 'fsm', to: 's_mr' }, { from: 'fsm', to: 's_cons' },
  { from: 's_bull', to: 'a_pull' }, { from: 'ema', to: 'a_pull' }, { from: 'rsi', to: 'a_pull' }, { from: 'vol', to: 'a_pull' },
  { from: 's_bear', to: 'a_short' }, { from: 'ema', to: 'a_short' }, { from: 'rsi', to: 'a_short' }, { from: 'macd', to: 'a_short' },
  { from: 's_bear', to: 'a_knife' }, { from: 'rsi', to: 'a_knife' },
  { from: 's_mr', to: 'a_fade' }, { from: 'bb', to: 'a_fade' }, { from: 'rsi', to: 'a_fade' },
  { from: 'btc', to: 'a_beta' },
  { from: 'nlp', to: 'scorer' }, { from: 'fg', to: 'scorer' }, { from: 'funding', to: 'scorer' },
  { from: 'a_pull', to: 'scorer' }, { from: 'a_short', to: 'scorer' }, { from: 'a_fade', to: 'scorer' },
  { from: 'a_knife', to: 'scorer' }, { from: 'a_beta', to: 'scorer' }, { from: 's_cons', to: 'scorer' },
  { from: 'scorer', to: 'maker' }, { from: 'ob', to: 'maker' }, { from: 'ema', to: 'maker' },
  { from: 'scorer', to: 'rl' }, { from: 'atr', to: 'rl' },
  { from: 'rl', to: 'sl' }, { from: 'rl', to: 'tp' }, { from: 'rl', to: 'lev' }, { from: 'rl', to: 'paper' },
  { from: 'atr', to: 'sl' }, { from: 's_bull', to: 'sl' }, { from: 's_mr', to: 'sl' },
  { from: 'atr', to: 'tp' }, { from: 'scorer', to: 'tp' }, { from: 'scorer', to: 'lev' },
  { from: 'maker', to: 'paper' }, { from: 'sl', to: 'paper' }, { from: 'tp', to: 'paper' }, { from: 'lev', to: 'paper' },
  { from: 'ws', to: 'paper' },
];
