INSERT INTO products (
  name, description, price, image_url, category, profile, material, palette, keys, badge
) VALUES
  ('Signal No. 03', 'A high-contrast set tuned for long nights and bright ideas.', 118, 'https://placehold.co/400x400', 'Full set', 'Cherry', 'Double-shot PBT', 'signal', '["ESC", "⌘", "A", "03"]', 'New'),
  ('Soft Static', 'Warm neutrals cut with a single, perfectly quiet blue.', 96, 'https://placehold.co/400x400', 'Full set', 'KAT', 'Dye-sub PBT', 'static', '["TAB", "S", "T", "↵"]', NULL),
  ('Field Notes', 'Botanical tones for focused desks and slower mornings.', 84, 'https://placehold.co/400x400', 'Alpha kit', 'Cherry', 'Dye-sub PBT', 'field', '["F", "N", "↑", "01"]', NULL),
  ('After Hours', 'Deep ink, clean legends, and an unexpected hit of citrus.', 124, 'https://placehold.co/400x400', 'Full set', 'SA', 'Double-shot ABS', 'after', '["ESC", "A", "H", "↵"]', 'Low stock'),
  ('Utility 02', 'A modular accent kit for boards that need one sharp idea.', 42, 'https://placehold.co/400x400', 'Accent kit', 'Cherry', 'Double-shot PBT', 'utility', '["02", "⌘", "+", "↵"]', NULL),
  ('Open Studio', 'Clear, optimistic color inspired by tools left in sunlight.', 108, 'https://placehold.co/400x400', 'Full set', 'XDA', 'Dye-sub PBT', 'studio', '["O", "P", "E", "N"]', 'Pre-order');

INSERT INTO reviews (product_id, author_name, rating, comment, created_at) VALUES
  (1, 'Alex M.', 5, 'The colors are even prettier in person.', '2026-06-01 10:00:00'),
  (1, 'Jordan K.', 4, 'Great quality and crisp legends.', '2026-06-15 14:30:00'),
  (2, 'Chris L.', 5, 'The warm neutrals look fantastic on my desk.', '2026-05-20 11:00:00'),
  (3, 'Taylor B.', 5, 'A perfect match for a botanical build.', '2026-05-10 08:20:00'),
  (4, 'Jamie H.', 5, 'The citrus accents really stand out.', '2026-06-05 13:25:00'),
  (5, 'Drew N.', 4, 'A sharp little kit with excellent texture.', '2026-05-25 15:30:00'),
  (6, 'Skyler G.', 5, 'Optimistic color and a comfortable profile.', '2026-06-03 11:50:00');
