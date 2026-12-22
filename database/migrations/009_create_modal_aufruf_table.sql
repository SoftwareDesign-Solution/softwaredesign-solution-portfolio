-- ====================================================================
-- Projekt:      softwaredesign-solution-portfolio
-- Datei:        009_create_modal_aufruf_table.sql
-- Beschreibung: Erstellt die Tabelle "modal_aufruf"
-- Autor:        Manuel Kübler
-- Datum:        2026-12-04
-- Version:      1.0
-- ====================================================================

-- ====================================================================
-- modal_aufruf
-- Abhängigkeit: workshop (002)
--
-- Protokolliert anonym, wann eines der Workshop-Modals (Buchung,
-- Angebot, Benachrichtigung) geöffnet wurde. Bewusst ohne IP-Adresse,
-- User-Agent oder Sitzungskennung: Ein Eintrag lässt sich keiner
-- Person zuordnen, er zählt nur den Klick.
-- ====================================================================

CREATE TABLE modal_aufruf (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workshop_id     INTEGER NOT NULL REFERENCES workshop(id) ON DELETE CASCADE,
    modal           TEXT NOT NULL CHECK (modal IN ('buchung', 'angebot', 'benachrichtigung')),
    seite           TEXT NOT NULL CHECK (seite IN ('detailseite', 'startseite')),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Auswertung erfolgt fast immer "pro Workshop in einem Zeitraum"
CREATE INDEX modal_aufruf_workshop_created_idx
    ON modal_aufruf (workshop_id, created_at);
