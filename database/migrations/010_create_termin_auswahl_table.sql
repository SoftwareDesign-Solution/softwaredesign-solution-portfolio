-- ====================================================================
-- Projekt:      softwaredesign-solution-portfolio
-- Datei:        010_create_termin_auswahl_table.sql
-- Beschreibung: Ergänzt "modal_aufruf" um vorgang_id und erstellt
--               die Tabelle "termin_auswahl"
-- Autor:        Manuel Kübler
-- Datum:        2026-12-05
-- Version:      1.0
-- ====================================================================

-- ====================================================================
-- modal_aufruf.vorgang_id
--
-- Zufällige UUID pro geöffnetem Modal. Sie entsteht im Browser, wird
-- dort nicht gespeichert und verknüpft nur den Aufruf mit den
-- Terminauswahlen im selben Modal. Bestehende Zeilen bleiben NULL.
-- ====================================================================

ALTER TABLE modal_aufruf
    ADD COLUMN vorgang_id UUID;

CREATE INDEX modal_aufruf_vorgang_idx
    ON modal_aufruf (vorgang_id);

-- ====================================================================
-- termin_auswahl
-- Abhängigkeit: workshop (002), termin (003), modal_aufruf (009)
--
-- Jede Auswahl in der Terminauswahl eines Modals, auch wenn das
-- Formular danach nicht abgesendet wird. Dazu zählt auch die
-- automatische Vorauswahl beim Öffnen (vorausgewaehlt = TRUE). Wechselt jemand den Termin,
-- entstehen mehrere Zeilen; die letzte pro vorgang_id zählt.
--
-- datum_von / datum_bis: Kopie aus "termin" zum Zeitpunkt der Auswahl,
-- damit die Auswertung auch nach Löschen des Termins noch stimmt
-- (gleiche Begründung wie workshop_titel bei buchung).
-- ====================================================================

CREATE TABLE termin_auswahl (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vorgang_id          UUID NOT NULL,
    workshop_id         INTEGER NOT NULL REFERENCES workshop(id) ON DELETE CASCADE,
    termin_id           INTEGER REFERENCES termin(id) ON DELETE SET NULL,
    datum_von           DATE,
    datum_bis           DATE,
    nach_absprache      BOOLEAN NOT NULL DEFAULT FALSE,
    -- TRUE = automatisch vorausgewählt (genau ein buchbarer Termin),
    -- FALSE = aktiv im Formular gewählt
    vorausgewaehlt      BOOLEAN NOT NULL DEFAULT FALSE,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
    -- Entweder ein konkreter Termin oder "Termin nach Absprache"
    CONSTRAINT termin_auswahl_art_check CHECK (
        nach_absprache OR datum_von IS NOT NULL
    )
);

CREATE INDEX termin_auswahl_vorgang_idx
    ON termin_auswahl (vorgang_id, created_at);
