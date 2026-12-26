# API and Data

Helpers cover BD grade/GPA calculation, fee due and partial collection, attendance summaries, merit ordering and quiz scoring. Seed data: 24 students, 8 teachers, 6 subjects, 3 LMS courses, persisted via localStorage data layer.

No HTTP API exists in the demo; do not call invented endpoints. Production design: REST/Supabase tables mirroring seed entities, auth with role claims, RLS per workspace, server validation of money and stock, idempotent writes for payments/orders.
