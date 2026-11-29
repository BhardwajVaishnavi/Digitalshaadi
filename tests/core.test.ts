import { createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { rupeesToPaise, verifyCashfreeSignature } from '../src/lib/cashfree';
import { scoreLead } from '../src/lib/leads';
import { digitalOrderTotalPaise, formatInr, smallestTierFor } from '../src/lib/pricing';
import {
  contactSchema,
  daysUntil,
  formatDate,
  formatTime,
  orderedNames,
  otherSide,
  primaryWeddingDate,
  toFlatVariables,
  weddingSchema,
  type WeddingData,
} from '../src/lib/schema';
import { buildCardContent, SAMPLE_WEDDING } from '../src/lib/templates/content';
import { TEMPLATES } from '../src/lib/templates/registry';

describe('pricing', () => {
  it('adds each add-on once, even if sent twice', () => {
    expect(digitalOrderTotalPaise('BUNDLE', [])).toBe(99_900);
    expect(digitalOrderTotalPaise('BUNDLE', ['OTHER_SIDE', 'OTHER_SIDE', 'EXPRESS'])).toBe(99_900 + 24_900 + 14_900);
  });
  it('picks the smallest plan that fits the functions', () => {
    expect(smallestTierFor(1)).toBe('STARTER');
    expect(smallestTierFor(2)).toBe('BUNDLE');
    expect(smallestTierFor(6)).toBe('BUNDLE');
    expect(smallestTierFor(7)).toBe('PREMIUM');
  });
  it('formats rupees the Indian way', () => {
    expect(formatInr(49_900)).toBe('₹499');
    expect(formatInr(14_99_900)).toBe('₹14,999');
  });
});

describe('wedding schema', () => {
  const form = {
    brideName: ' Ananya ',
    groomName: 'Aarav',
    hostingSide: 'BRIDE',
    brideParents: '',
    groomParents: '',
    tradition: 'HINDU',
    invocation: '॥ श्री गणेशाय नमः ॥',
    hashtag: '',
    events: [{ id: 'e1', type: 'WEDDING', title: 'Wedding', date: '2027-02-14', time: '', venue: '', city: 'Jaipur', mapUrl: '' }],
  };

  it('accepts the raw form shape and turns blanks into "not provided"', () => {
    const parsed = weddingSchema.parse(form);
    expect(parsed.brideName).toBe('Ananya');
    expect(parsed.brideParents).toBeUndefined();
    expect(parsed.events[0].time).toBeUndefined();
    expect(parsed.events[0].mapUrl).toBeUndefined();
    expect(parsed.invocation).toBe('॥ श्री गणेशाय नमः ॥');
  });
  it('rejects missing names, missing dates and non-https map links', () => {
    expect(weddingSchema.safeParse({ ...form, brideName: '' }).success).toBe(false);
    expect(weddingSchema.safeParse({ ...form, events: [{ ...form.events[0], date: '' }] }).success).toBe(false);
    expect(weddingSchema.safeParse({ ...form, events: [{ ...form.events[0], mapUrl: 'javascript:alert(1)' }] }).success).toBe(false);
    expect(weddingSchema.safeParse({ ...form, events: [{ ...form.events[0], mapUrl: 'http://maps.example.com' }] }).success).toBe(false);
    expect(weddingSchema.safeParse({ ...form, events: [] }).success).toBe(false);
  });
  it('normalises Indian mobile numbers', () => {
    expect(contactSchema.parse({ name: 'Riya', phone: '+91 98765 43210', email: ' Riya@Example.com ' })).toEqual({ name: 'Riya', phone: '9876543210', email: 'riya@example.com' });
    expect(contactSchema.parse({ name: 'Riya', phone: '09876543210', email: 'r@example.com' }).phone).toBe('9876543210');
    expect(contactSchema.safeParse({ name: 'Riya', phone: '12345', email: 'r@example.com' }).success).toBe(false);
    expect(contactSchema.safeParse({ name: 'Riya', phone: '5876543210', email: 'r@example.com' }).success).toBe(false);
    // Email is the customer's login, so checkout cannot go ahead without a valid one.
    expect(contactSchema.safeParse({ name: 'Riya', phone: '9876543210', email: '' }).success).toBe(false);
    expect(contactSchema.safeParse({ name: 'Riya', phone: '9876543210' }).success).toBe(false);
    expect(contactSchema.safeParse({ name: 'Riya', phone: '9876543210', email: 'not-an-email' }).success).toBe(false);
  });
});

describe('dates and names', () => {
  it('formats dates without timezone drift', () => {
    expect(formatDate('2027-02-14')).toBe('Sunday, 14 February 2027');
    expect(formatDate('')).toBe('Date to be announced');
    expect(formatTime('18:30')).toBe('6:30 PM onwards');
    expect(formatTime('00:05')).toBe('12:05 AM onwards');
    expect(formatTime(undefined)).toBe('');
  });
  it('finds the wedding date and counts days to it', () => {
    expect(primaryWeddingDate(SAMPLE_WEDDING)).toBe('2027-02-14');
    expect(daysUntil('2027-02-14', new Date('2027-01-01T10:00:00Z'))).toBe(44);
    expect(daysUntil(null)).toBeNull();
  });
  it('swaps hosts and name order for the other family', () => {
    expect(orderedNames(SAMPLE_WEDDING)).toEqual(['Ananya', 'Aarav']);
    const other = otherSide(SAMPLE_WEDDING);
    expect(other.hostingSide).toBe('GROOM');
    expect(orderedNames(other)).toEqual(['Aarav', 'Ananya']);
    expect(buildCardContent(other, other.events[2]).hostLine).toBe('Mrs. Kavita & Mr. Anil Mehta');
    expect(buildCardContent(other, other.events[2]).inviteLine).toBe('invite you to the wedding ceremony of their son');

    const joint: WeddingData = { ...SAMPLE_WEDDING, hostingSide: 'BOTH' };
    expect(orderedNames(otherSide(joint))).toEqual(['Aarav', 'Ananya']);
    expect(orderedNames(otherSide(otherSide(joint)))).toEqual(['Ananya', 'Aarav']);
  });
  it('exposes flat variables for video and message templates', () => {
    const vars = toFlatVariables(SAMPLE_WEDDING);
    expect(vars.bride_name).toBe('Ananya');
    expect(vars.event_count).toBe('3');
    expect(vars.event_3_title).toBe('Wedding');
    expect(vars.event_3_date).toBe('Sunday, 14 February 2027');
    expect(vars.event_1_dress_code).toBe('Yellows & oranges');
    expect(vars.event_3_dress_code).toBe('');
  });
});

describe('cashfree webhook signature', () => {
  const secret = 'test_secret';
  const body = '{"type":"PAYMENT_SUCCESS_WEBHOOK"}';
  const ts = '1700000000';
  const sig = createHmac('sha256', secret).update(ts + body).digest('base64');

  it('accepts a correctly signed payload', () => {
    expect(verifyCashfreeSignature(body, ts, sig, secret)).toBe(true);
  });
  it('rejects tampering, wrong secrets and missing headers', () => {
    expect(verifyCashfreeSignature(body + ' ', ts, sig, secret)).toBe(false);
    expect(verifyCashfreeSignature(body, '1700000001', sig, secret)).toBe(false);
    expect(verifyCashfreeSignature(body, ts, sig, 'other')).toBe(false);
    expect(verifyCashfreeSignature(body, ts, null, secret)).toBe(false);
    expect(verifyCashfreeSignature(body, null, sig, secret)).toBe(false);
    expect(verifyCashfreeSignature(body, ts, 'not-base64!!', secret)).toBe(false);
  });
  it('converts rupees to paise exactly', () => {
    expect(rupeesToPaise(999)).toBe(99_900);
    expect(rupeesToPaise(1248.0)).toBe(124_800);
    expect(rupeesToPaise(0.29)).toBe(29);
  });
});

describe('lead scoring', () => {
  const now = new Date('2026-12-01T00:00:00Z');
  it('flags a premium, multi-function, metro wedding in the sweet spot as hot', () => {
    const big: WeddingData = { ...SAMPLE_WEDDING, events: [...SAMPLE_WEDDING.events, { ...SAMPLE_WEDDING.events[0], id: 's4', type: 'RECEPTION', title: 'Reception', date: '2027-02-15' }] };
    const result = scoreLead(big, 'PREMIUM', now);
    expect(result.score).toBe(100);
    expect(result.hot).toBe(true);
  });
  it('scores a small, imminent, small-town wedding low', () => {
    const small: WeddingData = { ...SAMPLE_WEDDING, events: [{ ...SAMPLE_WEDDING.events[2], date: '2026-12-05', city: 'Sikar' }] };
    const result = scoreLead(small, 'STARTER', now);
    expect(result.score).toBe(0);
    expect(result.hot).toBe(false);
  });
});

describe('template catalogue', () => {
  it('has unique slugs', () => {
    const slugs = TEMPLATES.map((t) => t.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});

describe('template packs', () => {
  const entry = {
    slug: 'peacock-teal-gold',
    title: 'Peacock Teal',
    style: 'royal',
    traditions: ['all'],
    background: 'peacock-teal-gold.png',
    video: null,
    palette: { ink: '#f7f1e3', soft: '#d9cba6', accent: '#dcbb72', accent2: '#b89246' },
    textZone: { x: 14, y: 16, w: 72, h: 68 },
    photoZone: null,
  };

  it('accepts a well-formed single-scene entry and fills in the defaults', async () => {
    const { packEntrySchema, resolveScenes } = await import('../src/lib/templates/artwork');
    const parsed = packEntrySchema.parse(entry);
    expect(parsed.style).toBe('ROYAL');
    expect(parsed.traditions).toBe('ALL');
    expect(packEntrySchema.parse({ ...entry, traditions: ['hindu', 'Sikh'] }).traditions).toEqual(['HINDU', 'SIKH']);
    const [main, ...rest] = resolveScenes(parsed);
    expect(rest).toEqual([]);
    expect(main).toMatchObject({ functions: [], lettering: 'script', emphasis: 'names', align: 'center', backdrop: 'none' });
    // The older nameFont field still chooses the lettering.
    expect(resolveScenes(packEntrySchema.parse({ ...entry, nameFont: 'serif' }))[0].lettering).toBe('serif');
  });
  it('rejects unsafe file names, bad colours and unusable text zones', async () => {
    const { packEntrySchema } = await import('../src/lib/templates/artwork');
    expect(packEntrySchema.safeParse({ ...entry, background: '../../etc/passwd' }).success).toBe(false);
    expect(packEntrySchema.safeParse({ ...entry, background: 'a/b.png' }).success).toBe(false);
    expect(packEntrySchema.safeParse({ ...entry, palette: { ...entry.palette, ink: 'gold' } }).success).toBe(false);
    expect(packEntrySchema.safeParse({ ...entry, textZone: { x: 30, y: 30, w: 40, h: 30 } }).success).toBe(false);
    expect(packEntrySchema.safeParse({ ...entry, textZone: { x: 40, y: 16, w: 72, h: 68 } }).success).toBe(false);
    expect(packEntrySchema.safeParse({ ...entry, photoZone: { x: 26, y: 7, w: 48, h: 34, shape: 'star' } }).success).toBe(false);
    expect(packEntrySchema.safeParse({ ...entry, lettering: 'comic' }).success).toBe(false);
  });
  it('lets a poster-style card use a shorter text zone than a formal one', async () => {
    const { packEntrySchema } = await import('../src/lib/templates/artwork');
    const short = { x: 10, y: 6, w: 80, h: 34 };
    expect(packEntrySchema.safeParse({ ...entry, textZone: short }).success).toBe(false);
    expect(packEntrySchema.safeParse({ ...entry, textZone: short, emphasis: 'event' }).success).toBe(true);
  });

  describe('illustrated sets', () => {
    const set = {
      ...entry,
      style: 'illustrated',
      scenes: [
        { functions: ['haldi'], background: 'haldi.png', textZone: { x: 10, y: 6, w: 80, h: 34 }, emphasis: 'event', lettering: 'playful', backdrop: 'soft' },
        { functions: ['SANGEET', 'MEHENDI'], background: 'sangeet.png', palette: { ink: '#ffffff', soft: '#eeeeee', accent: '#ffcf70', accent2: '#e05a8a' } },
      ],
    };
    it('fills each scene\'s gaps from the main scene', async () => {
      const { packEntrySchema, resolveScenes } = await import('../src/lib/templates/artwork');
      const scenes = resolveScenes(packEntrySchema.parse(set));
      expect(scenes.map((s) => s.functions)).toEqual([[], ['HALDI'], ['SANGEET', 'MEHENDI']]);
      expect(scenes[1]).toMatchObject({ background: 'haldi.png', emphasis: 'event', lettering: 'playful', backdrop: 'soft', palette: entry.palette });
      // The Sangeet scene keeps the main text zone and lettering but has its own colours.
      expect(scenes[2]).toMatchObject({ textZone: entry.textZone, lettering: 'script', emphasis: 'names', palette: { ink: '#ffffff' } });
      expect(scenes[2].video).toBeUndefined();
    });
    it('rejects a function given two scenes, unknown functions and cramped scene zones', async () => {
      const { packEntrySchema } = await import('../src/lib/templates/artwork');
      expect(packEntrySchema.safeParse({ ...set, scenes: [...set.scenes, { functions: ['HALDI'], background: 'x.png' }] }).success).toBe(false);
      expect(packEntrySchema.safeParse({ ...set, scenes: [{ functions: ['BARAAT'], background: 'x.png' }] }).success).toBe(false);
      expect(packEntrySchema.safeParse({ ...set, scenes: [{ functions: [], background: 'x.png' }] }).success).toBe(false);
      const cramped = packEntrySchema.safeParse({ ...set, scenes: [{ ...set.scenes[0], textZone: { x: 10, y: 6, w: 80, h: 20 } }] });
      expect(cramped.success).toBe(false);
      expect(cramped.error?.issues[0].path).toEqual(['scenes', 0, 'textZone']);
    });
    it('picks each function\'s scene, falling back to the main scene', async () => {
      const { sceneFor, sceneCount } = await import('../src/lib/templates/registry');
      const scene = (functions: string[], src: string) => ({ functions, src }) as never;
      const t = { artwork: { scenes: [scene([], 'main'), scene(['HALDI'], 'haldi'), scene(['SANGEET', 'MEHENDI'], 'sangeet')] } };
      expect(sceneFor(t, 'HALDI')?.src).toBe('haldi');
      expect(sceneFor(t, 'MEHENDI')?.src).toBe('sangeet');
      expect(sceneFor(t, 'WEDDING')?.src).toBe('main');
      expect(sceneCount(t)).toBe(3);
      expect(sceneFor({}, 'HALDI')).toBeUndefined();
      expect(sceneCount({})).toBe(1);
    });
  });

  it('measures text contrast and picks a backdrop colour that suits the ink', async () => {
    const { backdropColor, contrastRatio, hexToRgb, mixRgb, readableOn } = await import('../src/lib/templates/artwork');
    expect(contrastRatio([0, 0, 0], [255, 255, 255])).toBeCloseTo(21, 0);
    expect(contrastRatio(hexToRgb('#f4f4f4'), hexToRgb('#ffffff'))).toBeLessThan(1.2);
    expect(readableOn('#e6c877')).toBe('#22160c');
    expect(readableOn('#5c1420')).toBe('#ffffff');
    expect(backdropColor({ ink: '#3b2414' })).toBe('#fffaf0');
    expect(backdropColor({ ink: '#fdf3e3' })).toBe('#1c1410');
    expect(backdropColor({ ink: '#3b2414', panel: '#eeddcc' })).toBe('#eeddcc');
    expect(mixRgb([0, 0, 0], [200, 100, 50], 0.5)).toEqual([100, 50, 25]);
  });
});

describe('corrections and landing pages', () => {
  it('counts free corrections per plan, plus the extra pack', async () => {
    const { correctionsAllowed } = await import('../src/lib/pricing');
    expect(correctionsAllowed('STARTER', [])).toBe(1);
    expect(correctionsAllowed('BUNDLE', ['EXPRESS'])).toBe(2);
    expect(correctionsAllowed('PREMIUM', ['EXTRA_REVISION'])).toBe(7);
  });
  it('invites to a renamed function by its own name', async () => {
    const { SAMPLE_WEDDINGS } = await import('../src/lib/templates/content');
    const nikah = SAMPLE_WEDDINGS.MUSLIM.events.find((e) => e.title === 'Nikah')!;
    const walima = SAMPLE_WEDDINGS.MUSLIM.events.find((e) => e.title === 'Walima')!;
    expect(buildCardContent(SAMPLE_WEDDINGS.MUSLIM, nikah).inviteLine).toBe('invite you to the Nikah ceremony of their daughter');
    expect(buildCardContent(SAMPLE_WEDDINGS.MUSLIM, walima).inviteLine).toBe('invite you to the Walima of their daughter');
  });
  it('every sample wedding is valid and round-trips through the edit form', async () => {
    const { SAMPLE_WEDDINGS, SAVE_THE_DATE_SAMPLE } = await import('../src/lib/templates/content');
    const { toDraft } = await import('../src/lib/draft');
    for (const sample of [...Object.values(SAMPLE_WEDDINGS), SAVE_THE_DATE_SAMPLE]) {
      const parsed = weddingSchema.parse(toDraft(sample));
      expect(parsed.events.length).toBe(sample.events.length);
      expect(parsed.brideName).toBe(sample.brideName);
    }
  });
  it('landing pages have unique slugs, never clash with app routes, and always show designs', async () => {
    const { LANDING_PAGES, landingTemplates, heroTemplates } = await import('../src/lib/landing');
    const slugs = LANDING_PAGES.map((l) => l.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const reserved of ['create', 'order', 'legal', 'admin', 'api', 'render', 'preview', 'og', 'og-art', 'artwork']) expect(slugs).not.toContain(reserved);
    for (const page of LANDING_PAGES) {
      expect(landingTemplates(page).length).toBeGreaterThan(0);
      expect(heroTemplates(page).length).toBe(3);
      if (page.style) expect(landingTemplates(page).every((t) => t.style === page.style)).toBe(true);
    }
  });
  it('keeps the preset tradition from overwriting a custom opening line', async () => {
    const { EMPTY_DRAFT, withTradition } = await import('../src/lib/draft');
    expect(withTradition(EMPTY_DRAFT, 'SIKH').invocation).toBe('ੴ ਸਤਿਗੁਰ ਪ੍ਰਸਾਦਿ');
    expect(withTradition({ ...EMPTY_DRAFT, invocation: 'Shubh Vivah' }, 'SIKH').invocation).toBe('Shubh Vivah');
  });
});

describe('invitation video', () => {
  const stills = (functions: number) => Array.from({ length: functions }, (_, e) => [0, 1, 2, 3].map((s) => `/tmp/e${e}-s${s}.jpg`));
  const CREDIT = '/tmp/credit.jpg';

  it('runs 5 s per function less the cross-fades, plus the closing card', async () => {
    const { videoDuration } = await import('../src/lib/video');
    expect(videoDuration(1)).toBeCloseTo(6.9, 5);
    expect(videoDuration(4)).toBeCloseTo(20.1, 5);
    expect(videoDuration(12)).toBeCloseTo(55.3, 5);
  });
  it('builds one input per still and cross-fades functions in order', async () => {
    const { buildFfmpegArgs } = await import('../src/lib/video');
    const args = buildFfmpegArgs(stills(3), CREDIT, '/tmp/out.mp4');
    expect(args.filter((a) => a === '-i').length).toBe(13);
    // Each still is read only for as long as it is on screen.
    const durations = args.flatMap((a, i) => (a === '-t' && args[i + 2] === '-i' ? [args[i + 1]] : [])).slice(0, 4);
    expect(durations).toEqual(['1.100', '1.600', '1.700', '2.800']);
    const graph = args[args.indexOf('-filter_complex') + 1];
    expect(graph).toContain('[seg0][seg1]xfade=transition=fade:duration=0.6:offset=4.400[x1]');
    expect(graph).toContain('[x1][seg2]xfade=transition=fade:duration=0.6:offset=8.800[x2]');
    expect(args).toContain('-an');
    expect(args.at(-1)).toBe('/tmp/out.mp4');
  });
  it('ends on the closing card, faded in after the last function', async () => {
    const { buildFfmpegArgs } = await import('../src/lib/video');
    const args = buildFfmpegArgs(stills(3), CREDIT, '/tmp/out.mp4');
    const graph = args[args.indexOf('-filter_complex') + 1];
    expect(args[args.lastIndexOf('-i') + 1]).toBe(CREDIT);
    expect(graph).toContain('[12:v]format=yuv420p');
    expect(graph).toContain('[x2][credit]xfade=transition=fade:duration=0.6:offset=13.200[final]');
    expect(args[args.indexOf('-map') + 1]).toBe('[final]');
    expect(args[args.indexOf('-t', args.indexOf('-map')) + 1]).toBe('15.700');

    const single = buildFfmpegArgs(stills(1), CREDIT, '/tmp/out.mp4');
    expect(single[single.indexOf('-filter_complex') + 1]).toContain('[seg0][credit]xfade=transition=fade:duration=0.6:offset=4.400[final]');
  });
  it('adds a looped, faded soundtrack when music is given', async () => {
    const { buildFfmpegArgs } = await import('../src/lib/video');
    const args = buildFfmpegArgs(stills(1), CREDIT, '/tmp/out.mp4', '/tmp/music');
    const graph = args[args.indexOf('-filter_complex') + 1];
    expect(args.join(' ')).toContain('-stream_loop -1 -i /tmp/music');
    // Music is the input after the 4 stills and the closing card, and runs to the very end.
    expect(graph).toContain('[5:a]atrim=0:6.900');
    expect(graph).toContain('afade=t=out:st=5.400:d=1.5[music]');
    expect(args).not.toContain('-an');
  });
  it('refuses a function with the wrong number of stills', async () => {
    const { buildFfmpegArgs } = await import('../src/lib/video');
    expect(() => buildFfmpegArgs([['a.jpg', 'b.jpg']], CREDIT, '/tmp/out.mp4')).toThrow();
    expect(() => buildFfmpegArgs([], CREDIT, '/tmp/out.mp4')).toThrow();
  });
});

describe('experiment scorecard', () => {
  const order = (over: Record<string, unknown>) => ({
    product: 'BUNDLE',
    bumps: [],
    amountPaise: 99_900,
    paid: true,
    phone: '9000000001',
    projectId: 'p1',
    templateSlug: 'royal-maroon',
    tracking: { utm: { utm_campaign: 'hindu_reels', landing: '/hindu-wedding-invitations' } },
    ...over,
  });
  const lead = (over: Record<string, unknown>) => ({ kind: 'PRODUCTION', status: 'NEW', score: 60, wonValuePaise: null, projectId: 'p1', ...over });

  it('answers the three experiment questions', async () => {
    const { buildScorecard } = await import('../src/lib/scorecard');
    const s = buildScorecard(
      [
        order({ bumps: ['OTHER_SIDE'], amountPaise: 124_800 }),
        // Same person abandoned once, then came back: one buyer, one checkout.
        order({ paid: false }),
        order({ product: 'PRINT_SAMPLE_KIT', amountPaise: 99_900 }),
        order({ product: 'STARTER', amountPaise: 49_900, phone: '9000000002', projectId: 'p2', templateSlug: 'floral-blush', tracking: { utm: { utm_campaign: 'sikh_search' } } }),
        order({ paid: false, phone: '9000000003', projectId: 'p3', tracking: {} }),
      ] as never,
      [
        lead({ status: 'WON', wonValuePaise: 7_500_000 }),
        lead({ kind: 'PRINT_CARDS', score: 30 }),
        lead({ kind: 'PRINT_SAMPLE', status: 'SAMPLE_PAID' }),
      ] as never,
    );
    expect(s.checkouts).toBe(3);
    expect(s.buyers).toBe(2);
    expect(s.conversion).toBeCloseTo(2 / 3, 5);
    expect(s.digitalPaise).toBe(174_700);
    expect(s.averageOrderPaise).toBe(87_350);
    expect(s.tiers).toEqual({ STARTER: 1, BUNDLE: 1, PREMIUM: 0 });
    expect(s.addOns.OTHER_SIDE).toBe(1);
    expect(s.kits).toBe(1);
    // The paid kit's automatic lead is not an enquiry.
    expect(s.leads).toBe(2);
    expect(s.hotLeads).toBe(1);
    expect(s.wonLeads).toBe(1);
    expect(s.wonPaise).toBe(7_500_000);
    expect(s.totalPaise).toBe(174_700 + 99_900 + 7_500_000);
    expect(s.revenuePerBuyerPaise).toBe(Math.round((174_700 + 99_900 + 7_500_000) / 2));
    expect(s.kitsPer100).toBe(50);
    expect(s.leadsPer100).toBe(100);
    expect(s.wonPer100).toBe(50);
  });
  it('credits each campaign with its buyers, kits, leads and won upsells', async () => {
    const { buildScorecard } = await import('../src/lib/scorecard');
    const s = buildScorecard(
      [
        order({}),
        order({ product: 'PRINT_SAMPLE_KIT' }),
        order({ product: 'STARTER', amountPaise: 49_900, phone: '9000000002', projectId: 'p2', tracking: { utm: { utm_source: 'google' } } }),
        order({ paid: false, phone: '9000000003', projectId: 'p3', tracking: {} }),
      ] as never,
      [lead({ status: 'WON', wonValuePaise: 5_000_000 })] as never,
    );
    expect(s.campaigns.map((c) => c.name)).toEqual(['hindu_reels', 'google']);
    expect(s.campaigns[0]).toMatchObject({ buyers: 1, digitalPaise: 99_900, kits: 1, leads: 1, wonPaise: 5_000_000, totalPaise: 99_900 + 99_900 + 5_000_000 });
    expect(s.campaigns[1]).toMatchObject({ buyers: 1, digitalPaise: 49_900, kits: 0, leads: 0, wonPaise: 0 });
    // Unpaid, lead-less traffic does not create a row.
    expect(s.campaigns.some((c) => c.name === '(no campaign)')).toBe(false);
    expect(s.landings[0].name).toBe('/hindu-wedding-invitations');
    expect(s.designs[0]).toEqual({ slug: 'royal-maroon', orders: 2, paise: 149_800 });
  });
  it('handles an empty period without dividing by zero', async () => {
    const { buildScorecard } = await import('../src/lib/scorecard');
    const s = buildScorecard([], []);
    expect(s.conversion).toBeNull();
    expect(s.revenuePerBuyerPaise).toBeNull();
    expect(s.kitsPer100).toBeNull();
    expect(s.campaigns).toEqual([]);
  });
});

describe('GST invoices', () => {
  const env = {
    BUSINESS_NAME: 'Shaadi Cards Studio LLP',
    BUSINESS_ADDRESS: '12 Linking Road, Mumbai 400050',
    GSTIN: '27AAAPL1234C1ZV',
    GST_SAC_DIGITAL: '000000',
    GST_HSN_PRINT: '1111',
  };
  const order = (over: Record<string, unknown>) => ({
    id: 'o1', project_id: 'p1', access_token: 't', product: 'BUNDLE', bumps: ['OTHER_SIDE'], amount_paise: 124_800, status: 'PAID',
    cashfree_order_id: 'dsc_o1', cf_payment_id: 'pay_1', paid_at: '2026-12-01T10:00:00Z', meta: {}, ...over,
  }) as never;
  const buyer = { name: 'Riya Kapoor', phone: '9876543210', email: 'riya@example.com' };

  it('splits a GST-inclusive price exactly, within or across states', async () => {
    const { splitInclusive } = await import('../src/lib/invoice-math');
    expect(splitInclusive(99_900, true)).toEqual({ taxablePaise: 84_661, cgstPaise: 7_619, sgstPaise: 7_620, igstPaise: 0 });
    expect(splitInclusive(99_900, false)).toEqual({ taxablePaise: 84_661, cgstPaise: 0, sgstPaise: 0, igstPaise: 15_239 });
    for (const amount of [1, 49_900, 14_900, 1_24_800, 12_34_567]) {
      const s = splitInclusive(amount, true);
      expect(s.taxablePaise + s.cgstPaise + s.sgstPaise + s.igstPaise).toBe(amount);
    }
  });
  it('numbers invoices by Indian financial year', async () => {
    const { financialYear, invoiceNumber } = await import('../src/lib/invoice-math');
    expect(financialYear(new Date('2026-12-01T10:00:00Z'))).toBe('26-27');
    expect(financialYear(new Date('2027-03-31T18:00:00Z'))).toBe('26-27'); // 11:30 PM on 31 March in India
    expect(financialYear(new Date('2027-03-31T18:31:00Z'))).toBe('27-28'); // just past midnight, 1 April in India
    expect(invoiceNumber('DSC', '26-27', 42)).toBe('DSC/26-27/00042');
    expect(() => invoiceNumber('DIGITALSHAADI', '26-27', 1)).toThrow();
  });
  it('writes amounts in words the Indian way', async () => {
    const { rupeesInWords } = await import('../src/lib/invoice-math');
    expect(rupeesInWords(1_24_800)).toBe('Rupees One Thousand Two Hundred Forty-Eight Only');
    expect(rupeesInWords(49_900)).toBe('Rupees Four Hundred Ninety-Nine Only');
    expect(rupeesInWords(1_23_45_67_800)).toBe('Rupees One Crore Twenty-Three Lakh Forty-Five Thousand Six Hundred Seventy-Eight Only');
    expect(rupeesInWords(10_050)).toBe('Rupees One Hundred and Fifty Paise Only');
  });
  it('accepts only a well-formed GSTIN and reads the state from it', async () => {
    const { businessDetails, canIssueTaxInvoices, stateCodeFor } = await import('../src/lib/business');
    const b = businessDetails(env);
    expect(b).toMatchObject({ gstin: '27AAAPL1234C1ZV', stateCode: '27', stateName: 'Maharashtra', complete: true });
    expect(canIssueTaxInvoices(b)).toBe(true);
    expect(businessDetails({ ...env, GSTIN: '27AAAPL1234C1Z' }).gstin).toBeUndefined();
    expect(businessDetails({ ...env, GSTIN: '99AAAPL1234C1ZV' }).gstin).toBeUndefined();
    expect(canIssueTaxInvoices(businessDetails({ ...env, GST_HSN_PRINT: '' }))).toBe(false);
    expect(businessDetails({}).name).toBe('[Registered business name]');
    expect(stateCodeFor(' delhi ')).toBe('07');
    expect(stateCodeFor('Bombay')).toBeUndefined();
  });
  it('itemises a digital order with CGST and SGST in the seller\'s state', async () => {
    const { businessDetails } = await import('../src/lib/business');
    const { buildInvoiceData } = await import('../src/lib/invoices');
    const d = buildInvoiceData(order({}), buyer, businessDetails(env));
    expect(d.kind).toBe('TAX_INVOICE');
    expect(d.intraState).toBe(true);
    expect(d.placeOfSupply).toEqual({ code: '27', name: 'Maharashtra' });
    expect(d.lines.map((l) => [l.code, l.amountPaise])).toEqual([['000000', 99_900], ['000000', 24_900]]);
    expect(d.totals.amountPaise).toBe(124_800);
    expect(d.totals.taxablePaise + d.totals.cgstPaise + d.totals.sgstPaise).toBe(124_800);
    expect(d.totals.igstPaise).toBe(0);
  });
  it('charges IGST on printed goods sent to another state', async () => {
    const { businessDetails } = await import('../src/lib/business');
    const { buildInvoiceData } = await import('../src/lib/invoices');
    const kit = order({ product: 'PRINT_SAMPLE_KIT', bumps: [], amount_paise: 99_900, meta: { address: { line1: '12 Lodhi Road', city: 'New Delhi', state: 'Delhi', pincode: '110003' } } });
    const d = buildInvoiceData(kit, buyer, businessDetails(env));
    expect(d.intraState).toBe(false);
    expect(d.placeOfSupply).toEqual({ code: '07', name: 'Delhi' });
    expect(d.lines[0].code).toBe('1111');
    expect(d.totals.igstPaise).toBe(15_239);
    expect(d.buyer.address).toBe('12 Lodhi Road, New Delhi, Delhi, 110003');
  });
  it('falls back to a receipt without GST until the business is registered, and to one line if prices changed', async () => {
    const { businessDetails } = await import('../src/lib/business');
    const { buildInvoiceData } = await import('../src/lib/invoices');
    const receipt = buildInvoiceData(order({}), buyer, businessDetails({ BUSINESS_NAME: 'X', BUSINESS_ADDRESS: 'Y' }));
    expect(receipt.kind).toBe('RECEIPT');
    expect(receipt.seller.gstin).toBeUndefined();
    expect(receipt.totals).toMatchObject({ taxablePaise: 124_800, cgstPaise: 0, igstPaise: 0 });
    const repriced = buildInvoiceData(order({ amount_paise: 1_19_900 }), buyer, businessDetails(env));
    expect(repriced.lines).toHaveLength(1);
    expect(repriced.lines[0].amountPaise).toBe(1_19_900);
  });
});
