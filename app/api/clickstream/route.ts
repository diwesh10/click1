import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, getDocs, limit as qlimit, orderBy, query, where, Timestamp } from 'firebase/firestore';

// GET /api/clickstream?format=csv&limit=1000&from=ISO&to=ISO
// Secure with Bearer token: Authorization: Bearer <CLICKSTREAM_EXPORT_TOKEN>
export async function GET(req: NextRequest) {
  const auth = req.headers.get('authorization') || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  const required = process.env.CLICKSTREAM_EXPORT_TOKEN;
  if (!required || token !== required) {
    return new NextResponse('Unauthorized', { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const format = (searchParams.get('format') || 'csv').toLowerCase();
  const lim = Math.min(parseInt(searchParams.get('limit') || '1000', 10), 5000);
  const from = searchParams.get('from');
  const to = searchParams.get('to');

  const col = collection(db, 'clickstream');
  let qRef: any = query(col, orderBy('ts', 'desc'), qlimit(lim));

  if (from) {
    const fromTs = Timestamp.fromDate(new Date(from));
    qRef = query(col, where('ts', '>=', fromTs), orderBy('ts', 'desc'), qlimit(lim));
  }
  if (to) {
    const toTs = Timestamp.fromDate(new Date(to));
    qRef = query(col, where('ts', '<=', toTs), orderBy('ts', 'desc'), qlimit(lim));
  }

  const snap = await getDocs(qRef);
  const rows = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Record<string, any>) }));

  if (format === 'json') {
    return NextResponse.json(rows);
  }

  // Build CSV similar to backend logs
  // Columns: Time, Event context, Component, Event name, Description, Origin, IP address, uid, path, userAgent, metadata
  const header = [
    'Time',
    'Event context',
    'Component',
    'Event name',
    'Description',
    'Origin',
    'IP address',
    'uid',
    'path',
    'userAgent',
    'metadata'
  ];

  const escape = (v: any) => {
    if (v === null || v === undefined) return '';
    const s = String(v).replace(/"/g, '""');
    if (/[",\n]/.test(s)) return `"${s}"`;
    return s;
  };

  const csvRows: string[] = [];
  csvRows.push(header.map(escape).join(','));

  for (const r of rows) {
    const ts: any = (r as any).ts;
    const time = ts?.toDate ? ts.toDate().toISOString() : '';
    const eventType = (r as any).eventType || '';
    const path = (r as any).path || '';
    const ua = (r as any).userAgent || '';
    const uid = (r as any).uid || '';
    const metadata = (r as any).metadata || {};

    // Heuristics to fill Component and Description similar to example sheet
    const component = eventType.startsWith('video_') ? 'Video' : eventType.startsWith('quiz_') ? 'Quiz' : eventType === 'click' ? 'UI' : 'System';
    const eventName =
      eventType === 'page_view' ? 'Page viewed' :
      eventType === 'click' ? 'Element clicked' :
      eventType === 'video_play' ? 'Video played' :
      eventType === 'video_pause' ? 'Video paused' :
      eventType === 'video_seeked' ? 'Video seeked' :
      eventType === 'video_ended' ? 'Video ended' :
      eventType === 'quiz_attempt' ? 'Quiz attempt' :
      eventType === 'register' ? 'User registered' :
      eventType === 'login' ? 'User logged in' : eventType;

    const desc = (() => {
      if (eventType.startsWith('video_')) {
        const t = metadata?.title || 'Video';
        const ct = metadata?.currentTime ?? metadata?.duration ?? '';
        return `User interacted with video '${t}' (${eventType}) at ${ct}s`;
      }
      if (eventType === 'quiz_attempt') {
        const q = metadata?.quizId || 'quiz';
        const sel = metadata?.selected;
        const ok = metadata?.isCorrect;
        return `User attempted ${q}; selected=${sel}; correct=${ok}`;
      }
      if (eventType === 'click') {
        const label = metadata?.label || 'unknown';
        return `User clicked '${label}'`;
      }
      if (eventType === 'page_view') {
        return `User viewed page '${path}'`;
      }
      return JSON.stringify(metadata);
    })();

    const origin = 'web';
    const ip = '';

    const row = [
      time,
      path,
      component,
      eventName,
      desc,
      origin,
      ip,
      uid,
      path,
      ua,
      JSON.stringify(metadata)
    ];
    csvRows.push(row.map(escape).join(','));
  }

  const body = csvRows.join('\n');
  return new NextResponse(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="clickstream_export_${Date.now()}.csv"`
    }
  });
}
