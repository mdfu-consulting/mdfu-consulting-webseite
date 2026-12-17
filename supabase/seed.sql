-- Beispiel-Inserate (entsprechen den Platzhaltern der Website)
insert into public.listings (slug, title, category, location, country, region, deal_type, published) values
  ('baumaschinenverleih-nuernberg', 'Baumaschinenverleih und Baustoffhandel seit 2001', 'Bau & Handel', 'Nähe Nürnberg, Bayern', 'Deutschland', 'Bayern', 'Asset Deal', true),
  ('sap-beratung-baar', 'SAP-Softwareberatung mit 12 Mitarbeitern', 'IT & Software', 'Baar, Schweiz', 'Schweiz', 'Zug', 'Beteiligung', true),
  ('mantelgesellschaft-it-essen', 'Mantelgesellschaft im IT-Bereich', 'IT & Software', 'Essen, Nordrhein-Westfalen', 'Deutschland', 'Nordrhein-Westfalen', 'Mantelgesellschaft', true),
  ('schweizer-holding-obwalden', 'Schweizer Holding AG, 1 Mio. CHF Aktienkapital', 'Holding', 'Obwalden, Schweiz', 'Schweiz', 'Obwalden', 'Mantelgesellschaft', true),
  ('festzeltverleih-rosenheim', 'Festzeltverleih und Getränkehandel GmbH seit über 20 Jahren', 'Event & Gastronomie', 'Nähe Rosenheim, Bayern', 'Deutschland', 'Bayern', 'Asset Deal', true)
on conflict (slug) do nothing;
