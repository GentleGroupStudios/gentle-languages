import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

/** The admin panel is an internal tool: English and German. Learner-facing UI is fully localized in en/de/tr/bs/es/fr. */
const en = {
  appName: 'Gentle Languages Admin',
  nav: { dashboard: 'Dashboard', users: 'Users', lessons: 'Lessons', vocabulary: 'Vocabulary', content: 'Other content', reports: 'Reports', imports: 'Import & export', flags: 'Feature flags', settings: 'Settings', audit: 'Audit log', inbox: 'Feedback & support', ai: 'AI usage', system: 'System' },
  common: {
    save: 'Save', cancel: 'Cancel', search: 'Search', loading: 'Loading…', empty: 'Nothing here yet.', error: 'Something went wrong.', retry: 'Retry',
    previous: 'Previous', next: 'Next', page: 'Page {{page}} of {{pages}}', all: 'All', status: 'Status', language: 'Language', level: 'Level',
    open: 'Open', delete: 'Delete', confirmDelete: 'Delete this item? This cannot be undone.', saved: 'Saved', yes: 'Yes', no: 'No', signOut: 'Sign out',
    updated: 'Updated', version: 'Version', create: 'Create', id: 'ID', type: 'Type', actions: 'Actions', note: 'Note (optional)', close: 'Close',
  },
  status: { draft: 'Draft', reviewed: 'Reviewed', approved: 'Approved', published: 'Published', planned: 'Planned' },
  login: { title: 'Sign in', email: 'Email', password: 'Password', submit: 'Sign in', notStaff: 'This account has no staff role.', invalid: 'Email or password is incorrect.' },
  dashboard: { users: 'Users', activeToday: 'Active today', active7d: 'Active (7 days)', new7d: 'New (7 days)', guests: 'Guests', enrollments: 'Enrollments', lessons7d: 'Lessons completed (7 days)', content: 'Content', subscriptions: 'Subscriptions', ai: 'AI today', health: 'System health', lessonsAuthored: '{{a}} of {{b}} lesson slots authored', cost: 'Cost' },
  users: { roles: 'Roles', suspend: 'Suspend', unsuspend: 'Unsuspend', suspended: 'Suspended', guest: 'Guest', premium: 'Premium', grantPremium: 'Grant premium (promotional)', expires: 'Expires (optional)', reason: 'Reason', saveRoles: 'Save roles', xp: 'XP', lastActive: 'Last active', created: 'Created' },
  lessons: { authored: 'Authored', exercises: 'Exercises', words: 'Words', kind: 'Kind', chapter: 'Chapter', onlyAuthored: 'Authored only' },
  editor: {
    title: '{{type}}: {{id}}', json: 'Document (JSON)', invalidJson: 'The JSON is not valid: {{message}}', conflict: 'Someone else saved this document in the meantime. Reload to see their changes.',
    review: 'Review', markReviewed: 'Mark reviewed', approve: 'Approve', publish: 'Publish', backToDraft: 'Back to draft', history: 'History',
    preview: 'Preview', summary: 'Summary', unauthor: 'Remove lesson content', format: 'Format JSON', newDocument: 'New document', entityType: 'Content type',
    draftNotice: 'Saving as a non-administrator resets the status to draft so it is reviewed again.', loadPrompt: 'Open a document by type and ID.',
  },
  reports: { coverage: 'Coverage', missing: 'Missing translations', duplicates: 'Duplicates', planned: 'Planned', authored: 'Authored', chapters: 'Chapters', field: 'Field', missingIn: 'Missing in', text: 'Text', ids: 'IDs' },
  imports: { exportTitle: 'Export content', exportAll: 'Export all languages', importTitle: 'Import content', upload: 'Upload zip (en.json, de.json, tr.json, bs.json, es.json, fr.json, shared.json)', fromServer: 'Import packages from the server', jobs: 'Import history', started: 'Started', source: 'Source', summary: 'Summary', errors: 'Errors', importing: 'Importing…' },
  flags: { enabled: 'Enabled', description: 'Description' },
  settings: { key: 'Key', value: 'Value', add: 'Add or update setting', secretWarning: 'Never store secrets here. API keys and passwords belong in the hosting configuration.' },
  audit: { at: 'Time', user: 'User', action: 'Action', entity: 'Entity', details: 'Details', ip: 'IP' },
  inbox: { feedback: 'Feedback', support: 'Support requests', subject: 'Subject', message: 'Message', from: 'From' },
  ai: { date: 'Date', messages: 'Messages', input: 'Input tokens', output: 'Output tokens', cost: 'Cost (USD)', users: 'Users', days: 'Days' },
  system: { environment: 'Environment', version: 'Version', framework: 'Framework', serverTime: 'Server time', database: 'Database', reachable: 'Reachable', unreachable: 'Unreachable', pending: 'Pending migrations', none: 'None', providers: 'Providers', available: 'Content on server', imported: 'Imported content' },
  forbidden: 'You do not have permission to view this page.',
};

type Dict = typeof en;
type DeepPartial<T> = { [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : string };

const de: DeepPartial<Dict> = {
  appName: 'Gentle Languages Verwaltung',
  nav: { dashboard: 'Übersicht', users: 'Nutzer', lessons: 'Lektionen', vocabulary: 'Wortschatz', content: 'Weitere Inhalte', reports: 'Berichte', imports: 'Import & Export', flags: 'Feature-Flags', settings: 'Einstellungen', audit: 'Audit-Log', inbox: 'Feedback & Support', ai: 'KI-Nutzung', system: 'System' },
  common: {
    save: 'Speichern', cancel: 'Abbrechen', search: 'Suchen', loading: 'Wird geladen…', empty: 'Noch keine Einträge.', error: 'Etwas ist schiefgelaufen.', retry: 'Erneut versuchen',
    previous: 'Zurück', next: 'Weiter', page: 'Seite {{page}} von {{pages}}', all: 'Alle', status: 'Status', language: 'Sprache', level: 'Niveau',
    open: 'Öffnen', delete: 'Löschen', confirmDelete: 'Diesen Eintrag löschen? Das kann nicht rückgängig gemacht werden.', saved: 'Gespeichert', yes: 'Ja', no: 'Nein', signOut: 'Abmelden',
    updated: 'Aktualisiert', version: 'Version', create: 'Anlegen', id: 'ID', type: 'Typ', actions: 'Aktionen', note: 'Notiz (optional)', close: 'Schließen',
  },
  status: { draft: 'Entwurf', reviewed: 'Geprüft', approved: 'Freigegeben', published: 'Veröffentlicht', planned: 'Geplant' },
  login: { title: 'Anmelden', email: 'E-Mail', password: 'Passwort', submit: 'Anmelden', notStaff: 'Dieses Konto hat keine Mitarbeiterrolle.', invalid: 'E-Mail oder Passwort ist falsch.' },
  dashboard: { users: 'Nutzer', activeToday: 'Heute aktiv', active7d: 'Aktiv (7 Tage)', new7d: 'Neu (7 Tage)', guests: 'Gäste', enrollments: 'Einschreibungen', lessons7d: 'Abgeschlossene Lektionen (7 Tage)', content: 'Inhalte', subscriptions: 'Abonnements', ai: 'KI heute', health: 'Systemstatus', lessonsAuthored: '{{a}} von {{b}} Lektionsplätzen ausgearbeitet', cost: 'Kosten' },
  users: { roles: 'Rollen', suspend: 'Sperren', unsuspend: 'Entsperren', suspended: 'Gesperrt', guest: 'Gast', premium: 'Premium', grantPremium: 'Premium gewähren (Aktion)', expires: 'Läuft ab (optional)', reason: 'Grund', saveRoles: 'Rollen speichern', xp: 'XP', lastActive: 'Zuletzt aktiv', created: 'Erstellt' },
  lessons: { authored: 'Ausgearbeitet', exercises: 'Übungen', words: 'Wörter', kind: 'Art', chapter: 'Kapitel', onlyAuthored: 'Nur ausgearbeitete' },
  editor: {
    title: '{{type}}: {{id}}', json: 'Dokument (JSON)', invalidJson: 'Das JSON ist ungültig: {{message}}', conflict: 'Jemand anderes hat dieses Dokument inzwischen gespeichert. Neu laden, um die Änderungen zu sehen.',
    review: 'Prüfung', markReviewed: 'Als geprüft markieren', approve: 'Freigeben', publish: 'Veröffentlichen', backToDraft: 'Zurück zum Entwurf', history: 'Verlauf',
    preview: 'Vorschau', summary: 'Zusammenfassung', unauthor: 'Lektionsinhalt entfernen', format: 'JSON formatieren', newDocument: 'Neues Dokument', entityType: 'Inhaltstyp',
    draftNotice: 'Speichern ohne Administratorrolle setzt den Status auf Entwurf zurück, damit erneut geprüft wird.', loadPrompt: 'Dokument über Typ und ID öffnen.',
  },
  reports: { coverage: 'Abdeckung', missing: 'Fehlende Übersetzungen', duplicates: 'Duplikate', planned: 'Geplant', authored: 'Ausgearbeitet', chapters: 'Kapitel', field: 'Feld', missingIn: 'Fehlt in', text: 'Text', ids: 'IDs' },
  imports: { exportTitle: 'Inhalte exportieren', exportAll: 'Alle Sprachen exportieren', importTitle: 'Inhalte importieren', upload: 'Zip hochladen (en.json, de.json, tr.json, bs.json, es.json, fr.json, shared.json)', fromServer: 'Pakete vom Server importieren', jobs: 'Importverlauf', started: 'Gestartet', source: 'Quelle', summary: 'Zusammenfassung', errors: 'Fehler', importing: 'Import läuft…' },
  flags: { enabled: 'Aktiv', description: 'Beschreibung' },
  settings: { key: 'Schlüssel', value: 'Wert', add: 'Einstellung hinzufügen oder ändern', secretWarning: 'Hier niemals Geheimnisse speichern. API-Schlüssel und Passwörter gehören in die Hosting-Konfiguration.' },
  audit: { at: 'Zeit', user: 'Nutzer', action: 'Aktion', entity: 'Objekt', details: 'Details', ip: 'IP' },
  inbox: { feedback: 'Feedback', support: 'Supportanfragen', subject: 'Betreff', message: 'Nachricht', from: 'Von' },
  ai: { date: 'Datum', messages: 'Nachrichten', input: 'Eingabe-Token', output: 'Ausgabe-Token', cost: 'Kosten (USD)', users: 'Nutzer', days: 'Tage' },
  system: { environment: 'Umgebung', version: 'Version', framework: 'Framework', serverTime: 'Serverzeit', database: 'Datenbank', reachable: 'Erreichbar', unreachable: 'Nicht erreichbar', pending: 'Ausstehende Migrationen', none: 'Keine', providers: 'Dienste', available: 'Inhalte auf dem Server', imported: 'Importierte Inhalte' },
  forbidden: 'Sie haben keine Berechtigung für diese Seite.',
};

const saved = localStorage.getItem('admin.lang');
void i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, de: { translation: de } },
  lng: saved === 'de' || saved === 'en' ? saved : navigator.language.startsWith('de') ? 'de' : 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export function setLanguage(lang: 'en' | 'de') {
  localStorage.setItem('admin.lang', lang);
  void i18n.changeLanguage(lang);
  document.documentElement.lang = lang;
}

export default i18n;
