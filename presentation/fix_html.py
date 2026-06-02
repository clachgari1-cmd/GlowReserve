#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Fix the two corrupted sections of presentation/index.html:
1. Slide 11 body (lines 1299-1322): broken mixed content -> proper BDD table + relational diagram
2. Slide 13 orphan (lines 1377-1422): orphan table rows + duplicate header -> just </div>
Also fixes the duplicate .stage / footer / notes-panel at the end of the file.
"""

import sys

FILE = r'presentation\index.html'

with open(FILE, 'r', encoding='utf-8') as f:
    lines = f.readlines()

print(f"Total lines: {len(lines)}")

# ── helper: show a range (1-indexed, inclusive) ──────────────────────────
def show(start, end):
    for i in range(start-1, min(end, len(lines))):
        print(f"{i+1}: {lines[i]}", end='')

# ── 1. Identify the exact broken line in slide 11 ────────────────────────
target_broken_11 = '                    <div class="section-la                <div class="diagram-box"'
idx11 = None
for i, line in enumerate(lines):
    if target_broken_11 in line:
        idx11 = i
        print(f"Found slide-11 corruption at line {i+1}")
        break

if idx11 is None:
    print("ERROR: Slide-11 corruption not found!")
    sys.exit(1)

# Find the end of the corrupted slide 11 section (the closing </div> of the slide div)
# It should be the line with just '    </div>' after the pre block
idx11_end = None
for i in range(idx11, idx11 + 30):
    if i < len(lines) and lines[i].strip() == '</div>' and lines[i].startswith('    </div>'):
        idx11_end = i
        print(f"Found slide-11 corruption end at line {i+1}")
        break

if idx11_end is None:
    print("Showing lines around idx11:")
    show(idx11+1, idx11+25)
    sys.exit(1)

# ── 2. Identify the orphan block in slide 13 ─────────────────────────────
target_broken_13 = '        </div>                  <td><code>id (int), salon_id (FK), name, description, duration'
idx13 = None
for i, line in enumerate(lines):
    if target_broken_13 in line:
        idx13 = i
        print(f"Found slide-13 corruption at line {i+1}")
        break

if idx13 is None:
    print("ERROR: Slide-13 corruption not found! Searching for partial...")
    partial = '</div>                  <td>'
    for i, line in enumerate(lines):
        if partial in line:
            idx13 = i
            print(f"Found slide-13 via partial at line {i+1}: {line[:80]}")
            break

if idx13 is None:
    print("Could not find slide-13 corruption. Showing lines 1370-1390:")
    show(1370, 1390)
    sys.exit(1)

# Find the end of the orphan block (last '</div>' before the <div class="slide-body"> of slide 13)
idx13_end = None
for i in range(idx13, idx13 + 60):
    if i < len(lines) and '<div class="slide-body">' in lines[i]:
        idx13_end = i - 1
        print(f"Found slide-13 orphan end at line {i} (slide-body starts at {i+1})")
        break

if idx13_end is None:
    print("Showing lines around idx13:")
    show(idx13+1, idx13+55)
    sys.exit(1)

# ── 3. Find the duplicate stage/footer/script block at end of file ────────
# Look for the second occurrence of '</div><!-- end .stage -->'
stage_end_marker = '</div><!-- end .stage -->'
stage_ends = [i for i, l in enumerate(lines) if stage_end_marker in l]
print(f"Found {len(stage_ends)} '.stage' end markers at lines: {[x+1 for x in stage_ends]}")

# ── Build the corrected slide-11 body ────────────────────────────────────
slide11_body = '''        <div class="slide-body">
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
                                <td>Catalogue des prestations d\'un salon (Relation 1:N). La durée est stockée en minutes.</td>
                            </tr>
                            <tr>
                                <td><code>employees</code></td>
                                <td><code>id (int), salon_id (FK), name, specialty (JSON), status</code></td>
                                <td>Personnel affecté à un salon (Relation 1:N). Specialty liste ses savoir-faire.</td>
                            </tr>
                            <tr>
                                <td><code>employee_service</code></td>
                                <td><code>employee_id (FK), service_id (FK)</code></td>
                                <td>Table pivot N:M. Associe chaque employé aux services qu\'il est habilité à effectuer.</td>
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
+───────────+      1:1       +───────────+
| Users     |───────────────►|  Salons   |
+─────+─────+                +─────+─────+
      | 1                          | 1
      |                            +──────────────────+
      v 0..*                       v 1..*             v 1..*
+───────────────+          +───────────+     +────────────+
| Appointments  |&lt;──────── |  Services |     | Employees  |
+───────+───────+ N:1      +───────────+     +─────+──────+
        | 1:1                  &lt;─────────────────────+ (N:M)
        v                                          v 1..*
+───────────+                               +───────────+
|  Reviews  |                               |  Horaires |
+───────────+                               +───────────+</pre>
                </div>
            </div>
        </div>
    </div>
'''

# ── Apply fix 1: replace slide-11 corrupted body ─────────────────────────
new_lines = lines[:idx11] + [slide11_body] + lines[idx11_end+1:]
lines = new_lines
print(f"Fix 1 applied. New total lines: {len(lines)}")

# Recalculate idx13 since lines shifted
target_broken_13_partial = '</div>                  <td><code>id (int), salon_id'
idx13 = None
for i, line in enumerate(lines):
    if target_broken_13_partial in line:
        idx13 = i
        print(f"Re-found slide-13 corruption at line {i+1}")
        break

if idx13 is None:
    print("ERROR: Could not re-find slide-13 corruption after fix 1!")
    sys.exit(1)

# Find where slide 13 body starts (<div class="slide-body">)
idx13_end = None
for i in range(idx13, idx13 + 60):
    if i < len(lines) and '<div class="slide-body">' in lines[i]:
        idx13_end = i - 1
        print(f"Slide-13 body starts at line {i+1}, orphan ends at line {i}")
        break

if idx13_end is None:
    print("Showing lines around idx13:")
    for j in range(idx13, min(idx13+60, len(lines))):
        print(f"{j+1}: {lines[j]}", end='')
    sys.exit(1)

# Replace orphan content with just the closing div for slide-header
new_lines = lines[:idx13] + ['        </div>\n'] + lines[idx13_end+1:]
lines = new_lines
print(f"Fix 2 applied. New total lines: {len(lines)}")

# ── Apply fix 3: remove duplicate .stage block at end ────────────────────
stage_end_marker = '</div><!-- end .stage -->'
stage_ends = [i for i, l in enumerate(lines) if stage_end_marker in l]
print(f"Stage end markers now at lines: {[x+1 for x in stage_ends]}")

if len(stage_ends) >= 2:
    # Keep everything up to and including the first .stage end,
    # then skip until the second .stage end (inclusive) + notes-panel + second footer,
    # then keep the script block
    first_end = stage_ends[0]
    second_end = stage_ends[1]
    print(f"Removing orphan block from line {first_end+2} to {second_end+1}")
    # After first_end comes the correct notes-panel and footer, then the script
    # After second_end comes the DUPLICATE notes-panel and footer, then the script
    # Find where <script> block starts (first occurrence after second_end)
    script_idx = None
    for i in range(second_end+1, len(lines)):
        if '<script>' in lines[i]:
            script_idx = i
            print(f"Script tag found at line {i+1}")
            break
    if script_idx:
        # Keep: lines up to first_end+1, then lines from script_idx onwards
        # But we also need the notes-panel + footer between first_end and script_idx (first copy)
        # Find the first <script> after first_end
        first_script_idx = None
        for i in range(first_end+1, second_end):
            if '<script>' in lines[i]:
                first_script_idx = i
                print(f"First script tag at line {i+1}")
                break
        if first_script_idx:
            new_lines = lines[:first_script_idx] + lines[script_idx:]
            lines = new_lines
            print(f"Fix 3 applied (duplicate stage removed). New total lines: {len(lines)}")
        else:
            print("Could not find first script block, skipping fix 3")
    else:
        print("No second script tag found, skipping fix 3")
else:
    print("Only one .stage end found, no duplicate to remove.")

# ── Write output ──────────────────────────────────────────────────────────
with open(FILE, 'w', encoding='utf-8') as f:
    f.writelines(lines)

print(f"\nDone! File written with {len(lines)} lines.")
