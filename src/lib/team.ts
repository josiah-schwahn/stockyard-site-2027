export interface Member { name: string; role: string; email?: string; phone?: string; color?: string; page?: string; accent?: string }
// color = the corner-bracket accent class used by the Webflow design (is_will / is_chase / is_annika / is_jonathan)
// Roles updated by Josiah 2026-12-17. Ruel Smith removed from the team list (his /team/ruel-smith page still exists).
// accent = colour for the small corner mark on the new team cards (the old cards' colours where there were some).
export const TEAM: Member[] = [
  { name: 'Josiah Schwahn', role: 'Executive Producer / Creative Director', email: 'josiah@stockyardvfx.com', phone: '406.580.7477', color: 'is_will', accent: '#ff5050' },
  { name: 'Will Bachman', role: 'VFX Supervisor / Lead 3D Artist', email: 'will@stockyardvfx.com', accent: '#3fc8ff' },
  { name: 'Annika Danenhauer', role: 'Lead Animator', email: 'annika@stockyardvfx.com', color: 'is_annika', accent: '#ff9d00' },
  { name: 'Chase DeOpsomer', role: 'Mission Ranch Production Partner', email: 'chase@missionranch.co', phone: '406.600.4649', color: 'is_chase', accent: '#1ce13d' },
  { name: 'Max Linnett', role: 'Post-Producer', email: 'max@stockyardvfx.com', accent: '#b78cff' },
  { name: 'Jonathan Crabtree', role: 'Business Operations', email: 'jonathan@stockyardvfx.com', color: 'is_jonathan', accent: '#f124f1' },
];
