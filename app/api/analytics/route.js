// app/api/analytics/route.js

import { NextResponse } from "next/server";
import { subMonths } from "date-fns";
import { fetchHogQL, getMonthRange } from "@/app/_lib/helpers";
import { PROD_HUMAN_FILTER } from "@/app/_lib/analyticsFilter";
import { getSession } from "@/lib/session";

// 1. Unique visitors (deduplicated by person_id) & page views
function trafficTotalsQuery(from, to) {
  return `
    SELECT
      count(DISTINCT person_id) AS visitors,
      count()                   AS views
    FROM events
    WHERE event = '$pageview'
      AND toDate(timestamp) >= toDate('${from}')
      AND toDate(timestamp) <= toDate('${to}')
      AND ${PROD_HUMAN_FILTER}
  `;
}

// 2. Per-session metrics (computed ONCE per unique session — never weighted by pageview count!)
//    Bounce = single pageview with < 10s engagement (matches GA4 engaged-session standard).
//    Session duration is capped at 30 min (1800s) so idle overnight tabs never skew averages.
function sessionMetricsQuery(from, to) {
  return `
    SELECT
      count()                                                                   AS sessions,
      if(count() = 0, 0, countIf(pageviews = 1 AND durationSec < 10) / count()) AS bounceRate,
      if(count() = 0, 0, avg(least(greatest(durationSec, 0), 1800)))            AS avgDuration
    FROM (
      SELECT
        properties.$session_id                             AS sid,
        countIf(event = '$pageview')                       AS pageviews,
        dateDiff('second', min(timestamp), max(timestamp)) AS durationSec
      FROM events
      WHERE event IN ('$pageview', '$pageleave')
        AND toDate(timestamp) >= toDate('${from}')
        AND toDate(timestamp) <= toDate('${to}')
        AND coalesce(properties.$session_id, '') != ''
        AND ${PROD_HUMAN_FILTER}
      GROUP BY sid
      HAVING pageviews > 0
    )
  `;
}

// 3. Avg time per page — correctly attributes elapsed time to the PREVIOUS page
//    (the page the visitor was actually viewing before navigating or leaving),
//    capped at 10 minutes (600s) per page view.
function avgTimeQuery(from, to) {
  return `
    SELECT
      page,
      round(avg(timeOnPage)) AS avgSeconds,
      count()                AS views
    FROM (
      SELECT
        lagInFrame(properties.$pathname) OVER (
          PARTITION BY properties.$session_id
          ORDER BY timestamp ASC
        ) AS page,
        lagInFrame(event) OVER (
          PARTITION BY properties.$session_id
          ORDER BY timestamp ASC
        ) AS prevEvent,
        dateDiff(
          'second',
          lagInFrame(timestamp) OVER (
            PARTITION BY properties.$session_id
            ORDER BY timestamp ASC
          ),
          timestamp
        ) AS timeOnPage
      FROM events
      WHERE toDate(timestamp) >= toDate('${from}')
        AND toDate(timestamp) <= toDate('${to}')
        AND coalesce(properties.$session_id, '') != ''
        AND properties.$pathname IS NOT NULL
        AND event IN ('$pageview', '$pageleave')
        AND ${PROD_HUMAN_FILTER}
    )
    WHERE prevEvent = '$pageview'
      AND timeOnPage > 1
      AND timeOnPage <= 600
      AND page IS NOT NULL
      AND page != ''
    GROUP BY page
    ORDER BY views DESC
    LIMIT 10
  `;
}

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const now = new Date();
    const thisMonth = getMonthRange(now);
    const lastMonth = getMonthRange(subMonths(now, 1));

    const [
      totalsThis,
      sessionsThis,
      totalsLast,
      sessionsLast,
      dailyVisitors,
      topCountries,
      topPages,
      avgTimePerPage,
    ] = await Promise.all([
      fetchHogQL(trafficTotalsQuery(thisMonth.from, thisMonth.to)),
      fetchHogQL(sessionMetricsQuery(thisMonth.from, thisMonth.to)),
      fetchHogQL(trafficTotalsQuery(lastMonth.from, lastMonth.to)),
      fetchHogQL(sessionMetricsQuery(lastMonth.from, lastMonth.to)),

      // Daily unique human visitors this month
      fetchHogQL(`
        SELECT
          toDate(timestamp)         AS date,
          count(DISTINCT person_id) AS visitors
        FROM events
        WHERE event = '$pageview'
          AND toDate(timestamp) >= toDate('${thisMonth.from}')
          AND toDate(timestamp) <= toDate('${thisMonth.to}')
          AND ${PROD_HUMAN_FILTER}
        GROUP BY date
        ORDER BY date ASC
      `),

      // Top 10 countries (real production human traffic)
      fetchHogQL(`
        SELECT
          properties.$geoip_country_name AS country,
          count(DISTINCT person_id)      AS visitors,
          count()                        AS views
        FROM events
        WHERE event = '$pageview'
          AND toDate(timestamp) >= toDate('${thisMonth.from}')
          AND toDate(timestamp) <= toDate('${thisMonth.to}')
          AND properties.$geoip_country_name IS NOT NULL
          AND properties.$geoip_country_name != ''
          AND ${PROD_HUMAN_FILTER}
        GROUP BY country
        ORDER BY visitors DESC
        LIMIT 10
      `),

      // Top 10 public pages
      fetchHogQL(`
        SELECT
          properties.$pathname      AS page,
          count(DISTINCT person_id) AS visitors,
          count()                   AS views
        FROM events
        WHERE event = '$pageview'
          AND toDate(timestamp) >= toDate('${thisMonth.from}')
          AND toDate(timestamp) <= toDate('${thisMonth.to}')
          AND properties.$pathname IS NOT NULL
          AND properties.$pathname != ''
          AND ${PROD_HUMAN_FILTER}
        GROUP BY page
        ORDER BY views DESC
        LIMIT 10
      `),

      fetchHogQL(avgTimeQuery(thisMonth.from, thisMonth.to)),
    ]);

    const tt = totalsThis[0] ?? {};
    const st = sessionsThis[0] ?? {};
    const tl = totalsLast[0] ?? {};
    const sl = sessionsLast[0] ?? {};

    return NextResponse.json({
      thisMonth: {
        visitors: Number(tt.visitors ?? 0),
        views: Number(tt.views ?? 0),
        sessions: Number(st.sessions ?? 0),
        bounceRate: Number(st.bounceRate ?? 0),
        avgDuration: Math.round(Number(st.avgDuration ?? 0)),
      },
      lastMonth: {
        visitors: Number(tl.visitors ?? 0),
        views: Number(tl.views ?? 0),
        sessions: Number(sl.sessions ?? 0),
        bounceRate: Number(sl.bounceRate ?? 0),
        avgDuration: Math.round(Number(sl.avgDuration ?? 0)),
      },
      dailyVisitors,
      topCountries,
      topPages,
      avgTimePerPage,
    });
  } catch (err) {
    console.error("[/api/analytics]", err);
    return NextResponse.json(
      { error: "Failed to load analytics data" },
      { status: 500 }
    );
  }
}
