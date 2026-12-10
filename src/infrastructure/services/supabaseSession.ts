import type { SessionService } from '../../application/types/sessionService';
import type { TendidoClient } from '../types/supabase';

export function createSupabaseSession(client: TendidoClient): SessionService {
  return {
    async startSession() {
      const { data, error } = await client.auth.getSession();
      if (error) throw error;
      if (data.session) return data.session.user.id;

      const result = await client.auth.signInAnonymously();
      if (result.error) throw result.error;
      if (!result.data.session) throw new Error('No se pudo iniciar la sesión');
      return result.data.session.user.id;
    },
  };
}
