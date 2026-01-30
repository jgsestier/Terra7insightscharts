import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LabelList } from 'recharts';

const COLORS = {
  primary: '#1a1a2e',
  secondary: '#0f3460',
  green: '#2d6a4f',
  gray: '#6c757d',
  orange: '#e85d04'
};

// Chart 1: Key metrics
const usageData = [
  { name: 'Utilisation quotidienne ou fréquente', value: 42, label: '42%' },
  { name: 'Croient que l\'IA améliore la productivité', value: 83, label: '83%' },
  { name: 'Veulent participer à un projet pilote', value: 94, label: '94%' },
  { name: 'Demandent une formation IA', value: 84, label: '84%' },
];

// Chart 2: AI Tools
const toolsData = [
  { name: 'ChatGPT', value: 78, percent: 59 },
  { name: 'Microsoft Copilot', value: 25, percent: 19 },
  { name: 'Google Gemini/Bard', value: 21, percent: 16 },
  { name: 'Outils métier', value: 9, percent: 7 },
];

// Chart 3: Concerns
const concernsData = [
  { name: 'Confidentialité des données', value: 55, percent: 64 },
  { name: 'Précision / Hallucinations', value: 48, percent: 56 },
  { name: 'Manque de formation', value: 37, percent: 43 },
  { name: 'Impact sur l\'emploi', value: 16, percent: 19 },
];

// Chart 4: Maturity by subsidiary - ENRICHED
const maturityData = [
  { name: 'Novaterra', respondents: 43, maturity: 85, status: 'Avancé', opportunities: 'GIS automation, Permits Copilot, ROI modeling' },
  { name: 'Grays', respondents: 26, maturity: 80, status: 'Avancé', opportunities: 'Sales analytics, Inventory, Non-conformités' },
  { name: 'Terra Finance', respondents: 6, maturity: 75, status: 'Intermédiaire+', opportunities: 'Screening sanctions, Détection anomalies' },
  { name: 'Aventure du Sucre', respondents: 10, maturity: 70, status: 'Intermédiaire', opportunities: 'Factures Oracle, Traductions visiteurs' },
  { name: 'Corporate', respondents: 12, maturity: 65, status: 'Intermédiaire', opportunities: 'Legal Copilot, Sustainability reporting' },
  { name: 'Agriterra', respondents: 25, maturity: 55, status: 'Hétérogène', opportunities: 'Agriculture précision, Maintenance prédictive' },
  { name: 'Terragen', respondents: 4, maturity: 40, status: 'En développement', opportunities: 'Dashboards énergie, Reporting production' },
];

// Chart 6: Training priorities
const trainingData = [
  { name: 'Data & Analytics', value: 57 },
  { name: 'Cas d\'usage par département', value: 52 },
  { name: 'Automatisation & workflows', value: 50 },
  { name: 'Notions de base', value: 35 },
  { name: 'Prompting avancé', value: 30 },
  { name: 'Sécurité & Gouvernance IA', value: 28 },
];

// Chart 7: AI Champions by department - ENRICHED
const championsData = [
  { name: 'Marketing & Communication', score: 95, usage: 'Contenus, posts sociaux, traductions, campagnes', example: 'Usage quotidien ChatGPT pour rédaction' },
  { name: 'Finance & Comptabilité', score: 88, usage: 'Reporting, analyses Excel, KPIs, prévisions', example: 'Formules complexes, synthèse de données' },
  { name: 'IT', score: 85, usage: 'Troubleshooting, logs, diagnostics, code', example: 'Résolution incidents, automatisations' },
  { name: 'RH', score: 80, usage: 'Screening CV, lettres, analyses effectifs', example: 'Pré-sélection candidats, rapports RH' },
  { name: 'Legal & Compliance', score: 75, usage: 'Recherche juridique, synthèse contrats', example: 'Veille réglementaire, conformité' },
  { name: 'Project Development', score: 70, usage: 'Benchmarks, faisabilités, specs', example: 'Études de marché, analyses concurrentielles' },
];

const PIE_COLORS = ['#1a1a2e', '#0f3460', '#16213e', '#4a5568'];
const CONCERN_COLORS = ['#dc2626', '#ea580c', '#f59e0b', '#84cc16'];

export default function TerraCharts() {
  const [activeChart, setActiveChart] = useState(1);

  const renderChart1 = () => (
    <div className="w-full h-full flex flex-col">
      <h2 className="text-lg font-bold text-center mb-1 text-gray-800">1. Une base solide d'utilisateurs prêts à accélérer</h2>
      <p className="text-xs text-center text-gray-500 mb-3">Base: 86 répondants</p>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={usageData} layout="vertical" margin={{ top: 10, right: 60, left: 10, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
          <XAxis type="number" domain={[0, 100]} tickFormatter={(v) => `${v}%`} fontSize={11} />
          <YAxis type="category" dataKey="name" width={240} tick={{ fontSize: 10 }} />
          <Tooltip formatter={(value) => [`${value}%`, 'Pourcentage']} />
          <Bar dataKey="value" radius={[0, 4, 4, 0]}>
            {usageData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={index === 2 ? COLORS.green : COLORS.secondary} />
            ))}
            <LabelList dataKey="label" position="right" style={{ fill: '#1a1a2e', fontWeight: 'bold', fontSize: 12 }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-2 mx-auto bg-green-50 border border-green-200 rounded-lg p-2 max-w-md">
        <p className="text-xs text-green-800 text-center">✅ L'adhésion est massive — 94% veulent participer à un pilote</p>
      </div>
    </div>
  );

  const renderChart2 = () => (
    <div className="w-full h-full flex flex-col">
      <h2 className="text-lg font-bold text-center mb-1 text-gray-800">2. ChatGPT domine, écosystème fragmenté</h2>
      <p className="text-xs text-center text-gray-500 mb-2">133 mentions totales</p>
      <div className="flex flex-row items-center justify-center flex-1">
        <ResponsiveContainer width="55%" height={220}>
          <PieChart>
            <Pie
              data={toolsData}
              cx="50%"
              cy="50%"
              innerRadius={45}
              outerRadius={85}
              paddingAngle={2}
              dataKey="value"
              label={({ percent }) => `${percent}%`}
              labelLine={true}
            >
              {toolsData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={PIE_COLORS[index]} />
              ))}
            </Pie>
            <Tooltip formatter={(value, name, props) => [`${value} mentions`, props.payload.name]} />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex flex-col gap-2 ml-2">
          {toolsData.map((item, index) => (
            <div key={item.name} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: PIE_COLORS[index] }}></div>
              <span className="text-xs">{item.name}</span>
              <span className="text-xs font-bold ml-1">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 mx-auto bg-amber-50 border border-amber-200 rounded-lg p-2 max-w-sm">
        <p className="text-xs text-amber-800 text-center">⚠️ Shadow AI en cours — Besoin de standardisation groupe</p>
      </div>
    </div>
  );

  const renderChart3 = () => (
    <div className="w-full h-full flex flex-col">
      <h2 className="text-lg font-bold text-center mb-1 text-gray-800">3. Des inquiétudes légitimes à adresser</h2>
      <p className="text-xs text-center text-gray-500 mb-3">% des 86 répondants</p>
      <ResponsiveContainer width="100%" height={230}>
        <BarChart data={concernsData} layout="vertical" margin={{ top: 10, right: 60, left: 10, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
          <XAxis type="number" domain={[0, 70]} tickFormatter={(v) => `${v}%`} fontSize={11} />
          <YAxis type="category" dataKey="name" width={180} tick={{ fontSize: 10 }} />
          <Tooltip formatter={(value, name, props) => [`${props.payload.value} mentions (${value}%)`, '']} />
          <Bar dataKey="percent" radius={[0, 4, 4, 0]}>
            {concernsData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={CONCERN_COLORS[index]} />
            ))}
            <LabelList dataKey="percent" position="right" formatter={(v) => `${v}%`} style={{ fill: '#1a1a2e', fontWeight: 'bold', fontSize: 12 }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-2 mx-auto bg-red-50 border border-red-200 rounded-lg p-2 max-w-md">
        <p className="text-xs text-red-800 text-center">🔒 Confidentialité N°1 (64%) — Finance, RH, Legal très sensibles</p>
      </div>
    </div>
  );

  // CHART 4 - ENRICHED VERSION
  const renderChart4 = () => (
    <div className="w-full h-full flex flex-col overflow-auto">
      <h2 className="text-lg font-bold text-center mb-1 text-gray-800">4. Maturité hétérogène entre filiales</h2>
      <p className="text-xs text-center text-gray-500 mb-2">Score basé sur : usage quotidien, diversité d'outils, cas d'usage avancés</p>
      
      <div className="overflow-x-auto">
        <table className="w-full text-xs border-collapse">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th className="p-2 text-left rounded-tl-lg">Filiale</th>
              <th className="p-2 text-center">Rép.</th>
              <th className="p-2 text-center">Maturité</th>
              <th className="p-2 text-left">Statut</th>
              <th className="p-2 text-left rounded-tr-lg">Opportunités IA prioritaires</th>
            </tr>
          </thead>
          <tbody>
            {maturityData.map((item, index) => (
              <tr key={item.name} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                <td className="p-2 font-semibold">{item.name}</td>
                <td className="p-2 text-center text-gray-600">{item.respondents}</td>
                <td className="p-2">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-3 max-w-16">
                      <div 
                        className="h-3 rounded-full" 
                        style={{ 
                          width: `${item.maturity}%`,
                          backgroundColor: item.maturity >= 75 ? '#2d6a4f' : item.maturity >= 60 ? '#0f3460' : '#e85d04'
                        }}
                      ></div>
                    </div>
                    <span className="font-bold text-gray-700">{item.maturity}%</span>
                  </div>
                </td>
                <td className="p-2">
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                    item.status === 'Avancé' ? 'bg-green-100 text-green-800' :
                    item.status === 'Hétérogène' ? 'bg-orange-100 text-orange-800' :
                    item.status === 'En développement' ? 'bg-red-100 text-red-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="p-2 text-gray-600">{item.opportunities}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="bg-green-50 border border-green-200 rounded-lg p-2">
          <p className="text-xs font-bold text-green-800">🚀 Leaders (Novaterra, Grays)</p>
          <p className="text-xs text-green-700">Usage quotidien généralisé, prêts pour des projets avancés. Candidats idéaux pour les pilotes Phase 2.</p>
        </div>
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-2">
          <p className="text-xs font-bold text-orange-800">⚠️ À accompagner (Agriterra, Terragen)</p>
          <p className="text-xs text-orange-700">Maturité faible ou hétérogène. Besoin de formation de base avant projets complexes.</p>
        </div>
      </div>
    </div>
  );

  // CHART 5 - ENRICHED VERSION
  const renderChart5 = () => (
    <div className="w-full h-full flex flex-col overflow-auto">
      <h2 className="text-lg font-bold text-center mb-1 text-gray-800">5. Cas d'usage convergents dans tout le groupe</h2>
      <p className="text-xs text-center text-gray-500 mb-2">Besoins exprimés de façon unanime vs opportunités stratégiques par cluster</p>
      
      <div className="grid grid-cols-2 gap-3 flex-1">
        {/* Quick Wins */}
        <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
          <h3 className="text-sm font-bold text-blue-800 mb-2 flex items-center gap-1">
            🚀 Quick Wins <span className="text-xs font-normal">(Transversaux - toutes filiales)</span>
          </h3>
          <p className="text-xs text-blue-600 mb-2 italic">Déployables rapidement, ROI immédiat, faible risque</p>
          <div className="space-y-2">
            <div className="bg-white rounded p-2">
              <p className="text-xs font-semibold">1. Reporting & Dashboards automatisés</p>
              <p className="text-xs text-gray-500">KPIs, Power BI, tableaux de suivi — cité par 100% des filiales</p>
            </div>
            <div className="bg-white rounded p-2">
              <p className="text-xs font-semibold">2. Rédaction & Traduction</p>
              <p className="text-xs text-gray-500">Emails, PV, rapports, communiqués — usage actuel le plus fréquent</p>
            </div>
            <div className="bg-white rounded p-2">
              <p className="text-xs font-semibold">3. Réconciliation de données</p>
              <p className="text-xs text-gray-500">PO-factures, inventaires, comptabilité</p>
            </div>
            <div className="bg-white rounded p-2">
              <p className="text-xs font-semibold">4. Synthèse documentaire</p>
              <p className="text-xs text-gray-500">Contrats, audits, réglementations, BOQ</p>
            </div>
          </div>
        </div>

        {/* Game Changers */}
        <div className="bg-purple-50 rounded-lg p-3 border border-purple-200">
          <h3 className="text-sm font-bold text-purple-800 mb-2 flex items-center gap-1">
            🎯 Game Changers <span className="text-xs font-normal">(Par cluster)</span>
          </h3>
          <p className="text-xs text-purple-600 mb-2 italic">Impact transformationnel, nécessite cadrage Phase 2</p>
          <div className="space-y-2">
            <div className="bg-white rounded p-2">
              <p className="text-xs font-semibold">Property (Novaterra)</p>
              <p className="text-xs text-gray-500">GIS automation, Permits Copilot, ROI modeling, plan-checking IA</p>
            </div>
            <div className="bg-white rounded p-2">
              <p className="text-xs font-semibold">Brands (Grays)</p>
              <p className="text-xs text-gray-500">Predictive sales, segmentation client, inventory management</p>
            </div>
            <div className="bg-white rounded p-2">
              <p className="text-xs font-semibold">Cane (Agriterra)</p>
              <p className="text-xs text-gray-500">Agriculture de précision (rendement, fertilisation, irrigation)</p>
            </div>
            <div className="bg-white rounded p-2">
              <p className="text-xs font-semibold">Finance (Terra Finance)</p>
              <p className="text-xs text-gray-500">Screening sanctions en masse, détection anomalies, audit automation</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );

  const renderChart6 = () => (
    <div className="w-full h-full flex flex-col">
      <h2 className="text-lg font-bold text-center mb-1 text-gray-800">6. Besoin massif de formation structurée</h2>
      <p className="text-xs text-center text-gray-500 mb-3">Nombre de mentions par type de formation</p>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={trainingData} layout="vertical" margin={{ top: 10, right: 50, left: 10, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
          <XAxis type="number" domain={[0, 65]} fontSize={11} />
          <YAxis type="category" dataKey="name" width={200} tick={{ fontSize: 10 }} />
          <Tooltip formatter={(value) => [`${value} mentions`, '']} />
          <Bar dataKey="value" radius={[0, 4, 4, 0]}>
            {trainingData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={index < 3 ? COLORS.secondary : COLORS.gray} />
            ))}
            <LabelList dataKey="value" position="right" style={{ fill: '#1a1a2e', fontWeight: 'bold', fontSize: 12 }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-1 mx-auto bg-blue-50 border border-blue-200 rounded-lg p-2 max-w-sm">
        <p className="text-xs text-blue-800 text-center">📊 Top 3 : Data, Cas d'usage métier, Automatisation</p>
      </div>
    </div>
  );

  // CHART 7 - ENRICHED VERSION
  const renderChart7 = () => (
    <div className="w-full h-full flex flex-col overflow-auto">
      <h2 className="text-lg font-bold text-center mb-1 text-gray-800">7. AI Champions déjà identifiables</h2>
      <p className="text-xs text-center text-gray-500 mb-2">Départements avec le plus de power users (usage quotidien + cas avancés)</p>
      
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-xs border-collapse">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th className="p-2 text-left rounded-tl-lg">Département</th>
              <th className="p-2 text-center w-20">Score</th>
              <th className="p-2 text-left">Ce qu'ils font déjà avec l'IA</th>
              <th className="p-2 text-left rounded-tr-lg">Exemple concret</th>
            </tr>
          </thead>
          <tbody>
            {championsData.map((item, index) => (
              <tr key={item.name} className={index < 2 ? 'bg-green-50' : index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                <td className="p-2 font-semibold flex items-center gap-1">
                  {index < 2 && <span>🏆</span>}
                  {item.name}
                </td>
                <td className="p-2">
                  <div className="flex items-center justify-center">
                    <div className="w-12 bg-gray-200 rounded-full h-2 mr-1">
                      <div 
                        className="h-2 rounded-full" 
                        style={{ 
                          width: `${item.score}%`,
                          backgroundColor: index < 2 ? '#2d6a4f' : '#0f3460'
                        }}
                      ></div>
                    </div>
                    <span className="font-bold text-gray-700">{item.score}</span>
                  </div>
                </td>
                <td className="p-2 text-gray-600">{item.usage}</td>
                <td className="p-2 text-gray-500 italic">{item.example}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="bg-green-50 border border-green-200 rounded-lg p-2">
          <p className="text-xs font-bold text-green-800">🏆 Pourquoi Marketing & Finance en tête ?</p>
          <p className="text-xs text-green-700">Usage quotidien documenté, diversité de cas d'usage, autonomie déjà acquise sur ChatGPT. Ils sont les ambassadeurs naturels.</p>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-2">
          <p className="text-xs font-bold text-blue-800">📋 Comment les mobiliser ?</p>
          <p className="text-xs text-blue-700">1) Identifier 2-3 champions par filiale. 2) Les intégrer aux pilotes Phase 2. 3) Les former au prompting avancé pour qu'ils forment leurs pairs.</p>
        </div>
      </div>
    </div>
  );

  const charts = [
    { id: 1, title: '1. Usage', render: renderChart1 },
    { id: 2, title: '2. Outils', render: renderChart2 },
    { id: 3, title: '3. Inquiétudes', render: renderChart3 },
    { id: 4, title: '4. Maturité', render: renderChart4 },
    { id: 5, title: '5. Cas d\'usage', render: renderChart5 },
    { id: 6, title: '6. Formation', render: renderChart6 },
    { id: 7, title: '7. Champions', render: renderChart7 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-3">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-3">
          <h1 className="text-xl font-bold text-gray-800">Groupe Terra - 7 Grands Enseignements</h1>
          <p className="text-xs text-gray-500">AI Opportunity Discovery Lab | 145 répondants | 7 filiales</p>
        </div>
        
        <div className="flex justify-center gap-1 mb-3 flex-wrap">
          {charts.map((chart) => (
            <button
              key={chart.id}
              onClick={() => setActiveChart(chart.id)}
              className={`px-2 py-1 rounded-lg text-xs font-medium transition-all ${
                activeChart === chart.id
                  ? 'bg-gray-800 text-white'
                  : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-100'
              }`}
            >
              {chart.title}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-4 min-h-96">
          {charts.find(c => c.id === activeChart)?.render()}
        </div>
        
        <p className="text-center text-xs text-gray-400 mt-2">
          Source: AI Readiness Survey (86 rép.) + AI Opportunities Survey (59 rép.) | Eqxia
        </p>
      </div>
    </div>
  );
}
