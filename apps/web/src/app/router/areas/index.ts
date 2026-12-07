import { accountsRoutes } from '@/app/router/areas/accounts.routes';
import { adminRoutes } from '@/app/router/areas/admin.routes';
import { parentRoutes } from '@/app/router/areas/parent.routes';
import { principalRoutes } from '@/app/router/areas/principal.routes';
import { staffRoutes } from '@/app/router/areas/staff.routes';
import { studentRoutes } from '@/app/router/areas/student.routes';
import { teacherRoutes } from '@/app/router/areas/teacher.routes';
import { createElement } from 'react';
import type { AreaRoutes } from '@/app/router/types';
import { MyProfilePage } from '@/features/profile/ProfilePage';
import type { AreaSlug } from '@/config/roleAreas';

/** Every role area also has "My profile" (any signed-in person; only their own). */
const withProfile = (routes: AreaRoutes): AreaRoutes => (can) => [...routes(can), { path: 'profile-details', element: createElement(MyProfilePage) }];

/** Route table of every role area. */
export const AREA_ROUTES: Record<AreaSlug, AreaRoutes> = {
  principal: withProfile(principalRoutes),
  admin: withProfile(adminRoutes),
  accounts: withProfile(accountsRoutes),
  teacher: withProfile(teacherRoutes),
  staff: withProfile(staffRoutes),
  student: withProfile(studentRoutes),
  parent: withProfile(parentRoutes),
};
