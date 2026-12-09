import type { DerivFeature, DerivScope } from '@reef-sites/shared-types';

export interface TemplateDefinition {
    id: string;
    version: string;
    name: string;
    description: string;
    runtimePackage: string;
    supportedTradeTypes: string[];
    supportedPages: string[];
    requiredScopes: DerivScope[];
    optionalFeatures: DerivFeature[];
    releaseStatus: 'draft' | 'approved' | 'deprecated' | 'disabled';
    /** Public demonstration only; not a source for per-tenant deployment. */
    previewUrl?: string;
}

export const TEMPLATE_REGISTRY: readonly TemplateDefinition[] = Object.freeze([
    {
        id: 'deriv-bot',
        version: '1.0.0',
        name: 'Deriv Bot',
        description: 'Production Blockly bot and Options trading runtime.',
        runtimePackage: 'trading-bot-template',
        supportedTradeTypes: ['options', 'bots'],
        supportedPages: ['home', 'bot', 'charts', 'portfolio', 'profit_table', 'statement', 'support', 'legal'],
        requiredScopes: ['trade'],
        optionalFeatures: ['public_market_data', 'account_list', 'options_trading', 'markup_statistics'],
        releaseStatus: 'approved',
    },
    {
        id: 'kiptoo-trades',
        version: 'preview',
        name: 'Kiptoo Trades',
        description: 'Preview the Dylan Trades trading site. Its runtime is not yet integrated for customer deployments.',
        runtimePackage: 'kiptoo-trades',
        supportedTradeTypes: ['options', 'bots'],
        supportedPages: [],
        requiredScopes: [],
        optionalFeatures: [],
        releaseStatus: 'draft',
        previewUrl: 'https://kiptootrades.vercel.app/',
    },
]);

export function findTemplate(id: string, version?: string): TemplateDefinition | undefined {
    return TEMPLATE_REGISTRY.find(template => template.id === id && (!version || template.version === version));
}

/** Only approved, known versions may be selected for customer deployments. */
export function canSelectTemplate(id: string, version: string): boolean {
    return version.length > 0 && findTemplate(id, version)?.releaseStatus === 'approved';
}

