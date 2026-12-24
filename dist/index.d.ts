export type ThemeName = 'light' | 'charcoal' | 'midnight' | 'forest';
export interface Colors {
	accent?: string;
	accentInk?: string;
	canvas?: string;
	surface?: string;
	ink?: string;
	copy?: string;
	muted?: string;
	rule?: string;
	success?: string;
	successTint?: string;
	submitInk?: string;
	skeletonGlow?: string;
}
/** How a Policy step is shown. */
export type Experience = 'form' | 'guided_assessment' | 'determination' | 'checklist';
export type AppearancePreset = 'soft' | 'capsule' | 'rigid' | 'underline';
export type Attribution = 'full' | 'compact' | 'hidden';
export interface Appearance {
	preset?: AppearancePreset;
	shape?: 'soft' | 'capsule' | 'rigid';
	fields?: 'outlined' | 'underline';
	shell?: 'card' | 'flat';
	density?: 'comfortable' | 'compact';
}
export interface Branding {
	/** Safe HTTPS image URL. Falls back to the publisher's ProseID organization logo. */
	logoUrl?: string;
	logoAlt?: string;
	/** Loading/test preference. A live journey's saved attribution, as its plan allows, is authoritative. */
	proseid?: Attribution;
}

/**
 * Where one Policy step comes from and where its answers go. ProseID's hosted journey page, the
 * embedded journey and the test Policy each supply one; the renderer is the same.
 */
export interface StepTransport {
	manifest(signal?: AbortSignal): Promise<StepManifest>;
	validate(nodeId: string, responses: Record<string, unknown>, effectiveAt: string, language: string, signal?: AbortSignal): Promise<ValidationResult>;
	complete(nodeId: string, recordId: string, responses: Record<string, unknown>, effectiveAt: string, signature?: unknown, language?: string, signal?: AbortSignal): Promise<CompletionResult>;
	emailReceipt?(nodeId: string, recordId: string, email: string, signal?: AbortSignal): Promise<unknown>;
	setAttribution?(value: Attribution): void;
}

export interface ValidationResult {
	ok?: boolean;
	valid: boolean;
	status: string;
	definitions: Record<string, Record<string, unknown>>;
	issues: Array<Record<string, unknown>>;
}

/** Options shared by every mount. */
export interface DisplayOptions {
	apiBase?: string;
	/** Curated loading/test fallback. A live journey's saved theme is authoritative. */
	theme?: ThemeName;
	/** Optional palette overrides. Only exact six-digit hex values such as #1a2b3c are accepted. */
	colors?: Colors;
	appearance?: AppearancePreset | Appearance;
	branding?: Branding;
	/** CSP nonce applied to the SDK's Shadow DOM style fallback. */
	nonce?: string;
	validateDelay?: number;
	/** Force a language. Otherwise the respondent's choice, then the Policy's own language. */
	locale?: 'en' | 'sv' | string;
	messages?: Record<string, unknown>;
	submitLabel?: string;
	/** Bring the completion into view and, after the respondent's own submit, focus its heading. Defaults to true. */
	autoFocusCompletion?: boolean;
	/** Show the answer-progress rails. Defaults to true. */
	showProgress?: boolean;
}

export interface StepEvents {
	onReady?: (detail: { manifest: StepManifest }) => void;
	onChange?: (detail: { name: string; value: unknown; values: Record<string, unknown> }) => void;
	onValidation?: (detail: { valid: boolean; status: string; issues: unknown[] }) => void;
	onSubmit?: (detail: { values: Record<string, unknown> }) => void;
	onSigning?: (detail: { mode: string; signature?: unknown }) => void;
	/** The step was completed: one Record. */
	onComplete?: (result: CompletionResult) => void;
	onReceipt?: (result: ReceiptResult) => void;
	/** Continue was pressed on the saved screen of a step inside a journey (see `CompletionResult.handoff`). */
	onContinue?: (detail: { nodeId: string; recordId: string }) => void;
	onLanguage?: (detail: { language: 'en' | 'sv' }) => void;
	onError?: (error: ProseIDError) => void;
}

export interface StepOptions extends DisplayOptions, StepEvents {
	transport: StepTransport;
	/** Stable Record identifier supplied by a trusted host. */
	recordId?: string;
	/** Respondent-safe values restored by the host, for example answers carried from earlier steps. */
	initialValues?: Record<string, unknown> | null;
	/** A completed step restored by the host. It is shown without completing again. */
	initialCompletion?: CompletionResult | null;
}

export interface TestOptions extends DisplayOptions, StepEvents {
	/** Browser-safe `proseid_pk_…` key of your organization. */
	apiKey: string;
}

export interface JourneyRecord { nodeId: string; recordId: string; title: string }

/** Who is filling in the journey, as given on its contact details step. */
export interface JourneyContact { name?: string; email?: string; phone?: string; company?: string; website?: string }

export interface JourneyOptions extends DisplayOptions {
	/** The journey's ID, as shown in the ProseID workspace. */
	journey: string;
	/** Browser-safe `proseid_pk_…` key of the organization that owns the journey. */
	apiKey: string;
	/** Start a run on mount instead of showing the start card. Every start creates a run. Defaults to false. */
	autoStart?: boolean;
	/** Keep the run in this website's localStorage and offer to continue it. Defaults to true. */
	resume?: boolean;
	onReady?: (detail: { journey: JourneySummary }) => void;
	onStart?: (detail: { runId: string; resumed: boolean }) => void;
	onStep?: (detail: { type: 'question' | 'contact' | 'policy' | 'message' | 'link' | 'finish'; nodeId: string | null; title: string }) => void;
	onChange?: (detail: { nodeId: string; name: string; value: unknown; values: Record<string, unknown> }) => void;
	onValidation?: (detail: { nodeId: string; valid: boolean; status: string; issues: unknown[] }) => void;
	/** A Policy step was completed: one Record. */
	onRecord?: (detail: { nodeId: string; recordId: string; result: RecordedResult }) => void;
	/** The journey reached its end. */
	onComplete?: (detail: { runId: string; records: JourneyRecord[] }) => void;
	/** The respondent had one email sent with the run's Records (`sent` of them), from the finish or an earlier step. */
	onEmail?: (detail: { email: string; sent: number; finished: boolean }) => void;
	onLanguage?: (detail: { language: 'en' | 'sv' }) => void;
	onError?: (error: ProseIDError) => void;
}

export interface JourneySummary {
	id: string;
	status: 'live' | 'paused';
	title: string;
	description: string;
	policies: number;
	questions: number;
	language: 'en' | 'sv';
	/** `profileUrl` is the publisher's public ProseID page; without one the name is plain text. */
	publisher: { slug: string; name: string; logo: string | null; profileUrl?: string | null };
	presentation: { theme?: ThemeName; appearance?: Appearance; colors?: Colors; attribution: Attribution };
}

export interface StepManifest {
	apiVersion: string;
	/** The journey this step belongs to; null for the test Policy and the editor preview. */
	journey: { id: string; version: number | null; title: string } | null;
	step: {
		nodeId: string;
		experience: Experience;
		title: string;
		description: string;
		schemaId: string;
		schemaVersion: string;
		effectiveAt: string;
		temporalContext?: { effective_at: string; logic_version: string | null; valid_range: [string | null, string | null] | null } | null;
		completionBinding?: string;
		language?: 'en' | 'sv';
		/** Inside a journey: a path from this step leads to another step, so its button says Continue. */
		continues?: boolean;
	};
	/** `profileUrl` is the publisher's public ProseID page; without one the name is plain text. */
	publisher: { slug: string; name: string; logo: string | null; profileUrl?: string | null };
	author?: { username: string; verified: boolean; profileUrl?: string | null } | null;
	schema: {
		title?: string;
		description?: string;
		metadata?: {
			title?: string;
			description?: string;
			language?: 'en' | 'sv';
			jurisdictions?: string[];
			legal_references?: Array<{ instrument?: string; provision?: string; source_url?: string }>;
		};
		definitions: Record<string, Record<string, unknown>>;
	};
	branding: { proseid: { name: string; logo: string; url: string } };
	presentation: { theme?: ThemeName; colors?: Colors; appearance?: Appearance; attribution: Attribution; testMode?: boolean };
	capabilities: {
		validation: 'remote';
		auditRecord: boolean;
		receiptEmail: boolean;
		testMode?: boolean;
		signing: { requested: boolean; available: boolean; mode: 'none' | 'basic' };
	};
}

export interface ReceiptResult {
	status: 'sent' | 'error';
	recordId: string;
	email: string;
	error?: Error;
}

export interface RecordedOutcome {
	fieldId: string;
	label: string;
	type: string;
	value: unknown;
	message?: string;
}

export interface RecordedResult {
	status: string;
	outcomes: RecordedOutcome[];
	notices: Array<{ kind: string; severity: string; message: string }>;
}

export interface CompletionResult {
	ok: true;
	status: 'completed';
	recordId: string;
	effectiveAt: string;
	logicVersion: string | null;
	temporalRange: [string | null, string | null] | null;
	duplicate: boolean;
	delivered: { email: boolean; webhook?: boolean };
	/** Authoritative calculated output returned by the server after the Record is created. */
	result: RecordedResult;
	test?: boolean;
	/**
	 * Set by a journey's transport: the step ends on a short saved screen instead of the completion
	 * view, and never offers the per-Record email. `next` names the step that follows (null when the
	 * run finished here); `because` is the outcome that chose the path, if one did.
	 */
	handoff?: { next: { title: string } | null; because: { label: string; value: string } | null };
}

export declare class ProseIDError extends Error { code: string; status: number; details: Record<string, unknown>; }
export declare class ProseIDStep {
	readonly ready: Promise<ProseIDStep>;
	readonly valid: boolean;
	readonly manifest: StepManifest;
	validate(): Promise<unknown>;
	/** Put keyboard focus on the current screen's heading, for a host that moved the respondent here. */
	focus(): void;
	destroy(): void;
}
export declare class ProseIDJourney {
	/** Resolves once the start card, the resumed run or a failure screen is showing. */
	readonly ready: Promise<ProseIDJourney>;
	readonly summary: JourneySummary | null;
	start(): Promise<void>;
	resume(): Promise<void>;
	destroy(): void;
}
export declare const VERSION: string;
export declare const THEME_NAMES: readonly ThemeName[];
export declare const COLOR_TOKEN_NAMES: readonly (keyof Colors)[];
export declare function mountJourney(target: string | Element, options: JourneyOptions): ProseIDJourney;
export declare function mountStep(target: string | Element, options: StepOptions): ProseIDStep;
export declare function mountTest(target: string | Element, options: TestOptions): ProseIDStep;
export declare function mountAll(defaults?: Partial<JourneyOptions>): ProseIDJourney[];
