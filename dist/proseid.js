// src/i18n/en.js
var en = {
  languageLabel: "Language",
  english: "English",
  swedish: "Swedish",
  verifiedBy: "Verified by",
  registryPage: (publisher) => `${publisher}, in the ProseID Registry`,
  select: "Select\u2026",
  schemaDetails: "Policy details",
  jurisdictions: "Applies in",
  legalReferences: "Legal references",
  legalReference: "Legal reference",
  appliesOn: (date) => `Assessment date: ${date}`,
  interpretation: (version) => `Interpretation ${version}`,
  moreInformation: (label) => `More information about ${label}`,
  answerProgress: "Answer progress",
  answersGiven: (answered, total) => `${answered} of ${total}`,
  answersNeeded: (count) => `${count} ${count === 1 ? "answer" : "answers"} needed`,
  answersNeedAttention: (count) => `${count} ${count === 1 ? "answer needs" : "answers need"} attention`,
  checkingAnswers: "Checking answers\u2026",
  checkingAnswersHelp: "The current answers are being verified",
  readyToComplete: "Ready to complete",
  goToFirstUnfinished: "Go to the first unfinished answer",
  goToFirstAttention: "Go to the first answer that needs attention",
  answersChecked: "All current answers passed validation",
  openAnswerNavigator: "Open answer status",
  closeAnswerNavigator: "Close answer status",
  requiredLabel: "Required",
  idle: "Enter your answers to check them",
  checking: "Checking your answers\u2026",
  ready: "Ready to complete",
  incomplete: "Complete the required fields",
  checkFailed: "Could not check your answers. Try again.",
  creating: "Creating the verified record\u2026",
  submit: "Submit",
  submitting: "Submitting",
  privacy: "Checked by ProseID. Sent only when you submit.",
  privacyWhiteLabel: "Checked securely. Sent only when you submit.",
  completeTitle: "Submission complete.",
  delivered: (publisher) => `Your responses were verified and delivered to ${publisher}.`,
  auditRecord: (id) => `Record ${id}`,
  testCompleteTitle: "Test complete.",
  testDelivered: "The integration works. No record was saved or billed.",
  testRecord: (id) => `Test reference ${id}`,
  receiptTitle: "Want a copy for your records?",
  receiptHelp: "We\u2019ll email you a co-branded PDF of exactly what you submitted.",
  receiptLabel: "Email address",
  receiptPlaceholder: "you@example.com",
  receiptAction: "Email me",
  receiptSending: "Sending",
  receiptSent: (email) => `A copy is on its way to ${email}.`,
  receiptInvalid: "Enter a valid email address.",
  receiptError: "The copy could not be sent. Check the email and try again.",
  receiptRateLimited: "Too many email attempts. Wait a few minutes and try again.",
  receiptTest: "Email copies are not sent in test mode.",
  basicSignature: "Basic electronic signature",
  signatureTitle: "Sign and submit",
  signatureHelp: "Type your full legal name and confirm your intent before this record is completed.",
  signatureName: "Full legal name",
  signaturePlaceholder: "Your full legal name",
  signatureAcknowledgement: "I intend to sign this completion by typing my name. I understand this is a basic electronic signature, not a qualified electronic signature; its legal effect depends on the document, intent, and applicable law.",
  signatureNameError: "Enter at least two characters for your full legal name.",
  signatureAcknowledgementError: "Confirm that you intend to sign before continuing.",
  signAndSubmit: "Sign & submit",
  cancel: "Cancel",
  awaitingSignature: "Waiting for your signature\u2026",
  formUnavailable: "Not available right now",
  guidedProgress: (current, total) => `Question ${current} of ${total}`,
  guidedPath: "Decision path",
  guidedCurrent: "Current question",
  guidedRemaining: (count) => `${count} remaining`,
  guidedUpdated: "Updated from your answers",
  guidedContinueCue: "Continue when this answer looks right.",
  guidedReviewCue: "Review this final answer, then check the complete path before submitting.",
  back: "Back",
  continue: "Continue",
  reviewAnswers: "Review answers",
  finalCheck: "Final check",
  reviewTitle: "Review your answers",
  reviewHelp: "Nothing is sent until you confirm. The assessment appears after the record is created.",
  changeAnswer: "Change",
  changeAnswerFor: (label) => `Change ${label}`,
  notAnswered: "Not answered",
  calculatedOutcome: "Calculated outcome",
  completeAssessment: "Complete assessment",
  determinationFacts: "Facts",
  determinationTitle: "Enter what is known",
  determinationHelp: "Your answers are checked as you work. The calculated result appears after you submit.",
  calculate: "Calculate determination",
  calculating: "Calculating\u2026",
  calculateAgain: "Calculate again",
  determinationResult: "Determination",
  determinationWaiting: "The outcome updates automatically as you provide the facts.",
  determinationLive: "Your live determination",
  determinationPreparing: "Preparing the questions\u2026",
  determinationUpdating: "Checking your answers\u2026",
  determinationAuto: "Answers checked",
  resultEyebrow: "Recorded result",
  resultDetermination: "Determination",
  resultAssessment: "Assessment outcome",
  resultChecklist: "Checklist result",
  resultForm: "Submission result",
  resultHelp: "This is the authoritative result saved with the completed record.",
  resultNotes: "Important notes",
  determinationNotes: "Important notes",
  determinationCurrentIndication: "Current indication",
  determinationAuthority: "Legal basis",
  needsAttention: "Needs attention",
  reviewAnswersTitle: "Review these answers",
  noRecordCreated: "No record has been created. Correct the highlighted facts, then confirm again.",
  thisField: "This field",
  confirmDetermination: "Confirm determination",
  checklistTitle: "Review every control",
  checklistHelp: "Work through the checks below. Nothing is recorded until the whole checklist is complete.",
  checklistEyebrow: "Auditable compliance completion",
  checklistProgress: (reviewed, total) => `${reviewed} of ${total} controls reviewed`,
  checklistContext: "Context",
  checklistContextTitle: "Identify this review",
  checklistContextHelp: "These details travel with the completed record.",
  checklistControls: "Required review",
  checklistControlsLabel: "Controls",
  checklistControlsHelp: "Each item stays tied to this exact Policy release.",
  checklistRecordedOutcome: "Recorded outcome",
  checklistConclusion: "What the Policy concludes",
  checklistChoose: "Choose Yes or No before completing the checklist.",
  yes: "Yes",
  no: "No",
  completeChecklist: "Complete checklist",
  selectDate: "Select date",
  datePlaceholder: "YYYY-MM-DD",
  dateHint: "Format: YYYY-MM-DD",
  year: "Year",
  chooseDateFor: (label) => `Choose date for ${label}`,
  previousMonth: "Previous month",
  nextMonth: "Next month",
  changeMonth: "Change month",
  verifiedProfessional: "Verified professional",
  noVisibleQuestions: "This step has no visible questions.",
  clear: "Clear",
  today: "Today",
  weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  required: (label) => `${label} is required.`,
  confirm: "Please confirm to continue.",
  format: (label) => `${label} isn\u2019t in the expected format.`,
  validValue: "Please enter a valid value.",
  tooShort: "This is too short.",
  tooLong: "This is too long.",
  checkValue: "Please check this value.",
  atLeast: (limit) => `Enter ${limit} or more.`,
  atMost: (limit) => `Enter ${limit} or less.`,
  notBefore: (date) => `Enter ${date} or a later date.`,
  notAfter: (date) => `Enter ${date} or an earlier date.`,
  minLength: (count) => `This is too short. Enter at least ${count} characters.`,
  maxLength: (count) => `This is too long. Enter at most ${count} characters.`,
  numberInvalid: "Enter a number.",
  emailInvalid: "Enter an email address, like name@example.com.",
  dateInvalid: "Enter a date as YYYY-MM-DD, like 2026-01-31.",
  // Journey screens (mountJourney). Keep in step with the app's respondent pack (journey.*).
  journeyLoading: "Loading\u2026",
  journeyKind: "Journey",
  journeyStart: "Start",
  journeyResume: "Continue where you left off",
  journeyStartOver: "Start again",
  journeyPolicies: (count) => count === 1 ? "1 assessment" : `${count} assessments at most`,
  journeyRouting: "A few questions first point you to the right ones",
  journeyCarry: "You won\u2019t be asked the same thing twice",
  journeyStep: (count) => `Step ${count}`,
  journeyCompletedCount: (count) => `${count} completed`,
  journeyDoneTitle: "You\u2019re done",
  journeyDoneBody: "Thank you. Everything is recorded.",
  journeyRecords: "Your completed assessments",
  journeyNotFoundTitle: "Journey not found",
  journeyNotFoundBody: "The journey may have been taken down.",
  journeyPausedTitle: "This journey is paused",
  journeyPausedBody: "No one can start it right now. Try again later.",
  journeyLimitTitle: "Not taking answers right now",
  journeyLimitBody: "Its publisher has reached this month\u2019s limit. Try again later or contact the publisher.",
  journeyExpiredTitle: "This journey has expired",
  journeyExpiredBody: "It was started too long ago. Start again to continue.",
  journeyMovedTitle: "This journey moved on",
  journeyMovedBody: "It was continued in another window. Reload to pick up where it is now.",
  journeyReload: "Reload",
  journeyUnavailableTitle: "Not available right now",
  journeyUnavailableBody: "We couldn\u2019t load this journey. Check your connection and try again.",
  journeyTryAgain: "Try again",
  journeySaving: "Saving\u2026",
  journeyErrorBody: "That didn\u2019t go through. Check your connection and try again.",
  journeyRateLimited: "Too many tries from this network. Wait a minute and try again.",
  journeyRecordUntitled: "Policy",
  journeyEmailTitle: "Email me a copy",
  journeyEmailHelp: (count) => count === 1 ? "One email with your Record attached as a PDF." : `One email with all ${count} Records attached as PDFs.`,
  journeyProgressOffer: "Email me what I\u2019ve done so far",
  journeyProgressHelp: (count) => count === 1 ? "One email with the Record you have so far, attached as a PDF." : `One email with the ${count} Records you have so far, attached as PDFs.`,
  // A completed Policy step inside a journey that goes on (the step's short saved screen).
  handoffSaved: "Saved",
  handoffNext: (title) => title ? `Next: ${title}` : "Next step",
  handoffBecause: (label, value) => `Because ${label} is ${value}`,
  // The journey's contact details step.
  contactTitle: "Your details",
  contactName: "Name",
  contactEmail: "Email",
  contactPhone: "Phone",
  contactCompany: "Company",
  contactWebsite: "Website",
  contactWebsiteInvalid: "Enter a website address, like example.com.",
  contactPhoneInvalid: "Enter a valid phone number.",
  submissionNotSaved: "Submission not saved",
  /** What a failure means for the respondent, by error code. */
  errors: {
    publishable_key_required: "This journey is missing its ProseID publishable key.",
    invalid_publishable_key: "This journey is using an invalid or revoked ProseID key.",
    secret_key_not_allowed: "Use a publishable ProseID key in the browser, never a secret key.",
    journey_not_allowed: "This journey is not available for this ProseID key.",
    embed_origin_not_allowed: "This website is not allowed to show this journey.",
    invalid_journey: "A valid journey ID is required.",
    journey_not_found: "This journey is no longer available.",
    journey_unavailable: "A step in this journey is not available right now.",
    journey_paused: "This journey is paused.",
    check_limit_reached: "This journey is not taking answers right now.",
    run_not_found: "This journey could not be continued. Start again.",
    run_expired: "This journey has expired. Start again.",
    step_changed: "This step changed while it was open. Reload before continuing.",
    experience_not_supported: "This step needs a newer version of the ProseID JavaScript SDK.",
    plan_required: "This journey is temporarily unavailable. Nothing was saved.",
    rate_limited: "Too many requests. Wait a moment and try again.",
    validation_failed: "Check the highlighted fields and try again.",
    signature_required: "A signature is required before this step can be completed.",
    invalid_signature: "The signature details are incomplete or invalid.",
    invalid_email: "Enter a valid email address.",
    receipt_not_available: "This completed Record is not available for email delivery.",
    nothing_to_send: "There\u2019s nothing to send yet. Finish a Policy first.",
    email_not_offered: "This journey doesn\u2019t send copies by email.",
    email_limit_reached: "No more copies can be sent for this journey.",
    email_expired: "Copies can no longer be sent for this journey.",
    email_not_configured: "Email delivery is temporarily unavailable.",
    send_failed: "The copy could not be sent. Try again.",
    signing_not_available: "This signature method is not available here.",
    encryption_unavailable: "Secure storage is unavailable. Nothing was saved. Try again shortly.",
    proof_unavailable: "The proof service is unavailable. Nothing was saved. Try again shortly.",
    service_unavailable: "ProseID is temporarily unavailable. Try again shortly.",
    timeout: "ProseID took too long to answer. Check your connection and try again.",
    request_failed: "The request could not be completed."
  }
};

// src/errors.js
var ProseIDError = class extends Error {
  constructor(code, message, status = 0, details = {}) {
    super(message);
    this.name = "ProseIDError";
    this.code = code;
    this.status = status;
    this.details = details;
  }
};
function errorMessage(code, fallback = "", copy = en) {
  return copy?.errors?.[code] || fallback || copy?.errors?.request_failed || en.errors.request_failed;
}

// src/i18n/sv.js
var sv = {
  languageLabel: "Spr\xE5k",
  english: "Engelska",
  swedish: "Svenska",
  verifiedBy: "Verifierat av",
  registryPage: (publisher) => `${publisher}, i ProseID-registret`,
  select: "V\xE4lj\u2026",
  schemaDetails: "Policydetaljer",
  jurisdictions: "G\xE4ller i",
  legalReferences: "R\xE4ttsliga h\xE4nvisningar",
  legalReference: "R\xE4ttslig h\xE4nvisning",
  appliesOn: (date) => `Bed\xF6mningsdatum: ${date}`,
  interpretation: (version) => `Tolkning ${version}`,
  moreInformation: (label) => `Mer information om ${label}`,
  answerProgress: "Svarsstatus",
  answersGiven: (answered, total) => `${answered} av ${total}`,
  answersNeeded: (count) => `${count} svar beh\xF6vs`,
  answersNeedAttention: (count) => `${count} svar beh\xF6ver ses \xF6ver`,
  checkingAnswers: "Kontrollerar svaren\u2026",
  checkingAnswersHelp: "De aktuella svaren verifieras",
  readyToComplete: "Redo att slutf\xF6ra",
  goToFirstUnfinished: "G\xE5 till det f\xF6rsta obesvarade f\xE4ltet",
  goToFirstAttention: "G\xE5 till det f\xF6rsta svaret som beh\xF6ver ses \xF6ver",
  answersChecked: "Alla aktuella svar har godk\xE4nts",
  openAnswerNavigator: "\xD6ppna svarsstatus",
  closeAnswerNavigator: "St\xE4ng svarsstatus",
  requiredLabel: "Obligatoriskt",
  idle: "Fyll i dina svar f\xF6r att kontrollera dem",
  checking: "Kontrollerar dina svar\u2026",
  ready: "Redo att skicka",
  incomplete: "Fyll i de obligatoriska f\xE4lten",
  checkFailed: "Svaren kunde inte kontrolleras. F\xF6rs\xF6k igen.",
  creating: "Skapar den verifierade registreringen\u2026",
  submit: "Skicka",
  submitting: "Skickar",
  privacy: "Kontrolleras av ProseID. Skickas f\xF6rst n\xE4r du v\xE4ljer Skicka.",
  privacyWhiteLabel: "Kontrolleras s\xE4kert. Skickas f\xF6rst n\xE4r du v\xE4ljer Skicka.",
  completeTitle: "Inskickat.",
  delivered: (publisher) => `Dina svar verifierades och levererades till ${publisher}.`,
  auditRecord: (id) => `Registrering ${id}`,
  testCompleteTitle: "Testet \xE4r klart.",
  testDelivered: "Integrationen fungerar. Ingen registrering sparades eller debiterades.",
  testRecord: (id) => `Testreferens ${id}`,
  receiptTitle: "Vill du ha en kopia?",
  receiptHelp: "Vi mejlar en samprofilerad PDF med exakt det du skickade in.",
  receiptLabel: "E-postadress",
  receiptPlaceholder: "du@exempel.se",
  receiptAction: "Mejla mig",
  receiptSending: "Skickar",
  receiptSent: (email) => `En kopia \xE4r p\xE5 v\xE4g till ${email}.`,
  receiptInvalid: "Ange en giltig e-postadress.",
  receiptError: "Kopian kunde inte skickas. Kontrollera adressen och f\xF6rs\xF6k igen.",
  receiptRateLimited: "F\xF6r m\xE5nga mejlf\xF6rs\xF6k. V\xE4nta n\xE5gra minuter och f\xF6rs\xF6k igen.",
  receiptTest: "E-postkopior skickas inte i testl\xE4get.",
  basicSignature: "Enkel elektronisk signatur",
  signatureTitle: "Signera och skicka",
  signatureHelp: "Skriv ditt fullst\xE4ndiga juridiska namn och bekr\xE4fta din avsikt innan registreringen slutf\xF6rs.",
  signatureName: "Fullst\xE4ndigt juridiskt namn",
  signaturePlaceholder: "Ditt fullst\xE4ndiga juridiska namn",
  signatureAcknowledgement: "Jag avser att signera denna inl\xE4mning genom att skriva mitt namn. Jag f\xF6rst\xE5r att detta \xE4r en enkel elektronisk signatur, inte en kvalificerad elektronisk signatur, och att dess r\xE4ttsverkan beror p\xE5 dokumentet, avsikten och till\xE4mplig lag.",
  signatureNameError: "Ange minst tv\xE5 tecken f\xF6r ditt fullst\xE4ndiga juridiska namn.",
  signatureAcknowledgementError: "Bekr\xE4fta att du avser att signera innan du forts\xE4tter.",
  signAndSubmit: "Signera och skicka",
  cancel: "Avbryt",
  awaitingSignature: "V\xE4ntar p\xE5 din signatur\u2026",
  formUnavailable: "Inte tillg\xE4nglig just nu",
  guidedProgress: (current, total) => `Fr\xE5ga ${current} av ${total}`,
  guidedPath: "Beslutsv\xE4g",
  guidedCurrent: "Aktuell fr\xE5ga",
  guidedRemaining: (count) => `${count} \xE5terst\xE5r`,
  guidedUpdated: "Uppdateras utifr\xE5n dina svar",
  guidedContinueCue: "Forts\xE4tt n\xE4r svaret ser r\xE4tt ut.",
  guidedReviewCue: "Granska det sista svaret och kontrollera sedan hela v\xE4gen innan du skickar.",
  back: "Tillbaka",
  continue: "Forts\xE4tt",
  reviewAnswers: "Granska svaren",
  finalCheck: "Slutlig kontroll",
  reviewTitle: "Granska dina svar",
  reviewHelp: "Inget skickas f\xF6rr\xE4n du bekr\xE4ftar. Bed\xF6mningen visas n\xE4r registreringen har skapats.",
  changeAnswer: "\xC4ndra",
  changeAnswerFor: (label) => `\xC4ndra ${label}`,
  notAnswered: "Inte besvarat",
  calculatedOutcome: "Ber\xE4knat resultat",
  completeAssessment: "Slutf\xF6r bed\xF6mningen",
  determinationFacts: "Fakta",
  determinationTitle: "Ange det som \xE4r k\xE4nt",
  determinationHelp: "Dina svar kontrolleras medan du arbetar. Det ber\xE4knade resultatet visas n\xE4r du skickar in.",
  calculate: "Ber\xE4kna avg\xF6randet",
  calculating: "Ber\xE4knar\u2026",
  calculateAgain: "Ber\xE4kna igen",
  determinationResult: "Avg\xF6rande",
  determinationWaiting: "Resultatet uppdateras automatiskt n\xE4r du fyller i fakta.",
  determinationLive: "Ditt aktuella avg\xF6rande",
  determinationPreparing: "F\xF6rbereder fr\xE5gorna\u2026",
  determinationUpdating: "Kontrollerar dina svar\u2026",
  determinationAuto: "Svaren \xE4r kontrollerade",
  resultEyebrow: "Registrerat resultat",
  resultDetermination: "Avg\xF6rande",
  resultAssessment: "Bed\xF6mningsresultat",
  resultChecklist: "Checklistans resultat",
  resultForm: "Resultat",
  resultHelp: "Detta \xE4r det slutliga resultat som sparades med den slutf\xF6rda registreringen.",
  resultNotes: "Viktiga anm\xE4rkningar",
  determinationNotes: "Viktiga anm\xE4rkningar",
  determinationCurrentIndication: "Aktuell indikation",
  determinationAuthority: "R\xE4ttslig grund",
  needsAttention: "Beh\xF6ver \xE5tg\xE4rdas",
  reviewAnswersTitle: "Granska dessa svar",
  noRecordCreated: "Ingen registrering har skapats. R\xE4tta de markerade uppgifterna och bekr\xE4fta igen.",
  thisField: "Det h\xE4r f\xE4ltet",
  confirmDetermination: "Bekr\xE4fta avg\xF6randet",
  checklistTitle: "Granska varje kontroll",
  checklistHelp: "G\xE5 igenom kontrollerna nedan. Inget registreras f\xF6rr\xE4n hela checklistan \xE4r klar.",
  checklistEyebrow: "Sp\xE5rbart slutf\xF6rande av efterlevnad",
  checklistProgress: (reviewed, total) => `${reviewed} av ${total} kontroller granskade`,
  checklistContext: "Sammanhang",
  checklistContextTitle: "Identifiera granskningen",
  checklistContextHelp: "Uppgifterna f\xF6ljer med den slutf\xF6rda registreringen.",
  checklistControls: "Obligatorisk granskning",
  checklistControlsLabel: "Kontroller",
  checklistControlsHelp: "Varje punkt f\xF6rblir kopplad till exakt den h\xE4r versionen av policyn.",
  checklistRecordedOutcome: "Registrerat resultat",
  checklistConclusion: "Policyns slutsats",
  checklistChoose: "V\xE4lj Ja eller Nej innan checklistan slutf\xF6rs.",
  yes: "Ja",
  no: "Nej",
  completeChecklist: "Slutf\xF6r checklistan",
  selectDate: "V\xE4lj datum",
  datePlaceholder: "\xC5\xC5\xC5\xC5-MM-DD",
  dateHint: "Format: \xC5\xC5\xC5\xC5-MM-DD",
  year: "\xC5r",
  chooseDateFor: (label) => `V\xE4lj datum f\xF6r ${label}`,
  previousMonth: "F\xF6reg\xE5ende m\xE5nad",
  nextMonth: "N\xE4sta m\xE5nad",
  changeMonth: "Byt m\xE5nad",
  verifiedProfessional: "Verifierad yrkesperson",
  noVisibleQuestions: "Det h\xE4r steget har inga synliga fr\xE5gor.",
  clear: "Rensa",
  today: "I dag",
  weekdays: ["M\xE5n", "Tis", "Ons", "Tor", "Fre", "L\xF6r", "S\xF6n"],
  required: (label) => `${label} \xE4r obligatoriskt.`,
  confirm: "Bekr\xE4fta f\xF6r att forts\xE4tta.",
  format: (label) => `${label} har inte r\xE4tt format.`,
  validValue: "Ange ett giltigt v\xE4rde.",
  tooShort: "V\xE4rdet \xE4r f\xF6r kort.",
  tooLong: "V\xE4rdet \xE4r f\xF6r l\xE5ngt.",
  checkValue: "Kontrollera v\xE4rdet.",
  atLeast: (limit) => `Ange ${limit} eller mer.`,
  atMost: (limit) => `Ange ${limit} eller mindre.`,
  notBefore: (date) => `Ange ${date} eller ett senare datum.`,
  notAfter: (date) => `Ange ${date} eller ett tidigare datum.`,
  minLength: (count) => `V\xE4rdet \xE4r f\xF6r kort. Ange minst ${count} tecken.`,
  maxLength: (count) => `V\xE4rdet \xE4r f\xF6r l\xE5ngt. Ange h\xF6gst ${count} tecken.`,
  numberInvalid: "Ange ett tal.",
  emailInvalid: "Ange en e-postadress, till exempel namn@exempel.se.",
  dateInvalid: "Ange ett datum som \xC5\xC5\xC5\xC5-MM-DD, till exempel 2026-01-31.",
  // Resans skärmar (mountJourney). Håll i takt med appens svarspaket (journey.*).
  journeyLoading: "Laddar\u2026",
  journeyKind: "Resa",
  journeyStart: "B\xF6rja",
  journeyResume: "Forts\xE4tt d\xE4r du slutade",
  journeyStartOver: "B\xF6rja om",
  journeyPolicies: (count) => count === 1 ? "1 bed\xF6mning" : `H\xF6gst ${count} bed\xF6mningar`,
  journeyRouting: "N\xE5gra fr\xE5gor f\xF6rst visar dig r\xE4tt bed\xF6mningar",
  journeyCarry: "Du f\xE5r inte samma fr\xE5ga tv\xE5 g\xE5nger",
  journeyStep: (count) => `Steg ${count}`,
  journeyCompletedCount: (count) => `${count} klara`,
  journeyDoneTitle: "Du \xE4r klar",
  journeyDoneBody: "Tack. Allt \xE4r registrerat.",
  journeyRecords: "Dina slutf\xF6rda bed\xF6mningar",
  journeyNotFoundTitle: "Resan hittades inte",
  journeyNotFoundBody: "Resan kan ha tagits bort.",
  journeyPausedTitle: "Resan \xE4r pausad",
  journeyPausedBody: "Ingen kan b\xF6rja den just nu. F\xF6rs\xF6k igen senare.",
  journeyLimitTitle: "Tar inte emot svar just nu",
  journeyLimitBody: "Utgivaren har n\xE5tt m\xE5nadens gr\xE4ns. F\xF6rs\xF6k igen senare eller kontakta utgivaren.",
  journeyExpiredTitle: "Resan har g\xE5tt ut",
  journeyExpiredBody: "Den p\xE5b\xF6rjades f\xF6r l\xE4nge sedan. B\xF6rja om f\xF6r att forts\xE4tta.",
  journeyMovedTitle: "Resan har g\xE5tt vidare",
  journeyMovedBody: "Den fortsattes i ett annat f\xF6nster. Ladda om f\xF6r att se var den \xE4r nu.",
  journeyReload: "Ladda om",
  journeyUnavailableTitle: "Inte tillg\xE4nglig just nu",
  journeyUnavailableBody: "Vi kunde inte ladda resan. Kontrollera anslutningen och f\xF6rs\xF6k igen.",
  journeyTryAgain: "F\xF6rs\xF6k igen",
  journeySaving: "Sparar\u2026",
  journeyErrorBody: "Det gick inte igenom. Kontrollera anslutningen och f\xF6rs\xF6k igen.",
  journeyRateLimited: "F\xF6r m\xE5nga f\xF6rs\xF6k fr\xE5n det h\xE4r n\xE4tverket. V\xE4nta en minut och f\xF6rs\xF6k igen.",
  journeyRecordUntitled: "Policy",
  journeyEmailTitle: "Mejla mig en kopia",
  journeyEmailHelp: (count) => count === 1 ? "Ett mejl med din registrering bifogad som PDF." : `Ett mejl med alla ${count} registreringar bifogade som PDF.`,
  journeyProgressOffer: "Mejla mig det jag har gjort hittills",
  journeyProgressHelp: (count) => count === 1 ? "Ett mejl med registreringen du har hittills, bifogad som PDF." : `Ett mejl med de ${count} registreringar du har hittills, bifogade som PDF.`,
  handoffSaved: "Sparat",
  handoffNext: (title) => title ? `N\xE4sta: ${title}` : "N\xE4sta steg",
  handoffBecause: (label, value) => `Eftersom ${label} \xE4r ${value}`,
  contactTitle: "Dina uppgifter",
  contactName: "Namn",
  contactEmail: "E-post",
  contactPhone: "Telefon",
  contactCompany: "F\xF6retag",
  contactWebsite: "Webbplats",
  contactWebsiteInvalid: "Ange en webbadress, till exempel exempel.se.",
  contactPhoneInvalid: "Ange ett giltigt telefonnummer.",
  submissionNotSaved: "Inl\xE4mningen sparades inte",
  errors: {
    publishable_key_required: "Den h\xE4r resan saknar sin publicerbara ProseID-nyckel.",
    invalid_publishable_key: "Den h\xE4r resan anv\xE4nder en ogiltig eller \xE5terkallad ProseID-nyckel.",
    secret_key_not_allowed: "Anv\xE4nd en publicerbar ProseID-nyckel i webbl\xE4saren, aldrig en hemlig nyckel.",
    journey_not_allowed: "Den h\xE4r resan \xE4r inte tillg\xE4nglig f\xF6r den h\xE4r ProseID-nyckeln.",
    embed_origin_not_allowed: "Den h\xE4r webbplatsen f\xE5r inte visa den h\xE4r resan.",
    invalid_journey: "Ett giltigt ID f\xF6r resan kr\xE4vs.",
    journey_not_found: "Den h\xE4r resan \xE4r inte l\xE4ngre tillg\xE4nglig.",
    journey_unavailable: "Ett steg i den h\xE4r resan \xE4r inte tillg\xE4ngligt just nu.",
    journey_paused: "Den h\xE4r resan \xE4r pausad.",
    check_limit_reached: "Den h\xE4r resan tar inte emot svar just nu.",
    run_not_found: "Den h\xE4r resan kunde inte forts\xE4tta. B\xF6rja om.",
    run_expired: "Den h\xE4r resan har g\xE5tt ut. B\xF6rja om.",
    step_changed: "Det h\xE4r steget \xE4ndrades medan det var \xF6ppet. Ladda om sidan innan du forts\xE4tter.",
    experience_not_supported: "Det h\xE4r steget kr\xE4ver en nyare version av ProseID JavaScript SDK.",
    plan_required: "Den h\xE4r resan \xE4r tillf\xE4lligt otillg\xE4nglig. Inget sparades.",
    rate_limited: "F\xF6r m\xE5nga f\xF6rfr\xE5gningar. V\xE4nta en stund och f\xF6rs\xF6k igen.",
    validation_failed: "Kontrollera de markerade f\xE4lten och f\xF6rs\xF6k igen.",
    signature_required: "En signatur kr\xE4vs innan det h\xE4r steget kan slutf\xF6ras.",
    invalid_signature: "Uppgifterna f\xF6r signaturen \xE4r ofullst\xE4ndiga eller ogiltiga.",
    invalid_email: "Ange en giltig e-postadress.",
    receipt_not_available: "Den h\xE4r slutf\xF6rda registreringen kan inte skickas med e-post.",
    nothing_to_send: "Det finns inget att skicka \xE4n. Slutf\xF6r en policy f\xF6rst.",
    email_not_offered: "Den h\xE4r resan skickar inte kopior via mejl.",
    email_limit_reached: "Det g\xE5r inte att skicka fler kopior f\xF6r den h\xE4r resan.",
    email_expired: "Det g\xE5r inte l\xE4ngre att skicka kopior f\xF6r den h\xE4r resan.",
    email_not_configured: "E-postutskick \xE4r tillf\xE4lligt otillg\xE4ngligt.",
    send_failed: "Kopian kunde inte skickas. F\xF6rs\xF6k igen.",
    signing_not_available: "Den h\xE4r signaturmetoden \xE4r inte tillg\xE4nglig h\xE4r.",
    encryption_unavailable: "S\xE4ker lagring \xE4r otillg\xE4nglig. Inget sparades. F\xF6rs\xF6k igen om en stund.",
    proof_unavailable: "Bevistj\xE4nsten \xE4r otillg\xE4nglig. Inget sparades. F\xF6rs\xF6k igen om en stund.",
    service_unavailable: "ProseID \xE4r tillf\xE4lligt otillg\xE4ngligt. F\xF6rs\xF6k igen om en stund.",
    timeout: "ProseID svarade inte i tid. Kontrollera anslutningen och f\xF6rs\xF6k igen.",
    request_failed: "Beg\xE4ran kunde inte slutf\xF6ras."
  }
};

// src/i18n.js
var dictionaries = { en, sv };
function copyLanguage(locale = "en") {
  const language = String(locale).toLowerCase().split("-")[0];
  return Object.hasOwn(dictionaries, language) ? language : "en";
}
function messagesFor(locale = "en", overrides = {}) {
  const copy = dictionaries[copyLanguage(locale)];
  return { ...copy, ...overrides, errors: { ...copy.errors, ...overrides?.errors ?? {} } };
}
function markLanguage(host, locale) {
  if (!pageLanguages.has(host)) pageLanguages.set(host, host.getAttribute("lang"));
  host.setAttribute("lang", copyLanguage(locale));
}
function restoreLanguage(host) {
  if (!pageLanguages.has(host)) return;
  const pageLanguage = pageLanguages.get(host);
  pageLanguages.delete(host);
  if (pageLanguage === null) host.removeAttribute("lang");
  else host.setAttribute("lang", pageLanguage);
}
var pageLanguages = /* @__PURE__ */ new WeakMap();

// src/presentation.js
var ATTRIBUTION_MODES = /* @__PURE__ */ new Set(["full", "compact", "hidden"]);
var SHAPES = /* @__PURE__ */ new Set(["soft", "capsule", "rigid"]);
var FIELD_STYLES = /* @__PURE__ */ new Set(["outlined", "underline"]);
var SHELL_STYLES = /* @__PURE__ */ new Set(["card", "flat"]);
var DENSITIES = /* @__PURE__ */ new Set(["comfortable", "compact"]);
var PRESETS = {
  soft: { shape: "soft", fields: "outlined", shell: "card", density: "comfortable" },
  capsule: { shape: "capsule", fields: "outlined", shell: "card", density: "comfortable" },
  rigid: { shape: "rigid", fields: "outlined", shell: "card", density: "comfortable" },
  underline: { shape: "rigid", fields: "underline", shell: "flat", density: "comfortable" }
};
function normalizeAttribution(value) {
  return ATTRIBUTION_MODES.has(value) ? value : "full";
}
function normalizeAppearance(value = "soft") {
  if (typeof value === "string") return { ...PRESETS[value] || PRESETS.soft };
  const base = { ...PRESETS[value?.preset] || PRESETS.soft };
  return {
    shape: SHAPES.has(value?.shape) ? value.shape : base.shape,
    fields: FIELD_STYLES.has(value?.fields) ? value.fields : base.fields,
    shell: SHELL_STYLES.has(value?.shell) ? value.shell : base.shell,
    density: DENSITIES.has(value?.density) ? value.density : base.density
  };
}
function safeLogoUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(String(value), globalThis.location?.href || "https://proseid.com");
    if (url.protocol === "https:") return url.href;
    if (url.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) return url.href;
    return null;
  } catch {
    return null;
  }
}

// src/form/lifecycle/preferences.js
var LANGUAGES = /* @__PURE__ */ new Set(["en", "sv"]);
var LANGUAGE_STORAGE_KEY = "proseid_language";
var normalizeLocale = (value) => {
  const language = String(value || "").trim().toLowerCase().split("-")[0];
  return LANGUAGES.has(language) ? language : "en";
};
var readLocalePreference = () => {
  try {
    const value = globalThis.localStorage?.getItem?.(LANGUAGE_STORAGE_KEY);
    return LANGUAGES.has(value) ? value : "";
  } catch {
    return "";
  }
};
var saveLocalePreference = (value) => {
  try {
    globalThis.localStorage?.setItem?.(LANGUAGE_STORAGE_KEY, value);
  } catch {
  }
};

// src/form/lifecycle/load.js
async function load() {
  try {
    this.manifest = await this.api.manifest();
    if (this.destroyed) return this;
    this.experience = this.manifest.step?.experience || "form";
    if (!EXPERIENCES.has(this.experience)) {
      throw new ProseIDError(
        "experience_not_supported",
        `This version of the JavaScript SDK cannot show the \u201C${this.experience}\u201D experience.`
      );
    }
    this.attribution = normalizeAttribution(this.manifest.presentation?.attribution ?? this.attribution);
    this.locale = this.explicitLocale || readLocalePreference() || normalizeLocale(this.manifest.step?.language);
    this.copy = messagesFor(this.locale, this.options.messages);
    markLanguage(this.target, this.locale);
    this.api.setAttribution?.(this.attribution);
    this.applyTheme(
      this.manifest.presentation?.theme ?? this.options.theme,
      this.manifest.presentation?.colors
    );
    this.applyAppearance(this.options.appearance ?? this.manifest.presentation?.appearance);
    if (this.manifest.capabilities?.signing?.requested && !this.manifest.capabilities.signing.available) {
      throw new ProseIDError("signing_not_available", "This signature method is not available here.");
    }
    this.seedValues();
    this.renderForm();
    this.emit("ready", { manifest: this.manifest });
    if (this.options.initialCompletion) {
      this.renderComplete(this.options.initialCompletion);
      return this;
    }
    if (this.needsMountCheck()) await this.validate();
    else {
      this.updateSubmitState();
      this.settleValidation();
    }
    if (!this.destroyed) this.resumeGuided();
    return this;
  } catch (error) {
    this.renderFatal(error);
    this.emit("error", { error });
    throw error;
  }
}
function seedValues() {
  for (const [name, definition] of Object.entries(this.manifest.schema?.definitions || {})) {
    let value = definition?.value;
    if (definition?.readonly !== true && this.options.initialValues && Object.prototype.hasOwnProperty.call(this.options.initialValues, name)) value = this.options.initialValues[name];
    if (definition?.type === "select" && (value === void 0 || value === null)) value = "";
    if (definition?.type === "attestation" && value !== true) value = false;
    this.values[name] = value;
  }
}
function needsMountCheck() {
  const definitions = this.manifest.schema?.definitions || {};
  const seeded = Object.keys(this.options.initialValues || {}).some((name) => definitions[name] && definitions[name].readonly !== true && this.options.initialValues[name] !== void 0);
  return seeded || this.validationProblems().length === 0;
}
var EXPERIENCES = /* @__PURE__ */ new Set(["form", "guided_assessment", "determination", "checklist"]);

// src/form/dom.js
var text = (tag, className, value = "") => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.textContent = value;
  return node;
};

// src/form/lifecycle/language.js
function setLocale(locale) {
  const next = normalizeLocale(locale);
  if (next === this.locale) return;
  const choosing = Boolean(this.shadow?.activeElement?.closest?.(".language-controls"));
  const restoreGuidedReview = this.experience === "guided_assessment" && this.guidedPhase === "review";
  this.locale = next;
  this.copy = messagesFor(next, this.options.messages);
  markLanguage(this.target, next);
  saveLocalePreference(next);
  for (const cleanup of this.cleanupFns.splice(0)) cleanup();
  this.fields.clear();
  this.renderForm();
  if (this.lastValidation) this.applyDefinitions(this.lastValidation.definitions || {});
  this.renderLocalIssues([], []);
  if (restoreGuidedReview) this.showGuidedReview();
  this.updateSubmitState();
  this.setStatus(
    this.validationInFlight || this.validationScheduled ? "checking" : this.valid ? "ready" : "idle",
    this.validationInFlight || this.validationScheduled ? this.copy.checking : this.valid ? this.copy.ready : this.copy.incomplete
  );
  if (choosing) focusLanguageSelector(this.shadow);
  this.emit("language", { language: next });
}
function focusLanguageSelector(root) {
  for (const control of root.querySelectorAll(".language-selector select, .language-summary")) {
    control.focus({ preventScroll: true });
    if (root.activeElement === control) return;
  }
}
function renderLanguageSelector() {
  const wrap = text("div", "language-controls");
  const selector = text("label", "language-selector");
  const control = document.createElement("select");
  control.setAttribute("aria-label", this.copy.languageLabel);
  for (const language of ["en", "sv"]) {
    const option = text("option", "", language === "sv" ? this.copy.swedish : this.copy.english);
    option.value = language;
    control.append(option);
  }
  control.value = this.locale;
  control.addEventListener("change", () => this.setLocale(control.value));
  const chevron = text("span", "language-chevron");
  chevron.setAttribute("aria-hidden", "true");
  selector.append(control, chevron);
  const mobile = document.createElement("details");
  mobile.className = "language-selector-mobile";
  const summary = text("summary", "language-summary");
  summary.setAttribute("aria-label", this.copy.languageLabel);
  summary.append(
    text("span", "language-abbreviation", this.locale.toUpperCase()),
    text("span", "language-summary-chevron")
  );
  const menu = text("div", "language-menu");
  for (const language of ["en", "sv"]) {
    const option = text("button", "language-option", language === "sv" ? this.copy.swedish : this.copy.english);
    option.type = "button";
    option.dataset.language = language;
    option.setAttribute("aria-current", language === this.locale ? "true" : "false");
    option.addEventListener("click", () => {
      mobile.open = false;
      this.setLocale(language);
    });
    menu.append(option);
  }
  mobile.append(summary, menu);
  mobile.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    mobile.open = false;
    summary.focus();
  });
  mobile.addEventListener("focusout", (event) => {
    if (!mobile.contains(event.relatedTarget)) mobile.open = false;
  });
  wrap.append(selector, mobile);
  return wrap;
}

// src/themes.js
var THEMES = Object.freeze({
  // ProseID's own palette: warm green-grey paper and hairlines, ink, and vermilion kept for what
  // needs attention. charcoal is ProseID's dark; midnight and forest are alternative darks.
  light: Object.freeze({
    accent: "#e34234",
    accentInk: "#b22f22",
    canvas: "#f2f2ee",
    surface: "#fcfcfa",
    ink: "#17191a",
    copy: "#3c3f3e",
    muted: "#555a56",
    rule: "#d6d8d0",
    success: "#176b42",
    successTint: "#e4efe8",
    submitInk: "#ffffff",
    skeletonGlow: "#fcfcfa",
    colorScheme: "light"
  }),
  charcoal: Object.freeze({
    accent: "#e34234",
    accentInk: "#ff7668",
    canvas: "#111316",
    surface: "#1c1f21",
    ink: "#f0f1ed",
    copy: "#c0c5c2",
    muted: "#929b97",
    rule: "#32383a",
    success: "#55bd80",
    successTint: "#16291f",
    submitInk: "#ffffff",
    skeletonGlow: "#25292d",
    colorScheme: "dark"
  }),
  midnight: Object.freeze({
    accent: "#e34234",
    accentInk: "#ff7668",
    canvas: "#0f1522",
    surface: "#172033",
    ink: "#eff2f7",
    copy: "#c3cbd8",
    muted: "#949fb2",
    rule: "#2c3850",
    success: "#5cc394",
    successTint: "#132c28",
    submitInk: "#ffffff",
    skeletonGlow: "#222d44",
    colorScheme: "dark"
  }),
  forest: Object.freeze({
    accent: "#e34234",
    accentInk: "#ff7668",
    canvas: "#121815",
    surface: "#1b231f",
    ink: "#eff2ec",
    copy: "#c3cbc3",
    muted: "#95a199",
    rule: "#303d36",
    success: "#5fc28d",
    successTint: "#142a1f",
    submitInk: "#ffffff",
    skeletonGlow: "#26312b",
    colorScheme: "dark"
  })
});
var THEME_NAMES = Object.freeze(Object.keys(THEMES));
var COLOR_TOKEN_NAMES = Object.freeze([
  "accent",
  "accentInk",
  "canvas",
  "surface",
  "ink",
  "copy",
  "muted",
  "rule",
  "success",
  "successTint",
  "submitInk",
  "skeletonGlow"
]);
var COLOR_TOKEN_SET = new Set(COLOR_TOKEN_NAMES);
var HEX_COLOR = /^#[0-9a-fA-F]{6}$/;
function normalizeTheme(value) {
  return typeof value === "string" && Object.hasOwn(THEMES, value) ? value : "light";
}
function normalizeColors(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const normalized = {};
  for (const [name, color] of Object.entries(value)) {
    if (COLOR_TOKEN_SET.has(name) && typeof color === "string" && HEX_COLOR.test(color)) {
      normalized[name] = color.toLowerCase();
    }
  }
  return normalized;
}

// src/form/rendering/appearance.js
function applyTheme(theme = {}, manifestColors = {}) {
  const name = normalizeTheme(theme);
  this.target.dataset.proseidTheme = name;
  const colors = {
    ...THEMES[name],
    ...normalizeColors(manifestColors),
    ...normalizeColors(this.options.colors)
  };
  for (const [key, value] of Object.entries(colors)) {
    const token = key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
    this.target.style.setProperty(`--proseid-${token}`, value);
  }
}
function applyAppearance(appearance) {
  const value = normalizeAppearance(appearance);
  this.target.dataset.proseidShape = value.shape;
  this.target.dataset.proseidFields = value.fields;
  this.target.dataset.proseidShell = value.shell;
  this.target.dataset.proseidDensity = value.density;
}

// src/styles/shell.js
var shellStyles = `
:host {
	--proseid-accent: #e34234;
	--proseid-accent-ink: #b22f22;
	--proseid-canvas: #f2f2ee;
	--proseid-surface: #fcfcfa;
	--proseid-ink: #17191a;
	--proseid-copy: #3c3f3e;
	--proseid-muted: #555a56;
	--proseid-rule: #d6d8d0;
	--proseid-success: #176b42;
	--proseid-success-tint: #e4efe8;
	--proseid-submit-ink: #ffffff;
	--proseid-skeleton-glow: #fcfcfa;
	--proseid-color-scheme: light;
	/* Filled accent surfaces that carry text use a deeper shade of the accent, so their copy keeps
	   AA contrast for any accent a website picks. */
	--proseid-accent-fill: color-mix(in srgb, var(--proseid-accent) 78%, #000);
	/* Outlines of fields and switches: strong enough to see (3:1), whatever hairline a palette uses. */
	--proseid-field-rule: color-mix(in srgb, var(--proseid-ink) 48%, var(--proseid-rule));
	--proseid-radius: 6px;
	--proseid-control-radius: 4px;
	--proseid-button-radius: 4px;
	--proseid-head-pad-y: 28px;
	--proseid-head-pad-x: 30px;
	--proseid-body-pad: 30px;
	--proseid-field-gap: 22px;
	/* ProseID's faces when the page has them (ProseID's own pages do); system faces otherwise. */
	--proseid-font: "Onest Variable", "Onest", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
	--proseid-display-font: "Funnel Display Variable", "Funnel Display", "Onest Variable", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
	--proseid-mono-font: "JetBrains Mono Variable", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
	--proseid-ease: cubic-bezier(.16, 1, .3, 1);
	display: block;
	min-width: 0;
	max-width: 100%;
	container-type: inline-size;
	color: var(--proseid-ink);
	font-family: var(--proseid-font);
	font-size: 14px;
	line-height: 1.5;
	font-synthesis: none;
	-webkit-font-smoothing: antialiased;
	color-scheme: var(--proseid-color-scheme);
}
:host([data-proseid-shape="capsule"]) { --proseid-radius: 18px; --proseid-control-radius: 999px; --proseid-button-radius: 999px; }
:host([data-proseid-shape="rigid"]) { --proseid-radius: 0px; --proseid-control-radius: 0px; --proseid-button-radius: 0px; }
:host([data-proseid-density="compact"]) { --proseid-head-pad-y: 18px; --proseid-head-pad-x: 20px; --proseid-body-pad: 20px; --proseid-field-gap: 14px; }
* { box-sizing: border-box; }
button, input, select, textarea { font: inherit; }
.icon { display: inline-grid; flex: none; place-items: center; }
.icon svg { display: block; width: 100%; height: 100%; }
.shell { position: relative; width: 100%; min-width: 0; max-width: 100%; overflow: visible; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-radius); background: var(--proseid-surface); box-shadow: 0 1px 2px rgba(23, 25, 26, .04), 0 28px 56px -36px rgba(23, 25, 26, .22); }
.ledger { position: absolute; z-index: 2; top: -1px; right: -1px; left: -1px; height: max(2px, var(--proseid-radius)); overflow: hidden; border-radius: var(--proseid-radius) var(--proseid-radius) 0 0; pointer-events: none; }
.ledger::before { position: absolute; top: 0; right: 0; left: 0; height: 2px; background: transparent; content: ''; }
.ledger-fill { position: relative; z-index: 1; display: block; width: 0; height: 2px; background: var(--proseid-accent); transition: width .3s var(--proseid-ease); }
.ledger.loading .ledger-fill { width: 34%; animation: ledger-loading 1.15s ease-in-out infinite alternate; }
.ledger.complete .ledger-fill { width: 100%; background: var(--proseid-success); }
.head, .body, form, .fields, .field, .guided, .guided-layout, .guided-question, .determination, .determination-layout, .determination-facts, .checklist, .checklist-section, .actions { min-width: 0; max-width: 100%; }
.head { padding: var(--proseid-head-pad-y) var(--proseid-head-pad-x) calc(var(--proseid-head-pad-y) - 4px); border-bottom: 1px solid var(--proseid-rule); }
.brands { display: flex; align-items: center; justify-content: space-between; gap: 18px; margin-bottom: 30px; }
.respondent-tools { display: flex; flex: 0 0 auto; align-items: center; gap: 16px; }
.language-controls { display: flex; flex: 0 0 auto; align-items: center; }
.language-selector { position: relative; display: inline-flex; flex: 0 0 auto; align-items: center; }
.language-selector select { min-height: 34px; appearance: none; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-control-radius); background: transparent; padding: 6px 34px 6px 11px; color: var(--proseid-copy); font-size: 12px; font-weight: 500; cursor: pointer; transition: border-color .16s ease, color .16s ease; }
.language-selector select:hover { border-color: color-mix(in srgb, var(--proseid-ink) 30%, var(--proseid-rule)); color: var(--proseid-ink); }
.language-selector select:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 3px; }
.language-chevron { position: absolute; right: 14px; top: 50%; width: 6px; height: 6px; border-right: 1.5px solid var(--proseid-muted); border-bottom: 1.5px solid var(--proseid-muted); pointer-events: none; transform: translateY(-68%) rotate(45deg); }
.language-selector-mobile { position: relative; display: none; }
.language-summary { display: flex; min-width: 46px; min-height: 34px; align-items: center; justify-content: space-between; gap: 7px; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-control-radius); background: transparent; padding: 6px 13px 6px 11px; color: var(--proseid-copy); font: 600 11px/1 var(--proseid-mono-font); letter-spacing: .04em; text-transform: uppercase; cursor: pointer; list-style: none; }
.language-summary::-webkit-details-marker { display: none; }
.language-summary:hover { border-color: color-mix(in srgb, var(--proseid-ink) 30%, var(--proseid-rule)); color: var(--proseid-ink); }
.language-summary:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 3px; }
.language-summary-chevron { width: 6px; height: 6px; border-right: 1.5px solid var(--proseid-muted); border-bottom: 1.5px solid var(--proseid-muted); transform: translateY(-2px) rotate(45deg); transition: transform .16s ease; }
.language-selector-mobile[open] .language-summary-chevron { transform: translateY(2px) rotate(225deg); }
.language-menu { position: absolute; z-index: 30; top: calc(100% + 6px); right: 0; display: grid; width: max-content; min-width: 132px; overflow: hidden; border: 1px solid var(--proseid-rule); border-radius: min(var(--proseid-radius), 10px); background: var(--proseid-surface); padding: 4px; box-shadow: 0 18px 36px -18px rgba(23, 25, 26, .3); }
.language-option { border: 0; border-radius: min(var(--proseid-control-radius), 6px); background: transparent; padding: 9px 10px; color: var(--proseid-copy); font-size: 13px; font-weight: 500; text-align: left; cursor: pointer; }
.language-option:hover, .language-option:focus-visible { background: var(--proseid-canvas); color: var(--proseid-ink); }
.language-option:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: -2px; }
.language-option[aria-current="true"] { color: var(--proseid-accent-ink); }
.brand { display: flex; min-width: 0; flex-wrap: wrap; align-items: center; gap: 6px 12px; }
.brand-organization { display: flex; min-width: 0; align-items: center; gap: 11px; color: inherit; text-decoration: none; }
a.brand-organization:hover .brand-name, a.brand-author:hover { text-decoration: underline; text-decoration-color: color-mix(in srgb, currentColor 40%, transparent); text-underline-offset: 3px; }
.brand-organization:focus-visible, .brand-author:focus-visible { border-radius: 2px; outline: 2px solid var(--proseid-accent); outline-offset: 3px; }
.brand img, .brand-fallback { width: 36px; height: 36px; flex: 0 0 36px; border-radius: min(var(--proseid-control-radius), 8px); object-fit: contain; }
.brand-fallback { display: grid; place-items: center; border: 1px solid var(--proseid-rule); background: var(--proseid-canvas); color: var(--proseid-ink); font: 600 13px/1 var(--proseid-display-font); letter-spacing: -.02em; }
.brand-copy { display: grid; min-width: 0; gap: 3px; }
.brand-name { overflow: hidden; font-size: 14px; font-weight: 500; line-height: 1.2; text-overflow: ellipsis; white-space: nowrap; }
.brand-note { color: var(--proseid-muted); font: 500 11px/1.2 var(--proseid-mono-font); }
.brand-author { display: inline-flex; flex: 0 0 auto; align-items: center; gap: 5px; color: var(--proseid-muted); font: 500 11px/1.2 var(--proseid-mono-font); text-decoration: none; }
.author-verified { width: 15px; height: 15px; color: var(--proseid-success); }
.proseid-brand { display: inline-flex; flex: 0 0 auto; align-items: center; gap: 8px; color: var(--proseid-ink); text-decoration: none; }
.proseid-brand-label { color: var(--proseid-muted); font: 500 10px/1 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; }
.proseid-brand .icon { width: 18px; height: 18px; }
.proseid-brand-name { font: 600 14px/1 var(--proseid-display-font); letter-spacing: -.04em; }
.proseid-brand:hover .proseid-brand-name { color: var(--proseid-accent-ink); }
.proseid-brand:focus-visible { border-radius: 2px; outline: 2px solid var(--proseid-accent); outline-offset: 4px; }
.proseid-brand.compact { gap: 6px; }
.proseid-brand.compact .icon { width: 16px; height: 16px; }
.proseid-brand.compact .proseid-brand-name { font-size: 13px; }
:is(h1, h2)[tabindex="-1"]:focus { outline: 0; }
h1 { max-width: 24ch; margin: 0; font: 500 clamp(26px, 5vw, 38px)/1.04 var(--proseid-display-font); letter-spacing: -.035em; text-wrap: balance; }
.description { max-width: 62ch; margin: 14px 0 0; color: var(--proseid-copy); font-size: 15px; line-height: 1.6; text-wrap: pretty; }
.schema-details { margin-top: 22px; border-top: 1px solid var(--proseid-rule); padding-top: 14px; }
.schema-details summary { display: inline-flex; width: fit-content; align-items: center; gap: 6px; color: var(--proseid-copy); font-size: 13px; font-weight: 500; cursor: pointer; list-style: none; }
.schema-details summary::-webkit-details-marker { display: none; }
.schema-details summary::before { width: 6px; height: 6px; margin: 0 3px 0 1px; border-right: 1.5px solid var(--proseid-muted); border-bottom: 1.5px solid var(--proseid-muted); content: ''; transform: rotate(-45deg); transition: transform .18s var(--proseid-ease); }
.schema-details[open] summary::before { transform: translateY(-2px) rotate(45deg); }
.schema-details summary:hover { color: var(--proseid-ink); }
.schema-details summary:focus-visible { border-radius: 2px; outline: 2px solid var(--proseid-accent); outline-offset: 3px; }
.schema-details-content { display: grid; gap: 16px; margin-top: 16px; }
.schema-title { color: var(--proseid-ink); font: 500 18px/1.2 var(--proseid-display-font); letter-spacing: -.025em; }
.schema-summary { margin: 0; color: var(--proseid-copy); font-size: 13px; line-height: 1.6; }
.temporal-context { display: flex; flex-wrap: wrap; gap: 6px 14px; color: var(--proseid-muted); font: 500 11px/1.4 var(--proseid-mono-font); }
.metadata-group { display: grid; gap: 7px; }
.metadata-label { color: var(--proseid-muted); font: 500 10px/1.4 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; }
.jurisdiction-list { display: flex; flex-wrap: wrap; gap: 6px; }
.jurisdiction { display: inline-flex; align-items: center; gap: 6px; border: 1px solid var(--proseid-rule); border-radius: min(var(--proseid-control-radius), 4px); padding: 4px 8px; color: var(--proseid-copy); font-size: 12px; line-height: 1.2; }
.jurisdiction code { color: var(--proseid-muted); font: 500 10px/1.2 var(--proseid-mono-font); }
.reference-list { display: grid; gap: 6px; margin: 0; padding-left: 18px; color: var(--proseid-copy); font-size: 13px; line-height: 1.5; }
.reference-list a { color: var(--proseid-ink); text-decoration-color: color-mix(in srgb, var(--proseid-ink) 35%, transparent); text-underline-offset: 3px; }
.reference-list a:hover { color: var(--proseid-accent-ink); text-decoration-color: currentColor; }
.status { display: flex; align-items: center; gap: 9px; margin-top: 18px; color: var(--proseid-muted); font: 500 10.5px/1.4 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; }
.status-dot { width: 6px; height: 6px; flex: 0 0 6px; background: transparent; box-shadow: inset 0 0 0 1.5px var(--proseid-muted); }
.status[data-state="checking"] .status-dot { background: var(--proseid-accent); box-shadow: none; animation: pulse 1s ease-in-out infinite; }
.status[data-state="ready"] { color: var(--proseid-success); }
.status[data-state="ready"] .status-dot { background: var(--proseid-success); box-shadow: none; }
.status[data-state="error"] { color: var(--proseid-accent-ink); }
.status[data-state="error"] .status-dot { background: var(--proseid-accent); box-shadow: none; }
.body { padding: calc(var(--proseid-body-pad) - 2px) var(--proseid-body-pad) var(--proseid-body-pad); border-radius: 0 0 var(--proseid-radius) var(--proseid-radius); background: color-mix(in srgb, var(--proseid-canvas) 55%, var(--proseid-surface)); }
`;

// src/styles/fields.js
var fieldsStyles = `.fields { display: grid; gap: var(--proseid-field-gap); }
.field { display: grid; gap: 8px; }
.field[hidden] { display: none; }
.label-row, .check-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.check-row .check { flex: 1 1 auto; }
.label { color: var(--proseid-ink); font-size: 13.5px; font-weight: 500; line-height: 1.35; }
.required { display: inline-flex; align-items: center; margin-left: 8px; border: 1px solid var(--proseid-rule); border-radius: min(var(--proseid-control-radius), 3px); padding: 2px 5px; color: var(--proseid-muted); font: 500 9.5px/1.2 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; vertical-align: 2px; }
.required[hidden] { display: none; }
.info-tip { position: relative; z-index: 1; flex: 0 0 auto; }
.info-trigger { display: grid; width: 26px; height: 26px; place-items: center; border: 0; border-radius: min(var(--proseid-control-radius), 4px); outline: 0; background: transparent; padding: 0; color: var(--proseid-muted); cursor: help; transition: color .16s ease; }
.info-trigger .icon { width: 17px; height: 17px; }
.info-trigger:hover { color: var(--proseid-ink); }
.info-trigger:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 1px; }
.info-popover { position: absolute; right: 0; bottom: calc(100% + 8px); width: min(270px, calc(100vw - 60px)); border-radius: min(var(--proseid-radius), 8px); background: var(--proseid-ink); box-shadow: 0 18px 36px -18px rgba(0, 0, 0, .45); padding: 10px 12px; color: var(--proseid-surface); font-size: 12px; font-weight: 400; line-height: 1.55; opacity: 0; visibility: hidden; transform: translateY(3px); transition: opacity .14s ease, transform .14s ease, visibility .14s; }
.info-popover::after { position: absolute; top: 100%; right: 0; left: 0; height: 9px; content: ''; }
.info-tip.open { z-index: 50; }
.info-tip.open .info-popover { opacity: 1; visibility: visible; transform: translateY(0); }
.checklist-boolean-name { display: contents; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; margin: -1px; padding: 0; border: 0; clip: rect(0, 0, 0, 0); white-space: nowrap; }
.boolean-field { min-width: 0; margin: 0; padding: 0; border: 0; }
.boolean-row { display: flex; min-width: 0; align-items: center; justify-content: space-between; gap: 18px; min-height: 60px; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-control-radius); background: var(--proseid-surface); padding: 12px 14px; }
.boolean-copy { display: flex; min-width: 0; align-items: center; gap: 8px; color: var(--proseid-copy); font-size: 14px; line-height: 1.5; }
.boolean-row .boolean-choice label { position: relative; display: grid; min-width: 56px; min-height: 34px; place-items: center; color: var(--proseid-muted); font: 600 11px/1 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; cursor: pointer; transition: color .16s ease; }
.boolean-row .boolean-choice label + label { border-left: 1px solid var(--proseid-rule); }
.boolean-row .boolean-choice label:hover { color: var(--proseid-ink); }
.boolean-row .boolean-choice label.selected { color: var(--proseid-ink); box-shadow: inset 0 -2px var(--proseid-accent); }
.boolean-row .boolean-choice input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.boolean-row .boolean-choice label:has(input:focus-visible) { outline: 2px solid var(--proseid-accent); outline-offset: 2px; }
.field.highlight, .field.warning, .field.success, .field.error { border: 1px solid color-mix(in srgb, var(--proseid-accent) 32%, var(--proseid-rule)); border-radius: var(--proseid-control-radius); background: color-mix(in srgb, var(--proseid-accent) 5%, var(--proseid-surface)); padding: 14px; }
.field.muted :is(.label, .boolean-copy, .check-copy) { color: var(--proseid-muted); }
.hint { color: var(--proseid-muted); font-size: 12.5px; line-height: 1.5; }
.field-message { border-left: 2px solid var(--proseid-accent); padding-left: 10px; color: var(--proseid-copy); font-size: 12.5px; line-height: 1.55; }
.field-message[hidden] { display: none; }
.control { width: 100%; min-height: 44px; border: 1px solid var(--proseid-field-rule); border-radius: var(--proseid-control-radius); outline: none; background: var(--proseid-surface); padding: 10px 13px; color: var(--proseid-ink); font-size: 14.5px; transition: border-color .16s ease, box-shadow .16s ease; }
.control::placeholder { color: var(--proseid-muted); opacity: 1; }
.control:hover { border-color: color-mix(in srgb, var(--proseid-ink) 70%, var(--proseid-rule)); }
.control:focus { border-color: var(--proseid-accent); box-shadow: inset 0 0 0 1px var(--proseid-accent); }
.control[aria-invalid="true"] { border-color: var(--proseid-accent); }
.control[aria-invalid="true"]:focus { box-shadow: inset 0 0 0 1px var(--proseid-accent), 0 0 0 3px color-mix(in srgb, var(--proseid-accent) 30%, transparent); }
select.control { appearance: none; background-image: linear-gradient(45deg, transparent calc(50% - .8px), var(--proseid-muted) calc(50% - .8px), var(--proseid-muted) calc(50% + .8px), transparent calc(50% + .8px)), linear-gradient(135deg, transparent calc(50% - .8px), var(--proseid-muted) calc(50% - .8px), var(--proseid-muted) calc(50% + .8px), transparent calc(50% + .8px)); background-position: calc(100% - 21px) 50%, calc(100% - 16px) 50%; background-size: 5px 5px; background-repeat: no-repeat; padding-right: 40px; }
textarea.control { min-height: 150px; resize: vertical; line-height: 1.6; }
.date-control { position: relative; width: 100%; }
.date-input { padding-right: 47px; font-variant-numeric: tabular-nums; }
.date-trigger { position: absolute; top: 50%; right: 5px; display: grid; width: 34px; height: 34px; place-items: center; border: 0; border-radius: max(0px, min(var(--proseid-control-radius), 999px) - 2px); outline: none; background: transparent; color: var(--proseid-muted); cursor: pointer; transform: translateY(-50%); }
.date-trigger:hover, .date-trigger[aria-expanded="true"] { color: var(--proseid-ink); }
.date-trigger:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 1px; }
.date-trigger svg { width: 17px; height: 17px; }
.date-panel { position: fixed; z-index: 2147483646; top: var(--date-top); left: var(--date-left); width: var(--date-width); max-height: calc(100dvh - 24px); overflow: auto; border: 1px solid var(--proseid-rule); border-radius: min(var(--proseid-radius) + 4px, 10px); background: var(--proseid-surface); box-shadow: 0 1px 2px rgba(23, 25, 26, .06), 0 24px 56px -24px rgba(23, 25, 26, .34); color: var(--proseid-ink); }
.date-panel-head { display: flex; min-height: 73px; align-items: center; justify-content: space-between; gap: 14px; padding: 14px 16px 12px; border-bottom: 1px solid var(--proseid-rule); }
.date-panel-title { display: grid; min-width: 0; gap: 2px; }
.date-panel-title span { color: var(--proseid-muted); font: 500 10px/1.4 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; }
.date-panel-title strong { overflow: hidden; font: 500 20px/1.15 var(--proseid-display-font); letter-spacing: -.03em; text-overflow: ellipsis; white-space: nowrap; }
.date-panel-period { display: flex; min-width: 0; align-items: center; gap: 8px; }
.date-year-select { height: 30px; border: 1px solid var(--proseid-field-rule); border-radius: var(--proseid-control-radius); outline: none; appearance: none; background-color: var(--proseid-surface); background-image: linear-gradient(45deg, transparent 50%, var(--proseid-muted) 50%), linear-gradient(135deg, var(--proseid-muted) 50%, transparent 50%); background-position: calc(100% - 16px) 50%, calc(100% - 12px) 50%; background-size: 4px 4px; background-repeat: no-repeat; padding: 0 29px 0 9px; color: var(--proseid-ink); font: 650 10px var(--font-mono, ui-monospace, monospace); cursor: pointer; }
.date-year-select:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 2px; }
.date-navigation { display: flex; gap: 5px; }
.date-navigation button { display: grid; width: 32px; height: 32px; place-items: center; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-control-radius); background: var(--proseid-surface); padding: 0; color: var(--proseid-copy); cursor: pointer; }
.date-navigation .icon { width: 16px; height: 16px; }
.date-navigation .previous .icon { transform: rotate(180deg); }
.date-navigation button:hover { border-color: color-mix(in srgb, var(--proseid-ink) 30%, var(--proseid-rule)); color: var(--proseid-ink); }
.date-navigation button:focus-visible, .date-grid button:focus-visible, .date-panel-footer button:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 2px; }
.date-weekdays, .date-week { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); }
.date-weekdays { padding: 12px 13px 4px; }
.date-weekdays span { color: var(--proseid-muted); font: 500 10px/1.4 var(--proseid-mono-font); letter-spacing: .05em; text-align: center; text-transform: uppercase; }
.date-week { gap: 2px; }
.date-grid { display: grid; gap: 2px; padding: 3px 13px 13px; }
.date-grid button { position: relative; display: grid; min-width: 0; aspect-ratio: 1; place-items: center; border: 0; border-radius: var(--proseid-control-radius); outline: none; background: transparent; color: var(--proseid-ink); font: 600 12px/1 var(--proseid-mono-font); font-variant-numeric: tabular-nums; cursor: pointer; }
.date-grid button:hover:not(:disabled) { background: var(--proseid-canvas); color: var(--proseid-ink); }
.date-grid button.outside { color: var(--proseid-muted); font-weight: 400; }
.date-grid button.today::after { position: absolute; bottom: 4px; width: 4px; height: 4px; background: var(--proseid-accent); content: ''; }
.date-grid button.selected { background: var(--proseid-accent-fill); color: var(--proseid-submit-ink); }
.date-grid button.selected::after { background: var(--proseid-submit-ink); }
.date-grid button:disabled { cursor: not-allowed; opacity: .24; }
.date-panel-footer { display: flex; justify-content: space-between; gap: 8px; border-top: 1px solid var(--proseid-rule); padding: 10px 14px 13px; }
.date-panel-footer button { min-height: 32px; border: 1px solid transparent; border-radius: var(--proseid-button-radius); background: transparent; padding: 6px 10px; color: var(--proseid-copy); font: 600 10.5px/1.3 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; cursor: pointer; }
.date-panel-footer button:hover:not(:disabled) { background: var(--proseid-canvas); color: var(--proseid-ink); }
.date-panel-footer button:disabled { cursor: not-allowed; opacity: .35; }
.date-panel-footer .today-action { border-color: color-mix(in srgb, var(--proseid-ink) 30%, var(--proseid-rule)); color: var(--proseid-ink); }
.check { position: relative; display: grid; grid-template-columns: auto 1fr; gap: 14px; align-items: center; min-height: 60px; padding: 14px; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-control-radius); background: var(--proseid-surface); cursor: pointer; transition: border-color .16s ease; }
.check:hover { border-color: color-mix(in srgb, var(--proseid-ink) 28%, var(--proseid-rule)); }
.check input { position: absolute; width: 1px; height: 1px; overflow: hidden; opacity: 0; pointer-events: none; }
.toggle-track { position: relative; width: 38px; height: 22px; margin-top: 1px; border: 1px solid var(--proseid-field-rule); border-radius: min(var(--proseid-control-radius), 999px); background: var(--proseid-canvas); transition: border-color .2s ease, background .2s ease; }
.toggle-track::after { position: absolute; top: 3px; left: 3px; width: 14px; height: 14px; border-radius: max(0px, min(var(--proseid-control-radius), 999px) - 2px); background: var(--proseid-muted); content: ''; transition: background .2s ease, transform .25s var(--proseid-ease); }
.check input:checked + .toggle-track { border-color: var(--proseid-accent); background: var(--proseid-accent); }
.check input:checked + .toggle-track::after { background: var(--proseid-submit-ink); transform: translateX(16px); }
.check input:focus-visible + .toggle-track { outline: 2px solid var(--proseid-accent); outline-offset: 3px; }
.check-copy { color: var(--proseid-copy); font-size: 14px; line-height: 1.5; }
.error { min-height: 0; color: var(--proseid-accent-ink); font-size: 12.5px; line-height: 1.5; }
.form-error { margin-bottom: 18px; border: 1px solid color-mix(in srgb, var(--proseid-accent) 40%, var(--proseid-rule)); border-left-width: 2px; border-radius: var(--proseid-control-radius); background: color-mix(in srgb, var(--proseid-accent) 6%, var(--proseid-surface)); padding: 12px 14px; color: var(--proseid-accent-ink); font-size: 13px; line-height: 1.5; }
`;

// src/styles/actions.js
var actionsStyles = `.actions { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 18px; margin-top: 28px; padding-top: 22px; border-top: 1px solid var(--proseid-rule); }
.action-meta { display: flex; min-width: 0; align-items: center; justify-content: flex-end; }
.standard-form-actions { grid-template-columns: minmax(0, 1fr); }
.standard-form-actions .submit { display: flex; width: 100%; align-items: center; justify-content: center; text-align: center; }
.privacy { display: flex; align-items: flex-start; gap: 8px; color: var(--proseid-muted); font-size: 12px; line-height: 1.55; }
.privacy svg { width: 14px; height: 14px; flex: 0 0 14px; margin-top: 2px; }
.submit { display: inline-flex; min-width: 132px; min-height: 46px; align-items: center; justify-content: center; gap: 10px; border: 1px solid var(--proseid-ink); border-radius: var(--proseid-button-radius); background: var(--proseid-ink); padding: 12px 20px; color: var(--proseid-surface); font: 600 11.5px/1.3 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; cursor: pointer; transition: background .16s ease, border-color .16s ease, color .16s ease, opacity .16s ease; }
.submit:hover:not(:disabled) { border-color: var(--proseid-accent-fill); background: var(--proseid-accent-fill); color: var(--proseid-submit-ink); }
.submit:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 3px; }
.submit:disabled { cursor: not-allowed; opacity: .4; }
.submit[aria-busy="true"] { opacity: 1; }
.button-spinner { width: 14px; height: 14px; flex: 0 0 14px; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: button-spin .7s linear infinite; }
.button-label { white-space: nowrap; }
.validation-navigator-slot { position: relative; z-index: 40; display: flex; height: 46px; min-width: 46px; flex: 0 0 auto; justify-content: flex-end; pointer-events: none; }
.validation-navigator { display: flex; width: fit-content; height: 46px; max-width: 100%; flex: 0 0 auto; align-items: stretch; border: 1px solid transparent; border-radius: var(--proseid-control-radius); background: transparent; box-shadow: none; pointer-events: auto; transition: border-color .18s ease, background .18s ease, box-shadow .22s ease; }
.validation-navigator[data-open="true"] { border-color: color-mix(in srgb, var(--proseid-ink) 13%, var(--proseid-rule)); background: color-mix(in srgb, var(--proseid-surface) 94%, transparent); box-shadow: 0 18px 42px -22px rgba(18, 20, 19, .66); backdrop-filter: blur(14px); }
.validation-orb { position: relative; z-index: 1; display: grid; width: 44px; height: 44px; flex: 0 0 44px; place-items: center; border: 0; border-radius: var(--proseid-button-radius); outline: 0; background: var(--proseid-ink); padding: 0; color: var(--proseid-surface); font: 600 12px/1 var(--proseid-mono-font); font-variant-numeric: tabular-nums; cursor: pointer; transition: border-radius .22s ease, filter .16s ease; }
.validation-orb-value { display: grid; grid-area: 1 / 1; place-items: center; }
.validation-orb-value .icon { width: 18px; height: 18px; }
.validation-orb:hover { filter: brightness(.94); }
.validation-navigator[data-open="true"] .validation-orb { border-radius: 0 var(--proseid-control-radius) var(--proseid-control-radius) 0; }
.validation-orb:focus-visible, .validation-jump:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 3px; }
.validation-navigator[data-state="needed"] .validation-orb, .validation-navigator[data-state="attention"] .validation-orb { background: var(--proseid-accent-fill); color: var(--proseid-submit-ink); }
.validation-navigator[data-state="ready"] .validation-orb { background: var(--proseid-success); color: var(--proseid-surface); }
.validation-navigator[data-state="checking"] .validation-orb::before { width: 16px; height: 16px; grid-area: 1 / 1; border: 2px solid color-mix(in srgb, var(--proseid-surface) 30%, transparent); border-top-color: var(--proseid-surface); border-radius: 50%; content: ''; animation: validation-spin .8s linear infinite; }
.validation-reveal { width: 0; min-width: 0; overflow: hidden; opacity: 0; pointer-events: none; transform: translateX(-8px); transition: width .34s cubic-bezier(.22, 1, .36, 1), opacity .18s ease, transform .34s cubic-bezier(.22, 1, .36, 1); }
.validation-navigator[data-open="true"] .validation-reveal { width: min(292px, calc(100cqw - 82px)); opacity: 1; transform: translateX(0); }
.validation-navigator[data-open="true"] .validation-reveal { pointer-events: auto; }
.validation-jump { display: grid; width: 100%; height: 44px; grid-template-columns: minmax(0, 1fr) 42px; align-items: stretch; border: 0; outline: 0; background: transparent; padding: 0; color: var(--proseid-ink); text-align: left; cursor: pointer; }
.validation-copy { display: grid; min-width: 0; align-content: center; gap: 2px; padding: 6px 12px 6px 13px; }
.validation-label, .validation-detail { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.validation-label { font-size: 12.5px; font-weight: 500; line-height: 1.2; }
.validation-detail { color: var(--proseid-muted); font: 500 9.5px/1.25 var(--proseid-mono-font); letter-spacing: .04em; text-transform: uppercase; }
.validation-arrow { display: grid; place-items: center; border-left: 1px solid var(--proseid-rule); color: var(--proseid-muted); }
.validation-arrow .icon { width: 16px; height: 16px; }
.validation-navigator[data-state="ready"] .validation-label, .validation-navigator[data-state="ready"] .validation-arrow { color: var(--proseid-success); }
@keyframes validation-spin { to { transform: rotate(360deg); } }
.eyebrow { color: var(--proseid-muted); font: 500 10.5px/1.4 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; }
.primary-action, .secondary-action { min-height: 44px; border-radius: var(--proseid-button-radius); padding: 11px 18px; font: 600 11px/1.3 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; white-space: nowrap; cursor: pointer; transition: background .16s ease, border-color .16s ease, color .16s ease; }
.primary-action { border: 1px solid var(--proseid-ink); background: var(--proseid-ink); color: var(--proseid-surface); }
.primary-action:hover:not(:disabled) { border-color: var(--proseid-accent-fill); background: var(--proseid-accent-fill); color: var(--proseid-submit-ink); }
.secondary-action { border: 1px solid color-mix(in srgb, var(--proseid-ink) 30%, var(--proseid-rule)); background: transparent; color: var(--proseid-ink); }
.secondary-action:hover:not(:disabled) { border-color: var(--proseid-ink); background: var(--proseid-ink); color: var(--proseid-surface); }
.primary-action:disabled, .secondary-action:disabled { cursor: not-allowed; opacity: .45; }
.primary-action:focus-visible, .secondary-action:focus-visible, .review-change:focus-visible, .boolean-choice button:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 3px; }

`;

// src/styles/experiences.js
var experiencesStyles = `.guided-layout { display: grid; grid-template-columns: minmax(150px, .62fr) minmax(0, 1.55fr); gap: clamp(24px, 5vw, 54px); align-items: start; min-height: 390px; }
.guided-path { position: sticky; top: 20px; min-width: 0; }
.guided-path-heading { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; color: var(--proseid-muted); font: 500 10px/1.4 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; }
.guided-path-heading strong { color: var(--proseid-ink); font: 500 17px/1 var(--proseid-display-font); letter-spacing: -.02em; text-transform: none; }
.guided-progress { height: 2px; margin: 12px 0 17px; overflow: hidden; background: var(--proseid-rule); }
.guided-progress span { display: block; height: 100%; background: var(--proseid-accent); transition: width .3s var(--proseid-ease); }
.guided-path ol { display: grid; max-height: min(48dvh, 440px); gap: 3px; overflow-y: auto; margin: 0; padding: 2px 7px 2px 2px; outline: 0; list-style: none; scrollbar-gutter: stable; scrollbar-width: thin; scrollbar-color: transparent transparent; }
.guided-path ol:hover, .guided-path ol:focus, .guided-path ol:focus-within { scrollbar-color: var(--proseid-rule) transparent; }
.guided-path ol:focus-visible { outline: 1px solid var(--proseid-accent); outline-offset: 2px; }
.guided-path ol::-webkit-scrollbar { width: 6px; }
.guided-path ol::-webkit-scrollbar-track { background: transparent; }
.guided-path ol::-webkit-scrollbar-thumb { border-radius: 999px; background: transparent; }
.guided-path ol:hover::-webkit-scrollbar-thumb, .guided-path ol:focus::-webkit-scrollbar-thumb, .guided-path ol:focus-within::-webkit-scrollbar-thumb { background: var(--proseid-rule); }
.guided-path li { min-width: 0; border: 1px solid transparent; border-radius: var(--proseid-control-radius); transition: border-color .2s ease, background-color .2s ease; }
.guided-path li + li { margin-top: 4px; }
.guided-path li.active { margin-right: 2px; border-color: var(--proseid-rule); background-color: var(--proseid-surface); box-shadow: inset 2px 0 var(--proseid-accent); }
.guided-path-button { display: grid; width: 100%; grid-template-columns: auto minmax(0, 1fr); align-items: start; gap: 9px; border: 0; background: transparent; padding: 7px 8px; color: var(--proseid-muted); text-align: left; cursor: pointer; }
.guided-path-button:disabled { cursor: default; }
.guided-marker { display: grid; width: 16px; height: 16px; margin-top: 1px; place-items: center; border: 1px solid color-mix(in srgb, var(--proseid-ink) 25%, var(--proseid-rule)); border-radius: 2px; color: var(--proseid-surface); }
.guided-marker .icon { width: 12px; height: 12px; }
.answered .guided-marker { border-color: var(--proseid-success); background: var(--proseid-success); }
.active .guided-marker { border-color: var(--proseid-accent); background: var(--proseid-surface); box-shadow: inset 0 0 0 3px var(--proseid-surface), inset 0 0 0 8px var(--proseid-accent); }
:host([data-proseid-shape="capsule"]) .guided-path li.active { box-shadow: none; }
.active.answered .guided-marker { border: 1px solid var(--proseid-success); background: var(--proseid-success); box-shadow: none; }
.guided-path-copy { display: grid; min-width: 0; gap: 2px; }
.guided-path-copy strong, .guided-path-copy small { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.guided-path-copy strong { color: var(--proseid-copy); font-size: 12.5px; font-weight: 500; }
.active .guided-path-copy strong { color: var(--proseid-ink); }
.guided-path-copy small { color: var(--proseid-muted); font: 500 10px/1.4 var(--proseid-mono-font); }
.guided-index { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 18px; color: var(--proseid-muted); font: 500 10px/1.4 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; }
.guided-index small { max-width: 240px; color: var(--proseid-muted); font: 400 12px/1.45 var(--proseid-font); letter-spacing: 0; text-align: right; text-transform: none; }
.guided-question { display: flex; min-height: clamp(360px, 48dvh, 480px); flex-direction: column; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-radius); background: var(--proseid-surface); padding: clamp(20px, 3.4vw, 31px); }
.guided-field-slot { min-height: 0; }
.guided-field-slot .label, .guided-field-slot .check-copy { color: var(--proseid-ink); font: 500 clamp(20px, 4vw, 26px)/1.2 var(--proseid-display-font); letter-spacing: -.03em; text-wrap: balance; }
.guided-field-slot .control { margin-top: 11px; min-height: 48px; font-size: 15px; }
.guided-navigation { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: auto; padding-top: 18px; border-top: 1px solid var(--proseid-rule); }
.guided-path[hidden], .guided-question[hidden], .guided-review[hidden], .field-parking[hidden] { display: none !important; }
.guided-navigation > .validation-navigator-slot { min-width: 46px; max-width: 338px; flex: 1 1 46px; }
.guided-navigation > .primary-action, .guided-navigation > .secondary-action, .guided-review-actions > .primary-action, .guided-review-actions > .secondary-action, .guided-review-actions > .submit { flex: 0 0 auto; white-space: nowrap; }
.guided-review { grid-column: 1 / -1; width: 100%; min-width: 0; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-radius); background: var(--proseid-surface); padding: clamp(20px, 3.4vw, 31px); }
.review-head h2, .experience-head h2, .checklist-title h2 { margin: 7px 0 0; font: 500 clamp(24px, 4vw, 30px)/1.08 var(--proseid-display-font); letter-spacing: -.035em; text-wrap: balance; }
.review-head p, .experience-head p, .checklist-title p { max-width: 62ch; margin: 10px 0 0; color: var(--proseid-copy); font-size: 14px; line-height: 1.6; text-wrap: pretty; }
.review-list { margin-top: 24px; border-top: 1px solid var(--proseid-rule); }
.review-row { display: flex; align-items: flex-start; justify-content: space-between; gap: 18px; padding: 14px 0; border-bottom: 1px solid var(--proseid-rule); }
.review-answer { display: grid; min-width: 0; gap: 4px; }
.review-answer small { color: var(--proseid-muted); font: 500 10px/1.4 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; }
.review-answer strong { overflow-wrap: anywhere; color: var(--proseid-ink); font-size: 14px; font-weight: 500; }
.review-change { border: 0; background: transparent; padding: 4px 0; color: var(--proseid-ink); font-size: 13px; font-weight: 500; text-decoration: underline; text-decoration-color: color-mix(in srgb, var(--proseid-ink) 35%, transparent); text-underline-offset: 3px; cursor: pointer; }
.review-change:hover { color: var(--proseid-accent-ink); text-decoration-color: currentColor; }
.review-change:focus-visible { border-radius: 2px; outline: 2px solid var(--proseid-accent); outline-offset: 3px; }
.guided-review .privacy { margin-top: 20px; }
.guided-review-readiness { display: flex; min-width: 0; justify-content: flex-end; margin-top: 17px; padding-top: 18px; border-top: 1px solid var(--proseid-rule); }
.guided-review-readiness > .validation-navigator-slot { width: min(338px, 100%); max-width: 100%; flex: 0 1 338px; container-type: inline-size; }
.guided-review-readiness .validation-navigator[data-open="true"] { width: 100%; }
.guided-review-readiness .validation-navigator[data-open="true"] .validation-reveal { width: auto; flex: 1 1 auto; }
.guided-review-actions { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 12px; }

.determination-layout { display: grid; grid-template-columns: minmax(0, 1fr); align-items: start; width: min(100%, 760px); margin-inline: auto; }
.experience-head { margin-bottom: 23px; }
.determination-activity { display: inline-flex; align-items: center; gap: 9px; margin-top: 22px; color: var(--proseid-muted); font: 500 12px/1.5 var(--proseid-mono-font); }
.determination-activity i { width: 6px; height: 6px; flex: 0 0 6px; background: var(--proseid-success); }
.determination-activity.evaluating i { background: var(--proseid-accent); animation: pulse 1s ease-in-out infinite; }
.determination > .actions { grid-template-columns: minmax(0, 1fr) auto; width: min(100%, 760px); margin-inline: auto; }
.determination > .actions .submit { grid-column: 2; width: 100%; }

.checklist { display: grid; gap: 28px; }
.checklist-head { padding-bottom: 22px; border-bottom: 1px solid var(--proseid-rule); }
.checklist-progress { min-width: 150px; }
.checklist-progress strong { display: block; font: 500 26px/1 var(--proseid-display-font); font-variant-numeric: tabular-nums; letter-spacing: -.03em; }
.checklist-progress > span { display: block; margin-top: 6px; color: var(--proseid-muted); font: 500 10px/1.4 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; }
.checklist-progress-rail { height: 2px; margin-top: 11px; overflow: hidden; background: var(--proseid-rule); }
.checklist-progress-rail i { display: block; height: 100%; background: var(--proseid-accent); transition: width .3s var(--proseid-ease); }
.checklist-completion { position: sticky; bottom: 12px; z-index: 30; grid-template-columns: auto minmax(0, 1fr) auto; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-radius); background: color-mix(in srgb, var(--proseid-surface) 92%, transparent); padding: 11px 12px; box-shadow: 0 1px 2px rgba(23, 25, 26, .04), 0 18px 40px -26px rgba(23, 25, 26, .4); backdrop-filter: blur(16px); }
/* Keep whatever gets the focus clear of the bar that sticks to the bottom. */
.checklist-section :is(input, select, textarea, button) { scroll-margin-bottom: 110px; }
.checklist-section { display: grid; grid-template-columns: 145px minmax(0, 1fr); gap: 24px; }
.checklist-section h3 { margin: 0; font: 500 18px/1.2 var(--proseid-display-font); letter-spacing: -.025em; }
.checklist-section-head p { margin: 7px 0 0; color: var(--proseid-copy); font-size: 13px; line-height: 1.55; }
.checklist-context-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--proseid-field-gap); }
.checklist-context-grid .field:has(textarea) { grid-column: 1 / -1; }
.checklist-control-list { display: grid; gap: 10px; }
.checklist-control-list .field { border: 1px solid var(--proseid-rule); border-radius: var(--proseid-control-radius); background: var(--proseid-surface); padding: 15px; }
.checklist-control-list .field:has(.check-row) { padding: 10px 12px; }
.checklist-control-list .check { min-height: 44px; border: 0; padding: 0; }
.checklist-control-list .error:empty { display: none; }
.checklist-boolean { display: flex; align-items: center; justify-content: space-between; gap: 18px; }
.checklist-boolean-copy { display: flex; min-width: 0; align-items: center; gap: 7px; }
.boolean-choice { display: inline-flex; flex: 0 0 auto; overflow: hidden; border: 1px solid var(--proseid-field-rule); border-radius: var(--proseid-control-radius); background: var(--proseid-surface); }
.boolean-choice button { min-width: 56px; min-height: 34px; border: 0; background: transparent; color: var(--proseid-muted); font: 600 11px/1 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; cursor: pointer; transition: color .16s ease; }
.boolean-choice button + button { border-left: 1px solid var(--proseid-rule); }
.boolean-choice button:hover { color: var(--proseid-ink); }
.boolean-choice button:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: -2px; }
.boolean-choice button.selected { color: var(--proseid-ink); box-shadow: inset 0 -2px var(--proseid-accent); }
.empty-state { border: 1px solid var(--proseid-rule); border-radius: var(--proseid-control-radius); padding: 25px; color: var(--proseid-copy); text-align: center; }
`;

// src/styles/completion.js
var completionStyles = `.signature-overlay { position: fixed; z-index: 2147483647; inset: 0; display: grid; place-items: center; background: rgba(18, 20, 19, .62); padding: 20px; }
.signature-dialog { width: min(480px, 100%); max-height: calc(100vh - 40px); overflow: auto; border: 1px solid var(--proseid-rule); border-radius: min(var(--proseid-radius) + 4px, 10px); background: var(--proseid-surface); box-shadow: 0 1px 2px rgba(23, 25, 26, .06), 0 28px 72px -28px rgba(0, 0, 0, .4); padding: 26px; }
.signature-eyebrow { margin-bottom: 9px; color: var(--proseid-muted); font: 500 10px/1.4 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; }
.signature-dialog h2 { margin: 0; color: var(--proseid-ink); font: 500 26px/1.08 var(--proseid-display-font); letter-spacing: -.035em; }
.signature-help { margin: 10px 0 0; color: var(--proseid-copy); font-size: 13px; line-height: 1.6; }
.signature-form { display: grid; gap: 10px; margin-top: 21px; }
.signature-label { color: var(--proseid-ink); font-size: 13px; font-weight: 500; }
.signature-input { width: 100%; min-height: 44px; border: 1px solid var(--proseid-field-rule); border-radius: var(--proseid-control-radius); outline: 0; background: var(--proseid-surface); padding: 10px 12px; color: var(--proseid-ink); }
.signature-input:focus { border-color: var(--proseid-accent); box-shadow: inset 0 0 0 1px var(--proseid-accent); }
.signature-acknowledgement { position: relative; display: grid; grid-template-columns: auto 1fr; align-items: start; gap: 10px; margin-top: 5px; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-control-radius); padding: 12px; color: var(--proseid-copy); font-size: 10px; line-height: 1.55; cursor: pointer; }
.signature-acknowledgement input { position: absolute; width: 1px; height: 1px; overflow: hidden; opacity: 0; }
.signature-toggle { position: relative; width: 34px; height: 20px; margin-top: 1px; border: 1px solid var(--proseid-field-rule); border-radius: min(var(--proseid-control-radius), 999px); background: var(--proseid-canvas); }
.signature-toggle::after { position: absolute; top: 3px; left: 3px; width: 12px; height: 12px; border-radius: max(0px, min(var(--proseid-control-radius), 999px) - 2px); background: var(--proseid-muted); content: ''; transition: transform .16s ease, background .16s ease; }
.signature-acknowledgement input:checked + .signature-toggle { border-color: var(--proseid-accent); background: var(--proseid-accent); }
.signature-acknowledgement input:checked + .signature-toggle::after { background: var(--proseid-submit-ink); transform: translateX(14px); }
.signature-acknowledgement input:focus-visible + .signature-toggle { outline: 2px solid var(--proseid-accent); outline-offset: 2px; }
.signature-error { min-height: 15px; margin: 0; color: var(--proseid-accent-ink); font-size: 12px; line-height: 1.45; }
.signature-actions { display: flex; justify-content: flex-end; gap: 9px; margin-top: 4px; }
.signature-cancel, .signature-confirm { min-height: 42px; border-radius: var(--proseid-button-radius); padding: 10px 16px; font: 600 11px/1.3 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; cursor: pointer; transition: background .16s ease, border-color .16s ease, color .16s ease; }
.signature-cancel { border: 1px solid color-mix(in srgb, var(--proseid-ink) 30%, var(--proseid-rule)); background: transparent; color: var(--proseid-ink); }
.signature-confirm { border: 1px solid var(--proseid-ink); background: var(--proseid-ink); color: var(--proseid-surface); }
.signature-confirm:hover:not(:disabled) { border-color: var(--proseid-accent-fill); background: var(--proseid-accent-fill); color: var(--proseid-submit-ink); }
.signature-cancel:focus-visible, .signature-confirm:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 2px; }
.skeleton { padding: 30px; }
.skeleton-line { height: 12px; margin: 10px 0; border-radius: 2px; background: linear-gradient(90deg, var(--proseid-canvas), var(--proseid-skeleton-glow), var(--proseid-canvas)); background-size: 200% 100%; animation: shimmer 1.2s linear infinite; }
.skeleton-line:nth-child(2) { width: 62%; height: 30px; margin-top: 28px; }
.skeleton-line:nth-child(3) { width: 82%; }
.completion-view { width: min(100%, 680px); margin: 0 auto; padding: 36px 30px 32px; text-align: left; }
.completion-summary { display: grid; grid-template-columns: 40px minmax(0, 1fr); align-items: start; gap: 16px; }
.completion-summary-copy { min-width: 0; }
.seal { display: grid; width: 40px; height: 40px; place-items: center; border: 1px solid color-mix(in srgb, var(--proseid-success) 34%, var(--proseid-rule)); border-radius: min(var(--proseid-control-radius), 999px); background: var(--proseid-success-tint); color: var(--proseid-success); }
.seal .icon { width: 20px; height: 20px; }
.completion-view h1 { max-width: none; margin: 2px 0 0; font: 500 28px/1.08 var(--proseid-display-font); letter-spacing: -.035em; text-wrap: balance; }
.completion-summary p { max-width: 54ch; margin: 8px 0 0; color: var(--proseid-copy); font-size: 14px; line-height: 1.6; }
.recorded-result { margin: 26px 0 0; overflow: hidden; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-radius); background: var(--proseid-surface); text-align: left; }
.recorded-result-head { padding: 18px 20px 16px; border-bottom: 1px solid var(--proseid-rule); }
.completion-view .recorded-result-head h2 { margin: 6px 0 0; color: var(--proseid-ink); font: 500 21px/1.15 var(--proseid-display-font); letter-spacing: -.03em; }
.completion-view .recorded-result-head p { max-width: none; margin: 6px 0 0; color: var(--proseid-copy); font-size: 13px; line-height: 1.55; }
.recorded-outcomes { display: grid; padding: 0 20px; }
.recorded-outcome { padding: 16px 0; border-bottom: 1px solid var(--proseid-rule); }
.recorded-outcome:last-child { border-bottom: 0; }
.recorded-outcome small { display: block; color: var(--proseid-muted); font: 500 10.5px/1.4 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; }
.recorded-outcome strong { display: block; margin-top: 6px; color: var(--proseid-ink); font: 500 19px/1.2 var(--proseid-display-font); letter-spacing: -.025em; overflow-wrap: anywhere; }
.completion-view .recorded-outcome p { max-width: none; margin: 6px 0 0; color: var(--proseid-copy); font-size: 13px; line-height: 1.55; }
.recorded-notices { margin: 0 20px 18px; padding-top: 16px; border-top: 1px solid var(--proseid-rule); }
.recorded-notices ul { display: grid; gap: 8px; margin: 10px 0 0; padding: 0; list-style: none; }
.recorded-notices li { position: relative; padding-left: 16px; color: var(--proseid-copy); font-size: 13.5px; line-height: 1.55; }
.recorded-notices li::before { position: absolute; top: .58em; left: 0; width: 6px; height: 6px; background: var(--proseid-accent); content: ''; }
.receipt { width: fit-content; max-width: 100%; margin: 12px 0 0; border: 1px solid var(--proseid-rule); border-radius: min(var(--proseid-control-radius), 4px); background: transparent; padding: 5px 8px; color: var(--proseid-muted); font: 500 11px/1.4 var(--proseid-mono-font); overflow-wrap: anywhere; }
.receipt-copy { margin: 20px 0 0; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-radius); background: color-mix(in srgb, var(--proseid-canvas) 60%, var(--proseid-surface)); padding: 18px 20px 16px; text-align: left; }
.receipt-copy h2 { margin: 0; color: var(--proseid-ink); font: 500 17px/1.25 var(--proseid-display-font); letter-spacing: -.02em; }
.completion-view .receipt-help { max-width: none; margin: 5px 0 0; color: var(--proseid-copy); font-size: 13px; line-height: 1.55; }
.receipt-form { margin-top: 14px; }
.receipt-field { display: grid; gap: 8px; }
.receipt-label { color: var(--proseid-ink); font-size: 13px; font-weight: 500; }
.receipt-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px; }
.receipt-input { width: 100%; min-width: 0; min-height: 44px; border: 1px solid var(--proseid-field-rule); border-radius: var(--proseid-control-radius); outline: none; background: var(--proseid-surface); padding: 10px 13px; color: var(--proseid-ink); font-size: 14.5px; transition: border-color .16s ease, box-shadow .16s ease; }
.receipt-input:hover { border-color: color-mix(in srgb, var(--proseid-ink) 70%, var(--proseid-rule)); }
.receipt-input:focus { border-color: var(--proseid-accent); box-shadow: inset 0 0 0 1px var(--proseid-accent); }
.receipt-input[aria-invalid="true"] { border-color: var(--proseid-accent); }
.receipt-button { display: inline-flex; min-height: 44px; align-items: center; justify-content: center; gap: 8px; border: 1px solid var(--proseid-ink); border-radius: var(--proseid-button-radius); background: var(--proseid-ink); padding: 11px 18px; color: var(--proseid-surface); font: 600 11px/1.3 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; white-space: nowrap; cursor: pointer; transition: background .16s ease, border-color .16s ease, color .16s ease, opacity .16s ease; }
.receipt-button:hover:not(:disabled) { border-color: var(--proseid-accent-fill); background: var(--proseid-accent-fill); color: var(--proseid-submit-ink); }
.receipt-button:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 3px; }
.receipt-button:disabled { cursor: not-allowed; opacity: .4; }
.receipt-button[aria-busy="true"] { opacity: 1; }
.completion-view .receipt-status { min-height: 18px; max-width: none; margin: 0; color: var(--proseid-muted); font-size: 12.5px; line-height: 1.5; }
.completion-view .receipt-status[data-state="sent"] { color: var(--proseid-success); }
.completion-view .receipt-status[data-state="error"] { color: var(--proseid-accent-ink); }
.completion-view .receipt-test { margin: 18px 0 0 56px; color: var(--proseid-muted); font-size: 12.5px; }
.handoff-next { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px 20px; margin: 24px 0 0; border-top: 1px solid var(--proseid-rule); padding-top: 20px; }
.handoff-next-copy { display: grid; min-width: 0; flex: 1 1 260px; gap: 5px; }
.handoff-next h2 { margin: 0; color: var(--proseid-ink); font: 500 19px/1.2 var(--proseid-display-font); letter-spacing: -.025em; overflow-wrap: anywhere; }
.completion-view .handoff-because { max-width: 60ch; margin: 0; color: var(--proseid-copy); font-size: 13.5px; line-height: 1.55; }
.handoff-continue { flex: 0 0 auto; }
`;

// src/styles/appearance.js
var appearanceStyles = `:host([data-proseid-shell="flat"]) .shell { border-color: transparent; box-shadow: none; }
:host([data-proseid-shell="flat"]) .ledger { height: 2px; }
:host([data-proseid-fields="underline"]) .control { border-width: 0 0 1px; border-radius: 0; background: transparent; padding-right: 0; padding-left: 0; }
:host([data-proseid-fields="underline"]) .control:focus { border-color: var(--proseid-accent); box-shadow: 0 2px 0 -1px var(--proseid-accent); }
:host([data-proseid-fields="underline"]) .check { border-width: 0 0 1px; border-radius: 0; background: transparent; padding-right: 0; padding-left: 0; }
:host([data-proseid-fields="underline"]) .receipt-input { border-width: 0 0 1px; border-radius: 0; background: transparent; padding-right: 0; padding-left: 0; }
:host([data-proseid-density="compact"]) .brands { gap: 12px; margin-bottom: 14px; }
:host([data-proseid-density="compact"]) .schema-details { margin-top: 12px; padding-top: 10px; }
:host([data-proseid-density="compact"]) .schema-details-content { gap: 9px; margin-top: 9px; }
:host([data-proseid-density="compact"]) .status { margin-top: 14px; }
:host([data-proseid-density="compact"]) .field { gap: 5px; }
:host([data-proseid-density="compact"]) .field.highlight,
:host([data-proseid-density="compact"]) .field.warning,
:host([data-proseid-density="compact"]) .field.success,
:host([data-proseid-density="compact"]) .field.error { padding: 9px; }
:host([data-proseid-density="compact"]) .control { min-height: 40px; padding-top: 7px; padding-bottom: 7px; }
:host([data-proseid-density="compact"]) textarea.control { min-height: 112px; }
:host([data-proseid-density="compact"]) .boolean-row { min-height: 50px; gap: 12px; padding: 9px 11px; }
:host([data-proseid-density="compact"]) .check { min-height: 50px; gap: 10px; padding: 9px 11px; }
:host([data-proseid-density="compact"]) .actions { gap: 12px; margin-top: 15px; padding-top: 13px; }

:host([data-proseid-density="compact"]) .guided-layout { min-height: 300px; gap: clamp(18px, 3vw, 30px); }
:host([data-proseid-density="compact"]) .guided-path { top: 14px; }
:host([data-proseid-density="compact"]) .guided-progress { margin: 9px 0 12px; }
:host([data-proseid-density="compact"]) .guided-path li + li { margin-top: 2px; }
:host([data-proseid-density="compact"]) .guided-path-button { gap: 7px; padding: 5px 6px; }
:host([data-proseid-density="compact"]) .guided-index { margin-bottom: 12px; }
:host([data-proseid-density="compact"]) .guided-question { min-height: clamp(280px, 38dvh, 370px); padding: clamp(16px, 2.4vw, 22px); }
:host([data-proseid-density="compact"]) .guided-field-slot .control { margin-top: 8px; min-height: 40px; }
:host([data-proseid-density="compact"]) .guided-navigation { padding-top: 12px; }
:host([data-proseid-density="compact"]) .guided-review { padding: clamp(16px, 2.4vw, 22px); }
:host([data-proseid-density="compact"]) .review-list { margin-top: 17px; }
:host([data-proseid-density="compact"]) .review-row { gap: 13px; padding: 10px 0; }
:host([data-proseid-density="compact"]) .guided-review .privacy { margin-top: 14px; }
:host([data-proseid-density="compact"]) .guided-review-readiness { margin-top: 12px; padding-top: 12px; }
:host([data-proseid-density="compact"]) .guided-review-actions { margin-top: 9px; }

:host([data-proseid-density="compact"]) .experience-head { margin-bottom: 16px; }
:host([data-proseid-density="compact"]) .determination-activity { margin-top: 15px; }

:host([data-proseid-density="compact"]) .checklist { gap: 18px; }
:host([data-proseid-density="compact"]) .checklist-head { padding-bottom: 14px; }
:host([data-proseid-density="compact"]) .checklist-progress-rail { margin-top: 8px; }
:host([data-proseid-density="compact"]) .checklist-section { gap: 16px; }
:host([data-proseid-density="compact"]) .checklist-section-head p { margin-top: 5px; }
:host([data-proseid-density="compact"]) .checklist-control-list { gap: 7px; }
:host([data-proseid-density="compact"]) .checklist-control-list .field { padding: 11px; }
:host([data-proseid-density="compact"]) .checklist-control-list .field:has(.check-row) { padding: 8px 10px; }
:host([data-proseid-density="compact"]) .checklist-control-list .check { min-height: 40px; padding: 0; }
:host([data-proseid-density="compact"]) .checklist-completion { bottom: 8px; padding: 8px 9px; }

:host([data-proseid-density="compact"]) .signature-dialog { padding: 20px; }
:host([data-proseid-density="compact"]) .signature-form { margin-top: 16px; }
:host([data-proseid-density="compact"]) .completion-view { padding: 22px; }
:host([data-proseid-density="compact"]) .recorded-result { margin-top: 15px; }
:host([data-proseid-density="compact"]) .recorded-result-head { padding: 13px 15px 11px; }
:host([data-proseid-density="compact"]) .recorded-outcomes { padding: 0 15px; }
:host([data-proseid-density="compact"]) .recorded-outcome { padding: 11px 0; }
:host([data-proseid-density="compact"]) .recorded-notices { margin: 0 15px 13px; padding-top: 10px; }
:host([data-proseid-density="compact"]) .receipt-copy { margin-top: 14px; padding: 13px 15px; }
`;

// src/styles/responsive.js
var responsiveStyles = `@keyframes shimmer { to { background-position: -200% 0; } }
@keyframes pulse { 50% { opacity: .35; transform: scale(.8); } }
@keyframes ledger-loading { from { transform: translateX(-105%); } to { transform: translateX(295%); } }
@keyframes button-spin { to { transform: rotate(360deg); } }
@container (max-width: 720px) {
	.guided-layout, .determination-layout, .checklist-section { grid-template-columns: 1fr; }
	.determination > .actions { grid-template-columns: 1fr; }
	.determination > .actions .submit { grid-column: 1; }
	.guided-path { position: static; }
	.guided-path ol { display: none; }
	.guided-question { min-height: 0; }
	.guided-index { align-items: flex-start; flex-direction: column; gap: 5px; }
	.guided-index small { max-width: none; text-align: left; }
	.checklist-context-grid { grid-template-columns: 1fr; }
	.checklist-completion { grid-template-columns: 1fr; }
	.checklist-completion .privacy { display: none; }
	.checklist-section :is(input, select, textarea, button) { scroll-margin-bottom: 250px; }
}
@media (max-height: 560px) {
	.checklist-completion { position: static; }
	.checklist-section :is(input, select, textarea, button) { scroll-margin-bottom: 0; }
}
@container (max-width: 520px) {
	.head, .body { padding-right: 18px; padding-left: 18px; }
	.completion-view { padding: 22px 18px; }
	.completion-summary { grid-template-columns: 32px minmax(0, 1fr); gap: 10px; }
	.seal { width: 32px; height: 32px; font-size: 14px; }
	.completion-view h1 { font-size: 19px; }
	.recorded-result-head, .receipt-copy { padding-right: 14px; padding-left: 14px; }
	.recorded-outcomes { padding-right: 14px; padding-left: 14px; }
	.recorded-notices { margin-right: 14px; margin-left: 14px; }
	.completion-view .receipt-test { margin-left: 42px; }
	.brands { align-items: flex-start; gap: 10px; }
	.brand { flex: 1 1 0; gap: 6px; }
	.brand-organization { width: 100%; gap: 8px; }
	.brand img, .brand-fallback { width: 34px; height: 34px; flex-basis: 34px; }
	.brand-name { font-size: 12px; }
	.brand-author { width: 100%; padding-left: 42px; }
	.respondent-tools { flex-direction: row; align-items: center; gap: 8px; }
	.language-selector { display: none; }
	.language-selector-mobile { display: block; }
	.proseid-brand { border: 0; border-radius: 0; background: transparent; padding: 0; }
	.proseid-brand img { width: 22px; height: 22px; border-radius: 0; }
	.actions { grid-template-columns: 1fr; }
	.submit { width: 100%; }
	.guided-navigation { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
	.guided-navigation > .validation-navigator-slot { width: 100%; grid-column: 1 / -1; grid-row: 1; }
	.guided-navigation > .secondary-action { width: 100%; grid-column: 1; grid-row: 2; }
	.guided-navigation > .primary-action { width: 100%; grid-column: 2; grid-row: 2; }
	.guided-navigation .validation-navigator[data-open="true"] { width: 100%; }
	.guided-navigation .validation-navigator[data-open="true"] .validation-reveal { width: auto; flex: 1 1 auto; }
	.guided-review-readiness > .validation-navigator-slot { width: 100%; flex-basis: 100%; }
	.guided-review-actions > .secondary-action { width: auto; min-width: 0; flex: 0 0 auto; }
	.guided-review-actions > .submit { width: auto; min-width: 0; flex: 1 1 auto; }
	.checklist-boolean, .boolean-row { align-items: stretch; flex-direction: column; }
	.boolean-choice { width: 100%; }
	.boolean-choice button, .boolean-row .boolean-choice label { flex: 1; }
	.receipt-row { grid-template-columns: 1fr; }
	.validation-navigator[data-open="true"] .validation-reveal { width: min(250px, calc(100cqw - 70px)); }
	.validation-detail { display: none; }
}
@media (max-width: 560px) {
	.head, .body { padding-right: 18px; padding-left: 18px; }
	.actions { grid-template-columns: 1fr; }
	.submit { width: 100%; }
	.guided-layout, .determination-layout, .checklist-section { grid-template-columns: 1fr; }
	.guided-path { position: static; }
	.guided-path ol { display: none; }
	.guided-question { min-height: 0; }
	.guided-index { align-items: flex-start; flex-direction: column; gap: 5px; }
	.guided-index small { max-width: none; text-align: left; }
	.guided-navigation { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
	.guided-navigation > .validation-navigator-slot { width: 100%; grid-column: 1 / -1; grid-row: 1; }
	.guided-navigation > .secondary-action { width: 100%; grid-column: 1; grid-row: 2; }
	.guided-navigation > .primary-action { width: 100%; grid-column: 2; grid-row: 2; }
	.guided-navigation .validation-navigator[data-open="true"] { width: 100%; }
	.guided-navigation .validation-navigator[data-open="true"] .validation-reveal { width: auto; flex: 1 1 auto; }
	.guided-review-readiness > .validation-navigator-slot { width: 100%; flex-basis: 100%; }
	.guided-review-actions > .secondary-action { width: auto; min-width: 0; flex: 0 0 auto; }
	.guided-review-actions > .submit { width: auto; min-width: 0; flex: 1 1 auto; }
	.checklist-completion { grid-template-columns: 1fr; }
	.checklist-completion .privacy { display: none; }
	.checklist-context-grid { grid-template-columns: 1fr; }
	.checklist-boolean { align-items: stretch; flex-direction: column; }
	.boolean-choice { width: 100%; }
	.boolean-choice button { flex: 1; }
	.proseid-brand span { display: none; }
	.receipt-row { grid-template-columns: 1fr; }
	.receipt-button { width: 100%; }
	.signature-dialog { padding: 22px 18px; }
	.signature-actions { display: grid; grid-template-columns: 1fr 1fr; }
	.date-panel { border-radius: 14px; }
	.boolean-row { align-items: stretch; flex-direction: column; }
	.boolean-row .boolean-choice { width: 100%; }
	.boolean-row .boolean-choice label { flex: 1; }
	.respondent-tools { gap: 8px; }
}
@media (prefers-reduced-motion: reduce) { .status-dot, .skeleton-line, .submit, .receipt-input, .receipt-button, .button-spinner, .info-popover, .ledger-fill, .guided-progress span, .guided-path li, .checklist-progress-rail i, .toggle-track, .toggle-track::after, .validation-reveal, .validation-orb::before { animation: none; transition: none; } }
`;

// src/styles.js
var styles = shellStyles + fieldsStyles + actionsStyles + experiencesStyles + completionStyles + appearanceStyles + responsiveStyles;

// src/styles/journey.js
var journeyStyles = `
.journey { display: grid; gap: 12px; min-width: 0; }
.journey-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; padding: 0 2px; color: var(--proseid-muted); font: 500 10px/1.4 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; }
.journey-bar b { margin-right: auto; overflow: hidden; color: var(--proseid-ink); font: 500 13px/1.3 var(--proseid-font); letter-spacing: 0; text-overflow: ellipsis; text-transform: none; white-space: nowrap; }
.journey-count { color: var(--proseid-success); }
.journey-card .brands { margin-bottom: 0; }
.journey-card .body { display: grid; gap: 14px; padding: calc(var(--proseid-body-pad) - 2px) var(--proseid-body-pad) var(--proseid-body-pad); }
.journey-card h1 { margin: 0; font: 500 clamp(24px, 4.5vw, 32px)/1.08 var(--proseid-display-font); letter-spacing: -.035em; text-wrap: balance; }
.journey-card .description, .journey-body { max-width: 62ch; margin: 0; color: var(--proseid-copy); font-size: 14px; line-height: 1.6; text-wrap: pretty; white-space: pre-line; }
.journey-facts { display: grid; gap: 6px; margin: 0; padding: 0; color: var(--proseid-muted); font: 500 11px/1.4 var(--proseid-mono-font); list-style: none; }
.journey-facts li { position: relative; padding-left: 16px; }
.journey-facts li::before { position: absolute; top: .5em; left: 0; width: 6px; height: 6px; background: var(--proseid-success); content: ''; }
.journey-actions { display: flex; flex-wrap: wrap; gap: 9px; margin-top: 4px; }
.journey-actions a.submit { text-decoration: none; }
.journey-choices { display: grid; gap: 8px; }
.journey-choice { display: flex; min-height: 52px; align-items: center; justify-content: space-between; gap: 12px; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-control-radius); background: var(--proseid-surface); padding: 12px 16px; color: var(--proseid-ink); font-size: 14px; font-weight: 500; text-align: left; cursor: pointer; transition: border-color .16s ease, box-shadow .16s ease; }
.journey-choice::after { width: 7px; height: 7px; flex: 0 0 7px; margin-right: 3px; border-top: 1.5px solid var(--proseid-muted); border-right: 1.5px solid var(--proseid-muted); content: ''; transform: rotate(45deg); transition: transform .16s var(--proseid-ease), border-color .16s ease; }
.journey-choice:hover:not(:disabled) { border-color: color-mix(in srgb, var(--proseid-ink) 30%, var(--proseid-rule)); box-shadow: inset 2px 0 var(--proseid-accent); }
:host([data-proseid-shape="capsule"]) .journey-choice:hover:not(:disabled) { box-shadow: none; }
.journey-choice:hover:not(:disabled)::after { border-color: var(--proseid-ink); transform: translateX(2px) rotate(45deg); }
.journey-choice:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 2px; }
.journey-choice:disabled { cursor: progress; opacity: .6; }
.journey-note { margin: 0; color: var(--proseid-muted); font-size: 12px; }
.journey-error { margin: 0; color: var(--proseid-accent-ink); font-size: 13px; }
.journey-records { display: grid; gap: 8px; border-top: 1px solid var(--proseid-rule); padding-top: 14px; }
.journey-records h2 { margin: 0; color: var(--proseid-muted); font: 500 10px/1.4 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; font-weight: 500; }
.journey-record-list { display: grid; margin: 0; padding: 0; overflow: hidden; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-radius); background: var(--proseid-surface); list-style: none; }
.journey-record { padding: 14px 16px; border-bottom: 1px solid var(--proseid-rule); }
.journey-record:last-child { border-bottom: 0; }
.journey-record-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 14px; }
.journey-record-head strong { position: relative; min-width: 0; padding-left: 16px; color: var(--proseid-ink); font-size: 14px; font-weight: 500; line-height: 1.4; }
.journey-record-head strong::before { position: absolute; top: .5em; left: 0; width: 6px; height: 6px; background: var(--proseid-success); content: ''; }
.journey-record-id { color: var(--proseid-muted); font: 500 10.5px/1.4 var(--proseid-mono-font); overflow-wrap: anywhere; }
.journey-record-outcomes { display: grid; gap: 10px; margin: 10px 0 0; padding-left: 16px; }
.journey-record-outcome { display: grid; gap: 3px; }
.journey-record-outcome dt { color: var(--proseid-muted); font: 500 10px/1.4 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; }
.journey-record-outcome dd { margin: 0; color: var(--proseid-ink); font: 500 16px/1.25 var(--proseid-display-font); letter-spacing: -.02em; overflow-wrap: anywhere; }
.journey-email { margin: 0; }
.journey-email h2 { margin: 0; color: var(--proseid-ink); font: 500 17px/1.25 var(--proseid-display-font); letter-spacing: -.02em; }
.journey-email .receipt-help { max-width: 60ch; margin: 5px 0 0; color: var(--proseid-copy); font-size: 13px; line-height: 1.55; }
.journey-email .receipt-status { min-height: 18px; margin: 0; color: var(--proseid-muted); font-size: 12.5px; line-height: 1.5; }
.journey-email .receipt-status[data-state="sent"] { color: var(--proseid-success); }
.journey-email .receipt-status[data-state="error"] { color: var(--proseid-accent-ink); }
.journey-progress-email { display: grid; justify-items: start; gap: 12px; margin-top: 4px; border-top: 1px solid var(--proseid-rule); padding-top: 16px; }
.journey-progress-email > .journey-email { justify-self: stretch; }
.journey-progress-email > [hidden] { display: none; }
.journey-after-step:empty { display: none; }
.journey-after-step .journey-progress-email { margin: 0; border-top: 0; padding: 0 2px; }
.journey-contact { display: grid; gap: 18px; }
.journey-contact-fields { display: grid; max-width: 520px; gap: 16px; }
.journey-state { display: grid; justify-items: start; gap: 10px; }
`;

// src/stylesheet.js
var sheetsByDocument = /* @__PURE__ */ new WeakMap();
function sharedSheet(doc, key, css) {
  let sheets = sheetsByDocument.get(doc);
  if (!sheets) sheetsByDocument.set(doc, sheets = /* @__PURE__ */ new Map());
  let sheet = sheets.get(key);
  if (!sheet) {
    sheet = new doc.defaultView.CSSStyleSheet();
    sheet.replaceSync(css);
    sheets.set(key, sheet);
  }
  return sheet;
}
function adoptStyles(shadow, { journey = false, nonce } = {}) {
  const doc = shadow.ownerDocument;
  const View = doc?.defaultView;
  if ("adoptedStyleSheets" in shadow && View?.CSSStyleSheet?.prototype?.replaceSync) {
    const sheets = [sharedSheet(doc, "step", styles)];
    if (journey) sheets.push(sharedSheet(doc, "journey", journeyStyles));
    shadow.adoptedStyleSheets = sheets;
    return;
  }
  const style = doc.createElement("style");
  if (nonce) style.setAttribute("nonce", nonce);
  style.textContent = journey ? styles + journeyStyles : styles;
  shadow.append(style);
}

// src/form/focus.js
var FOCUSABLE = 'a[href], button:not(:disabled), input:not(:disabled):not([type="hidden"]), select:not(:disabled), textarea:not(:disabled), summary';
var scrollBehavior = () => globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
function focusHeading(heading) {
  if (!heading) return;
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
}
function returnFocus(root, control) {
  const active = document.activeElement;
  if (root.activeElement || active && active !== document.body && active !== root.host) return;
  control?.focus?.({ preventScroll: true });
}
function wrapTab(event, dialog) {
  if (event.key !== "Tab") return;
  const controls = [...dialog.querySelectorAll(FOCUSABLE)].filter((control) => control.tabIndex >= 0);
  if (!controls.length) return;
  const active = dialog.getRootNode().activeElement;
  const first = controls[0];
  const last = controls.at(-1);
  if (event.shiftKey ? active === first || !controls.includes(active) : active === last || !controls.includes(active)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
}

// src/form/rendering/shell.js
function installStyles() {
  adoptStyles(this.shadow, { nonce: this.options.nonce });
}
function renderLoading() {
  this.shadow.replaceChildren();
  this.installStyles();
  const shell = text("div", "shell");
  const loading = text("p", "sr-only", this.copy.journeyLoading);
  loading.setAttribute("role", "status");
  const skeleton = text("div", "skeleton");
  for (let i = 0; i < 6; i++) skeleton.append(text("div", "skeleton-line"));
  const ledger = this.renderLedger("loading");
  if (ledger) shell.append(ledger);
  shell.append(loading, skeleton);
  this.shadow.append(shell);
}
function renderForm() {
  this.shadow.replaceChildren();
  this.installStyles();
  const shell = text("section", "shell");
  shell.setAttribute("aria-label", this.manifest.step.title);
  const head = text("header", "head");
  const brands = text("div", "brands");
  brands.append(this.brand(this.manifest.publisher));
  const respondentTools = text("div", "respondent-tools");
  respondentTools.append(this.renderLanguageSelector());
  const proseidBrand2 = this.proseidBrand();
  if (proseidBrand2) respondentTools.append(proseidBrand2);
  brands.append(respondentTools);
  head.append(brands, text("h1", "", this.manifest.step.title));
  if (this.manifest.step.description) head.append(text("p", "description", this.manifest.step.description));
  const schemaDetails = this.renderSchemaDetails();
  if (schemaDetails) head.append(schemaDetails);
  this.statusNode = text("div", "status");
  this.statusNode.dataset.state = "idle";
  this.statusNode.append(text("span", "status-dot"), text("span", "status-copy", this.copy.idle));
  head.append(this.statusNode);
  this.settledState = "idle";
  this.liveNode = text("p", "sr-only");
  this.liveNode.setAttribute("role", "status");
  head.append(this.liveNode);
  const body = text("div", "body");
  this.formError = text("div", "form-error");
  this.formError.setAttribute("role", "alert");
  this.formError.hidden = true;
  this.formNode = document.createElement("form");
  this.formNode.noValidate = true;
  this.formNode.addEventListener("submit", (event) => this.submit(event));
  this.fieldList = text("div", "fields");
  for (const [name, definition] of Object.entries(this.manifest.schema?.definitions || {})) {
    if (definition?.readonly === true) continue;
    this.fieldList.append(this.renderField(name, definition));
  }
  this.submitButton = text("button", "submit", this.options.submitLabel || this.defaultSubmitLabel());
  this.submitButton.type = "submit";
  this.submitButton.disabled = true;
  this.validationNavigator = this.renderValidationNavigator();
  if (this.experience === "guided_assessment") this.formNode.append(this.renderGuided());
  else if (this.experience === "determination") this.formNode.append(this.renderDetermination());
  else if (this.experience === "checklist") this.formNode.append(this.renderChecklist());
  else this.formNode.append(this.fieldList, this.renderActions({ standardForm: true }));
  body.append(this.formError, this.formNode);
  this.progressNode = this.renderLedger();
  this.progressFill = this.progressNode?.querySelector(".ledger-fill") || null;
  if (this.progressNode) {
    this.progressNode.setAttribute("role", "progressbar");
    this.progressNode.setAttribute("aria-label", this.copy.answerProgress);
    this.progressNode.setAttribute("aria-valuemin", "0");
    this.progressNode.setAttribute("aria-valuemax", "100");
    shell.append(this.progressNode);
  }
  shell.append(head, body);
  this.markPolicyLanguage(shell);
  this.shadow.append(shell);
  this.updateAnswerProgress();
  this.updateValidationNavigator();
}
var POLICY_TEXT = 'h1, .description, .schema-title, .schema-summary, .label, legend, .boolean-copy, .check-copy, .info-popover, .field-message, .hint:not(.format-hint), select.control option:not([value=""])';
function markPolicyLanguage(root) {
  const language = String(this.manifest.step?.language || "").trim();
  if (!language || copyLanguage(this.locale) === language.toLowerCase().split("-")[0]) return;
  for (const node of root.querySelectorAll(POLICY_TEXT)) node.setAttribute("lang", language);
  for (const badge of root.querySelectorAll(".required")) badge.setAttribute("lang", copyLanguage(this.locale));
}
function focus() {
  focusHeading(this.shadow.querySelector("h1"));
}

// src/icons.js
var LINE = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"';
var ICONS = {
  frame: '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M5 13.5V8a3 3 0 0 1 3-3h5.5M27 18.5V24a3 3 0 0 1-3 3h-5.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><rect x="12" y="12" width="8" height="8" rx="1.5" fill="#e34234"/></svg>',
  check: `<svg ${LINE}><path d="M5 12.5 10 17.5 19 7"/></svg>`,
  info: `<svg ${LINE}><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.2M12 7.8v.01"/></svg>`,
  verified: `<svg ${LINE}><path d="M12 3.5 18.5 6v5.6c0 4-2.7 7.3-6.5 8.9-3.8-1.6-6.5-4.9-6.5-8.9V6z"/><path d="m9 12.1 2.1 2.1 4-4.3"/></svg>`,
  chevron: `<svg ${LINE}><path d="m9.5 6 6 6-6 6"/></svg>`,
  arrow: `<svg ${LINE}><path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5"/></svg>`,
  lock: `<svg ${LINE}><rect x="4.5" y="10.5" width="15" height="10" rx="1.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>`,
  calendar: `<svg ${LINE}><rect x="3.5" y="5" width="17" height="15" rx="1.5"/><path d="M8 3v4M16 3v4M3.5 9.5h17"/></svg>`
};
function icon(name, className = "icon") {
  const node = document.createElement("span");
  node.className = className;
  node.setAttribute("aria-hidden", "true");
  node.innerHTML = ICONS[name] || "";
  return node;
}
function iconSource(name) {
  return ICONS[name] || "";
}

// src/form/rendering/branding.js
function profile(tag, className, value, profileUrl) {
  const href = safeLogoUrl(profileUrl);
  if (!href) return text(tag, className, value);
  const link = text("a", className, value);
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}
function brand(publisher) {
  const wrap = text("div", "brand");
  const organization = profile("div", "brand-organization", void 0, publisher.profileUrl);
  if (organization.href) organization.setAttribute("aria-label", this.copy.registryPage(`${publisher.name} @${publisher.slug}`));
  const customLogo = safeLogoUrl(this.options.branding?.logoUrl);
  const logo = customLogo || safeLogoUrl(publisher.logo);
  if (logo) {
    const img = document.createElement("img");
    img.src = logo;
    img.alt = this.options.branding?.logoAlt || `${publisher.name} logo`;
    organization.append(img);
  } else {
    const initials = text("span", "brand-fallback", publisher.name.slice(0, 2).toUpperCase());
    initials.setAttribute("aria-hidden", "true");
    organization.append(initials);
  }
  const copy = text("div", "brand-copy");
  copy.append(text("div", "brand-name", publisher.name));
  copy.append(text("div", "brand-note", `@${publisher.slug}`));
  organization.append(copy);
  wrap.append(organization);
  const author = this.manifest.author;
  if (author?.username) {
    const handle = profile("div", "brand-author", `@${author.username}`, author.profileUrl);
    if (author.verified) {
      const verified = icon("verified", "icon author-verified");
      verified.removeAttribute("aria-hidden");
      verified.setAttribute("role", "img");
      verified.setAttribute("aria-label", this.copy.verifiedProfessional);
      verified.title = this.copy.verifiedProfessional;
      handle.append(verified);
    }
    wrap.append(handle);
  }
  return wrap;
}
function proseidBrand() {
  if (this.attribution === "hidden") return null;
  const link = text("a", `proseid-brand${this.attribution === "compact" ? " compact" : ""}`);
  link.href = safeLogoUrl(this.manifest.branding?.proseid?.url) || "https://proseid.com/";
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", `${this.copy.verifiedBy} ProseID`);
  if (this.attribution === "full") link.append(text("span", "proseid-brand-label", this.copy.verifiedBy), " ");
  link.append(icon("frame"), text("span", "proseid-brand-name", "ProseID"));
  return link;
}

// src/form/rendering/metadata.js
function renderSchemaDetails() {
  const metadata = this.manifest.schema?.metadata || {};
  const title = String(metadata.title || this.manifest.schema?.title || "").trim();
  const description = String(metadata.description || "").trim();
  const jurisdictions = Array.isArray(metadata.jurisdictions) ? metadata.jurisdictions.filter(Boolean) : [];
  const references = Array.isArray(metadata.legal_references) ? metadata.legal_references.filter(Boolean) : [];
  const temporal = this.manifest.step?.temporalContext;
  if (!title && !description && jurisdictions.length === 0 && references.length === 0 && !temporal?.logic_version) return null;
  const details = text("details", "schema-details");
  details.append(text("summary", "", this.copy.schemaDetails));
  const content = text("div", "schema-details-content");
  if (title && title !== this.manifest.step.title) content.append(text("strong", "schema-title", title));
  if (description && description !== this.manifest.step.description) {
    content.append(text("p", "schema-summary", description));
  }
  if (temporal?.logic_version) {
    const period = text("div", "temporal-context");
    period.append(
      text("span", "", this.copy.appliesOn(this.manifest.step.effectiveAt)),
      text("span", "", this.copy.interpretation(temporal.logic_version))
    );
    content.append(period);
  }
  if (jurisdictions.length) {
    const group = text("div", "metadata-group");
    group.append(text("div", "metadata-label", this.copy.jurisdictions));
    const values = text("div", "jurisdiction-list");
    for (const jurisdiction of jurisdictions) {
      const code = String(jurisdiction).toUpperCase();
      const chip = text("span", "jurisdiction", jurisdictionName(code, this.locale));
      chip.append(text("code", "", code));
      values.append(chip);
    }
    group.append(values);
    content.append(group);
  }
  if (references.length) {
    const group = text("div", "metadata-group");
    group.append(text("div", "metadata-label", this.copy.legalReferences));
    const list = text("ul", "reference-list");
    for (const reference of references) {
      const item = document.createElement("li");
      const label = [reference.instrument, reference.provision].filter(Boolean).join(" \xB7 ") || this.copy.legalReference;
      const source = safeLogoUrl(reference.source_url);
      if (source) {
        const link = text("a", "", label);
        link.href = source;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        item.append(link);
      } else item.textContent = label;
      list.append(item);
    }
    group.append(list);
    content.append(group);
  }
  details.append(content);
  return details;
}
var jurisdictionName = (value, locale = "en") => {
  const code = String(value || "").trim().toUpperCase();
  const language = String(locale || "en").toLowerCase().split("-")[0];
  const supranational = language === "sv" ? { GLOBAL: "Globalt", EU: "Europeiska unionen", EEA: "Europeiska ekonomiska samarbetsomr\xE5det" } : { GLOBAL: "Global", EU: "European Union", EEA: "European Economic Area" };
  if (supranational[code]) return supranational[code];
  try {
    return new Intl.DisplayNames([locale], { type: "region" }).of(code) || code;
  } catch {
    return code;
  }
};

// src/form/rendering/actions.js
function defaultSubmitLabel() {
  if (this.manifest?.step?.continues === true) return this.copy.continue;
  if (this.experience === "guided_assessment") return this.copy.completeAssessment;
  if (this.experience === "determination") return this.copy.confirmDetermination;
  if (this.experience === "checklist") return this.copy.completeChecklist;
  return this.copy.submit;
}
function setButtonBusy(button, busy, label) {
  if (!button) return;
  button.classList.toggle("is-loading", busy);
  button.setAttribute("aria-busy", String(busy));
  button.replaceChildren();
  if (busy) {
    const spinner = text("span", "button-spinner");
    spinner.setAttribute("aria-hidden", "true");
    button.append(spinner);
  }
  button.append(text("span", "button-label", label));
}
function renderPrivacy() {
  const privacy = text("div", "privacy");
  privacy.innerHTML = iconSource("lock");
  privacy.append(text("span", "", this.attribution === "hidden" ? this.copy.privacyWhiteLabel : this.copy.privacy));
  return privacy;
}
function renderActions({ standardForm = false } = {}) {
  const actions = text("div", standardForm ? "actions standard-form-actions" : "actions");
  const meta = text("div", "action-meta");
  meta.append(this.validationNavigator);
  actions.append(meta, this.submitButton);
  return actions;
}
function updateSubmitState() {
  if (!this.submitButton) return;
  this.submitButton.disabled = this.submitting || this.guidedChecking || this.validationLocked;
  this.updateValidationNavigator();
}
function setStatus(state, copy) {
  if (!this.statusNode) return;
  const previous = this.settledState;
  this.statusNode.dataset.state = state;
  this.statusNode.querySelector(".status-copy").textContent = copy;
  if (state === "checking" && !this.submitting) return;
  this.settledState = state;
  if (state === "idle" && previous !== "ready") return;
  this.announce(copy);
}
function announce(message) {
  if (this.liveNode && this.liveNode.textContent !== message) this.liveNode.textContent = message;
}

// src/form/input-patterns.js
var EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// src/form/validation/local-constraints.js
var isEmptyValue = (_definition, value) => value === void 0 || value === null || value === "";
var answerProvided = (definition, value) => {
  if (definition?.type === "attestation" && definition?.required === true) return value === true;
  return !isEmptyValue(definition, value);
};
var validIsoDate = (value) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ""));
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
};
var optionValues = (definition) => new Set((definition?.options || []).map(
  (option) => typeof option === "object" ? option.value : option
));
var localConstraintIssue = (name, definition, value, { includeRequired = false } = {}) => {
  const empty = isEmptyValue(definition, value);
  if (empty) {
    if (includeRequired && definition?.required === true) {
      return {
        field_id: name,
        severity: "error",
        kind: definition.type === "attestation" ? "attestation_incomplete" : "missing_required",
        trigger: "correction",
        local: true
      };
    }
    return null;
  }
  if (definition?.type === "attestation" && definition.required === true && value !== true) {
    return { field_id: name, severity: "error", kind: "attestation_incomplete", trigger: "correction", local: true };
  }
  if (definition?.type === "boolean" && typeof value !== "boolean") {
    return { field_id: name, severity: "error", kind: "type_mismatch", trigger: "correction", local: true };
  }
  if (definition?.type === "select" && !optionValues(definition).has(value)) {
    return { field_id: name, severity: "error", kind: "constraint_violation", trigger: "correction", local: true };
  }
  if (["number", "currency"].includes(definition?.type)) {
    if (typeof value !== "number" || !Number.isFinite(value)) {
      return { field_id: name, severity: "error", kind: "type_mismatch", trigger: "correction", rule: "number", local: true };
    }
    if (definition.min != null && value < Number(definition.min)) {
      return { field_id: name, severity: "error", kind: "constraint_violation", trigger: "correction", rule: "atLeast", limit: definition.min, local: true };
    }
    if (definition.max != null && value > Number(definition.max)) {
      return { field_id: name, severity: "error", kind: "constraint_violation", trigger: "correction", rule: "atMost", limit: definition.max, local: true };
    }
  }
  if (definition?.type === "date") {
    if (!validIsoDate(value)) {
      return { field_id: name, severity: "error", kind: "type_mismatch", trigger: "correction", rule: "date", local: true };
    }
    if (definition.min && String(value) < String(definition.min)) {
      return { field_id: name, severity: "error", kind: "constraint_violation", trigger: "correction", rule: "notBefore", limit: definition.min, local: true };
    }
    if (definition.max && String(value) > String(definition.max)) {
      return { field_id: name, severity: "error", kind: "constraint_violation", trigger: "correction", rule: "notAfter", limit: definition.max, local: true };
    }
  }
  if (definition?.type === "string") {
    if (typeof value !== "string") {
      return { field_id: name, severity: "error", kind: "type_mismatch", trigger: "correction", local: true };
    }
    if (definition.min_length != null && value.length < Number(definition.min_length)) {
      return { field_id: name, severity: "error", kind: "constraint_violation", trigger: "correction", message: "Too short.", rule: "minLength", limit: definition.min_length, local: true };
    }
    if (definition.max_length != null && value.length > Number(definition.max_length)) {
      return { field_id: name, severity: "error", kind: "constraint_violation", trigger: "correction", message: "Too long.", rule: "maxLength", limit: definition.max_length, local: true };
    }
    if (definition.format === "email" && !EMAIL_RE.test(value)) {
      return { field_id: name, severity: "error", kind: "type_mismatch", trigger: "correction", rule: "email", local: true };
    }
    if (definition.pattern) {
      try {
        if (!new RegExp(definition.pattern).test(value)) {
          return { field_id: name, severity: "error", kind: "constraint_violation", trigger: "correction", message: "Pattern mismatch.", local: true };
        }
      } catch {
      }
    }
  }
  return null;
};

// src/form/labels.js
var CHOICE_ACRONYMS = /* @__PURE__ */ new Map([
  ["ai", "AI"],
  ["api", "API"],
  ["ccpa", "CCPA"],
  ["dns", "DNS"],
  ["dora", "DORA"],
  ["eea", "EEA"],
  ["eu", "EU"],
  ["ftc", "FTC"],
  ["gdpr", "GDPR"],
  ["gpai", "GPAI"],
  ["hipaa", "HIPAA"],
  ["ict", "ICT"],
  ["it", "IT"],
  ["i", "I"],
  ["ii", "II"],
  ["iii", "III"],
  ["iv", "IV"],
  ["v", "V"],
  ["vi", "VI"],
  ["vii", "VII"],
  ["viii", "VIII"],
  ["ix", "IX"],
  ["x", "X"],
  ["xi", "XI"],
  ["xii", "XII"],
  ["xiii", "XIII"],
  ["nis2", "NIS2"],
  ["osha", "OSHA"],
  ["pdf", "PDF"],
  ["sec", "SEC"],
  ["tld", "TLD"],
  ["uk", "UK"],
  ["us", "US"]
]);
var humanizeText = (value) => {
  const source = String(value ?? "").trim();
  if (!source || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(source) || /^[a-z][a-z0-9+.-]*:\/\//i.test(source)) return source;
  const spaced = source.replace(/_+/g, " ").replace(/\s+/g, " ");
  return spaced.charAt(0).toLocaleUpperCase() + spaced.slice(1);
};
var humanizeChoice = (value) => humanizeText(value).split(" ").map((word) => CHOICE_ACRONYMS.get(word.toLocaleLowerCase()) ?? word).join(" ");

// src/form/rendering/progress.js
function progressEnabled() {
  return this.options.showProgress !== false;
}
function renderLedger(className = "") {
  if (!this.progressEnabled()) return null;
  const ledger = text("div", `ledger${className ? ` ${className}` : ""}`);
  ledger.append(text("span", "ledger-fill"));
  return ledger;
}
function visibleFields() {
  return [...this.fields.entries()].filter(([, field]) => field.engineVisible !== false);
}
function updateAnswerProgress() {
  if (!this.progressNode || !this.progressFill) return;
  const fields = this.visibleFields();
  const answered = fields.filter(([name, field]) => answerProvided(field.definition, this.values[name])).length;
  const percent = fields.length ? Math.round(answered / fields.length * 100) : 100;
  this.progressFill.style.width = `${percent}%`;
  this.progressNode.setAttribute("aria-valuenow", String(percent));
  this.progressNode.setAttribute("aria-valuetext", this.copy.answersGiven(answered, fields.length));
}
function displayValue(value, definition) {
  if (isEmptyValue(definition, value)) return this.copy.notAnswered;
  if (["boolean", "attestation"].includes(definition?.type)) return value === true ? this.copy.yes : this.copy.no;
  if (typeof value === "object") return JSON.stringify(value);
  return humanizeChoice(value);
}

// src/form/rendering/fatal.js
function renderFatal(error) {
  this.shadow.replaceChildren();
  this.installStyles();
  const shell = text("section", "shell");
  const complete = text("div", "completion-view");
  complete.setAttribute("role", "alert");
  const seal2 = text("div", "seal", "!");
  seal2.setAttribute("aria-hidden", "true");
  complete.append(seal2, text("h1", "", this.copy.formUnavailable));
  complete.append(text("p", "", errorMessage(error?.code, error?.message, this.copy)));
  const ledger = this.renderLedger();
  if (ledger) shell.append(ledger);
  shell.append(complete);
  this.shadow.append(shell);
}

// src/form/experiences/guided-layout.js
function renderGuided() {
  const guided = text("div", "guided");
  this.guidedQuestion = text("section", "guided-question");
  this.guidedIndexNode = text("div", "guided-index");
  this.guidedFieldSlot = text("div", "guided-field-slot");
  const navigation = text("div", "guided-navigation");
  this.guidedNavigation = navigation;
  this.guidedBack = text("button", "secondary-action", this.copy.back);
  this.guidedBack.type = "button";
  this.guidedBack.addEventListener("click", () => this.guidedPrevious());
  this.guidedNext = text("button", "primary-action", this.copy.continue);
  this.guidedNext.type = "button";
  this.guidedNext.addEventListener("click", () => this.guidedContinue());
  navigation.append(this.guidedBack, this.validationNavigator, this.guidedNext);
  this.guidedQuestion.append(this.guidedIndexNode, this.guidedFieldSlot, navigation);
  this.guidedPath = text("aside", "guided-path");
  this.guidedPathHeading = text("div", "guided-path-heading");
  this.guidedPathHeadingLabel = text("span", "", this.copy.guidedPath);
  this.guidedPathHeadingCount = text("strong");
  this.guidedPathHeading.append(this.guidedPathHeadingLabel, this.guidedPathHeadingCount);
  this.guidedPathList = document.createElement("ol");
  this.guidedPathList.tabIndex = 0;
  this.guidedPathList.setAttribute("aria-label", this.copy.guidedPath);
  this.guidedPath.append(this.guidedPathHeading);
  if (this.progressEnabled()) {
    this.guidedPathProgress = text("div", "guided-progress");
    this.guidedPathProgressFill = text("span");
    this.guidedPathProgress.append(this.guidedPathProgressFill);
    this.guidedPath.append(this.guidedPathProgress);
  }
  this.guidedPath.append(this.guidedPathList);
  this.guidedReview = text("section", "guided-review");
  this.guidedReview.hidden = true;
  this.guidedParking = text("div", "field-parking");
  this.guidedParking.hidden = true;
  for (const field of this.fields.values()) this.guidedParking.append(field.wrap);
  const layout = text("div", "guided-layout");
  layout.append(this.guidedPath, this.guidedQuestion, this.guidedReview, this.guidedParking);
  guided.append(layout);
  this.refreshGuided();
  return guided;
}
function refreshGuided() {
  if (!this.guidedQuestion) return;
  const list = this.guidedPathList;
  const previousPathScrollTop = list?.scrollTop || 0;
  if (this.validationNavigator?.parentNode !== this.guidedNavigation) {
    this.guidedNavigation.insertBefore(this.validationNavigator, this.guidedNext);
  }
  const entries = this.visibleFields();
  if (!entries.length) {
    this.guidedQuestion.replaceChildren(text("p", "empty-state", this.copy.noVisibleQuestions));
    this.guidedPath.hidden = true;
    return;
  }
  this.guidedPath.hidden = false;
  this.guidedIndex = Math.min(this.guidedIndex, entries.length - 1);
  const [currentName, field] = entries[this.guidedIndex];
  for (const [, candidate] of entries) {
    candidate.wrap.hidden = candidate !== field;
    if (candidate !== field && candidate.wrap.parentNode !== this.guidedParking) this.guidedParking.append(candidate.wrap);
  }
  field.wrap.hidden = false;
  if (this.guidedFieldSlot.childElementCount !== 1 || this.guidedFieldSlot.firstElementChild !== field.wrap) {
    this.guidedFieldSlot.replaceChildren(field.wrap);
  }
  this.guidedIndexNode.replaceChildren(
    text("span", "", this.copy.guidedProgress(this.guidedIndex + 1, entries.length)),
    text("small", "", this.guidedIndex === entries.length - 1 ? this.copy.guidedReviewCue : this.copy.guidedContinueCue)
  );
  this.guidedBack.disabled = this.guidedIndex === 0;
  this.guidedNext.disabled = this.guidedChecking;
  this.guidedNext.textContent = this.guidedIndex === entries.length - 1 ? this.copy.reviewAnswers : this.copy.continue;
  this.guidedPathHeadingLabel.textContent = this.copy.guidedPath;
  this.guidedPathHeadingCount.textContent = `${this.guidedIndex + 1}/${entries.length}`;
  list.setAttribute("aria-label", this.copy.guidedPath);
  if (this.guidedPathProgressFill) {
    const answered = entries.filter(([name, candidate]) => answerProvided(candidate.definition, this.values[name])).length;
    this.guidedPathProgressFill.style.width = `${Math.round(answered / entries.length * 100)}%`;
  }
  const existingItems = new Map([...list.children].map((item) => [item.dataset.field, item]));
  const nextItems = entries.map(([entryName, entryField], index) => {
    let item = existingItems.get(entryName);
    if (!item) {
      item = text("li");
      item.dataset.field = entryName;
      const button2 = text("button", "guided-path-button");
      button2.type = "button";
      const marker2 = text("span", "guided-marker");
      const pathCopy = text("span", "guided-path-copy");
      pathCopy.append(text("strong"), text("small"));
      button2.append(marker2, pathCopy);
      button2.addEventListener("mousedown", (event) => event.preventDefault());
      button2.addEventListener("click", () => this.goToGuidedQuestion(entryName));
      item.append(button2);
    }
    const button = item.querySelector(".guided-path-button");
    const marker = item.querySelector(".guided-marker");
    const label = item.querySelector(".guided-path-copy strong");
    const detail = item.querySelector(".guided-path-copy small");
    const hasAnswer = answerProvided(entryField.definition, this.values[entryName]);
    const isActive = index === this.guidedIndex;
    item.className = isActive ? hasAnswer ? "active answered" : "active" : hasAnswer ? "answered" : "remaining";
    if (isActive) item.setAttribute("aria-current", "step");
    else item.removeAttribute("aria-current");
    button.disabled = isActive || !hasAnswer;
    if (marker.dataset.answered !== String(hasAnswer)) {
      marker.dataset.answered = String(hasAnswer);
      marker.replaceChildren(...hasAnswer ? [icon("check")] : []);
    }
    label.textContent = entryField.label;
    detail.textContent = isActive ? this.copy.guidedCurrent : hasAnswer ? this.displayValue(this.values[entryName], entryField.definition) : this.copy.notAnswered;
    return item;
  });
  const currentItems = [...list.children];
  const structureChanged = currentItems.length !== nextItems.length || currentItems.some((item, index) => item !== nextItems[index]);
  if (structureChanged) list.replaceChildren(...nextItems);
  list.scrollTop = previousPathScrollTop;
  requestAnimationFrame(() => {
    const active = list.querySelector(".active");
    if (!active || list.scrollHeight <= list.clientHeight) return;
    const listBounds = list.getBoundingClientRect();
    const activeBounds = active.getBoundingClientRect();
    const inset = 4;
    let nextTop = list.scrollTop;
    if (activeBounds.top < listBounds.top + inset) nextTop -= listBounds.top + inset - activeBounds.top;
    else if (activeBounds.bottom > listBounds.bottom - inset) nextTop += activeBounds.bottom - (listBounds.bottom - inset);
    if (Math.abs(nextTop - list.scrollTop) < 1) return;
    list.scrollTo({ top: Math.max(0, nextTop), behavior: scrollBehavior() });
  });
}

// src/form/experiences/guided-navigation.js
function focusGuidedQuestion() {
  const entries = this.visibleFields();
  const name = entries[this.guidedIndex]?.[0];
  if (!name) return;
  this.announce(this.copy.guidedProgress(this.guidedIndex + 1, entries.length));
  this.focusField(name);
}
function goToGuidedQuestion(name) {
  this.flushScheduledValidation();
  const entries = this.visibleFields();
  const index = entries.findIndex(([entryName]) => entryName === name);
  if (index < 0) return;
  this.guidedChecking = false;
  this.guidedPhase = "questions";
  this.guidedIndex = index;
  this.guidedReview.hidden = true;
  this.guidedQuestion.hidden = false;
  this.guidedPath.hidden = false;
  this.refreshGuided();
  requestAnimationFrame(() => this.focusGuidedQuestion());
}
async function guidedContinue() {
  if (this.guidedNext.disabled) return;
  this.cancelScheduledValidation();
  const entries = this.visibleFields();
  const current = entries[this.guidedIndex];
  if (!current) return;
  const [currentName] = current;
  this.blurred.add(currentName);
  const localIssues = this.localValidationIssues([currentName], { includeRequired: true });
  this.renderLocalIssues([currentName], localIssues);
  if (localIssues.some((issue) => issue.severity === "error")) {
    this.valid = false;
    this.settleValidation();
    this.refreshGuided();
    this.updateValidationNavigator();
    this.focusField(currentName);
    return;
  }
  this.guidedChecking = true;
  this.guidedNext.disabled = true;
  this.guidedNext.textContent = this.copy.checking;
  const result = await this.validate();
  if (!result) {
    this.guidedChecking = false;
    this.refreshGuided();
    returnFocus(this.shadow, this.guidedNext);
    return;
  }
  const blocking = (result?.issues || []).some((issue) => issue.field_id === currentName && issue.severity === "error");
  if (blocking) {
    this.guidedChecking = false;
    this.refreshGuided();
    this.focusField(currentName);
    return;
  }
  const refreshed = this.visibleFields();
  this.guidedChecking = false;
  if (this.guidedIndex < refreshed.length - 1) {
    this.guidedIndex += 1;
    this.refreshGuided();
    this.focusGuidedQuestion();
  } else this.showGuidedReview();
}
function guidedPrevious() {
  if (this.guidedPhase === "review") {
    this.guidedPhase = "questions";
    this.guidedIndex = Math.max(0, this.visibleFields().length - 1);
    this.guidedReview.hidden = true;
    this.guidedQuestion.hidden = false;
    this.guidedPath.hidden = false;
    this.refreshGuided();
    this.focusGuidedQuestion();
    return;
  }
  if (this.guidedIndex > 0) {
    this.guidedIndex -= 1;
    this.refreshGuided();
    this.focusGuidedQuestion();
  }
}
function showGuidedReview() {
  this.guidedPhase = "review";
  for (const field of this.fields.values()) this.guidedParking.append(field.wrap);
  this.guidedQuestion.hidden = true;
  this.guidedPath.hidden = true;
  this.guidedReview.hidden = false;
  this.guidedReview.replaceChildren();
  const head = text("header", "review-head");
  const heading = text("h2", "", this.copy.reviewTitle);
  head.append(text("span", "eyebrow", this.copy.finalCheck), heading, text("p", "", this.copy.reviewHelp));
  const list = text("div", "review-list");
  this.visibleFields().forEach(([name, field]) => {
    const row = text("div", "review-row");
    const answer = text("span", "review-answer");
    answer.append(text("small", "", field.label), text("strong", "", this.displayValue(this.values[name], field.definition)));
    const change2 = text("button", "review-change", this.copy.changeAnswer);
    change2.type = "button";
    change2.setAttribute("aria-label", this.copy.changeAnswerFor(field.label));
    change2.addEventListener("click", () => this.goToGuidedQuestion(name));
    row.append(answer, change2);
    list.append(row);
  });
  const actions = text("div", "guided-review-actions");
  const readiness = text("div", "guided-review-readiness");
  const back = text("button", "secondary-action", this.copy.back);
  back.type = "button";
  back.addEventListener("click", () => this.guidedPrevious());
  readiness.append(this.validationNavigator);
  actions.append(back, this.submitButton);
  this.guidedReview.append(head);
  this.guidedReview.append(list);
  this.guidedReview.append(this.renderPrivacy(), readiness, actions);
  this.updateSubmitState();
  focusHeading(heading);
}
function resumeGuided() {
  if (this.experience !== "guided_assessment" || this.guidedPhase !== "questions" || this.guidedIndex !== 0) return;
  const restored = this.options.initialValues || {};
  const entries = this.visibleFields();
  let last = -1;
  entries.forEach(([name, field], index) => {
    if (!Object.prototype.hasOwnProperty.call(restored, name)) return;
    const value = this.values[name];
    if (field.definition?.type === "attestation" ? value === true : answerProvided(field.definition, value)) last = index;
  });
  if (last < 0) return;
  this.guidedIndex = Math.min(last + 1, entries.length - 1);
  this.refreshGuided();
}

// src/form/experiences/determination.js
function renderDetermination() {
  const layout = text("div", "determination-layout");
  const facts = text("section", "determination-facts");
  const head = text("header", "experience-head");
  head.append(text("span", "eyebrow", this.copy.determinationFacts), text("h2", "", this.copy.determinationTitle), text("p", "", this.copy.determinationHelp));
  this.determinationActivity = text("div", "determination-activity");
  this.determinationActivity.append(text("i", ""), text("span", "", this.copy.determinationPreparing));
  facts.append(head, this.fieldList, this.determinationActivity);
  layout.append(facts);
  const wrap = text("div", "determination");
  wrap.append(layout, this.renderActions());
  return wrap;
}
function refreshDetermination() {
}

// src/form/experiences/checklist.js
function renderChecklist() {
  const checklist = text("div", "checklist");
  const head = text("header", "checklist-head");
  const copy = text("div", "checklist-title");
  copy.append(text("span", "eyebrow", this.copy.checklistEyebrow), text("h2", "", this.copy.checklistTitle), text("p", "", this.copy.checklistHelp));
  this.checklistProgress = text("div", "checklist-progress");
  head.append(copy);
  const context = text("section", "checklist-section");
  const controls = text("section", "checklist-section checklist-controls");
  const contextFields = [];
  const controlFields = [];
  for (const [, field] of this.fields) {
    if (["boolean", "attestation"].includes(field.definition.type)) controlFields.push(field.wrap);
    else contextFields.push(field.wrap);
  }
  if (contextFields.length) {
    const contextHead = text("header", "checklist-section-head");
    contextHead.append(text("span", "eyebrow", this.copy.checklistContext), text("h3", "", this.copy.checklistContextTitle), text("p", "", this.copy.checklistContextHelp));
    context.append(contextHead);
    const grid = text("div", "checklist-context-grid");
    grid.append(...contextFields);
    context.append(grid);
  }
  const controlsHead = text("header", "checklist-section-head");
  controlsHead.append(text("span", "eyebrow", this.copy.checklistControlsLabel), text("h3", "", this.copy.checklistControls), text("p", "", this.copy.checklistControlsHelp));
  controls.append(controlsHead);
  const list = text("div", "checklist-control-list");
  list.append(...controlFields);
  controls.append(list);
  checklist.append(head);
  if (contextFields.length) checklist.append(context);
  const completion = this.renderActions();
  completion.classList.add("checklist-completion");
  completion.prepend(this.checklistProgress);
  checklist.append(controls, completion);
  this.updateChecklistProgress();
  return checklist;
}
function checklistControlNames() {
  return [...this.fields.entries()].filter(([, field]) => field.engineVisible !== false && ["boolean", "attestation"].includes(field.definition.type)).map(([name]) => name);
}
function updateChecklistProgress() {
  if (!this.checklistProgress) return;
  const names = this.checklistControlNames();
  const reviewed = names.filter((name) => this.reviewed.has(name)).length;
  this.checklistProgress.replaceChildren(
    text("strong", "", `${reviewed}/${names.length}`),
    text("span", "", this.copy.checklistProgress(reviewed, names.length))
  );
  if (this.progressEnabled()) {
    const rail = text("div", "checklist-progress-rail");
    const fill = text("i", "");
    fill.style.width = `${names.length ? Math.round(reviewed / names.length * 100) : 100}%`;
    rail.append(fill);
    this.checklistProgress.append(rail);
  }
}
function setChecklistBoolean(name, value) {
  const field = this.fields.get(name);
  if (!field) return;
  const firstReview = !this.reviewed.has(name);
  this.reviewed.add(name);
  field.control.value = String(value);
  field.choiceButtons?.yes.classList.toggle("selected", value === true);
  field.choiceButtons?.no.classList.toggle("selected", value === false);
  field.choiceButtons?.yes.setAttribute("aria-pressed", String(value === true));
  field.choiceButtons?.no.setAttribute("aria-pressed", String(value === false));
  this.clearStaleFieldEvaluation(name);
  this.updateChecklistProgress();
  if (Object.is(this.values[name], value)) {
    this.updateSubmitState();
    if (firstReview) {
      this.emit("change", { name, value, values: { ...this.values } });
      this.scheduleValidation(0, [name]);
    }
    return;
  }
  this.values[name] = value;
  this.updateAnswerProgress();
  this.valid = false;
  this.updateSubmitState();
  this.setStatus("checking", this.copy.checking);
  this.emit("change", { name, value, values: { ...this.values } });
  this.invalidateStaleValidationRequest();
  this.scheduleValidation(0, [name]);
}

// src/form/validation/navigation-state.js
function validationProblems() {
  const { fingerprint } = this.validationRequest();
  const localIssues = this.localValidationIssues(null, { includeRequired: true }).filter((issue) => issue?.severity === "error");
  const problems = [];
  const seenFields = /* @__PURE__ */ new Set();
  const add = (issue, kind = "attention") => {
    const name = issue?.field_id || "";
    if (name) {
      const field = this.fields.get(name);
      if (!field || field.engineVisible === false || seenFields.has(name)) return;
      seenFields.add(name);
    }
    problems.push({ issue, name, kind });
  };
  for (const issue of localIssues) {
    const missing = issue.kind === "missing_required" || issue.kind === "attestation_incomplete";
    add(issue, missing ? "missing" : "attention");
  }
  if (this.experience === "checklist") {
    for (const name of this.checklistControlNames()) {
      if (!this.reviewed.has(name)) add({ field_id: name, severity: "error", kind: "missing_required", local: true }, "missing");
    }
  }
  if (this.lastValidationFingerprint === fingerprint) {
    for (const issue of this.lastValidation?.issues || []) {
      if (issue?.severity === "error") add(issue, "attention");
    }
    if (this.lastValidation?.valid === false && problems.length === 0) add({ severity: "error" }, "attention");
  }
  return problems;
}
function validationNavigatorState() {
  if (!this.manifest) return { state: "checking", count: 0, label: this.copy.checkingAnswers, detail: "" };
  const problems = this.validationProblems();
  if (problems.length) {
    const needsAttention = problems.some((problem) => problem.kind === "attention");
    return {
      state: needsAttention ? "attention" : "needed",
      count: problems.length,
      label: needsAttention ? this.copy.answersNeedAttention(problems.length) : this.copy.answersNeeded(problems.length),
      detail: needsAttention ? this.copy.goToFirstAttention : this.copy.goToFirstUnfinished,
      problems
    };
  }
  const { fingerprint } = this.validationRequest();
  const currentResult = this.lastValidationFingerprint === fingerprint ? this.lastValidation : null;
  if (this.validationScheduled || this.validationInFlight || !currentResult) {
    return { state: "checking", count: 0, label: this.copy.checkingAnswers, detail: this.copy.checkingAnswersHelp, problems: [] };
  }
  if (currentResult.valid === true) {
    return { state: "ready", count: 0, label: this.copy.readyToComplete, detail: this.copy.answersChecked, problems: [] };
  }
  return {
    state: "attention",
    count: 1,
    label: this.copy.answersNeedAttention(1),
    detail: this.copy.goToFirstAttention,
    problems: [{ issue: { severity: "error" }, name: "", kind: "attention" }]
  };
}

// src/form/validation/navigation.js
function renderValidationNavigator() {
  const wrap = text("div", "validation-navigator-slot");
  const navigator = text("div", "validation-navigator");
  navigator.dataset.open = "false";
  navigator.dataset.state = "checking";
  const id = `proseid-answer-status-${this.recordId}`;
  const toggle = text("button", "validation-orb");
  toggle.type = "button";
  toggle.setAttribute("aria-controls", id);
  toggle.setAttribute("aria-expanded", "false");
  this.validationOrbValue = text("span", "validation-orb-value");
  this.validationOrbValue.setAttribute("aria-hidden", "true");
  toggle.append(this.validationOrbValue);
  const reveal = text("div", "validation-reveal");
  reveal.id = id;
  const jump = text("button", "validation-jump");
  jump.type = "button";
  this.validationCopy = text("span", "validation-copy");
  this.validationLabel = text("strong", "validation-label");
  this.validationDetail = text("small", "validation-detail");
  this.validationCopy.append(this.validationLabel, " ", this.validationDetail);
  this.validationArrow = text("span", "validation-arrow");
  this.validationArrow.setAttribute("aria-hidden", "true");
  jump.append(this.validationCopy, this.validationArrow);
  reveal.append(jump);
  navigator.append(reveal, toggle);
  wrap.append(navigator);
  toggle.addEventListener("click", () => {
    this.validationNavigatorOpen = !this.validationNavigatorOpen;
    this.updateValidationNavigator();
  });
  jump.addEventListener("click", () => {
    const state = this.validationNavigatorState();
    if (state.problems?.length) this.navigateToFirstProblem(state.problems);
    this.validationNavigatorOpen = false;
    this.updateValidationNavigator();
  });
  return wrap;
}
function updateValidationNavigator() {
  const navigator = this.validationNavigator?.querySelector?.(".validation-navigator");
  const toggle = navigator?.querySelector?.(".validation-orb");
  const jump = navigator?.querySelector?.(".validation-jump");
  const reveal = navigator?.querySelector?.(".validation-reveal");
  if (!navigator || !toggle || !jump || !reveal) return;
  const state = this.validationNavigatorState();
  navigator.dataset.state = state.state;
  navigator.dataset.open = String(this.validationNavigatorOpen);
  toggle.setAttribute("aria-expanded", String(this.validationNavigatorOpen));
  reveal.setAttribute("aria-hidden", String(!this.validationNavigatorOpen));
  jump.tabIndex = this.validationNavigatorOpen ? 0 : -1;
  toggle.setAttribute("aria-label", `${this.validationNavigatorOpen ? this.copy.closeAnswerNavigator : this.copy.openAnswerNavigator}: ${state.label}`);
  const orb = state.state === "ready" ? "ready" : state.state === "checking" ? "" : state.count > 99 ? "99+" : String(state.count);
  if (this.validationOrbValue.dataset.value !== orb) {
    this.validationOrbValue.dataset.value = orb;
    this.validationOrbValue.replaceChildren(orb === "ready" ? icon("check") : orb);
  }
  this.validationLabel.textContent = state.label;
  this.validationDetail.textContent = state.detail;
  const arrow = state.problems?.length ? "arrow" : state.state === "ready" ? "check" : "";
  if (this.validationArrow.dataset.icon !== arrow) {
    this.validationArrow.dataset.icon = arrow;
    this.validationArrow.replaceChildren(...arrow ? [icon(arrow)] : []);
  }
}
async function navigateToFirstProblem(problems = this.validationProblems()) {
  const orderedNames = this.visibleFields().map(([name]) => name);
  const named = problems.filter((problem) => problem.name);
  named.sort((a, b) => orderedNames.indexOf(a.name) - orderedNames.indexOf(b.name));
  const target = named[0];
  if (!target) {
    this.submittedAttempted = true;
    this.renderIssues(this.lastValidation?.issues || []);
    this.formError?.scrollIntoView?.({ behavior: scrollBehavior(), block: "center" });
    return;
  }
  this.blurred.add(target.name);
  const localIssues = this.localValidationIssues([target.name], { includeRequired: true });
  this.renderLocalIssues([target.name], localIssues);
  if (this.experience === "guided_assessment") this.goToGuidedQuestion(target.name);
  this.fields.get(target.name)?.wrap?.scrollIntoView?.({ behavior: scrollBehavior(), block: "center" });
  this.focusField(target.name);
}
function focusField(name) {
  const field = this.fields.get(name);
  const controls = field?.controls || [field?.control];
  (controls.find((control) => control?.checked) || controls.find((control) => control && control.type !== "hidden") || field?.choiceButtons && Object.values(field.choiceButtons).find((button) => button.classList.contains("selected")) || field?.choiceButtons?.yes)?.focus?.({ preventScroll: true });
}
async function focusFirstInvalid(result = this.lastValidation) {
  const issues = (result?.issues || []).filter((issue) => issue?.severity === "error" && issue?.field_id);
  let name = issues.find((issue) => this.fields.get(issue.field_id)?.engineVisible !== false)?.field_id;
  if (!name) {
    name = this.visibleFields().find(
      ([fieldName, field]) => field.definition?.required === true && !answerProvided(field.definition, this.values[fieldName])
    )?.[0];
  }
  if (!name) return;
  if (this.experience === "guided_assessment") {
    this.guidedPhase = "questions";
    this.guidedReview.hidden = true;
    this.guidedQuestion.hidden = false;
    this.guidedPath.hidden = false;
    this.guidedIndex = Math.max(0, this.visibleFields().findIndex(([fieldName]) => fieldName === name));
    this.refreshGuided();
  }
  this.fields.get(name)?.wrap?.scrollIntoView?.({ behavior: scrollBehavior(), block: "center" });
  this.focusField(name);
}

// src/form/controls/date-values.js
var isoParts = (value) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ""));
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day ? { year, month, day } : null;
};
var iso = (year, month, day) => `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

// src/form/controls/date-picker.js
function renderDatePicker(id, definition, labelText) {
  const wrap = text("div", "date-control");
  const input = document.createElement("input");
  input.id = id;
  input.type = "text";
  input.inputMode = "numeric";
  input.autocomplete = "off";
  input.spellcheck = false;
  input.className = "control date-input";
  input.placeholder = definition.placeholder || this.copy.datePlaceholder;
  const trigger = text("button", "date-trigger");
  trigger.type = "button";
  trigger.setAttribute("aria-label", this.copy.chooseDateFor(labelText));
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.setAttribute("aria-expanded", "false");
  trigger.innerHTML = iconSource("calendar");
  wrap.append(input, trigger);
  const today = /* @__PURE__ */ new Date();
  const todayIso = iso(today.getFullYear(), today.getMonth() + 1, today.getDate());
  let viewYear = today.getFullYear();
  let viewMonth = today.getMonth() + 1;
  let panel = null;
  const allowed = (value) => {
    if (!isoParts(value)) return false;
    if (definition.min && value < String(definition.min)) return false;
    if (definition.max && value > String(definition.max)) return false;
    return true;
  };
  const monthTitle = () => new Intl.DateTimeFormat(this.locale, { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(viewYear, viewMonth - 1, 1)));
  const monthName = () => new Intl.DateTimeFormat(this.locale, { month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(viewYear, viewMonth - 1, 1)));
  const yearOptions = () => {
    const minimumYear = isoParts(String(definition.min || ""))?.year ?? today.getFullYear() - 100;
    const maximumYear = isoParts(String(definition.max || ""))?.year ?? today.getFullYear() + 25;
    const firstYear = Math.min(minimumYear, viewYear);
    const lastYear = Math.max(maximumYear, viewYear);
    return Array.from({ length: lastYear - firstYear + 1 }, (_, index) => firstYear + index);
  };
  const displayDate = (value) => {
    const parsed = isoParts(value);
    if (!parsed) return value;
    return new Intl.DateTimeFormat(this.locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(parsed.year, parsed.month - 1, parsed.day)));
  };
  const close = ({ focus: focus2 = false } = {}) => {
    panel?.remove();
    panel = null;
    trigger.setAttribute("aria-expanded", "false");
    if (focus2) trigger.focus();
  };
  const choose = (value) => {
    if (!allowed(value)) return;
    input.value = value;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
    close({ focus: true });
  };
  const clear = () => {
    input.value = "";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
    close({ focus: true });
  };
  const place = () => {
    if (!panel) return;
    const rect = trigger.getBoundingClientRect();
    const width = Math.min(326, window.innerWidth - 24);
    const left = Math.max(12, Math.min(rect.right - width, window.innerWidth - width - 12));
    const height = Math.min(panel.getBoundingClientRect().height || 420, window.innerHeight - 24);
    const below = window.innerHeight - rect.bottom;
    const top = below >= height + 8 ? rect.bottom + 8 : Math.max(12, rect.top - height - 8);
    panel.style.setProperty("--date-left", `${left}px`);
    panel.style.setProperty("--date-top", `${top}px`);
    panel.style.setProperty("--date-width", `${width}px`);
  };
  let cursor = "";
  let parts = null;
  const clamp = (value) => {
    if (definition.min && value < String(definition.min)) return String(definition.min);
    if (definition.max && value > String(definition.max)) return String(definition.max);
    return value;
  };
  const shift = (value, { days = 0, months = 0 }) => {
    const { year, month, day } = isoParts(value);
    const target = new Date(Date.UTC(year, month - 1 + months, 1));
    const lastDay = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
    target.setUTCDate(Math.min(day, lastDay) + days);
    return iso(target.getUTCFullYear(), target.getUTCMonth() + 1, target.getUTCDate());
  };
  const showMonthOf = (value) => {
    const { year, month } = isoParts(value);
    viewYear = year;
    viewMonth = month;
  };
  const renderDays = () => {
    parts.rows.replaceChildren();
    parts.grid.setAttribute("aria-label", monthTitle());
    const first = new Date(Date.UTC(viewYear, viewMonth - 1, 1));
    const startOffset = (first.getUTCDay() + 6) % 7;
    let row = null;
    for (let index = 0; index < 42; index += 1) {
      if (index % 7 === 0) {
        row = text("div", "date-week");
        row.setAttribute("role", "row");
        parts.rows.append(row);
      }
      const date = new Date(Date.UTC(viewYear, viewMonth - 1, index - startOffset + 1));
      const value = iso(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());
      const day = text("button", date.getUTCMonth() + 1 === viewMonth ? "" : "outside", String(date.getUTCDate()));
      day.type = "button";
      day.dataset.date = value;
      day.tabIndex = value === cursor ? 0 : -1;
      day.setAttribute("role", "gridcell");
      day.setAttribute("aria-label", displayDate(value));
      day.setAttribute("aria-selected", String(input.value === value));
      if (input.value === value) day.classList.add("selected");
      if (todayIso === value) {
        day.classList.add("today");
        day.setAttribute("aria-current", "date");
      }
      day.disabled = !allowed(value);
      day.addEventListener("click", () => choose(value));
      row.append(day);
    }
  };
  const refresh = () => {
    cursor = clamp(isoParts(cursor).year === viewYear && isoParts(cursor).month === viewMonth ? cursor : iso(viewYear, viewMonth, 1));
    parts.month.textContent = monthName();
    parts.years.replaceChildren();
    for (const year of yearOptions()) {
      const option = document.createElement("option");
      option.value = String(year);
      option.textContent = String(year);
      parts.years.append(option);
    }
    parts.years.value = String(viewYear);
    renderDays();
    place();
  };
  const focusDay = () => parts.rows.querySelector(`[data-date="${cursor}"]`)?.focus();
  const moveTo = (value) => {
    cursor = clamp(value);
    showMonthOf(cursor);
    refresh();
    focusDay();
  };
  const moveMonth = (delta) => {
    const date = new Date(Date.UTC(viewYear, viewMonth - 1 + delta, 1));
    viewYear = date.getUTCFullYear();
    viewMonth = date.getUTCMonth() + 1;
    refresh();
  };
  const dayKeys = (event) => {
    if (!event.target.dataset?.date) return;
    const weekday = ((/* @__PURE__ */ new Date(`${cursor}T00:00:00Z`)).getUTCDay() + 6) % 7;
    const move = {
      ArrowLeft: { days: -1 },
      ArrowRight: { days: 1 },
      ArrowUp: { days: -7 },
      ArrowDown: { days: 7 },
      Home: { days: -weekday },
      End: { days: 6 - weekday },
      PageUp: { months: event.shiftKey ? -12 : -1 },
      PageDown: { months: event.shiftKey ? 12 : 1 }
    }[event.key];
    if (!move) return;
    event.preventDefault();
    moveTo(shift(cursor, move));
  };
  const buildPanel = () => {
    const header = text("header", "date-panel-head");
    const title = text("div", "date-panel-title");
    const period = text("div", "date-panel-period");
    const month = text("strong");
    month.setAttribute("aria-live", "polite");
    const years = document.createElement("select");
    years.className = "date-year-select";
    years.setAttribute("aria-label", this.copy.year);
    years.addEventListener("change", () => {
      viewYear = Number(years.value);
      refresh();
    });
    period.append(month, years);
    title.append(text("span", "", this.copy.selectDate), period);
    const navigation = text("div", "date-navigation");
    navigation.setAttribute("role", "group");
    navigation.setAttribute("aria-label", this.copy.changeMonth);
    for (const [className, label, delta] of [["previous", this.copy.previousMonth, -1], ["next", this.copy.nextMonth, 1]]) {
      const button = text("button", className);
      button.append(icon("chevron"));
      button.type = "button";
      button.setAttribute("aria-label", label);
      button.addEventListener("click", () => moveMonth(delta));
      navigation.append(button);
    }
    header.append(title, navigation);
    const grid = text("div", "date-calendar");
    grid.setAttribute("role", "grid");
    const weekdays = text("div", "date-weekdays");
    weekdays.setAttribute("role", "row");
    for (const day of this.copy.weekdays) {
      const cell = text("span", "", day);
      cell.setAttribute("role", "columnheader");
      weekdays.append(cell);
    }
    const rows = text("div", "date-grid");
    rows.setAttribute("role", "rowgroup");
    rows.addEventListener("keydown", dayKeys);
    grid.append(weekdays, rows);
    const footer = text("footer", "date-panel-footer");
    const clearButton = text("button", "", this.copy.clear);
    clearButton.type = "button";
    clearButton.disabled = !input.value;
    clearButton.addEventListener("click", clear);
    const todayButton = text("button", "today-action", this.copy.today);
    todayButton.type = "button";
    todayButton.disabled = !allowed(todayIso);
    todayButton.addEventListener("click", () => choose(todayIso));
    footer.append(clearButton, todayButton);
    panel.append(header, grid, footer);
    parts = { month, years, grid, rows };
  };
  const open = () => {
    if (panel) return close();
    cursor = clamp(isoParts(input.value) ? input.value : todayIso);
    showMonthOf(cursor);
    panel = text("section", "date-panel");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-label", this.copy.chooseDateFor(labelText));
    panel.addEventListener("keydown", (event) => wrapTab(event, panel));
    this.shadow.append(panel);
    trigger.setAttribute("aria-expanded", "true");
    buildPanel();
    refresh();
    focusDay();
  };
  trigger.addEventListener("click", open);
  const outside = (event) => {
    const path = event.composedPath?.() || [];
    if (panel && !path.includes(panel) && !path.includes(wrap)) close();
  };
  const escape = (event) => {
    if (panel && event.key === "Escape") {
      event.preventDefault();
      close({ focus: true });
    }
  };
  document.addEventListener("pointerdown", outside);
  document.addEventListener("keydown", escape);
  window.addEventListener("resize", place);
  window.addEventListener("scroll", place, true);
  this.cleanupFns.push(() => {
    close();
    document.removeEventListener("pointerdown", outside);
    document.removeEventListener("keydown", escape);
    window.removeEventListener("resize", place);
    window.removeEventListener("scroll", place, true);
  });
  return { input, wrap };
}

// src/form/autofill.js
var AUTOFILL = Object.freeze({
  name: Object.freeze({ autocomplete: "name" }),
  email: Object.freeze({ autocomplete: "email", inputMode: "email" }),
  phone: Object.freeze({ autocomplete: "tel", inputMode: "tel" }),
  company: Object.freeze({ autocomplete: "organization" }),
  website: Object.freeze({ autocomplete: "url", inputMode: "url" })
});
function applyAutofill(input, definition) {
  if (definition.type !== "string" || !Object.hasOwn(AUTOFILL, definition.autofill ?? "")) return;
  const { autocomplete, inputMode } = AUTOFILL[definition.autofill];
  input.setAttribute("autocomplete", autocomplete);
  if (inputMode) input.inputMode = inputMode;
}

// src/form/controls/info-tip.js
function renderInfoTip(id, content, labelText) {
  const info = text("span", "info-tip");
  const trigger = text("button", "info-trigger");
  trigger.append(icon("info"));
  trigger.type = "button";
  trigger.setAttribute("aria-label", this.copy.moreInformation(labelText));
  trigger.setAttribute("aria-describedby", id);
  const popover = text("span", "info-popover", content);
  popover.id = id;
  popover.setAttribute("role", "tooltip");
  info.append(trigger, popover);
  let hovered = false;
  let focused = false;
  let dismissed = false;
  const escape = (event) => {
    if (event.key !== "Escape" || dismissed) return;
    dismissed = true;
    update();
  };
  const update = () => {
    const wanted = hovered || focused;
    if (!wanted) dismissed = false;
    info.classList.toggle("open", wanted && !dismissed);
    document.removeEventListener("keydown", escape);
    if (wanted && !dismissed) document.addEventListener("keydown", escape);
  };
  let leaving = null;
  info.addEventListener("mouseenter", () => {
    clearTimeout(leaving);
    hovered = true;
    dismissed = false;
    update();
  });
  info.addEventListener("mouseleave", () => {
    clearTimeout(leaving);
    leaving = setTimeout(() => {
      hovered = false;
      update();
    }, 220);
  });
  info.addEventListener("focusin", () => {
    focused = true;
    dismissed = false;
    update();
  });
  info.addEventListener("focusout", () => {
    focused = false;
    update();
  });
  this.cleanupFns.push(() => {
    clearTimeout(leaving);
    document.removeEventListener("keydown", escape);
  });
  return info;
}

// src/form/controls/field.js
function renderField(name, definition) {
  const wrap = text("div", "field");
  wrap.dataset.fieldName = name;
  if (["highlight", "error", "warning", "success", "muted"].includes(definition.ui_class)) wrap.classList.add(definition.ui_class);
  wrap.hidden = definition.visible === false;
  const labelText = humanizeText(definition.label || definition.statement || name);
  const id = `proseid-${this.recordId.slice(-10)}-${name.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
  let control;
  let controls = [];
  const required = text("span", "required", this.copy.requiredLabel);
  required.hidden = definition.required !== true;
  const infoId = `${id}-info`;
  const messageId = `${id}-message`;
  const hintId = `${id}-hint`;
  const formatId = `${id}-format`;
  const info = definition.info ? renderInfoTip.call(this, infoId, definition.info, labelText) : null;
  const describedBy = [
    definition.info ? infoId : "",
    definition.description || definition.help ? hintId : "",
    definition.type === "date" ? formatId : "",
    messageId,
    `${id}-error`
  ].filter(Boolean).join(" ");
  if (this.experience === "checklist" && definition.type === "boolean") {
    control = document.createElement("input");
    control.type = "hidden";
    control.value = this.values[name] === void 0 ? "" : String(this.values[name]);
    controls = [control];
    const row = text("div", "checklist-boolean");
    const copy = text("div", "checklist-boolean-copy");
    const label = text("span", "checklist-boolean-name");
    label.id = `${id}-label`;
    label.append(text("span", "label", definition.statement || labelText), required);
    copy.append(label);
    if (info) copy.append(info);
    const choices = text("div", "boolean-choice");
    choices.setAttribute("role", "group");
    choices.setAttribute("aria-labelledby", label.id);
    const yes = text("button", "", this.copy.yes);
    const no = text("button", "", this.copy.no);
    yes.type = no.type = "button";
    for (const button of [yes, no]) button.setAttribute("aria-describedby", describedBy);
    const chosen = this.reviewed.has(name) ? this.values[name] : void 0;
    yes.classList.toggle("selected", chosen === true);
    no.classList.toggle("selected", chosen === false);
    yes.setAttribute("aria-pressed", String(chosen === true));
    no.setAttribute("aria-pressed", String(chosen === false));
    yes.addEventListener("click", () => this.setChecklistBoolean(name, true));
    no.addEventListener("click", () => this.setChecklistBoolean(name, false));
    choices.append(yes, no);
    row.append(copy, choices);
    wrap.append(row);
    wrap.choiceButtons = { yes, no };
  } else if (definition.type === "boolean") {
    const group = document.createElement("fieldset");
    group.className = "boolean-field";
    const legend = text("legend", "sr-only", labelText);
    legend.id = `${id}-label`;
    group.setAttribute("role", "radiogroup");
    group.setAttribute("aria-labelledby", legend.id);
    const row = text("div", "boolean-row");
    const copy = text("div", "boolean-copy", labelText);
    copy.append(required);
    if (info) copy.append(info);
    const choices = text("div", "boolean-choice");
    const yesLabel = document.createElement("label");
    const noLabel = document.createElement("label");
    const yes = document.createElement("input");
    const no = document.createElement("input");
    yes.type = no.type = "radio";
    yes.name = no.name = name;
    yes.value = "true";
    no.value = "false";
    yes.checked = this.values[name] === true;
    no.checked = this.values[name] === false;
    yesLabel.classList.toggle("selected", yes.checked);
    noLabel.classList.toggle("selected", no.checked);
    yesLabel.append(yes, text("span", "", this.copy.yes));
    noLabel.append(no, text("span", "", this.copy.no));
    choices.append(yesLabel, noLabel);
    row.append(copy, choices);
    group.append(legend, row);
    wrap.append(group);
    control = yes;
    controls = [yes, no];
    wrap.choiceLabels = { yes: yesLabel, no: noLabel };
  } else if (definition.type === "attestation") {
    const label = text("label", "check");
    control = document.createElement("input");
    control.type = "checkbox";
    control.checked = this.values[name] === true;
    control.setAttribute("role", "switch");
    controls = [control];
    const track = text("span", "toggle-track");
    track.setAttribute("aria-hidden", "true");
    const copy = text("span", "check-copy", definition.statement || labelText);
    copy.append(required);
    label.append(control, track, copy);
    const row = text("div", "check-row");
    row.append(label);
    if (info) row.append(info);
    wrap.append(row);
  } else {
    const label = text("label", "label", labelText);
    label.htmlFor = id;
    label.append(required);
    const row = text("div", "label-row");
    row.append(label);
    if (info) row.append(info);
    wrap.append(row);
    if (definition.type === "select") {
      control = document.createElement("select");
      const empty = text("option", "", definition.placeholder || this.copy.select);
      empty.value = "";
      empty.disabled = true;
      control.append(empty);
      for (const option of definition.options || []) {
        const value = typeof option === "object" ? option.value : option;
        const item = text("option", "", humanizeChoice(typeof option === "object" ? option.label || value : value));
        item.value = value;
        control.append(item);
      }
    } else if (definition.type === "date") {
      const datePicker = this.renderDatePicker(id, definition, labelText);
      control = datePicker.input;
      wrap.append(datePicker.wrap);
    } else if (definition.multiline) {
      control = document.createElement("textarea");
      control.rows = 5;
    } else {
      control = document.createElement("input");
      control.type = ["number", "currency"].includes(definition.type) ? "number" : definition.format === "email" ? "email" : "text";
      if (definition.step != null) control.step = definition.step;
      else if (definition.type === "currency") control.step = "0.01";
      applyAutofill(control, definition);
    }
    controls = [control];
    control.id = id;
    control.className = definition.type === "date" ? "control date-input" : "control";
    control.value = this.values[name] ?? "";
    if (definition.placeholder && definition.type !== "select") control.placeholder = definition.placeholder;
    if (definition.min != null) control.min = definition.min;
    if (definition.max != null) control.max = definition.max;
    if (definition.min_length != null) control.minLength = definition.min_length;
    if (definition.max_length != null) control.maxLength = definition.max_length;
    if (definition.pattern) control.pattern = definition.pattern;
    if (definition.type !== "date") wrap.append(control);
    if (definition.description || definition.help) {
      const hint = text("span", "hint", definition.description || definition.help);
      hint.id = hintId;
      wrap.append(hint);
    }
    if (definition.type === "date") {
      const format = text("span", "hint format-hint", this.copy.dateHint);
      format.id = formatId;
      wrap.append(format);
    }
  }
  for (const item of controls) {
    item.name = name;
    item.required = definition.required === true;
  }
  const message = text("span", "field-message", definition.ui_message || "");
  message.id = messageId;
  message.hidden = !definition.ui_message;
  wrap.append(message);
  for (const item of controls) {
    item.setAttribute("aria-describedby", describedBy);
    item.addEventListener("input", () => this.change(name, definition, item));
    item.addEventListener("change", () => this.change(name, definition, item, true));
    item.addEventListener("blur", () => {
      this.blurred.add(name);
      this.scheduleValidation(120, [name], { includeRequired: true });
    });
  }
  const error = text("span", "error");
  error.id = `${id}-error`;
  error.setAttribute("aria-live", "polite");
  wrap.append(error);
  this.fields.set(name, {
    wrap,
    control,
    controls,
    error,
    message,
    required,
    definition,
    label: labelText,
    engineVisible: definition.visible !== false,
    choiceButtons: wrap.choiceButtons || null,
    choiceLabels: wrap.choiceLabels || null
  });
  return wrap;
}

// src/form/validation/answers.js
function change(name, definition, control, immediate = false) {
  const wasProvided = answerProvided(definition, this.values[name]);
  const value = definition.type === "boolean" ? control.type === "radio" ? control.value === "true" : control.checked : definition.type === "attestation" ? control.checked : ["number", "currency"].includes(definition.type) && control.value !== "" ? Number(control.value) : control.value;
  if (this.experience === "checklist" && ["boolean", "attestation"].includes(definition.type)) {
    this.reviewed.add(name);
    this.updateChecklistProgress();
  }
  if (Object.is(this.values[name], value)) {
    this.updateSubmitState();
    return;
  }
  this.values[name] = value;
  const isProvided = answerProvided(definition, value);
  this.updateAnswerProgress();
  if (definition.type === "boolean") {
    const field = this.fields.get(name);
    field?.choiceLabels?.yes.classList.toggle("selected", value === true);
    field?.choiceLabels?.no.classList.toggle("selected", value === false);
  }
  this.valid = false;
  if (this.experience === "checklist" && ["boolean", "attestation"].includes(definition.type)) this.clearStaleFieldEvaluation(name);
  if (this.experience === "determination" && this.determinationActivity) {
    this.determinationActivity.classList.add("evaluating");
    this.determinationActivity.querySelector("span").textContent = this.copy.determinationUpdating;
  }
  if (this.experience === "guided_assessment" && this.guidedPhase === "questions" && wasProvided !== isProvided) this.refreshGuided();
  this.updateSubmitState();
  this.setStatus("checking", this.copy.checking);
  this.emit("change", { name, value: this.values[name], values: { ...this.values } });
  this.invalidateStaleValidationRequest();
  const activeDefinition = this.fields.get(name)?.definition || definition;
  const locallyValid = answerProvided(activeDefinition, value) && !localConstraintIssue(name, activeDefinition, value, { includeRequired: true });
  const validationDelay = immediate ? 0 : this.options.validateDelay ?? (locallyValid ? LOCALLY_VALID_VALIDATION_DELAY : DEFAULT_VALIDATION_DELAY);
  this.scheduleValidation(validationDelay, [name]);
}
var DEFAULT_VALIDATION_DELAY = 400;
var LOCALLY_VALID_VALIDATION_DELAY = 180;

// src/form/validation/request.js
var normalizedResponses = (definitions, values) => Object.fromEntries(
  Object.entries(values).map(([name, value]) => {
    const definition = definitions?.[name];
    if (value === "" && ["select", "date", "number", "currency"].includes(definition?.type)) return [name, void 0];
    return [name, value];
  })
);
function validationRequest() {
  const responses = normalizedResponses(this.manifest.schema?.definitions || {}, this.values);
  const fingerprint = JSON.stringify([
    this.manifest.step.nodeId,
    this.manifest.step.effectiveAt,
    responses
  ]);
  return { responses, fingerprint };
}
function invalidateStaleValidationRequest() {
  if (!this.validationPromise) return;
  const { fingerprint } = this.validationRequest();
  if (fingerprint === this.validationPromiseFingerprint) return;
  this.validationSequence += 1;
  this.validationAbort?.abort();
  this.validationAbort = null;
  this.validationPromise = null;
  this.validationPromiseFingerprint = "";
  this.validationInFlight = false;
  this.updateValidationNavigator();
}
function scheduleValidation(delay, names = null, { includeRequired = false } = {}) {
  clearTimeout(this.validationTimer);
  this.validationScheduled = true;
  this.updateValidationNavigator();
  const run = () => {
    this.validationTimer = null;
    this.pendingValidation = null;
    this.validationScheduled = false;
    const localIssues = names?.length ? this.localValidationIssues(names, { includeRequired }) : [];
    if (names?.length) this.renderLocalIssues(names, localIssues);
    if (localIssues.some((issue) => issue.severity === "error")) {
      this.valid = false;
      this.updateSubmitState();
      this.settleValidation();
      this.updateValidationNavigator();
      return;
    }
    this.validate();
  };
  this.pendingValidation = run;
  this.validationTimer = setTimeout(run, Math.max(0, delay));
}
function flushScheduledValidation() {
  const run = this.pendingValidation;
  clearTimeout(this.validationTimer);
  this.validationTimer = null;
  this.pendingValidation = null;
  run?.();
}
function cancelScheduledValidation() {
  clearTimeout(this.validationTimer);
  this.validationTimer = null;
  this.pendingValidation = null;
  this.validationScheduled = false;
}

// src/form/validation/local-issues.js
function localValidationIssues(names, { includeRequired = false } = {}) {
  const selected = names ? new Set(names) : null;
  const issues = [];
  for (const [name, field] of this.fields) {
    if (selected && !selected.has(name)) continue;
    if (field.engineVisible === false) continue;
    const issue = localConstraintIssue(name, field.definition, this.values[name], { includeRequired });
    if (issue) issues.push(issue);
  }
  return issues;
}
function renderLocalIssues(names, issues = this.localValidationIssues(names)) {
  const selected = new Set(names || []);
  const others = (list) => list.filter((issue) => !selected.has(issue?.field_id));
  const local = others(this.localValidationIssues(null, { includeRequired: this.submittedAttempted }));
  const server = others(this.lastValidation?.issues || []);
  this.renderIssues([...local, ...server, ...issues]);
}

// src/form/validation/remote.js
async function validate() {
  if (this.destroyed || !this.manifest) return null;
  const { responses, fingerprint } = this.validationRequest();
  if (this.lastValidation && this.lastValidationFingerprint === fingerprint) {
    this.validationScheduled = false;
    this.valid = this.lastValidation.valid === true;
    this.renderIssues(this.lastValidation.issues || []);
    this.updateSubmitState();
    this.settleValidation({ checked: true });
    this.updateValidationNavigator();
    return this.lastValidation;
  }
  if (this.validationPromise && this.validationPromiseFingerprint === fingerprint) {
    return this.validationPromise;
  }
  const sequence = ++this.validationSequence;
  this.validationScheduled = false;
  this.validationInFlight = true;
  this.validationAbort?.abort();
  this.validationAbort = new AbortController();
  this.setStatus("checking", this.copy.checking);
  const signal = this.validationAbort.signal;
  const request = (async () => {
    try {
      const result = await this.api.validate(
        this.manifest.step.nodeId,
        responses,
        this.manifest.step.effectiveAt,
        this.locale,
        signal
      );
      if (sequence !== this.validationSequence) return null;
      this.lastValidation = result;
      this.lastValidationFingerprint = fingerprint;
      this.valid = result.valid === true;
      this.validationLocked = false;
      this.applyDefinitions(result.definitions || {});
      this.renderIssues(result.issues || []);
      if (this.experience === "determination") this.refreshDetermination();
      this.updateSubmitState();
      this.settleValidation({ checked: true });
      this.emit("validation", { valid: this.valid, status: result.status, issues: result.issues || [] });
      return result;
    } catch (error) {
      if (error?.name === "AbortError") return null;
      if (sequence !== this.validationSequence) return null;
      this.valid = false;
      this.updateSubmitState();
      const message = errorMessage(error.code, this.copy.checkFailed, this.copy);
      this.settleValidation({ state: "error", message });
      if (error?.code === "step_changed" && this.formError) {
        this.validationLocked = true;
        this.formError.hidden = false;
        this.formError.textContent = message;
        this.updateSubmitState();
      }
      this.emit("error", { error });
      return null;
    }
  })();
  this.validationPromise = request;
  this.validationPromiseFingerprint = fingerprint;
  this.updateValidationNavigator();
  try {
    return await request;
  } finally {
    if (this.validationPromise === request) {
      this.validationPromise = null;
      this.validationPromiseFingerprint = "";
      this.validationAbort = null;
      this.validationInFlight = false;
      this.updateValidationNavigator();
    }
  }
}
function settleValidation({ checked = false, state, message } = {}) {
  if (this.experience === "determination" && this.determinationActivity) {
    this.determinationActivity.classList.remove("evaluating");
    this.determinationActivity.querySelector("span").textContent = checked ? this.copy.determinationAuto : this.copy.determinationWaiting;
  }
  const ready = checked && this.valid;
  this.setStatus(state ?? (ready ? "ready" : "idle"), message ?? (ready ? this.copy.ready : this.copy.incomplete));
}

// src/form/validation/issue-copy.js
var correction = (rule, limit, copy) => ({
  date: () => copy.dateInvalid,
  number: () => copy.numberInvalid,
  email: () => copy.emailInvalid,
  atLeast: () => copy.atLeast(limit),
  atMost: () => copy.atMost(limit),
  notBefore: () => copy.notBefore(limit),
  notAfter: () => copy.notAfter(limit),
  minLength: () => copy.minLength(limit),
  maxLength: () => copy.maxLength(limit)
})[rule]?.();
var friendlyIssue = (issue, label, copy, broken = null) => {
  const known = issue?.rule ? issue : broken?.kind === issue?.kind ? broken : null;
  const suggestion = known && correction(known.rule, known.limit, copy);
  if (suggestion) return suggestion;
  switch (issue?.kind) {
    case "missing_required":
      return copy.required(label);
    case "attestation_incomplete":
      return copy.confirm;
    case "type_mismatch":
      return copy.format(label);
    case "constraint_violation":
      if (/pattern/i.test(issue.message || "")) return copy.validValue;
      if (/too short|minimum .* character/i.test(issue.message || "")) return copy.tooShort;
      if (/too long|maximum .* character/i.test(issue.message || "")) return copy.tooLong;
      return issue.message || copy.checkValue;
    default:
      return issue?.message || copy.checkValue;
  }
};

// src/form/validation/display.js
function applyDefinitions(definitions) {
  for (const [name, resolved] of Object.entries(definitions)) {
    const field = this.fields.get(name);
    if (!field) continue;
    field.engineVisible = resolved?.visible !== false;
    field.definition = { ...field.definition, ...resolved };
    field.wrap.hidden = !field.engineVisible;
    const required = resolved?.required === true;
    for (const control of field.controls || [field.control]) control.required = required;
    field.required.hidden = !required;
    field.message.textContent = resolved?.ui_message || "";
    field.message.hidden = !resolved?.ui_message;
  }
  if (this.experience === "guided_assessment" && this.guidedPhase === "questions") this.refreshGuided();
  if (this.experience === "checklist") this.updateChecklistProgress();
  this.updateAnswerProgress();
  this.updateValidationNavigator();
}
function clearStaleFieldEvaluation(name) {
  const field = this.fields.get(name);
  if (!field) return;
  field.error.textContent = "";
  field.message.textContent = this.manifest.schema?.definitions?.[name]?.ui_message || "";
  field.message.hidden = !field.message.textContent;
}
function shouldShow(issue) {
  if (this.submittedAttempted) return true;
  if (issue?.local === true && !isEmptyValue(this.fields.get(issue.field_id)?.definition, this.values[issue.field_id])) return true;
  if (issue?.trigger === "completion") return false;
  if (issue?.trigger === "correction") return this.blurred.has(issue.field_id);
  return issue?.severity === "warning" || issue?.severity === "notice";
}
function renderIssues(issues) {
  const messages = /* @__PURE__ */ new Map();
  const formIssues = [];
  for (const issue of issues) {
    if (!this.shouldShow(issue)) continue;
    const field = this.fields.get(issue.field_id);
    if (field) {
      const broken = localConstraintIssue(issue.field_id, field.definition, this.values[issue.field_id]);
      messages.set(issue.field_id, friendlyIssue(issue, field.label, this.copy, broken));
    } else formIssues.push(friendlyIssue(issue, this.copy.thisField, this.copy));
  }
  if (this.submittedAttempted && this.experience === "checklist") {
    for (const name of this.checklistControlNames()) {
      if (!this.reviewed.has(name) && this.fields.has(name) && !messages.get(name)) messages.set(name, this.copy.checklistChoose);
    }
  }
  for (const [name, field] of this.fields) {
    const message = messages.get(name) || "";
    if (field.error.textContent !== message) field.error.textContent = message;
    const invalid = String(messages.has(name));
    for (const control of field.controls || [field.control]) {
      if (control.getAttribute("aria-invalid") !== invalid) control.setAttribute("aria-invalid", invalid);
    }
  }
  const formMessage = formIssues.join(" ");
  if (this.formError.textContent !== formMessage) this.formError.textContent = formMessage;
  this.formError.hidden = formIssues.length === 0;
}

// src/form/completion/signature.js
function collectBasicSignature() {
  return new Promise((resolve) => {
    const overlay = text("div", "signature-overlay");
    const dialog = text("section", "signature-dialog");
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-labelledby", "proseid-signature-title");
    dialog.setAttribute("aria-describedby", "proseid-signature-help");
    const eyebrow = text("div", "signature-eyebrow", this.copy.basicSignature);
    const title = text("h2", "", this.copy.signatureTitle);
    title.id = "proseid-signature-title";
    const help = text("p", "signature-help", this.copy.signatureHelp);
    help.id = "proseid-signature-help";
    const form = document.createElement("form");
    form.className = "signature-form";
    form.noValidate = true;
    const nameLabel = text("label", "signature-label", this.copy.signatureName);
    nameLabel.htmlFor = "proseid-signature-name";
    const name = document.createElement("input");
    name.id = "proseid-signature-name";
    name.className = "signature-input";
    name.type = "text";
    name.autocomplete = "name";
    name.maxLength = 160;
    name.required = true;
    name.placeholder = this.copy.signaturePlaceholder;
    const acknowledgement = text("label", "signature-acknowledgement");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.required = true;
    const acknowledgementTrack = text("span", "signature-toggle");
    acknowledgementTrack.setAttribute("aria-hidden", "true");
    acknowledgement.append(checkbox, acknowledgementTrack, text("span", "", this.copy.signatureAcknowledgement));
    const error = text("p", "signature-error");
    error.id = "proseid-signature-error";
    error.setAttribute("role", "alert");
    for (const control of [name, checkbox]) control.setAttribute("aria-describedby", error.id);
    const actions = text("div", "signature-actions");
    const cancel = text("button", "signature-cancel", this.copy.cancel);
    cancel.type = "button";
    const confirm = text("button", "signature-confirm", this.copy.signAndSubmit);
    confirm.type = "submit";
    actions.append(cancel, confirm);
    form.append(nameLabel, name, acknowledgement, error, actions);
    dialog.append(eyebrow, title, help, form);
    overlay.append(dialog);
    const shell = this.shadow.querySelector(".shell");
    let settled = false;
    const finish = (value) => {
      if (settled) return;
      settled = true;
      this.signatureCancel = null;
      overlay.remove();
      if (shell) shell.inert = false;
      resolve(value);
    };
    this.signatureCancel = () => finish(null);
    cancel.addEventListener("click", () => finish(null));
    overlay.addEventListener("keydown", (event) => {
      if (event.key === "Escape") finish(null);
      else wrapTab(event, dialog);
    });
    const clearError = () => {
      error.textContent = "";
      for (const control of [name, checkbox]) control.removeAttribute("aria-invalid");
    };
    name.addEventListener("input", clearError);
    checkbox.addEventListener("change", clearError);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const typedName = name.value.trim();
      if (typedName.length < 2 || !checkbox.checked) {
        error.textContent = typedName.length < 2 ? this.copy.signatureNameError : this.copy.signatureAcknowledgementError;
        const wrong = typedName.length < 2 ? name : checkbox;
        for (const control of [name, checkbox]) {
          if (control === wrong) control.setAttribute("aria-invalid", "true");
          else control.removeAttribute("aria-invalid");
        }
        wrong.focus();
        return;
      }
      finish({ kind: "basic", typed_name: typedName, acknowledged: true });
    });
    if (shell) shell.inert = true;
    this.shadow.append(overlay);
    name.focus();
  });
}

// src/form/completion/submit.js
async function submit(event) {
  event.preventDefault();
  if (this.destroyed || this.submitting) return;
  this.cancelScheduledValidation();
  this.submittedAttempted = true;
  const localIssues = this.localValidationIssues(null, { includeRequired: true });
  if (localIssues.some((issue) => issue.severity === "error")) {
    const { fingerprint } = this.validationRequest();
    const currentServerIssues = this.lastValidationFingerprint === fingerprint ? this.lastValidation?.issues || [] : [];
    this.renderIssues([...currentServerIssues, ...localIssues]);
    this.valid = false;
    this.settleValidation();
    this.validationNavigatorOpen = true;
    this.updateValidationNavigator();
    await this.navigateToFirstProblem(this.validationProblems());
    return;
  }
  if (this.experience === "checklist") {
    const firstUnreviewed = this.checklistControlNames().find((name) => !this.reviewed.has(name));
    if (firstUnreviewed) {
      this.renderIssues(this.lastValidation?.issues || []);
      const field = this.fields.get(firstUnreviewed);
      field?.wrap?.scrollIntoView?.({ behavior: scrollBehavior(), block: "center" });
      this.focusField(firstUnreviewed);
      return;
    }
  }
  const validation = this.valid && this.lastValidation ? this.lastValidation : await this.validate();
  if (!validation?.valid) {
    this.renderIssues(validation?.issues || []);
    this.refreshDetermination();
    await this.focusFirstInvalid(validation);
    return;
  }
  this.submitting = true;
  this.submitButton.disabled = true;
  this.setButtonBusy(this.submitButton, true, this.copy.submitting);
  this.setStatus("checking", this.copy.creating);
  this.emit("submit", { values: { ...this.values } });
  try {
    let signature = null;
    if (this.manifest.capabilities?.signing?.requested) {
      const mode = this.manifest.capabilities.signing.mode;
      if (mode === "basic") {
        this.setStatus("checking", this.copy.awaitingSignature);
        signature = await this.collectBasicSignature();
        if (!signature) {
          this.submitting = false;
          this.updateSubmitState();
          this.setButtonBusy(this.submitButton, false, this.options.submitLabel || this.defaultSubmitLabel());
          this.setStatus("ready", this.copy.ready);
          returnFocus(this.shadow, this.submitButton);
          return;
        }
        this.emit("signing", { mode, signature });
      } else {
        throw new ProseIDError("signing_not_available", "This signature method is not available here.");
      }
    }
    const result = await this.api.complete(
      this.manifest.step.nodeId,
      this.recordId,
      normalizedResponses(this.manifest.schema?.definitions || {}, this.values),
      this.manifest.step.effectiveAt,
      signature,
      this.locale
    );
    this.renderComplete(result);
    this.emit("complete", result);
  } catch (error) {
    this.submitting = false;
    if (error?.code === "validation_failed" && Array.isArray(error?.details?.issues)) {
      this.valid = false;
      this.lastValidation = {
        ...this.lastValidation || {},
        valid: false,
        status: error.details.status || "INVALID",
        issues: error.details.issues
      };
      this.renderIssues(error.details.issues);
      this.refreshDetermination();
      await this.focusFirstInvalid(this.lastValidation);
    }
    this.updateSubmitState();
    this.setButtonBusy(this.submitButton, false, this.options.submitLabel || this.defaultSubmitLabel());
    this.formError.hidden = false;
    this.formError.textContent = errorMessage(error.code, error.message, this.copy);
    returnFocus(this.shadow, this.submitButton);
    this.setStatus("error", this.copy.submissionNotSaved);
    this.emit("error", { error });
  }
}

// src/form/completion/result.js
function renderComplete(result) {
  if (result?.handoff && typeof result.handoff === "object" && !result.test) return this.renderHandoff(result);
  for (const cleanup of this.cleanupFns.splice(0)) cleanup();
  const shell = this.shadow.querySelector(".shell");
  const complete = text("div", "completion-view");
  const summary = text("header", "completion-summary");
  const summaryCopy = text("div", "completion-summary-copy");
  const heading = text("h1", "", result.test ? this.copy.testCompleteTitle : this.copy.completeTitle);
  summaryCopy.append(
    heading,
    text("p", "", result.test ? this.copy.testDelivered : this.copy.delivered(this.manifest.publisher.name)),
    text("div", "receipt", result.test ? this.copy.testRecord(result.recordId) : this.copy.auditRecord(result.recordId))
  );
  const seal2 = text("div", "seal");
  seal2.append(icon("check"));
  summary.append(seal2, summaryCopy);
  complete.append(summary);
  const recordedResult = this.renderRecordedResult(result.result);
  if (recordedResult) complete.append(recordedResult);
  if (result.test) {
    complete.append(text("p", "receipt-test", this.copy.receiptTest));
  } else if (this.manifest.capabilities?.receiptEmail !== false) {
    complete.append(this.renderReceiptEmail(result));
  }
  const ledger = this.renderLedger("complete");
  shell.replaceChildren(...ledger ? [ledger, complete] : [complete]);
  this.bringCompletionIntoView(heading);
}
function bringCompletionIntoView(heading) {
  if (this.options.autoFocusCompletion === false) return;
  if (this.submitting) focusHeading(heading);
  requestAnimationFrame(() => {
    if (this.destroyed) return;
    this.target.scrollIntoView?.({ behavior: scrollBehavior(), block: "center" });
  });
}
function renderRecordedResult(result) {
  const outcomes = Array.isArray(result?.outcomes) ? result.outcomes : [];
  const notices = Array.isArray(result?.notices) ? result.notices : [];
  if (!outcomes.length && !notices.length) return null;
  const section = text("section", "recorded-result");
  const title = this.experience === "determination" ? this.copy.resultDetermination : this.experience === "guided_assessment" ? this.copy.resultAssessment : this.experience === "checklist" ? this.copy.resultChecklist : this.copy.resultForm;
  const head = text("header", "recorded-result-head");
  head.append(text("span", "eyebrow", this.copy.resultEyebrow), text("h2", "", title), text("p", "", this.copy.resultHelp));
  section.append(head);
  if (outcomes.length) {
    const list = text("div", "recorded-outcomes");
    for (const outcome of outcomes) {
      if (!outcome || !String(outcome.fieldId || "").trim()) continue;
      const item = text("article", "recorded-outcome");
      item.append(
        text("small", "", humanizeText(outcome.label || outcome.fieldId)),
        text("strong", "", this.displayValue(outcome.value, { type: outcome.type }))
      );
      if (outcome.message) item.append(text("p", "", String(outcome.message)));
      list.append(item);
    }
    if (list.childElementCount) section.append(list);
  }
  if (notices.length) {
    const notes = text("div", "recorded-notices");
    notes.append(text("span", "eyebrow", this.copy.resultNotes));
    const list = document.createElement("ul");
    for (const notice of notices) if (notice?.message) list.append(text("li", "", String(notice.message)));
    if (list.childElementCount) notes.append(list);
    section.append(notes);
  }
  return section;
}

// src/form/completion/receipt.js
function renderReceiptEmail(result) {
  const section = text("section", "receipt-copy");
  const title = text("h2", "", this.copy.receiptTitle);
  const help = text("p", "receipt-help", this.copy.receiptHelp);
  const form = document.createElement("form");
  form.className = "receipt-form";
  form.noValidate = true;
  const field = text("div", "receipt-field");
  const id = `proseid-receipt-${String(result.recordId).replace(/[^a-zA-Z0-9_-]/g, "-").slice(0, 48)}`;
  const label = text("label", "receipt-label", this.copy.receiptLabel);
  label.htmlFor = id;
  const row = text("div", "receipt-row");
  const input = document.createElement("input");
  input.id = id;
  input.className = "receipt-input";
  input.type = "email";
  input.inputMode = "email";
  input.autocomplete = "email";
  input.placeholder = this.copy.receiptPlaceholder;
  input.maxLength = 320;
  input.required = true;
  const button = text("button", "receipt-button", this.copy.receiptAction);
  button.type = "submit";
  button.disabled = true;
  const status = text("p", "receipt-status");
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  input.setAttribute("aria-describedby", `${id}-status`);
  status.id = `${id}-status`;
  input.addEventListener("input", () => {
    button.disabled = !EMAIL_RE.test(input.value.trim());
    input.setAttribute("aria-invalid", "false");
    status.textContent = "";
    status.dataset.state = "idle";
  });
  form.addEventListener("submit", (event) => this.sendReceipt(event, { result, input, button, status }));
  row.append(input, button);
  field.append(label, row, status);
  form.append(field);
  section.append(title, help, form);
  return section;
}
async function sendReceipt(event, { result, input, button, status }) {
  event.preventDefault();
  if (this.destroyed || result.test) return;
  const email = input.value.trim();
  if (!EMAIL_RE.test(email)) {
    input.setAttribute("aria-invalid", "true");
    status.dataset.state = "error";
    status.textContent = this.copy.receiptInvalid;
    input.focus();
    return;
  }
  input.disabled = true;
  button.disabled = true;
  this.setButtonBusy(button, true, this.copy.receiptSending);
  status.dataset.state = "idle";
  status.textContent = "";
  try {
    await this.api.emailReceipt(this.manifest.step.nodeId, result.recordId, email);
    status.dataset.state = "sent";
    status.textContent = this.copy.receiptSent(email);
    this.setButtonBusy(button, false, this.copy.receiptAction);
    const heading = button.closest(".receipt-copy")?.querySelector("h2");
    if (heading) heading.tabIndex = -1;
    returnFocus(this.shadow, heading);
    this.emit("receipt", { status: "sent", recordId: result.recordId, email });
  } catch (error) {
    input.disabled = false;
    button.disabled = false;
    this.setButtonBusy(button, false, this.copy.receiptAction);
    returnFocus(this.shadow, input);
    status.dataset.state = "error";
    status.textContent = error?.code === "rate_limited" ? this.copy.receiptRateLimited : this.copy.receiptError;
    this.emit("receipt", { status: "error", recordId: result.recordId, email, error });
  }
}

// src/form/completion/handoff.js
function renderHandoff(result) {
  for (const cleanup of this.cleanupFns.splice(0)) cleanup();
  const shell = this.shadow.querySelector(".shell");
  const { next = null, because: because2 = null } = result.handoff ?? {};
  const view = text("div", "completion-view handoff-view");
  const summary = text("header", "completion-summary");
  const summaryCopy = text("div", "completion-summary-copy");
  const heading = text("h1", "", this.copy.handoffSaved);
  summaryCopy.append(heading, text("div", "receipt", this.copy.auditRecord(result.recordId)));
  const seal2 = text("div", "seal");
  seal2.append(icon("check"));
  summary.append(seal2, summaryCopy);
  view.append(summary);
  const recordedResult = this.renderRecordedResult(result.result);
  if (recordedResult) view.append(recordedResult);
  if (next) view.append(this.renderHandoffNext(result, next, because2));
  const ledger = this.renderLedger("complete");
  shell.replaceChildren(...ledger ? [ledger, view] : [view]);
  this.bringCompletionIntoView(heading);
}
function renderHandoffNext(result, next, because2) {
  const section = text("section", "handoff-next");
  const copy = text("div", "handoff-next-copy");
  copy.append(text("h2", "", this.copy.handoffNext(String(next.title || "").trim())));
  if (because2?.label && because2?.value != null && String(because2.value).trim()) {
    copy.append(text("p", "handoff-because", this.copy.handoffBecause(String(because2.label), String(because2.value))));
  }
  const button = text("button", "submit handoff-continue", this.copy.continue);
  button.type = "button";
  button.addEventListener("click", () => {
    if (button.disabled || this.destroyed) return;
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    this.emit("continue", { nodeId: this.manifest.step.nodeId, recordId: result.recordId });
  });
  section.append(copy, button);
  return section;
}

// src/ProseIDStep.js
var randomRecordId = () => `step_${globalThis.crypto?.randomUUID?.().replaceAll("-", "") || Math.random().toString(36).slice(2).padEnd(16, "0")}`;
var RECORD_ID_RE = /^[A-Za-z0-9_-]{4,128}$/;
var ProseIDStep = class {
  constructor(target, options) {
    this.target = typeof target === "string" ? document.querySelector(target) : target;
    if (!(this.target instanceof Element)) throw new ProseIDError("invalid_target", "Choose an element to contain the ProseID step.");
    this.options = options ?? {};
    this.explicitLocale = this.options.locale ? normalizeLocale(this.options.locale) : "";
    this.locale = this.explicitLocale || readLocalePreference() || "en";
    this.copy = messagesFor(this.locale, this.options.messages);
    markLanguage(this.target, this.locale);
    this.attribution = normalizeAttribution(this.options.branding?.proseid);
    this.api = this.options.transport;
    for (const method of ["manifest", "validate", "complete"]) {
      if (typeof this.api?.[method] !== "function") {
        throw new ProseIDError("invalid_transport", `The step transport must provide a ${method}() method.`);
      }
    }
    this.shadow = this.target.shadowRoot || this.target.attachShadow({ mode: "open" });
    this.values = {};
    this.fields = /* @__PURE__ */ new Map();
    this.blurred = /* @__PURE__ */ new Set();
    this.reviewed = /* @__PURE__ */ new Set();
    this.submittedAttempted = false;
    this.valid = false;
    this.guidedPhase = "questions";
    this.guidedIndex = 0;
    this.guidedChecking = false;
    this.destroyed = false;
    this.validationTimer = null;
    this.validationAbort = null;
    this.validationSequence = 0;
    this.validationPromise = null;
    this.validationPromiseFingerprint = "";
    this.lastValidationFingerprint = "";
    this.validationScheduled = false;
    this.validationInFlight = false;
    this.validationNavigatorOpen = false;
    this.submitting = false;
    this.validationLocked = false;
    this.cleanupFns = [];
    const requestedRecordId = String(this.options.recordId || "").trim();
    if (requestedRecordId && !RECORD_ID_RE.test(requestedRecordId)) {
      throw new ProseIDError("invalid_record_id", "Use a valid Record ID.");
    }
    this.recordId = requestedRecordId || randomRecordId();
    this.applyAppearance(this.options.appearance);
    this.applyTheme(this.options.theme);
    this.renderLoading();
    this.ready = this.load();
  }
  applyTheme(theme = void 0, manifestColors = void 0) {
    return applyTheme.call(this, theme, manifestColors);
  }
  applyAppearance(appearance) {
    return applyAppearance.call(this, appearance);
  }
  progressEnabled() {
    return progressEnabled.call(this);
  }
  renderLedger(className = void 0) {
    return renderLedger.call(this, className);
  }
  installStyles() {
    return installStyles.call(this);
  }
  renderLoading() {
    return renderLoading.call(this);
  }
  load() {
    return load.call(this);
  }
  seedValues() {
    return seedValues.call(this);
  }
  needsMountCheck() {
    return needsMountCheck.call(this);
  }
  setLocale(locale) {
    return setLocale.call(this, locale);
  }
  renderLanguageSelector() {
    return renderLanguageSelector.call(this);
  }
  brand(publisher) {
    return brand.call(this, publisher);
  }
  proseidBrand() {
    return proseidBrand.call(this);
  }
  renderSchemaDetails() {
    return renderSchemaDetails.call(this);
  }
  renderForm() {
    return renderForm.call(this);
  }
  markPolicyLanguage(root) {
    return markPolicyLanguage.call(this, root);
  }
  focus() {
    return focus.call(this);
  }
  defaultSubmitLabel() {
    return defaultSubmitLabel.call(this);
  }
  setButtonBusy(button, busy, label) {
    return setButtonBusy.call(this, button, busy, label);
  }
  renderPrivacy() {
    return renderPrivacy.call(this);
  }
  renderActions(options = void 0) {
    return renderActions.call(this, options);
  }
  visibleFields() {
    return visibleFields.call(this);
  }
  updateAnswerProgress() {
    return updateAnswerProgress.call(this);
  }
  displayValue(value, definition) {
    return displayValue.call(this, value, definition);
  }
  renderGuided() {
    return renderGuided.call(this);
  }
  refreshGuided() {
    return refreshGuided.call(this);
  }
  focusGuidedQuestion() {
    return focusGuidedQuestion.call(this);
  }
  goToGuidedQuestion(name) {
    return goToGuidedQuestion.call(this, name);
  }
  guidedContinue() {
    return guidedContinue.call(this);
  }
  guidedPrevious() {
    return guidedPrevious.call(this);
  }
  resumeGuided() {
    return resumeGuided.call(this);
  }
  showGuidedReview() {
    return showGuidedReview.call(this);
  }
  renderDetermination() {
    return renderDetermination.call(this);
  }
  refreshDetermination() {
    return refreshDetermination.call(this);
  }
  renderChecklist() {
    return renderChecklist.call(this);
  }
  checklistControlNames() {
    return checklistControlNames.call(this);
  }
  updateChecklistProgress() {
    return updateChecklistProgress.call(this);
  }
  updateSubmitState() {
    return updateSubmitState.call(this);
  }
  validationProblems() {
    return validationProblems.call(this);
  }
  validationNavigatorState() {
    return validationNavigatorState.call(this);
  }
  renderValidationNavigator() {
    return renderValidationNavigator.call(this);
  }
  updateValidationNavigator() {
    return updateValidationNavigator.call(this);
  }
  navigateToFirstProblem(problems = void 0) {
    return navigateToFirstProblem.call(this, problems);
  }
  renderDatePicker(id, definition, labelText) {
    return renderDatePicker.call(this, id, definition, labelText);
  }
  renderField(name, definition) {
    return renderField.call(this, name, definition);
  }
  setChecklistBoolean(name, value) {
    return setChecklistBoolean.call(this, name, value);
  }
  change(name, definition, control, immediate = void 0) {
    return change.call(this, name, definition, control, immediate);
  }
  validationRequest() {
    return validationRequest.call(this);
  }
  invalidateStaleValidationRequest() {
    return invalidateStaleValidationRequest.call(this);
  }
  localValidationIssues(names, options = void 0) {
    return localValidationIssues.call(this, names, options);
  }
  renderLocalIssues(names, issues = void 0) {
    return renderLocalIssues.call(this, names, issues);
  }
  scheduleValidation(delay, names = void 0, options = void 0) {
    return scheduleValidation.call(this, delay, names, options);
  }
  flushScheduledValidation() {
    return flushScheduledValidation.call(this);
  }
  cancelScheduledValidation() {
    return cancelScheduledValidation.call(this);
  }
  validate() {
    return validate.call(this);
  }
  settleValidation(outcome = void 0) {
    return settleValidation.call(this, outcome);
  }
  applyDefinitions(definitions) {
    return applyDefinitions.call(this, definitions);
  }
  clearStaleFieldEvaluation(name) {
    return clearStaleFieldEvaluation.call(this, name);
  }
  shouldShow(issue) {
    return shouldShow.call(this, issue);
  }
  renderIssues(issues) {
    return renderIssues.call(this, issues);
  }
  announce(message) {
    return announce.call(this, message);
  }
  setStatus(state, copy) {
    return setStatus.call(this, state, copy);
  }
  collectBasicSignature() {
    return collectBasicSignature.call(this);
  }
  focusField(name) {
    return focusField.call(this, name);
  }
  focusFirstInvalid(result = void 0) {
    return focusFirstInvalid.call(this, result);
  }
  submit(event) {
    return submit.call(this, event);
  }
  renderComplete(result) {
    return renderComplete.call(this, result);
  }
  bringCompletionIntoView(heading) {
    return bringCompletionIntoView.call(this, heading);
  }
  renderRecordedResult(result) {
    return renderRecordedResult.call(this, result);
  }
  renderHandoff(result) {
    return renderHandoff.call(this, result);
  }
  renderHandoffNext(result, next, because2) {
    return renderHandoffNext.call(this, result, next, because2);
  }
  renderReceiptEmail(result) {
    return renderReceiptEmail.call(this, result);
  }
  sendReceipt(event, receipt) {
    return sendReceipt.call(this, event, receipt);
  }
  renderFatal(error) {
    return renderFatal.call(this, error);
  }
  emit(name, detail) {
    this.target.dispatchEvent(new CustomEvent(`proseid:${name}`, { detail, bubbles: true, composed: true }));
    const callback = this.options[`on${name[0].toUpperCase()}${name.slice(1)}`];
    if (typeof callback === "function") callback(name === "error" ? detail.error : detail);
  }
  destroy() {
    this.destroyed = true;
    this.validationSequence += 1;
    this.cancelScheduledValidation();
    this.validationInFlight = false;
    this.validationAbort?.abort();
    this.signatureCancel?.();
    for (const cleanup of this.cleanupFns.splice(0)) cleanup();
    this.shadow.replaceChildren();
    this.fields.clear();
    restoreLanguage(this.target);
  }
};

// src/version.js
var VERSION = "0.17.0";

// src/api.js
var PUBLISHABLE_KEY_RE = /^proseid_pk_[a-f0-9]{32,64}$/;
var REQUEST_TIMEOUT_MS = 15e3;
function normalizedApiBase(value) {
  try {
    const url = new URL(value || "https://proseid.com");
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    if (url.protocol !== "https:" && !(local && url.protocol === "http:") || url.username || url.password) {
      throw new Error("unsafe");
    }
    return url.origin;
  } catch {
    throw new ProseIDError("invalid_api_base", "Use a valid HTTPS ProseID address.");
  }
}
var KeyedClient = class {
  constructor({ apiBase = "https://proseid.com", apiKey, attribution = "full", parentOrigin = "", fetchImpl = globalThis.fetch }) {
    if (typeof fetchImpl !== "function") throw new ProseIDError("fetch_unavailable", "This browser cannot reach ProseID.");
    if (!PUBLISHABLE_KEY_RE.test(String(apiKey || ""))) {
      throw new ProseIDError("invalid_api_key", "A ProseID publishable key is required.");
    }
    this.fetch = fetchImpl.bind(globalThis);
    this.apiKey = apiKey;
    this.base = normalizedApiBase(apiBase);
    this.attribution = normalizeAttribution(attribution);
    this.parentOrigin = parentOrigin;
  }
  setAttribution(value) {
    this.attribution = normalizeAttribution(value);
  }
  /**
   * One request, given up after REQUEST_TIMEOUT_MS (response body included) with a `timeout` error
   * the step and the journey show as "try again". The caller's own signal still aborts it.
   * @param {string} path @param {{ body?: unknown, headers?: Record<string, string>, signal?: AbortSignal }} [init]
   */
  async request(path, { body, headers = {}, signal } = {}) {
    const controller = new AbortController();
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, REQUEST_TIMEOUT_MS);
    const forwardAbort = () => controller.abort(signal.reason);
    if (signal?.aborted) controller.abort(signal.reason);
    else signal?.addEventListener("abort", forwardAbort, { once: true });
    let response;
    let payload;
    try {
      response = await this.fetch(`${this.base}${path}`, {
        method: body ? "POST" : "GET",
        mode: "cors",
        credentials: "omit",
        headers: {
          accept: "application/json",
          "x-proseid-key": this.apiKey,
          "x-proseid-sdk-version": VERSION,
          "x-proseid-attribution": this.attribution,
          ...this.parentOrigin ? { "x-proseid-embed-origin": this.parentOrigin } : {},
          ...body ? { "content-type": "application/json" } : {},
          ...headers
        },
        ...body ? { body: JSON.stringify(body) } : {},
        signal: controller.signal
      });
      payload = await response.json().catch((error) => {
        if (timedOut) throw error;
        return {};
      });
    } catch (error) {
      if (timedOut) throw new ProseIDError("timeout", errorMessage("timeout"));
      throw error;
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener("abort", forwardAbort);
    }
    if (!response.ok || payload?.ok === false) {
      const code = payload?.error || `http_${response.status}`;
      throw new ProseIDError(code, errorMessage(code, payload?.message), response.status, payload);
    }
    return payload;
  }
};
var TestApi = class {
  constructor(options) {
    this.client = new KeyedClient(options);
    this.path = "/api/embed/v1/test";
  }
  setAttribution(value) {
    this.client.setAttribution(value);
  }
  manifest(signal) {
    return this.client.request(this.path, { signal });
  }
  validate(nodeId, responses, effectiveAt, language, signal) {
    return this.client.request(this.path, { body: { action: "validate", nodeId, responses, effectiveAt, language }, signal });
  }
  complete(nodeId, recordId, responses, effectiveAt, signature = null, language = "en", signal) {
    return this.client.request(this.path, { body: { action: "complete", nodeId, responses, effectiveAt, signature, language }, signal });
  }
};

// src/journey/api.js
var JOURNEY_ID_RE = /^[A-Za-z0-9_-]{1,64}$/;
var RUN_ID_RE = /^[A-Za-z0-9_-]{16,64}$/;
function parseJourneyId(value) {
  const id = String(value ?? "").trim();
  if (!JOURNEY_ID_RE.test(id)) throw new ProseIDError("invalid_journey", "A valid journey ID is required.");
  return id;
}
var JourneyApi = class {
  constructor({ journey, ...options }) {
    this.journeyId = parseJourneyId(journey);
    this.client = new KeyedClient(options);
  }
  setAttribution(value) {
    this.client.setAttribution(value);
  }
  /** Title, description, publisher, look and resolved ProseID attribution of the live journey. */
  async summary(signal) {
    const payload = await this.client.request(`/api/embed/v1/journeys/${encodeURIComponent(this.journeyId)}`, { signal });
    return payload.journey;
  }
  /** Start a run: `{ token, runId, status, step, answers, items }`. */
  start() {
    return this.client.request(`/api/embed/v1/journeys/${encodeURIComponent(this.journeyId)}`, { body: {} });
  }
  read(runId, token, signal) {
    return this.client.request(this.runPath(runId), { headers: { "x-journey-token": token }, signal });
  }
  /** A move on the run: answer, continue, validate, complete or email_receipt. */
  act(runId, token, body, signal) {
    return this.client.request(this.runPath(runId), { body: { token, ...body }, signal });
  }
  runPath(runId) {
    if (!RUN_ID_RE.test(String(runId))) throw new ProseIDError("run_not_found", "This journey could not be continued.");
    return `/api/embed/v1/journey-runs/${encodeURIComponent(runId)}`;
  }
};

// src/journey/carry.js
var CARRY_TYPES = /* @__PURE__ */ new Set(["string", "number", "currency", "boolean", "select", "date"]);
function sameValue(a, b) {
  if (typeof a === "boolean" || typeof b === "boolean") return a === b;
  if (a === null || a === void 0 || b === null || b === void 0) return false;
  return String(a) === String(b);
}
function carryForward(definitions, answers) {
  const out = {};
  if (!definitions || typeof definitions !== "object" || !answers || typeof answers !== "object") return out;
  for (const [field, value] of Object.entries(answers)) {
    const def = definitions[field];
    if (!def || typeof def !== "object" || def.readonly === true || !CARRY_TYPES.has(def.type)) continue;
    if (value === null || value === void 0 || value === "") continue;
    if (def.type === "boolean" && typeof value !== "boolean") continue;
    if ((def.type === "number" || def.type === "currency") && (typeof value !== "number" || !Number.isFinite(value))) continue;
    if ((def.type === "string" || def.type === "date") && typeof value !== "string") continue;
    if (def.type === "select") {
      const options = Array.isArray(def.options) ? def.options.map((o) => o && typeof o === "object" ? o.value : o) : [];
      if (!options.some((o) => sameValue(o, value))) continue;
    }
    out[field] = value;
  }
  return out;
}
function hideCarriedQuestions(hidden, transport) {
  const released = /* @__PURE__ */ new Set();
  const hide = (definitions) => {
    if (!definitions || typeof definitions !== "object") return definitions;
    const out = { ...definitions };
    for (const field of hidden) if (!released.has(field) && out[field]) out[field] = { ...out[field], visible: false };
    return out;
  };
  return {
    ...transport,
    async manifest(...args) {
      const manifest = await transport.manifest(...args);
      return { ...manifest, schema: { ...manifest.schema, definitions: hide(manifest.schema?.definitions) } };
    },
    async validate(...args) {
      const result = await transport.validate(...args);
      for (const issue of Array.isArray(result?.issues) ? result.issues : []) {
        if (issue?.severity === "error" && hidden.has(issue.field_id)) released.add(issue.field_id);
      }
      return { ...result, definitions: hide(result?.definitions) };
    }
  };
}

// src/journey/runTransport.js
var API_VERSION = "2026-12-12";
var PROSEID_BRAND = { name: "ProseID", logo: "https://proseid.com/icon-192.png", url: "https://proseid.com" };
function receiptCapability() {
  const bytes = new Uint8Array(32);
  globalThis.crypto.getRandomValues(bytes);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}
function because(value) {
  if (!value || typeof value !== "object") return null;
  const label = String(value.label ?? "").trim();
  const shown = String(value.value ?? "").trim();
  return label && shown ? { label, value: shown } : null;
}
function stepManifest(step, summary, run = {}) {
  const policy = step.policy ?? {};
  const mode = policy.signing_mode === "basic" ? "basic" : "none";
  const presentation = summary.presentation ?? {};
  return {
    ok: true,
    apiVersion: API_VERSION,
    journey: { id: summary.id, version: run.journeyVersion ?? null, title: summary.title ?? "" },
    step: {
      nodeId: step.nodeId,
      experience: policy.experience,
      title: step.title || policy.title || "",
      description: "",
      schemaId: policy.schema_id,
      schemaVersion: policy.version,
      effectiveAt: policy.effective_at,
      temporalContext: policy.temporal_context ?? null,
      completionBinding: policy.completion_binding,
      language: policy.schema?.metadata?.language,
      // True when a path from this step leads to another step the respondent sees.
      continues: policy.continues === true
    },
    publisher: summary.publisher,
    author: policy.author ?? null,
    branding: { proseid: summary.branding?.proseid ?? PROSEID_BRAND },
    presentation: {
      theme: presentation.theme,
      appearance: presentation.appearance,
      colors: presentation.colors,
      attribution: presentation.attribution ?? "full"
    },
    schema: policy.schema,
    capabilities: {
      validation: "remote",
      auditRecord: true,
      // A journey sends one email for the whole run (from its finish screen), never one per Record.
      receiptEmail: false,
      signing: { requested: mode !== "none", available: mode === "basic", mode }
    }
  };
}
function createRunStepTransport({ api, run, step, summary, onState = () => {
}, titleOf = (next) => next?.title ?? "" }) {
  const binding = step.policy?.completion_binding;
  const capability = receiptCapability();
  const act = (body, signal) => api.act(run.runId, run.token, { nodeId: step.nodeId, ...body }, signal);
  return {
    manifest: async () => stepManifest(step, summary, run),
    setAttribution: (value) => api.setAttribution?.(value),
    async validate(_nodeId, responses, effectiveAt, _language, signal) {
      const payload = await act({ action: "validate", responses, effectiveAt, completionBinding: binding }, signal);
      return {
        ok: true,
        valid: payload.valid === true,
        status: payload.status ?? "INVALID",
        definitions: payload.definitions ?? {},
        issues: payload.issues ?? payload.errors ?? []
      };
    },
    async complete(_nodeId, _recordId, responses, effectiveAt, signature = null, language = "en", signal) {
      const payload = await act({ action: "complete", responses, signature, completionBinding: binding, effectiveAt, receiptCapability: capability, language }, signal);
      const nextState = payload.state ?? null;
      if (nextState) onState(nextState);
      const nextStep = nextState?.status === "active" ? nextState.step : null;
      const goesOn = Boolean(nextStep && nextStep.type !== "finish");
      return {
        ok: true,
        status: "completed",
        recordId: payload.recordId,
        effectiveAt,
        logicVersion: step.policy?.temporal_context?.logic_version ?? null,
        temporalRange: step.policy?.temporal_context?.valid_range ?? null,
        duplicate: payload.duplicate === true,
        delivered: payload.delivered ?? { email: false },
        result: payload.result ?? { status: "READY", outcomes: [], notices: [] },
        handoff: { next: goesOn ? { title: titleOf(nextStep) } : null, because: because(payload.because) }
      };
    }
  };
}

// src/journey/storage.js
var runKey = (journeyId) => `proseid:journey:${journeyId}`;
var answersKey = (journeyId) => `proseid:journey-answers:${journeyId}`;
function readStoredRun(journeyId) {
  try {
    const raw = JSON.parse(globalThis.localStorage?.getItem(runKey(journeyId)) || "null");
    return raw && typeof raw.runId === "string" && typeof raw.token === "string" ? { runId: raw.runId, token: raw.token } : null;
  } catch {
    return null;
  }
}
function storeRun(journeyId, run) {
  try {
    if (run) globalThis.localStorage?.setItem(runKey(journeyId), JSON.stringify({ runId: run.runId, token: run.token }));
    else {
      globalThis.localStorage?.removeItem(runKey(journeyId));
      globalThis.sessionStorage?.removeItem(answersKey(journeyId));
    }
  } catch {
  }
}
function tabAnswers(journeyId) {
  try {
    const value = JSON.parse(globalThis.sessionStorage?.getItem(answersKey(journeyId)) || "{}");
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}
function rememberAnswers(journeyId, values) {
  try {
    globalThis.sessionStorage?.setItem(answersKey(journeyId), JSON.stringify({ ...tabAnswers(journeyId), ...values }));
  } catch {
  }
}
function forgetAnswers(journeyId) {
  try {
    globalThis.sessionStorage?.removeItem(answersKey(journeyId));
  } catch {
  }
}
var stepAnswersKey = (runId, nodeId) => `proseid:journey-answers:${runId}:${nodeId}`;
function readStepAnswers(runId, nodeId) {
  try {
    const saved = JSON.parse(globalThis.sessionStorage?.getItem(stepAnswersKey(runId, nodeId)) || "null");
    const values = saved?.values;
    return values && typeof values === "object" && !Array.isArray(values) ? values : {};
  } catch {
    return {};
  }
}
function saveStepAnswers(runId, nodeId, values) {
  try {
    globalThis.sessionStorage?.setItem(stepAnswersKey(runId, nodeId), JSON.stringify({ values, savedAt: (/* @__PURE__ */ new Date()).toISOString() }));
  } catch {
  }
}
function forgetStepAnswers(runId, nodeId) {
  try {
    globalThis.sessionStorage?.removeItem(stepAnswersKey(runId, nodeId));
  } catch {
  }
}

// src/journey/policyStep.js
var STEP_EVENTS = ["ready", "change", "validation", "submit", "signing", "complete", "continue", "receipt", "language", "error"];
var STOPS_STEP = /* @__PURE__ */ new Set(["run_not_found", "run_expired", "check_limit_reached", "journey_paused", "journey_not_found", "journey_unavailable"]);
function showPolicyStep(step) {
  const carried = carryForward(step.policy?.schema?.definitions ?? {}, { ...this.state.answers ?? {}, ...tabAnswers(this.journeyId) });
  const runId = this.run.runId;
  const given = readStepAnswers(runId, step.nodeId);
  let latest = { ...given, ...carried };
  const host = text("div", "journey-step");
  const after = text("div", "journey-after-step");
  const offer = () => after.replaceChildren(...[this.progressOffer()].filter(Boolean));
  offer();
  for (const name of STEP_EVENTS) host.addEventListener(`proseid:${name}`, (event) => event.stopPropagation());
  this.draw(() => [host, after]);
  const transport = createRunStepTransport({
    api: this.api,
    run: { ...this.run, journeyVersion: this.state.journeyVersion },
    step,
    summary: this.summary,
    onState: (state) => {
      this.nextState = state;
    },
    titleOf: (next) => this.stepTitle(next)
  });
  const o = this.options;
  const forward = (name) => (detail) => this.emit(name, { ...detail, nodeId: step.nodeId });
  this.step = new ProseIDStep(host, {
    transport: hideCarriedQuestions(new Set(Object.keys(carried)), transport),
    recordId: `j-${this.run.runId}-${step.nodeId}`,
    locale: this.chosenLocale || this.explicitLocale || void 0,
    initialValues: { ...given, ...carried },
    theme: o.theme,
    colors: o.colors,
    appearance: o.appearance,
    branding: o.branding,
    nonce: o.nonce,
    messages: o.messages,
    validateDelay: o.validateDelay,
    showProgress: o.showProgress,
    autoFocusCompletion: o.autoFocusCompletion,
    submitLabel: o.submitLabel,
    onChange: (detail) => {
      latest = { ...detail.values };
      saveStepAnswers(runId, step.nodeId, latest);
      forward("change")(detail);
    },
    onValidation: forward("validation"),
    onComplete: (result) => {
      rememberAnswers(this.journeyId, latest);
      forgetStepAnswers(runId, step.nodeId);
      this.results.set(step.nodeId, result.result ?? null);
      this.emit("record", { nodeId: step.nodeId, recordId: result.recordId, result: result.result });
      this.takeFocus = !result.handoff?.next;
      if (!this.nextState) return this.readRun();
      if (!result.handoff?.next) return this.show(this.nextState);
      this.state = { ...this.state, items: this.nextState.items ?? this.state.items };
      offer();
    },
    onContinue: () => {
      if (!this.nextState) return;
      this.takeFocus = true;
      this.show(this.nextState);
    },
    onLanguage: ({ language }) => this.languageChosen(language),
    onError: (error) => {
      this.emit("error", { error });
      if (error?.code === "step_changed") this.refreshRun(error);
      else if (STOPS_STEP.has(error?.code)) this.fail(error, { emitted: true });
    }
  });
  const shown = this.step;
  shown.ready.then(() => {
    if (!this.takeFocus || this.step !== shown) return;
    this.takeFocus = false;
    shown.focus();
  }).catch(() => {
  });
}

// src/journey/screens.js
function action(label, onClick, { primary = true } = {}) {
  const button = text("button", primary ? "submit" : "secondary-action", label);
  button.type = "button";
  button.addEventListener("click", () => {
    if (button.disabled) return;
    for (const other of button.closest(".journey")?.querySelectorAll("button") ?? []) other.disabled = true;
    button.setAttribute("aria-busy", "true");
    onClick();
  });
  return button;
}
function card(...content) {
  const shell = text("section", "shell journey-card");
  const head = text("header", "head");
  const brands = text("div", "brands");
  brands.append(this.brand(this.manifest.publisher));
  const tools = text("div", "respondent-tools");
  tools.append(this.renderLanguageSelector());
  const attribution = this.proseidBrand();
  if (attribution) tools.append(attribution);
  brands.append(tools);
  head.append(brands);
  const body = text("div", "body");
  body.append(...content.filter(Boolean));
  if (this.actionError) {
    const error = text("p", "journey-error", this.actionError);
    error.setAttribute("role", "alert");
    body.append(error);
  }
  shell.append(head, body);
  return shell;
}
function loadingScreen() {
  const shell = text("div", "shell");
  shell.setAttribute("aria-busy", "true");
  const loading = text("p", "sr-only", this.copy.journeyLoading);
  loading.setAttribute("role", "status");
  const skeleton = text("div", "skeleton");
  for (let i = 0; i < 4; i++) skeleton.append(text("div", "skeleton-line"));
  shell.append(loading, skeleton);
  return shell;
}
function renderBar() {
  const bar = text("div", "journey-bar");
  const state = this.state;
  const items = state?.items?.length ?? 0;
  bar.append(text("b", "", this.summary?.title ?? ""));
  if (state?.status !== "completed" && state?.step?.type === "policy") bar.append(text("span", "", this.copy.journeyStep(items + 1)));
  if (items) bar.append(text("span", "journey-count", this.copy.journeyCompletedCount(items)));
  return bar;
}
function introScreen() {
  const s = this.summary;
  const facts = text("ul", "journey-facts");
  facts.append(text("li", "", this.copy.journeyPolicies(s.policies || 1)));
  if (s.questions) facts.append(text("li", "", this.copy.journeyRouting));
  facts.append(text("li", "", this.copy.journeyCarry));
  const actions = text("div", "journey-actions");
  if (this.savedRun) {
    actions.append(action(this.copy.journeyResume, () => {
      this.takeFocus = true;
      this.resume();
    }));
    if (s.status === "live") actions.append(action(this.copy.journeyStartOver, () => {
      this.takeFocus = true;
      this.start();
    }, { primary: false }));
  } else {
    actions.append(action(this.copy.journeyStart, () => {
      this.takeFocus = true;
      this.start();
    }));
  }
  return this.card(
    text("span", "eyebrow", this.copy.journeyKind),
    text("h1", "", s.title),
    s.description ? text("p", "description", s.description) : null,
    facts,
    actions
  );
}
function questionScreen(step) {
  const heading = text("h1", "", step.label);
  heading.id = `proseid-question-${step.nodeId}`;
  const choices = text("div", "journey-choices");
  choices.setAttribute("role", "group");
  choices.setAttribute("aria-labelledby", heading.id);
  for (const option of step.options ?? []) {
    const button = text("button", "journey-choice", option.label);
    button.type = "button";
    button.addEventListener("click", () => {
      for (const other of choices.querySelectorAll("button")) other.disabled = true;
      button.setAttribute("aria-busy", "true");
      this.takeFocus = true;
      this.act({ action: "answer", nodeId: step.nodeId, value: option.value });
    });
    choices.append(button);
  }
  return this.card(heading, choices, this.progressOffer());
}
function messageScreen(step) {
  const actions = text("div", "journey-actions");
  if (step.type === "link") {
    const link = text("a", "submit", step.label);
    link.href = step.url;
    link.rel = "noopener noreferrer";
    actions.append(link);
  } else if (step.next) {
    actions.append(action(this.copy.continue, () => {
      this.takeFocus = true;
      this.act({ action: "continue", nodeId: step.nodeId });
    }));
  }
  return this.card(
    step.title ? text("h1", "", step.title) : null,
    step.body ? text("p", "journey-body", step.body) : null,
    actions.childElementCount ? actions : null,
    this.progressOffer()
  );
}
function finishScreen(step) {
  const state = this.state ?? {};
  const items = state.items ?? [];
  let records = null;
  if (items.length) {
    records = text("section", "journey-records");
    const list = text("ol", "journey-record-list");
    for (const item of items) list.append(recordItem.call(this, item));
    records.append(text("h2", "", this.copy.journeyRecords), list);
  }
  const email = items.length && this.run && state.respondentEmail?.finish === true ? this.emailPanel({ title: this.copy.journeyEmailTitle, help: this.copy.journeyEmailHelp(items.length), kind: "finish" }) : null;
  return this.card(
    seal(),
    text("h1", "", step?.title || this.copy.journeyDoneTitle),
    text("p", "journey-body", step?.body || this.copy.journeyDoneBody),
    records,
    email
  );
}
function recordItem(item) {
  const row = text("li", "journey-record");
  const head = text("div", "journey-record-head");
  head.append(text("strong", "", item.title || this.copy.journeyRecordUntitled), text("span", "journey-record-id", this.copy.auditRecord(item.recordId)));
  row.append(head);
  const result = item.result ?? this.results.get(item.nodeId) ?? null;
  const outcomes = (Array.isArray(result?.outcomes) ? result.outcomes : []).filter((outcome) => outcome && String(outcome.fieldId || "").trim());
  if (outcomes.length) {
    const list = text("dl", "journey-record-outcomes");
    for (const outcome of outcomes) {
      const pair = text("div", "journey-record-outcome");
      pair.append(text("dt", "", humanizeText(outcome.label || outcome.fieldId)), text("dd", "", outcomeValue.call(this, outcome)));
      list.append(pair);
    }
    row.append(list);
  }
  return row;
}
function outcomeValue({ value, type }) {
  if (value === void 0 || value === null || value === "") return this.copy.notAnswered;
  if (type === "boolean" || typeof value === "boolean") return value === true ? this.copy.yes : this.copy.no;
  if (typeof value === "object") return JSON.stringify(value);
  return humanizeChoice(value);
}
var STATES = {
  notFound: ["journeyNotFoundTitle", "journeyNotFoundBody", null],
  paused: ["journeyPausedTitle", "journeyPausedBody", ["journeyTryAgain", "reload"]],
  limit: ["journeyLimitTitle", "journeyLimitBody", ["journeyTryAgain", "reload"]],
  expired: ["journeyExpiredTitle", "journeyExpiredBody", ["journeyStartOver", "start"]],
  moved: ["journeyMovedTitle", "journeyMovedBody", ["journeyReload", "resume"]],
  unavailable: ["journeyUnavailableTitle", "journeyUnavailableBody", ["journeyTryAgain", "reload"]]
};
function stateScreen(kind, error = null) {
  const [title, body, next] = STATES[kind] ?? ["formUnavailable", null, null];
  const content = text("div", "journey-state");
  const mark = text("div", "seal", "!");
  mark.setAttribute("aria-hidden", "true");
  content.append(
    mark,
    text("h1", "", this.copy[title]),
    text("p", "journey-body", body ? this.copy[body] : errorMessage(error?.code, error?.message, this.copy))
  );
  if (next) {
    const actions = text("div", "journey-actions");
    actions.append(action(this.copy[next[0]], () => {
      this.takeFocus = true;
      this[next[1]]();
    }));
    content.append(actions);
  }
  if (this.summary) return this.card(content);
  const shell = text("section", "shell journey-card");
  const wrap = text("div", "body");
  wrap.append(content);
  shell.append(wrap);
  return shell;
}
function seal() {
  const node = text("div", "seal");
  node.append(icon("check"));
  return node;
}

// src/journey/display.js
var RUN_FAILURES = {
  run_expired: "expired",
  step_changed: "moved",
  check_limit_reached: "limit",
  journey_paused: "paused",
  journey_not_found: "notFound",
  journey_unavailable: "notFound"
};
function fail(error, { emitted = false } = {}) {
  if (this.destroyed) return;
  if (!emitted) this.emit("error", { error });
  const code = error?.code;
  if (code === "run_not_found" || code === "run_expired") {
    storeRun(this.journeyId, null);
    Object.assign(this, { run: code === "run_expired" ? this.run : null, savedRun: null, savedState: null, state: null });
  }
  if (RUN_FAILURES[code] || code === "run_not_found" && this.summary) this.closeStep();
  if (RUN_FAILURES[code]) return this.draw(() => [stateScreen.call(this, RUN_FAILURES[code])]);
  if (code === "run_not_found" && this.summary) return this.draw(() => [introScreen.call(this)]);
  if (!this.summary) {
    const kind = !error?.status || error.status >= 500 || code === "rate_limited" ? "unavailable" : "error";
    return this.draw(() => [stateScreen.call(this, kind, error)]);
  }
  this.actionError = code === "rate_limited" ? this.copy.journeyRateLimited : this.copy.journeyErrorBody;
  if (this.redraw) this.draw(this.build);
}
function draw(build) {
  if (this.destroyed) return;
  this.build = build;
  this.redraw = () => {
    this.barNode = this.state ? renderBar.call(this) : null;
    this.root.replaceChildren(...this.barNode ? [this.barNode] : [], ...build());
  };
  this.redraw();
  if (!this.root.isConnected) {
    this.shadow.replaceChildren();
    this.installStyles();
    this.shadow.append(this.root);
  }
  const heading = this.root.querySelector("h1");
  if (this.takeFocus && heading) {
    this.takeFocus = false;
    focusHeading(heading);
  }
}
function installStyles2() {
  adoptStyles(this.shadow, { journey: true, nonce: this.options.nonce });
}

// src/journey/contact.js
var CONTACT_FIELDS = {
  name: { copy: "contactName", type: "text", ...AUTOFILL.name, maxLength: 120 },
  email: { copy: "contactEmail", type: "email", ...AUTOFILL.email, maxLength: 320 },
  phone: { copy: "contactPhone", type: "tel", ...AUTOFILL.phone, maxLength: 40 },
  company: { copy: "contactCompany", type: "text", ...AUTOFILL.company, maxLength: 160 },
  // `text`, not `url`: people type `example.com` without `https://`, which a url input refuses.
  website: { copy: "contactWebsite", type: "text", ...AUTOFILL.website, maxLength: 200 }
};
var PHONE_RE = /^\+?[\d\s().-]+$/;
var WEBSITE_RE = /^(?:https?:\/\/)?(?:[\p{L}\p{N}](?:[\p{L}\p{N}-]{0,62}[\p{L}\p{N}])?\.)+\p{L}{2,63}(?::\d{2,5})?(?:[/?#]\S*)?$/iu;
var INVALID = { email: "receiptInvalid", phone: "contactPhoneInvalid", website: "contactWebsiteInvalid" };
function askedFields(step) {
  const seen = /* @__PURE__ */ new Set();
  return (Array.isArray(step.fields) ? step.fields : []).filter((field) => {
    if (!CONTACT_FIELDS[field?.key] || seen.has(field.key)) return false;
    seen.add(field.key);
    return true;
  });
}
function contactValues(step, values) {
  const out = {};
  for (const { key } of askedFields(step)) {
    const value = String(values?.[key] ?? "").trim();
    if (value) out[key] = value;
  }
  return out;
}
function contactProblems(step, values, refused = {}, codes = {}) {
  const problems = {};
  for (const { key, required } of askedFields(step)) {
    const value = String(values?.[key] ?? "").trim();
    const label = this.copy[CONTACT_FIELDS[key].copy];
    let problem = "";
    if (!value && required) problem = this.copy.required(label);
    else if (value && key === "email" && !EMAIL_RE.test(value)) problem = this.copy.receiptInvalid;
    else if (value && key === "phone" && (!PHONE_RE.test(value) || value.replace(/\D/g, "").length < 6)) problem = this.copy.contactPhoneInvalid;
    else if (value && key === "website" && !WEBSITE_RE.test(value)) problem = this.copy.contactWebsiteInvalid;
    else if (codes[key] === "required") problem = this.copy.required(label);
    else if (codes[key] === "too_long") problem = this.copy.tooLong;
    else if (refused[key] || codes[key]) problem = INVALID[key] ? this.copy[INVALID[key]] : this.copy.checkValue;
    if (problem) problems[key] = problem;
  }
  return problems;
}
function contactScreen(step) {
  const values = this.contactDraft ?? { ...this.state?.contact ?? {}, ...step.values ?? {} };
  this.contactDraft = values;
  const errors = this.contactErrors ?? {};
  const form = document.createElement("form");
  form.className = "journey-contact";
  form.noValidate = true;
  const list = text("div", "journey-contact-fields");
  for (const { key, required } of askedFields(step)) {
    const spec = CONTACT_FIELDS[key];
    const id = `proseid-contact-${step.nodeId}-${key}`.replace(/[^A-Za-z0-9_-]/g, "-");
    const wrap = text("div", "field");
    const row = text("div", "label-row");
    const label = text("label", "label", this.copy[spec.copy]);
    label.htmlFor = id;
    if (required) label.append(text("span", "required", this.copy.requiredLabel));
    row.append(label);
    const input = document.createElement("input");
    Object.assign(input, { id, name: key, type: spec.type, autocomplete: spec.autocomplete, maxLength: spec.maxLength, className: "control", value: values[key] ?? "" });
    if (spec.inputMode) input.inputMode = spec.inputMode;
    if (key === "email" || key === "phone" || key === "website") {
      input.spellcheck = false;
      input.autocapitalize = "off";
    }
    input.required = required === true;
    if (required) input.setAttribute("aria-required", "true");
    const error = text("span", "error", errors[key] ?? "");
    error.id = `${id}-error`;
    input.setAttribute("aria-describedby", error.id);
    input.setAttribute("aria-invalid", errors[key] ? "true" : "false");
    input.addEventListener("input", () => {
      this.contactDraft = { ...this.contactDraft, [key]: input.value };
      if (input.getAttribute("aria-invalid") === "true") {
        input.setAttribute("aria-invalid", "false");
        error.textContent = "";
        delete this.contactErrors[key];
      }
    });
    wrap.append(row, input, error);
    list.append(wrap);
  }
  const actions = text("div", "journey-actions");
  const submit2 = text("button", "submit", this.copy.continue);
  submit2.type = "submit";
  actions.append(submit2);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (submit2.disabled) return;
    const draft = { ...this.contactDraft };
    for (const input of form.querySelectorAll("input")) draft[input.name] = input.value;
    submit2.disabled = true;
    submit2.setAttribute("aria-busy", "true");
    this.takeFocus = true;
    this.submitContact(step, draft);
  });
  form.append(list, actions);
  return this.card(
    text("h1", "", step.title || this.copy.contactTitle),
    step.body ? text("p", "journey-body", step.body) : null,
    form,
    this.progressOffer()
  );
}
function focusContactError() {
  this.root.querySelector('.journey-contact input[aria-invalid="true"]')?.focus();
}

// src/journey/email.js
function emailPanel({ title = "", help, kind }) {
  const section = text("section", `receipt-copy journey-email journey-email-${kind}`);
  if (title) section.append(text("h2", "", title));
  section.append(text("p", "receipt-help", help));
  const form = document.createElement("form");
  form.className = "receipt-form";
  form.noValidate = true;
  const id = `proseid-journey-email-${kind}`;
  const field = text("div", "receipt-field");
  const label = text("label", "receipt-label", this.copy.receiptLabel);
  label.htmlFor = id;
  const row = text("div", "receipt-row");
  const input = document.createElement("input");
  Object.assign(input, { id, className: "receipt-input", type: "email", inputMode: "email", autocomplete: "email", placeholder: this.copy.receiptPlaceholder, maxLength: 320, required: true, spellcheck: false });
  input.value = this.emailDraft ?? this.state?.contact?.email ?? "";
  const button = text("button", "receipt-button", this.copy.receiptAction);
  button.type = "submit";
  const status = text("p", "receipt-status");
  status.id = `${id}-status`;
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  input.setAttribute("aria-describedby", status.id);
  const ready = () => {
    button.disabled = !EMAIL_RE.test(input.value.trim());
  };
  if (this.emailSent) {
    status.dataset.state = "sent";
    status.textContent = this.copy.receiptSent(this.emailSent);
  }
  ready();
  input.addEventListener("input", () => {
    this.emailDraft = input.value;
    input.setAttribute("aria-invalid", "false");
    status.dataset.state = "idle";
    status.textContent = "";
    ready();
  });
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = input.value.trim();
    if (!EMAIL_RE.test(email)) {
      input.setAttribute("aria-invalid", "true");
      status.dataset.state = "error";
      status.textContent = this.copy.receiptInvalid;
      input.focus();
      return;
    }
    const held = this.shadow.activeElement;
    input.disabled = true;
    button.disabled = true;
    setButtonBusy(button, true, this.copy.receiptSending);
    status.dataset.state = "idle";
    status.textContent = "";
    try {
      await this.emailRecords(email);
      if (this.destroyed) return;
      this.emailSent = email;
      status.dataset.state = "sent";
      status.textContent = this.copy.receiptSent(email);
    } catch (error) {
      if (this.destroyed) return;
      this.emit("error", { error });
      status.dataset.state = "error";
      status.textContent = error?.code === "rate_limited" ? this.copy.receiptRateLimited : errorMessage(error?.code, this.copy.receiptError, this.copy);
    } finally {
      if (!this.destroyed) {
        input.disabled = false;
        setButtonBusy(button, false, this.copy.receiptAction);
        ready();
        returnFocus(this.shadow, held);
      }
    }
  });
  row.append(input, button);
  field.append(label, row, status);
  form.append(field);
  section.append(form);
  return section;
}
function progressOffer() {
  const state = this.state;
  if (state?.status !== "active" || state?.respondentEmail?.progress !== true || !(state.items?.length > 0)) return null;
  const wrap = text("div", "journey-progress-email");
  const toggle = text("button", "secondary-action journey-progress-toggle", this.copy.journeyProgressOffer);
  toggle.type = "button";
  toggle.setAttribute("aria-expanded", String(this.progressOpen === true));
  const panel = this.emailPanel({ help: this.copy.journeyProgressHelp(state.items.length), kind: "progress" });
  panel.hidden = this.progressOpen !== true;
  panel.id = "proseid-journey-email-progress-panel";
  toggle.setAttribute("aria-controls", panel.id);
  toggle.addEventListener("click", () => {
    this.progressOpen = !this.progressOpen;
    toggle.setAttribute("aria-expanded", String(this.progressOpen));
    panel.hidden = !this.progressOpen;
    if (this.progressOpen) panel.querySelector("input")?.focus();
  });
  wrap.append(toggle, panel);
  return wrap;
}

// src/journey/ProseIDJourney.js
var PROSEID_BRAND2 = { name: "ProseID", logo: "https://proseid.com/icon-192.png", url: "https://proseid.com" };
var SAVED_STATE_FRESH_MS = 6e4;
var REFRESH_GUARD_MS = 1e4;
var ProseIDJourney = class {
  constructor(target, options) {
    this.target = typeof target === "string" ? document.querySelector(target) : target;
    if (!(this.target instanceof Element)) throw new ProseIDError("invalid_target", "Choose an element to contain the ProseID journey.");
    this.options = options ?? {};
    this.attribution = normalizeAttribution(this.options.branding?.proseid);
    this.api = new JourneyApi({
      journey: this.options.journey,
      apiBase: this.options.apiBase,
      apiKey: this.options.apiKey,
      attribution: this.attribution,
      parentOrigin: this.options.parentOrigin || globalThis.location?.origin || "",
      fetchImpl: this.options.fetch
    });
    this.journeyId = this.api.journeyId;
    this.explicitLocale = this.options.locale ? normalizeLocale(this.options.locale) : "";
    this.setCopy(this.explicitLocale || readLocalePreference() || "en");
    this.shadow = this.target.shadowRoot || this.target.attachShadow({ mode: "open" });
    this.root = text("div", "journey");
    Object.assign(this, { summary: null, manifest: null, run: null, savedRun: null, savedState: null, refreshedAt: 0, state: null, nextState: null, step: null, chosenLocale: "", actionError: "", destroyed: false, finished: false, takeFocus: false, contactDraft: null, contactErrors: {}, emailSent: "" });
    this.results = /* @__PURE__ */ new Map();
    applyAppearance.call(this, this.options.appearance);
    applyTheme.call(this, this.options.theme);
    this.ready = this.load();
  }
  brand(publisher) {
    return brand.call(this, publisher);
  }
  proseidBrand() {
    return proseidBrand.call(this);
  }
  renderLanguageSelector() {
    return renderLanguageSelector.call(this);
  }
  card(...content) {
    return card.apply(this, content);
  }
  setCopy(locale) {
    this.locale = locale;
    this.copy = messagesFor(locale, this.options.messages);
    markLanguage(this.target, locale);
  }
  async load() {
    this.draw(() => [loadingScreen.call(this)]);
    try {
      const stored = this.options.resume !== false ? readStoredRun(this.journeyId) : null;
      const [summary, kept] = await Promise.all([
        this.api.summary(),
        stored ? this.api.read(stored.runId, stored.token).then((state) => ({ state }), (error) => ({ error })) : null
      ]);
      if (this.destroyed) return this;
      this.summary = summary;
      this.manifest = { publisher: summary.publisher, author: null, branding: { proseid: summary.branding?.proseid ?? PROSEID_BRAND2 } };
      this.attribution = normalizeAttribution(summary.presentation?.attribution ?? this.attribution);
      this.api.setAttribution(this.attribution);
      if (!this.explicitLocale && !readLocalePreference()) this.setCopy(normalizeLocale(summary.language));
      applyTheme.call(this, summary.presentation?.theme ?? this.options.theme, summary.presentation?.colors);
      applyAppearance.call(this, this.options.appearance ?? summary.presentation?.appearance);
      this.emit("ready", { journey: summary });
      this.keepStoredRun(stored, kept);
      if (this.options.autoStart === true) await (this.savedRun ? this.resume() : this.start());
      else if (summary.status === "paused" && !this.savedRun) this.draw(() => [stateScreen.call(this, "paused")]);
      else this.draw(() => [introScreen.call(this)]);
    } catch (error) {
      this.fail(error);
    }
    return this;
  }
  /** Offer to continue the run this browser kept, if it can still go on; otherwise forget it. */
  keepStoredRun(stored, kept) {
    Object.assign(this, { savedRun: null, savedState: null });
    if (!stored) return;
    if (kept?.state?.status === "active") {
      this.savedRun = stored;
      this.savedState = { state: kept.state, at: Date.now() };
    } else storeRun(this.journeyId, null);
  }
  async start() {
    try {
      const body = await this.api.start();
      this.run = { runId: body.runId, token: body.token };
      if (this.options.resume !== false) storeRun(this.journeyId, this.run);
      forgetAnswers(this.journeyId);
      this.emit("start", { runId: body.runId, resumed: false });
      this.show(body);
    } catch (error) {
      this.fail(error);
    }
  }
  async resume() {
    const saved = this.savedRun || this.run;
    if (!saved) return this.start();
    try {
      const fresh = this.savedState && Date.now() - this.savedState.at < SAVED_STATE_FRESH_MS ? this.savedState.state : null;
      this.savedState = null;
      const body = fresh ?? await this.api.read(saved.runId, saved.token);
      this.run = saved;
      this.emit("start", { runId: saved.runId, resumed: true });
      this.show(body);
    } catch (error) {
      this.fail(error);
    }
  }
  reload() {
    this.closeStep();
    Object.assign(this, { state: null, actionError: "" });
    this.ready = this.load();
    return this.ready;
  }
  /**
   * The open step changed on the server: draw where the run is now. The step's answers so far are
   * kept per run and step, so they come back. A second change within moments stops at the
   * "changed" screen instead of looping.
   */
  async refreshRun(error) {
    if (!this.run || this.destroyed) return;
    if (Date.now() - this.refreshedAt < REFRESH_GUARD_MS) return this.fail(error, { emitted: true });
    this.refreshedAt = Date.now();
    return this.readRun();
  }
  /** Read where the run is now and show it. */
  async readRun() {
    if (!this.run || this.destroyed) return;
    try {
      const state = await this.api.read(this.run.runId, this.run.token);
      if (!this.destroyed) this.show(state);
    } catch (failure) {
      this.fail(failure);
    }
  }
  /** A move on the current step; the server answers with where the run is now. */
  async act(payload) {
    if (!this.run) return;
    try {
      this.show(await this.api.act(this.run.runId, this.run.token, payload));
    } catch (error) {
      this.fail(error);
    }
  }
  /** Show the step the server chose. */
  show(state) {
    this.closeStep();
    Object.assign(this, { state, nextState: null, actionError: "", emailSent: "" });
    if (state.step?.type !== "contact") Object.assign(this, { contactDraft: null, contactErrors: {} });
    const step = state.step ?? { type: "finish" };
    this.emit("step", { type: step.type, nodeId: step.nodeId ?? null, title: step.title || step.label || "" });
    if (state.status === "completed") storeRun(this.journeyId, null);
    if (step.type === "policy") this.showPolicy(step);
    else if (step.type === "question") this.draw(() => [questionScreen.call(this, step)]);
    else if (step.type === "contact") this.draw(() => [contactScreen.call(this, step)]);
    else if (step.type === "message" || step.type === "link") this.draw(() => [messageScreen.call(this, step)]);
    else this.draw(() => [finishScreen.call(this, step)]);
    if (state.status === "completed" && !this.finished) {
      this.finished = true;
      this.emit("complete", { runId: state.runId, records: (state.items ?? []).map((i) => ({ ...i })) });
    }
  }
  showPolicy(step) {
    return showPolicyStep.call(this, step);
  }
  /** A step's name for "Next: {title}". */
  stepTitle(step) {
    if (!step) return "";
    if (step.type === "question") return step.label || "";
    if (step.type === "contact") return step.title || this.copy.contactTitle;
    return step.title || step.label || "";
  }
  /**
   * Give the run who is filling it in. A missing or invalid detail stays on the screen with its
   * message, both when this browser spots it and when the server answers `bad_contact`.
   */
  async submitContact(step, values) {
    this.contactDraft = values;
    this.contactErrors = contactProblems.call(this, step, values);
    if (Object.keys(this.contactErrors).length) {
      this.takeFocus = false;
      this.redraw();
      return focusContactError.call(this);
    }
    try {
      this.show(await this.api.act(this.run.runId, this.run.token, { action: "contact", nodeId: step.nodeId, values: contactValues(step, values) }));
    } catch (error) {
      if (error?.code !== "bad_contact" || this.destroyed) return this.fail(error);
      this.emit("error", { error });
      const plain = (value) => value && typeof value === "object" ? value : {};
      this.contactErrors = contactProblems.call(this, step, values, plain(error.details?.fields), plain(error.details?.codes));
      this.takeFocus = false;
      this.redraw();
      focusContactError.call(this);
    }
  }
  /** One email to the respondent with the run's Records so far (`{ sent }`), or a thrown error. */
  async emailRecords(email) {
    const reply = await this.api.act(this.run.runId, this.run.token, { action: "email", email, language: this.locale });
    this.emit("email", { email, sent: reply?.sent ?? 0, finished: this.state?.status === "completed" });
    return reply;
  }
  emailPanel(options) {
    return emailPanel.call(this, options);
  }
  progressOffer() {
    return progressOffer.call(this);
  }
  /** The respondent picked a language on a journey screen. */
  setLocale(locale) {
    const next = normalizeLocale(locale);
    if (next === this.locale) return;
    saveLocalePreference(next);
    const choosing = Boolean(this.shadow.activeElement?.closest?.(".language-controls"));
    this.languageChosen(next);
    this.redraw?.();
    if (choosing) focusLanguageSelector(this.shadow);
  }
  languageChosen(language) {
    this.chosenLocale = language;
    this.setCopy(language);
    this.barNode?.replaceWith(this.barNode = renderBar.call(this));
    this.emit("language", { language });
  }
  fail(error, options = void 0) {
    return fail.call(this, error, options);
  }
  draw(build) {
    return draw.call(this, build);
  }
  installStyles() {
    return installStyles2.call(this);
  }
  closeStep() {
    this.step?.destroy();
    this.step = null;
  }
  emit(name, detail) {
    this.target.dispatchEvent(new CustomEvent(`proseid:${name}`, { detail, bubbles: true, composed: true }));
    const callback = this.options[`on${name[0].toUpperCase()}${name.slice(1)}`];
    if (typeof callback === "function") callback(name === "error" ? detail.error : detail);
  }
  destroy() {
    this.destroyed = true;
    this.closeStep();
    this.shadow.replaceChildren();
    restoreLanguage(this.target);
  }
};

// src/index.js
function mountJourney(target, options) {
  return new ProseIDJourney(target, options);
}
function mountStep(target, options) {
  return new ProseIDStep(target, options);
}
function mountTest(target, options = {}) {
  const transport = new TestApi({
    apiBase: options.apiBase,
    apiKey: options.apiKey,
    attribution: normalizeAttribution(options.branding?.proseid),
    parentOrigin: options.parentOrigin || globalThis.location?.origin || "",
    fetchImpl: options.fetch
  });
  return new ProseIDStep(target, { ...options, transport });
}
function mountAll(defaults = {}) {
  return [...document.querySelectorAll("[data-proseid-journey]")].map((element) => mountJourney(element, {
    ...defaults,
    journey: element.getAttribute("data-proseid-journey"),
    apiKey: element.getAttribute("data-proseid-key") || defaults.apiKey,
    apiBase: element.getAttribute("data-proseid-api") || defaults.apiBase
  }));
}
export {
  COLOR_TOKEN_NAMES,
  ProseIDError,
  ProseIDJourney,
  ProseIDStep,
  THEME_NAMES,
  VERSION,
  mountAll,
  mountJourney,
  mountStep,
  mountTest
};
//# sourceMappingURL=proseid.js.map
