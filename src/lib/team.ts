export interface Member { name: string; role: string; email: string; phone?: string; color?: string; page?: string }
// color = the corner-bracket accent class used by the Webflow design (is_will / is_chase / is_annika / is_jonathan)
export const TEAM: Member[] = [
  { name: 'Josiah Schwahn', role: 'Managing Partner', email: 'josiah@stockyardvfx.com', phone: '406.580.7477', color: 'is_will' },
  { name: 'Chase DeOpsomer', role: 'Managing Partner', email: 'chase@stockyardvfx.com', phone: '406.600.4649', color: 'is_chase' },
  { name: 'Will Bachman', role: 'Managing Partner', email: 'will@stockyardvfx.com' },
  { name: 'Annika Danenhauer', role: 'Managing Partner', email: 'annika@stockyardvfx.com', color: 'is_annika' },
  { name: 'Ruel Smith', role: 'Executive Creative Director', email: 'ruel@stockyardvfx.com', page: '/team/ruel-smith/' },
  { name: 'Jonathan Crabtree', role: 'Business Operations', email: 'jonathan@stockyardvfx.com', color: 'is_jonathan' },
];
