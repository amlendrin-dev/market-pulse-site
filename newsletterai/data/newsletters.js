export const newsletters = [
  {
    slug: "what-to-watch-apr-7-2026",
    title: "5 Things to Watch This Week",
    subtitle: "Ceasefire talks. Jobs surge. Oil on edge.",
    date: "April 7, 2026",
    day: "Monday",
    type: "preview",
    readTime: "4 min",
    stories: [
      {
        category: "GEOPOLITICS",
        headline: "Iran Ceasefire Talks Could End the War This Week",
        body: "The U.S., Iran, and regional mediators are negotiating a 45-day ceasefire that could reopen the Strait of Hormuz and end six weeks of conflict. Markets rallied Monday on the news — S&P up 0.4%, Nasdaq up 0.5%. But Trump set a Tuesday deadline, threatening to strike Iran's power plants and bridges if the strait stays closed.",
        watch: "Tuesday's deadline. If no deal, oil spikes again and equities sell off hard.",
        sentiment: "bullish",
      },
      {
        category: "MACRO",
        headline: "March Jobs Report Crushes Expectations: 178K Added",
        body: "The economy added nearly triple the forecast. Unemployment dipped to 4.3%. Strong labor market gives the Fed less reason to cut rates this summer. February's numbers were revised lower, but the three-month average of 68K is still enough to keep pace with population growth.",
        watch: "CPI data Friday at 8:30 AM EST. A hot number kills rate cut hopes for the summer.",
        sentiment: "bullish",
      },
      {
        category: "COMMODITIES",
        headline: "Oil Holds Above $111 Despite Ceasefire Hopes",
        body: "Six weeks of Strait of Hormuz disruption keeping supply tight. WTI crude is hovering around $111/barrel. Ryanair warned 5-10% of summer flights could be canceled on fuel costs. Airlines are already cutting routes.",
        watch: "Tuesday's Iran deadline. A deal could send crude below $100 fast. No deal sends it higher.",
        sentiment: "bearish",
      },
      {
        category: "EARNINGS",
        headline: "Delta, Constellation Brands Report Tuesday",
        body: "Earnings season kicks off with DAL on Tuesday. With jet fuel above $110, airlines are under pressure. Constellation Brands reports amid shifting consumer spending. Applied Digital gives a read on AI infrastructure demand.",
        watch: "Delta's fuel cost guidance. It'll set the tone for the entire travel sector this quarter.",
        sentiment: "bearish",
      },
      {
        category: "CRYPTO",
        headline: "Bitcoin Jumps 3.8% to $69K on Risk-On Sentiment",
        body: "Ceasefire optimism pushing investors back into risk assets. Ethereum followed, up 2.1% to $2,150. The $70K level is the next key resistance for BTC.",
        watch: "If ceasefire talks collapse, BTC likely retests $65K. If a deal lands, $72-74K is in play.",
        sentiment: "bullish",
      },
    ],
    bottomLine: "This is a binary week. Either we get a ceasefire and markets rip, or talks fail and oil drags everything down. The jobs data says the economy can handle it — but CPI on Friday will tell us if inflation can too.",
  },
];

export function getNewsletter(slug) {
  return newsletters.find((n) => n.slug === slug) || null;
}

export function getAllSlugs() {
  return newsletters.map((n) => n.slug);
}
