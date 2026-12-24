import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

const OFFICES = { president: 'President', general_secretary: 'General Secretary', house_secretary: 'House Secretary' };
type Person = { id: string; full_name: string | null };

export function OfficerRoles() {
  // officer_roles is not in the generated types until they are regenerated
  const db = supabase as any;
  const [people, setPeople] = useState<Person[]>([]);
  const [held, setHeld] = useState<Record<string, string>>({});

  const load = async () => {
    const [p, o] = await Promise.all([
      db.from('public_profiles').select('id, full_name').order('full_name'),
      db.from('officer_roles').select('office, user_id'),
    ]);
    if (p.error || o.error) return toast.error('Could not load officer roles');
    setPeople(p.data);
    setHeld(Object.fromEntries(o.data.map((r: any) => [r.office, r.user_id])));
  };
  useEffect(() => { load(); }, []);

  const assign = async (office: string, userId: string) => {
    const { error } = userId
      ? await db.from('officer_roles').upsert({ office, user_id: userId }, { onConflict: 'office' })
      : await db.from('officer_roles').delete().eq('office', office);
    if (error) return toast.error('Could not save the office holder');
    toast.success('Office updated');
    load();
  };

  return (
    <section className="border border-border bg-card p-5 space-y-3 mb-4">
      <h3 className="text-sm font-semibold">Union officers</h3>
      {Object.entries(OFFICES).map(([office, label]) => (
        <label key={office} className="flex items-center justify-between gap-4 text-sm">
          {label}
          <select value={held[office] || ''} onChange={(e) => assign(office, e.target.value)}
            className="w-56 bg-background border border-border px-2 py-1.5">
            <option value="">Vacant</option>
            {people.map((p) => <option key={p.id} value={p.id}>{p.full_name || p.id.slice(0, 8)}</option>)}
          </select>
        </label>
      ))}
    </section>
  );
}
