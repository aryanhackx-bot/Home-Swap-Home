// Country calling codes for the phone field (India first, then alphabetical)
export const COUNTRY_CODES = [
  ['India', '+91'], ['Australia', '+61'], ['Bahrain', '+973'], ['Bangladesh', '+880'], ['Canada', '+1'],
  ['China', '+86'], ['France', '+33'], ['Germany', '+49'], ['Hong Kong', '+852'], ['Indonesia', '+62'],
  ['Ireland', '+353'], ['Italy', '+39'], ['Japan', '+81'], ['Kenya', '+254'], ['Kuwait', '+965'],
  ['Malaysia', '+60'], ['Maldives', '+960'], ['Nepal', '+977'], ['Netherlands', '+31'], ['New Zealand', '+64'],
  ['Nigeria', '+234'], ['Oman', '+968'], ['Pakistan', '+92'], ['Philippines', '+63'], ['Qatar', '+974'],
  ['Saudi Arabia', '+966'], ['Singapore', '+65'], ['South Africa', '+27'], ['South Korea', '+82'], ['Spain', '+34'],
  ['Sri Lanka', '+94'], ['Sweden', '+46'], ['Switzerland', '+41'], ['Thailand', '+66'], ['United Arab Emirates', '+971'],
  ['United Kingdom', '+44'], ['United States', '+1'], ['Vietnam', '+84']
].map(([name, code]) => ({ name, code }));
