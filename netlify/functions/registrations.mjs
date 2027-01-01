import { createSupabaseStore } from '../../server/supabase-database.js';
import { createRegistrationHandler } from '../../server/registration-handler.js';

const store = process.env.DATABASE_URL ? createSupabaseStore(process.env.DATABASE_URL) : null;
export default createRegistrationHandler(store);
