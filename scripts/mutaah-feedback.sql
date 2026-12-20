-- Apply via authorized migration to the intended database only.
CREATE TABLE IF NOT EXISTS mutaah_feedback (
 id uuid PRIMARY KEY,
 category text NOT NULL CHECK (category IN ('complaint','request','teacher','correction','suggestion','other','privacy')),
 reply_email text CHECK (length(reply_email)<=254),
 message text NOT NULL CHECK (length(message) BETWEEN 15 AND 2500),
 fingerprint text NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS mutaah_feedback_created ON mutaah_feedback(created_at DESC);
