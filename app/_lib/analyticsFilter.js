// Shared HogQL filter strictly isolating real human visitors on the live production domain
// (excludes localhost dev reloads, preview URLs, /admin, /login, and crawler/bot traffic)
export const PROD_HUMAN_FILTER = `
  properties.$host IN ('www.moosalam.com', 'moosalam.com')
  AND NOT startsWith(coalesce(properties.$pathname, ''), '/admin')
  AND NOT startsWith(coalesce(properties.$pathname, ''), '/login')
  AND NOT startsWith(coalesce(properties.$pathname, ''), '/api')
  AND coalesce(properties.$browser, '') != ''
  AND coalesce(properties.$device_type, '') != ''
  AND lower(coalesce(properties.$raw_user_agent, '')) NOT LIKE '%bot%'
  AND lower(coalesce(properties.$raw_user_agent, '')) NOT LIKE '%crawl%'
  AND lower(coalesce(properties.$raw_user_agent, '')) NOT LIKE '%spider%'
  AND lower(coalesce(properties.$raw_user_agent, '')) NOT LIKE '%headless%'
  AND lower(coalesce(properties.$raw_user_agent, '')) NOT LIKE '%lighthouse%'
  AND lower(coalesce(properties.$raw_user_agent, '')) NOT LIKE '%pagespeed%'
  AND lower(coalesce(properties.$raw_user_agent, '')) NOT LIKE '%slurp%'
  AND lower(coalesce(properties.$raw_user_agent, '')) NOT LIKE '%uptime%'
`;
