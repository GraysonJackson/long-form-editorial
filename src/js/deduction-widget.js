/**
 * Culprit Selection Logic & Deduction Widget
 * Enforces the non-elimination invariant: the designated culprit is NEVER eliminated.
 */

const SUSPECTS = ['Lady Genevieve', 'Lord Harrington', 'Dr. Sterling'];

const SUSPECT_METADATA = {
  'Lady Genevieve': {
    id: 'genevieve',
    btnId: 'suspect-genevieve',
    statusId: 'status-genevieve',
    role: 'Aristocrat / Hostess',
    clue: 'Telegraph office register confirms Lady Genevieve was transmitting encrypted diplomatic wires at the post office during the incident.'
  },
  'Lord Harrington': {
    id: 'harrington',
    btnId: 'suspect-harrington',
    statusId: 'status-harrington',
    role: 'Diplomat / Collector',
    clue: 'Muddy boots footprint analysis: impressions at crime scene are size 7; Lord Harrington wears custom size 11 military boots.'
  },
  'Dr. Sterling': {
    id: 'sterling',
    btnId: 'suspect-sterling',
    statusId: 'status-sterling',
    role: 'Physician / Toxicologist',
    clue: 'Hospital surgical log: hospital registry verifies Dr. Sterling was performing an emergency appendectomy from 14:00 to 15:30.'
  }
};

let activeCulprit = 'Lady Genevieve';
let clueStep = 0;
let eliminatedSuspects = new Set();

export function selectCulprit(name, btn) {
  if (!SUSPECTS.includes(name)) return;

  activeCulprit = name;
  clueStep = 0;
  eliminatedSuspects.clear();

  // Reset all buttons in the UI
  document.querySelectorAll('.suspect-btn').forEach((b) => {
    b.classList.remove('selected', 'eliminated');
    b.setAttribute('aria-pressed', 'false');
  });

  const targetBtn = btn || document.getElementById(SUSPECT_METADATA[name].btnId);
  if (targetBtn) {
    targetBtn.classList.add('selected');
    targetBtn.setAttribute('aria-pressed', 'true');
  }

  // Update status labels
  SUSPECTS.forEach((s) => {
    const meta = SUSPECT_METADATA[s];
    const statusEl = document.getElementById(meta.statusId);
    if (statusEl) {
      statusEl.textContent = (s === activeCulprit) ? 'DESIGNATED CULPRIT' : 'SUSPECT';
    }
  });

  // Update invariant status banner
  const invariantStatus = document.getElementById('invariant-status');
  if (invariantStatus) {
    invariantStatus.textContent = `✓ INVARIANT ACTIVE: ${activeCulprit} locked against elimination`;
  }

  // Reset clue log display
  const clueLog = document.getElementById('clue-log-text');
  if (clueLog) {
    clueLog.textContent = `Culprit locked: ${activeCulprit}. Press "Apply Deductive Clue" to filter innocent suspects.`;
  }

  // Enable action button if previously exhausted
  const applyBtn = document.getElementById('apply-clue-btn');
  if (applyBtn) {
    applyBtn.disabled = false;
    applyBtn.textContent = 'APPLY DEDUCTIVE CLUE';
  }
}

export function applyDeductionClue() {
  // Candidate suspects eligible for elimination (strictly excludes designated culprit)
  const eligible = SUSPECTS.filter((s) => s !== activeCulprit);

  if (clueStep < eligible.length) {
    const toEliminate = eligible[clueStep];
    eliminatedSuspects.add(toEliminate);

    const meta = SUSPECT_METADATA[toEliminate];
    const btn = document.getElementById(meta.btnId);
    const status = document.getElementById(meta.statusId);

    if (btn) {
      btn.classList.add('eliminated');

    }
    if (status) {
      status.textContent = 'ELIMINATED BY ALIBI';
    }

    const clueLog = document.getElementById('clue-log-text');
    if (clueLog) {
      clueLog.textContent = `[Clue ${clueStep + 1}] ${meta.clue} -> ${toEliminate} exonerated.`;
    }

    clueStep++;

    // Check if all innocents have now been eliminated
    if (clueStep === eligible.length) {
      const applyBtn = document.getElementById('apply-clue-btn');
      if (applyBtn) {
        applyBtn.textContent = 'ALL INNOCENTS ELIMINATED';
        applyBtn.disabled = true;
      }
      if (clueLog) {
        clueLog.textContent = `All innocents eliminated. Non-elimination invariant satisfied: ${activeCulprit} remains possible.`;
      }
    }
  }
}

export function resetDeductionWidget() {
  selectCulprit(activeCulprit);
}

// Attach to window for legacy inline handlers, event delegation, and tests
if (typeof window !== 'undefined') {
  window.selectCulprit = selectCulprit;
  window.applyDeductionClue = applyDeductionClue;
  window.resetDeductionWidget = resetDeductionWidget;

  // Progressive enhancement: setup DOM event listeners when ready
  document.addEventListener('DOMContentLoaded', () => {
    SUSPECTS.forEach((name) => {
      const meta = SUSPECT_METADATA[name];
      const btn = document.getElementById(meta.btnId);
      if (btn) {
        btn.addEventListener('click', () => selectCulprit(name, btn));
      }
    });

    const applyBtn = document.getElementById('apply-clue-btn');
    if (applyBtn) {
      applyBtn.addEventListener('click', applyDeductionClue);
    }

    const resetBtn = document.getElementById('reset-clue-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', resetDeductionWidget);
    }
  });
}
