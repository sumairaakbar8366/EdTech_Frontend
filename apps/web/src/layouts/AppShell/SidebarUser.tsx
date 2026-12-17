import { IdCard, LifeBuoy, LogOut, UserCog } from 'lucide-react';
import { AreaLink } from '@/app/router/area';
import { marketingOrigin } from '@/config/site';
import { useState } from 'react';
import { useAuth } from '@/features/auth/AuthProvider';
import { AccountModal } from '@/features/auth/components/AccountModal';
import { Avatar } from '@/components/ui';
import { MyPhotoModal } from '@/features/photos/MyPhotoModal';

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join('');
}

/** Signed-in user card at the bottom of the sidebar, with "My account" and sign-out. */
export function SidebarUser({ name, detail, compact }: { name: string; detail: string; compact: boolean }) {
  const { logout, me } = useAuth();
  const [account, setAccount] = useState(false);
  const [photo, setPhoto] = useState(false);
  return (
    <div className={`relative rounded-xl border border-white/10 bg-white/5 text-white ${compact ? 'mx-1.5 mb-2 mt-1 p-1' : 'm-3 p-3'}`}>
      <div className={`flex items-center ${compact ? 'flex-col gap-2' : 'flex-wrap gap-x-3 gap-y-2'}`}>
        {me?.scope === 'school' ? (
          <button onClick={() => setPhoto(true)} className="shrink-0 rounded-full ring-2 ring-orange-400/70 transition hover:ring-orange-300" aria-label="My picture" title="My picture">
            <Avatar photoKey={me.user.photoKey} name={name} size="sm" />
          </button>
        ) : (
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-500 text-xs font-bold text-white">
            {initials(name)}
          </span>
        )}
        {!compact && (
          <div className="min-w-0 flex-1 basis-28">
            <div className="truncate text-sm font-semibold">{name}</div>
            <div className="truncate font-mono text-xs text-slate-300">{detail}</div>
          </div>
        )}
        <div className={compact ? 'contents' : 'ml-auto flex items-center gap-0.5'}>
        {me?.scope === 'school' && (
          <a href={`${marketingOrigin()}/guide`} target="_blank" rel="noreferrer" className="rounded-lg p-2 text-slate-300 transition hover:bg-white/10 hover:text-white" aria-label="Help and user guide" title="Help: user guide and video">
            <LifeBuoy size={16} />
          </a>
        )}
        {me?.scope === 'school' && (
          <AreaLink to="/profile-details" className="rounded-lg p-2 text-slate-300 transition hover:bg-white/10 hover:text-white" aria-label="My profile" title="My profile">
            <IdCard size={16} />
          </AreaLink>
        )}
        {me && (
          <button onClick={() => setAccount(true)} className="rounded-lg p-2 text-slate-300 transition hover:bg-white/10 hover:text-white" aria-label="My account" title="My account: User ID, email, password">
            <UserCog size={16} />
          </button>
        )}
        <button onClick={() => void logout()} className="rounded-lg p-2 text-slate-300 transition hover:bg-white/10 hover:text-white" aria-label="Sign out" title="Sign out">
          <LogOut size={16} />
        </button>
        </div>
      </div>
      <AccountModal open={account} onClose={() => setAccount(false)} />
      <MyPhotoModal open={photo} onClose={() => setPhoto(false)} />
    </div>
  );
}
