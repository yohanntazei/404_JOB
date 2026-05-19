INSERT INTO roles (name)
VALUES ('user'), ('company'), ('admin')
ON CONFLICT (name) DO NOTHING;

INSERT INTO users (email, password_hash, role_id)
VALUES (
  'admin@example.com',
  '$2a$12$vrtti/hbywu2h5oxyaGEFO5fWq/XwLbxs88vl1Xjuhvjf8LIMXZUe',
  (SELECT id FROM roles WHERE name = 'admin')
)
ON CONFLICT (email)
DO UPDATE SET
  password_hash = EXCLUDED.password_hash,
  role_id = EXCLUDED.role_id,
  updated_at = NOW();
