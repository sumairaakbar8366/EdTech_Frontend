import type { Clip } from '@/features/marketing/guide/tour.beats';
import { GUIDES } from '@/features/marketing/video/guides';
import { MASTER } from '@/features/marketing/video/master.scenes';
import { PHONE_APP } from '@/features/marketing/video/phone.scenes';
import { SECURITY_FILM } from '@/features/marketing/video/security.scenes';
import type { SceneVideoDef } from '@/features/marketing/video/SceneVideo';

export type VideoDef = { kind: 'scenes'; scenes: SceneVideoDef } | { kind: 'clips'; clips: Clip[] };

/** Every video the recorder can play at /watch/<id>. */
export const VIDEO_DEFS: Record<string, VideoDef> = {
  master: { kind: 'scenes', scenes: MASTER },
  'phone-app': { kind: 'scenes', scenes: PHONE_APP },
  security: { kind: 'scenes', scenes: SECURITY_FILM },
  ...Object.fromEntries(GUIDES.map((g) => [g.id, { kind: 'clips' as const, clips: g.clips }])),
};
