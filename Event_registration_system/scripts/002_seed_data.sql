-- Insert sample events (only if no events exist)
INSERT INTO public.events (title, description, date, location, capacity, created_by)
SELECT 
  'Tech Innovation Workshop',
  'Learn about the latest trends in technology and innovation. Perfect for students interested in startups and emerging tech.',
  NOW() + INTERVAL '7 days',
  'Innovation Lab, Building A',
  50,
  (SELECT id FROM auth.users LIMIT 1)
WHERE NOT EXISTS (SELECT 1 FROM public.events);

INSERT INTO public.events (title, description, date, location, capacity, created_by)
SELECT 
  'Career Fair 2024',
  'Meet with top employers and explore career opportunities. Bring your resume and dress professionally.',
  NOW() + INTERVAL '14 days',
  'Main Auditorium',
  200,
  (SELECT id FROM auth.users LIMIT 1)
WHERE NOT EXISTS (SELECT 1 FROM public.events WHERE title = 'Career Fair 2024');

INSERT INTO public.events (title, description, date, location, capacity, created_by)
SELECT 
  'Coding Bootcamp',
  'Intensive 3-day coding bootcamp covering web development fundamentals. All skill levels welcome.',
  NOW() + INTERVAL '21 days',
  'Computer Lab 101',
  30,
  (SELECT id FROM auth.users LIMIT 1)
WHERE NOT EXISTS (SELECT 1 FROM public.events WHERE title = 'Coding Bootcamp');
