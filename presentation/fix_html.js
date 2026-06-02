// fix_html.js — Fixes corrupted sections of index.html
const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, 'index.html');
let content = fs.readFileSync(FILE, 'utf8');
const originalLength = content.length;
console.log(`File loaded: ${originalLength} chars`);

// ═══════════════════════════════════════════════════
// FIX 1 — Slide 11 body: replace broken mixed content
// with the correct full BDD table + relational diagram
// ═══════════════════════════════════════════════════
const BROKEN_SLIDE11_START = `        <div class="slide-body">
            <div class="g2">
                <div>
                    <div class="section-la                <div class="diagram-box" style="flex-direction:column; align-items:flex-start; min-height: 380px;">`;

const BROKEN_SLIDE11_END = `    </div>

    <!-- ═══════════════════════════════════════════════════
         SLIDE 12 · DIAGRAMMES UML (1/4) — CAS D'UTILISATION`;

const CORRECT_SLIDE11_BODY = `        <div class="slide-body">
            <div class="g2">
                <div>
                    <div class="section-label" style="margin-bottom:0.5rem;">Dictionnaire Physique des Tables (MySQL)</div>
                    <table style="font-size: 0.76rem; width: 100%;">
                        <thead>
                            <tr>
                                <th>Table</th>
                                <th>Colonnes Clés &amp; Types</th>
                                <th>Rôle fonctionnel &amp; Contraintes</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><code>users</code></td>
                                <td><code>id (int), name, email, password, role, telephone, status</code></td>
                                <td>Comptes utilisateurs. Rôles: <code>client</code>, <code>gerant</code>, <code>admin</code>. Mots de passe hachés (bcrypt).</td>
                            </tr>
                            <tr>
                                <td><code>salons</code></td>
                                <td><code>id (int), user_id (FK), name, address, telephone, description, photos (JSON)</code></td>
                                <td>Fiches des salons. Liée à <code>users</code> via clé étrangère (Relation 1:1 pour les propriétaires).</td>
                            </tr>
                            <tr>
                                <td><code>services</code></td>
                                <td><code>id (int), salon_id (FK), name, description, duration (int), price (double), disponible</code></td>
                                <td>Catalogue des prestations d'un salon (Relation 1:N). La durée est stockée en minutes.</td>
                            </tr>
                            <tr>
                                <td><code>employees</code></td>
                                <td><code>id (int), salon_id (FK), name, specialty (JSON), status</code></td>
                                <td>Personnel affecté à un salon (Relation 1:N). Specialty liste ses savoir-faire.</td>
                            </tr>
                            <tr>
                                <td><code>employee_service</code></td>
                                <td><code>employee_id (FK), service_id (FK)</code></td>
                                <td>Table pivot N:M. Associe chaque employé aux services qu'il est habilité à effectuer.</td>
                            </tr>
                            <tr>
                                <td><code>appointments</code></td>
                                <td><code>id (int), user_id (FK), service_id (FK), employee_id (FK), date_rdv, heure_rdv, status</code></td>
                                <td>Enregistrement des réservations. Statuts: <code>en_attente</code>, <code>valide</code>, <code>annule</code>.</td>
                            </tr>
                            <tr>
                                <td><code>reviews</code></td>
                                <td><code>id (int), appointment_id (FK), rating (int), comment, date_publication, statut</code></td>
                                <td>Avis clients. Liée 1:1 à <code>appointments</code>. Rating noté de 1 à 5.</td>
                            </tr>
                            <tr>
                                <td><code>horaires</code></td>
                                <td><code>id (int), employee_id (FK), jour (varchar), heure_debut (time), heure_fin (time)</code></td>
                                <td>Grille de travail hebdomadaire des employés pour filtrer la réservation en temps réel.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div class="diagram-box" style="flex-direction:column; align-items:flex-start; min-height: 380px;">
                    <div style="color:var(--white); font-size:0.85rem; font-weight:600; margin-bottom:0.7rem;">Modèle Relationnel &amp; Cardinalités</div>
                    <pre style="font-size:0.72rem; line-height: 1.45; color: var(--primary-light);">
users (1) ──────────────── (1) salons
  |                               |
  | (0..*)                        | (1..*)──────────────── (1..*) employees
  v                               |                                    |
appointments &lt;─── (1..*) services            (N:M via employee_service)
  | (1:1)
  v
reviews

horaires (1..*) ──── (1) employees</pre>
                </div>
            </div>
        </div>
    </div>

    <!-- ═══════════════════════════════════════════════════
         SLIDE 12 · DIAGRAMMES UML (1/4) — CAS D'UTILISATION`;

// Apply fix 1
if (content.includes(BROKEN_SLIDE11_START)) {
    const startIdx = content.indexOf(BROKEN_SLIDE11_START);
    const endIdx = content.indexOf(BROKEN_SLIDE11_END, startIdx);
    if (endIdx === -1) {
        console.error('ERROR: Could not find end of broken slide 11 block!');
        process.exit(1);
    }
    content = content.slice(0, startIdx) + CORRECT_SLIDE11_BODY + content.slice(endIdx + BROKEN_SLIDE11_END.length);
    console.log('Fix 1 applied: Slide 11 body restored.');
} else {
    console.log('Fix 1: Slide 11 corruption not found (may already be fixed).');
}

// ═══════════════════════════════════════════════════
// FIX 2 — Slide 13: remove orphan table rows + duplicate
// header between the slide-header and slide-body
// ═══════════════════════════════════════════════════
// The orphan block starts right after the correct </div> closing slide-header
// It looks like: `        </div>                  <td><code>id (int), salon_id...`

const BROKEN_SLIDE13_ORPHAN_START = `        </div>                  <td><code>id (int), salon_id (FK), name, description, duration (int), price (double), disponible</code></td>`;

// It ends just before the correct `        <div class="slide-body">` of slide 13
// The last thing in the orphan is the duplicate slide-header closing </div>
const BROKEN_SLIDE13_ORPHAN_END = `        </div>
        <div class="slide-body">
            <div class="g2">
                <div class="diagram-box" style="min-height:380px; padding: 0.5rem; background: #fff; display: flex; align-items: center; justify-content: center; border-radius: 16px;">
                    <img src="images/class_diagram.png"`;

const CORRECT_SLIDE13_TRANSITION = `        </div>
        <div class="slide-body">
            <div class="g2">
                <div class="diagram-box" style="min-height:380px; padding: 0.5rem; background: #fff; display: flex; align-items: center; justify-content: center; border-radius: 16px;">
                    <img src="images/class_diagram.png"`;

if (content.includes(BROKEN_SLIDE13_ORPHAN_START)) {
    const startIdx = content.indexOf(BROKEN_SLIDE13_ORPHAN_START);
    const endIdx = content.indexOf(BROKEN_SLIDE13_ORPHAN_END, startIdx);
    if (endIdx === -1) {
        console.error('ERROR: Could not find end of broken slide 13 orphan block!');
        console.log('Context around orphan start:');
        console.log(content.slice(startIdx, startIdx + 200));
        process.exit(1);
    }
    content = content.slice(0, startIdx) + CORRECT_SLIDE13_TRANSITION + content.slice(endIdx + BROKEN_SLIDE13_ORPHAN_END.length);
    console.log('Fix 2 applied: Slide 13 orphan content removed.');
} else {
    console.log('Fix 2: Slide 13 orphan not found (may already be fixed).');
}

// ═══════════════════════════════════════════════════
// FIX 3 — Slide 17: fix broken structure where slide 19
// content is embedded inside slide 17's card
// ═══════════════════════════════════════════════════
const BROKEN_SLIDE17_CARD = `                    <div class="card c-secondary" style="padding:1.2rem;">
                        <                    <div class="slide"
         data-notes="L'interface de réservation est le cœur de l'expérience client.`;

const CORRECT_SLIDE17_CARD_END = `                    <div class="card c-secondary" style="padding:1.2rem;">
                        <h4>Fonctionnalités clés de l'accueil</h4>
                        <ul style="font-size:0.82rem;">
                            <li><strong>Statistiques visuelles</strong> : Nombre de salons partenaires, services disponibles et avis clients affichés en temps réel.</li>
                            <li><strong>Filtrage multicritère</strong> : Recherche combinée par ville, type de soin et notation pour affiner les résultats.</li>
                            <li><strong>Fiches salon synthétiques</strong> : Aperçu immédiat de la note, de l'adresse et des catégories de prestations proposées.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- ═══════════════════════════════════════════════════
         SLIDE 18 · INTERFACES DÉVELOPPÉES (2/4) — ESPACE GÉRANT
     ═══════════════════════════════════════════════════ -->
    <div class="slide"
         data-notes="L'espace gérant est la colonne vertébrale opérationnelle de GlowReserve. Le propriétaire dispose d'un tableau de bord centralisé pour piloter entièrement son activité : gérer ses services avec leurs prix et durées, administrer son équipe et définir les horaires de chaque employé, et suivre en temps réel les réservations en attente ou validées.">
        <div class="slide-header">
            <h2 class="slide-title">Espace Gérant : <em>Tableau de Bord</em></h2>
            <span class="chapter-tag">Interfaces · 2/4</span>
        </div>
        <div class="slide-body">
            <div class="g2">
                <div>
                    <div class="section-label" style="margin-bottom:0.6rem;">Gestion des ressources du salon</div>
                    <div class="card c-primary" style="margin-bottom: 1rem; padding: 1.2rem;">
                        <h4>Catalogue de services</h4>
                        <ul style="font-size:0.82rem;">
                            <li>Création et modification des services (nom, durée, prix en DH, disponibilité).</li>
                            <li>Activation/désactivation à la volée sans suppression des données historiques.</li>
                        </ul>
                    </div>
                    <div class="card c-secondary" style="margin-bottom: 1rem; padding: 1.2rem;">
                        <h4>Gestion du personnel</h4>
                        <ul style="font-size:0.82rem;">
                            <li>Ajout de collaborateurs avec leurs spécialités et photo de profil.</li>
                            <li>Configuration des horaires de présence hebdomadaires par employé.</li>
                            <li>Affectation des services que chaque praticien est habilité à effectuer.</li>
                        </ul>
                    </div>
                </div>
                <div>
                    <div class="section-label" style="margin-bottom:0.6rem;">Suivi des réservations</div>
                    <div class="card c-accent" style="margin-bottom:1rem; padding: 1.2rem;">
                        <h4>Tableau de bord des rendez-vous</h4>
                        <ul style="font-size:0.82rem;">
                            <li>Vue chronologique de l'ensemble des réservations (en attente, validées, annulées).</li>
                            <li>Validation ou rejet manuel d'une demande de rendez-vous depuis l'interface.</li>
                            <li>Indicateurs de performance : taux d'occupation, revenus de la journée/semaine.</li>
                        </ul>
                    </div>
                    <div class="card c-gold" style="padding: 1.1rem;">
                        <h4>Modération des avis clients</h4>
                        <p style="font-size:0.83rem; line-height:1.5;">Le gérant peut consulter les avis laissés après chaque prestation. Les avis inappropriés peuvent être signalés à l'administrateur pour modération.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- ═══════════════════════════════════════════════════
         SLIDE 19 · INTERFACES DÉVELOPPÉES (3/4) — ESPACE CLIENT
     ═══════════════════════════════════════════════════ -->
    <div class="slide"
         data-notes="L'interface de réservation est le cœur de l'expérience client.`;

if (content.includes(BROKEN_SLIDE17_CARD)) {
    const startIdx = content.indexOf(BROKEN_SLIDE17_CARD);
    // Find the end of the orphan injection: the data-notes attribute continues, find the closing >
    const afterOrphan = `data-notes="L'interface de réservation est le cœur de l'expérience client. Nous l'avons conçue comme un tunnel de conversion fluide en 3 étapes.`;
    const endIdx = content.indexOf(afterOrphan, startIdx);
    if (endIdx === -1) {
        console.error('ERROR: Could not find end of broken slide 17 block!');
        console.log('Context:');
        console.log(content.slice(startIdx, startIdx + 500));
        process.exit(1);
    }
    content = content.slice(0, startIdx) + CORRECT_SLIDE17_CARD_END + content.slice(endIdx);
    console.log('Fix 3 applied: Slide 17 card fixed, Slide 18 inserted, Slide 19 reconnected.');
} else {
    console.log('Fix 3: Slide 17 corruption not found (may already be fixed).');
}

// ═══════════════════════════════════════════════════
// FIX 4 — Remove duplicate .stage / notes-panel / footer block
// at the end of the file (keeps first occurrence, removes second)
// ═══════════════════════════════════════════════════
const STAGE_END_MARKER = '</div><!-- end .stage -->';
const firstStageEnd = content.indexOf(STAGE_END_MARKER);
const secondStageEnd = content.indexOf(STAGE_END_MARKER, firstStageEnd + 1);

if (secondStageEnd !== -1) {
    // Find the <script> tag after the second stage end (that's the one we want to keep)
    const scriptAfterSecond = content.indexOf('<script>', secondStageEnd);
    // Find the <script> tag after the first stage end (duplicate, to remove)
    const scriptAfterFirst = content.indexOf('<script>', firstStageEnd);

    if (scriptAfterFirst !== -1 && scriptAfterSecond !== -1 && scriptAfterFirst < scriptAfterSecond) {
        // Remove everything between scriptAfterFirst and scriptAfterSecond
        content = content.slice(0, scriptAfterFirst) + content.slice(scriptAfterSecond);
        console.log('Fix 4 applied: Duplicate stage/footer block removed.');
    } else {
        console.log('Fix 4: Could not locate script positions for deduplication.');
    }
} else {
    console.log('Fix 4: No duplicate .stage end marker found (already clean).');
}

// ═══════════════════════════════════════════════════
// FIX 5 — Remove remaining emojis from notes panel & footer
// ═══════════════════════════════════════════════════
content = content
    .replace(/🗣️\s*/g, '')
    .replace(/📝\s*/g, '')
    .replace(/🎓\s*/g, '')
    .replace(/⚖️\s*/g, '')
    .replace(/💙\s*/g, '')
    .replace(/💻\s*/g, '')
    .replace(/🧠\s*/g, '')
    .replace(/🚀\s*/g, '')
    .replace(/Merci pour votre attention soutenable/g, 'Merci pour votre attention');

console.log('Fix 5 applied: Remaining emojis cleaned.');

// ═══════════════════════════════════════════════════
// Write result
// ═══════════════════════════════════════════════════
fs.writeFileSync(FILE, content, 'utf8');
const newLines = content.split('\n').length;
console.log(`\nDone! File written. New line count: ${newLines}`);
